import { createServer } from "node:http";
import { realpathSync } from "node:fs";
import { copyFile, mkdir, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import { dirname, extname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const ROOT = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIRECTORIES = new Set(["assets", "data", "problems"]);
const PROGRESS_PATH = "/api/progress";
const MAX_PROGRESS_BYTES = 1_000_000;
const JSON_TYPE = "application/json; charset=utf-8";
const CONTENT_TYPES = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".md", "text/plain; charset=utf-8"],
  [".py", "text/plain; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
]);

const isPlainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

// Reads the request body without dropping the connection, so an oversized body still gets a 413.
function readBody(request, limit) {
  return new Promise((resolveBody, rejectBody) => {
    const chunks = [];
    let size = 0;
    request.on("data", (chunk) => {
      size += chunk.length;
      if (size <= limit) chunks.push(chunk);
    });
    request.on("end", () => {
      if (size > limit) rejectBody(Object.assign(new Error("Body too large"), { code: "E_TOO_LARGE" }));
      else resolveBody(Buffer.concat(chunks).toString("utf8"));
    });
    request.on("error", rejectBody);
  });
}

// Browsers always send Origin with PUT; only pages served by this server may write progress.
function isSameOrigin(request) {
  const origin = request.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.host;
  } catch {
    return false;
  }
}

export function createStudyServer(root = ROOT, { progressFile = join(root, ".local", "progress.json") } = {}) {
  const publicRoot = realpathSync(root);
  let writeQueue = Promise.resolve();

  // Writes to a temporary file and renames it, keeping the previous version as progress.json.bak.
  async function writeProgress(content) {
    await mkdir(dirname(progressFile), { recursive: true });
    const temporary = `${progressFile}.${process.pid}.${Date.now()}.tmp`;
    try {
      await writeFile(temporary, content);
      try {
        await copyFile(progressFile, `${progressFile}.bak`);
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
      }
      await rename(temporary, progressFile);
    } finally {
      await rm(temporary, { force: true });
    }
  }

  return createServer(async (request, response) => {
    const send = (status, content, type = "text/plain; charset=utf-8") => {
      response.writeHead(status, {
        "Content-Type": type,
        "Content-Length": Buffer.byteLength(content),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      response.end(request.method === "HEAD" ? undefined : content);
    };

    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    } catch {
      send(400, "Invalid URL");
      return;
    }

    if (pathname === PROGRESS_PATH) {
      await handleProgress();
      return;
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      response.setHeader("Allow", "GET, HEAD");
      send(405, "Method not allowed");
      return;
    }

    const segments = (pathname === "/" ? "/index.html" : pathname).slice(1).split("/");
    const isIndex = segments.length === 1 && segments[0] === "index.html";
    const invalidSegment = segments.some(
      (segment) => !segment || segment.startsWith(".") || /[\\:\0]/.test(segment),
    );
    const type = CONTENT_TYPES.get(extname(segments.at(-1)));
    if (invalidSegment || !type || (!isIndex && !PUBLIC_DIRECTORIES.has(segments[0]))) {
      send(404, "Not found");
      return;
    }

    try {
      const filename = await realpath(join(publicRoot, ...segments));
      const relativeName = relative(publicRoot, filename);
      if (relativeName.startsWith("..") || isAbsolute(relativeName)) {
        send(404, "Not found");
        return;
      }
      send(200, await readFile(filename), type);
    } catch (error) {
      if (["ENOENT", "ENOTDIR", "EISDIR"].includes(error.code)) {
        send(404, "Not found");
      } else {
        console.error("Failed to serve a study-site file:", error);
        send(500, "Unable to read the requested file");
      }
    }

    async function handleProgress() {
      if (request.method === "GET" || request.method === "HEAD") {
        try {
          send(200, await readFile(progressFile, "utf8"), JSON_TYPE);
        } catch (error) {
          if (error.code === "ENOENT") {
            send(200, JSON.stringify({ updatedAt: null, progress: {} }), JSON_TYPE);
          } else {
            console.error("Failed to read study progress:", error);
            send(500, "Unable to read progress");
          }
        }
        return;
      }
      if (request.method !== "PUT") {
        response.setHeader("Allow", "GET, HEAD, PUT");
        send(405, "Method not allowed");
        return;
      }
      if (!isSameOrigin(request)) {
        send(403, "Cross-origin writes are not allowed");
        return;
      }
      if (!/^application\/json\b/i.test(request.headers["content-type"] ?? "")) {
        send(415, "Expected application/json");
        return;
      }

      let data;
      try {
        data = JSON.parse(await readBody(request, MAX_PROGRESS_BYTES));
      } catch (error) {
        if (error.code === "E_TOO_LARGE") send(413, "Progress is too large");
        else send(400, "Invalid JSON");
        return;
      }
      if (
        !isPlainObject(data) ||
        !isPlainObject(data.progress) ||
        typeof data.updatedAt !== "string" ||
        Number.isNaN(Date.parse(data.updatedAt))
      ) {
        send(400, "Expected {\"updatedAt\": ISO date, \"progress\": object}");
        return;
      }

      const content = `${JSON.stringify({ updatedAt: data.updatedAt, progress: data.progress }, null, 2)}\n`;
      const write = writeQueue.then(() => writeProgress(content));
      writeQueue = write.catch(() => {});
      try {
        await write;
        send(200, JSON.stringify({ updatedAt: data.updatedAt }), JSON_TYPE);
      } catch (error) {
        console.error("Failed to save study progress:", error);
        send(500, "Unable to save progress");
      }
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const { values } = parseArgs({
      options: {
        port: { type: "string", default: "4173" },
        "progress-file": { type: "string" },
      },
    });
    const port = Number(values.port);
    if (!/^\d+$/.test(values.port) || !Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error("--port must be an integer between 1 and 65535.");
    }

    const progressFile = values["progress-file"] ? resolve(values["progress-file"]) : undefined;
    const server = createStudyServer(ROOT, { progressFile });
    server.on("error", (error) => {
      console.error(`Unable to start the study site on port ${port}: ${error.message}`);
      process.exitCode = 1;
    });
    server.listen(port, "127.0.0.1", () => {
      console.log(`Study site: http://127.0.0.1:${port}`);
      console.log(`Progress file: ${progressFile ?? join(ROOT, ".local", "progress.json")}`);
      console.log("Press Ctrl+C to stop.");
    });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
