import assert from "node:assert/strict";
import { once } from "node:events";
import { request } from "node:http";
import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";
import { createStudyServer } from "../server.mjs";

let server;
let port;

before(async () => {
  server = createStudyServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  port = server.address().port;
});

after(() => new Promise((resolve, reject) => {
  server.close((error) => error ? reject(error) : resolve());
}));

function get(path, method = "GET", targetPort = port, { headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const req = request({ hostname: "127.0.0.1", port: targetPort, path, method, headers }, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => resolve({
        status: res.statusCode,
        headers: res.headers,
        body: Buffer.concat(chunks).toString("utf8"),
      }));
      res.on("error", reject);
    });
    req.on("error", reject);
    req.end(body);
  });
}

test("serves the homepage and every local script/style it references", async () => {
  const page = await get("/");
  assert.equal(page.status, 200);
  assert.match(page.headers["content-type"], /^text\/html/);
  const assets = [...page.body.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(assets.length, 5);
  for (const asset of assets) {
    const res = await get(`/${asset}`);
    assert.equal(res.status, 200, asset);
    assert.ok(res.body.length > 0, asset);
    assert.match(res.headers["content-type"], asset.endsWith(".css") ? /^text\/css/ : /^text\/javascript/);
  }
});

test("supports HEAD, query strings and reading the bundled coding exercises", async () => {
  const head = await get("/index.html?check=1", "HEAD");
  assert.equal(head.status, 200);
  assert.equal(head.body, "");
  assert.ok(Number(head.headers["content-length"]) > 0);
  assert.equal(head.headers["cache-control"], "no-store");
  for (const path of [
    "/problems/p1-in-memory-db/README.md",
    "/problems/p2-llm-request-scheduler/solution.py",
  ]) {
    const res = await get(path);
    assert.equal(res.status, 200);
    assert.match(res.headers["content-type"], /^text\/plain/);
  }
});

test("rejects non-read operations and malformed URLs", async () => {
  const post = await get("/", "POST");
  assert.equal(post.status, 405);
  assert.equal(post.headers.allow, "GET, HEAD");
  assert.equal((await get("/assets/%ZZ")).status, 400);
});

test("does not serve private files, directories or traversal paths", async () => {
  for (const path of [
    "/missing.html",
    "/package.json",
    "/server.mjs",
    "/.git/config",
    "/assets/",
    "/assets/../../.git/config",
    "/assets/%2e%2e%2f.git%2fconfig",
    "/assets/%2e%2e%5c.git%5cconfig",
    "/assets/app.js::$DATA",
    "/assets/app.js%00",
    "/.local/progress.json",
  ]) {
    assert.equal((await get(path)).status, 404, path);
  }
});

test("saves progress to a file and reads it back", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "study-progress-test-"));
  const progressFile = join(dir, "nested", "progress.json");
  const progressServer = createStudyServer(undefined, { progressFile });
  t.after(async () => {
    await new Promise((resolve) => progressServer.close(resolve));
    await rm(dir, { recursive: true, force: true });
  });
  progressServer.listen(0, "127.0.0.1");
  await once(progressServer, "listening");
  const p = progressServer.address().port;
  const json = { "Content-Type": "application/json" };
  const put = (data, headers = json) => get("/api/progress", "PUT", p, { headers, body: JSON.stringify(data) });

  const empty = await get("/api/progress", "GET", p);
  assert.equal(empty.status, 200);
  assert.deepEqual(JSON.parse(empty.body), { updatedAt: null, progress: {} });

  const first = { updatedAt: "2026-12-05T00:00:00.000Z", progress: { plan: { known: { "术语": "2026-11-28T00:00:00Z" } } } };
  assert.equal((await put(first)).status, 200);
  assert.deepEqual(JSON.parse((await get("/api/progress", "GET", p)).body), first);
  assert.deepEqual(JSON.parse(await readFile(progressFile, "utf8")), first);

  const second = { updatedAt: "2026-12-06T00:00:00.000Z", progress: { plan: { completed: { c1: "x" } } } };
  assert.equal((await put(second)).status, 200);
  assert.deepEqual(JSON.parse(await readFile(progressFile, "utf8")), second);
  assert.deepEqual(JSON.parse(await readFile(`${progressFile}.bak`, "utf8")), first);

  for (const [data, headers, status] of [
    [{ progress: {} }, json, 400],
    [{ updatedAt: "not a date", progress: {} }, json, 400],
    [{ updatedAt: first.updatedAt, progress: [] }, json, 400],
    [second, { "Content-Type": "text/plain" }, 415],
    [second, { ...json, Origin: "http://evil.example" }, 403],
    [{ updatedAt: first.updatedAt, progress: { big: "x".repeat(1_000_001) } }, json, 413],
  ]) {
    assert.equal((await put(data, headers)).status, status, JSON.stringify(headers));
  }
  const invalid = await get("/api/progress", "PUT", p, { headers: json, body: "{" });
  assert.equal(invalid.status, 400);
  const post = await get("/api/progress", "POST", p);
  assert.equal(post.status, 405);
  assert.equal(post.headers.allow, "GET, HEAD, PUT");
  assert.deepEqual(JSON.parse(await readFile(progressFile, "utf8")), second);
});

test("does not follow a directory link outside the public root", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "study-server-test-"));
  const outside = await mkdtemp(join(tmpdir(), "study-outside-test-"));
  let isolatedServer;
  t.after(async () => {
    if (isolatedServer?.listening) {
      await new Promise((resolve) => isolatedServer.close(resolve));
    }
    await rm(join(root, "assets"), { recursive: true, force: true });
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  });
  await writeFile(join(outside, "private.txt"), "Not a public resource");
  await symlink(outside, join(root, "assets"), process.platform === "win32" ? "junction" : "dir");
  isolatedServer = createStudyServer(root);
  isolatedServer.listen(0, "127.0.0.1");
  await once(isolatedServer, "listening");
  const res = await get("/assets/private.txt", "GET", isolatedServer.address().port);
  assert.equal(res.status, 404);
  assert.ok(!res.body.includes("Not a public resource"));
});

test("rejects invalid ports and unknown CLI arguments", () => {
  const script = fileURLToPath(new URL("../server.mjs", import.meta.url));
  for (const args of [["--port", "0"], ["--port", "65536"], ["--port", "abc"], ["--unknown"]]) {
    const result = spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.ok(result.stderr.trim(), args.join(" "));
  }
});
