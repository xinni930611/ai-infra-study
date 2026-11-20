import { createServer } from "node:http";
import { realpathSync } from "node:fs";
import { readFile, realpath } from "node:fs/promises";
import { dirname, extname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const ROOT = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIRECTORIES = new Set(["assets", "data", "problems"]);
const CONTENT_TYPES = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".md", "text/plain; charset=utf-8"],
  [".py", "text/plain; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
]);

export function createStudyServer(root = ROOT) {
  const publicRoot = realpathSync(root);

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

    if (request.method !== "GET" && request.method !== "HEAD") {
      response.setHeader("Allow", "GET, HEAD");
      send(405, "Method not allowed");
      return;
    }

    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    } catch {
      send(400, "Invalid URL");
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
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const { values } = parseArgs({
      options: { port: { type: "string", default: "4173" } },
    });
    const port = Number(values.port);
    if (!/^\d+$/.test(values.port) || !Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error("--port must be an integer between 1 and 65535.");
    }

    const server = createStudyServer();
    server.on("error", (error) => {
      console.error(`Unable to start the study site on port ${port}: ${error.message}`);
      process.exitCode = 1;
    });
    server.listen(port, "127.0.0.1", () => {
      console.log(`Study site: http://127.0.0.1:${port}`);
      console.log("Press Ctrl+C to stop.");
    });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
