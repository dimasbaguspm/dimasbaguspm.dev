import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { request } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { before, test } from "node:test";
import { createRequestHandler, resolveStatic } from "../server/static.mjs";

let distDir;
let server;
let basePort;

before(async () => {
  distDir = mkdtempSync(path.join(tmpdir(), "site-dist-"));
  mkdirSync(path.join(distDir, "posts"), { recursive: true });
  writeFileSync(path.join(distDir, "index.html"), "<h1>Home</h1>");
  writeFileSync(path.join(distDir, "404.html"), "<h1>Missing</h1>");
  writeFileSync(path.join(distDir, "posts", "test-post.html"), "<h1>Post</h1>");
  writeFileSync(path.join(distDir, "styles.css"), "body{}");
  writeFileSync(path.join(distDir, "styles.css.br"), "BR-DATA");
  writeFileSync(path.join(distDir, "styles.css.gz"), "GZ-DATA");
  server = createServer(createRequestHandler(distDir));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  basePort = server.address().port;
});

const req = (urlPath, { method = "GET", headers = {} } = {}) =>
  new Promise((resolve, reject) => {
    const r = request(
      { host: "127.0.0.1", port: basePort, path: urlPath, method, headers },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () =>
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks).toString(),
          }),
        );
      },
    );
    r.on("error", reject);
    r.end();
  });

test("cleans URLs, 404 fallback, and static headers", async () => {
  const home = await req("/");
  assert.equal(home.status, 200);
  assert.match(home.body, /Home/);
  assert.equal(home.headers["x-content-type-options"], "nosniff");
  assert.match(home.headers["content-security-policy"], /default-src 'self'/);
  assert.equal(home.headers["cache-control"], "no-cache");

  const post = await req("/posts/test-post");
  assert.equal(post.status, 200);
  assert.match(post.body, /Post/);

  const missing = await req("/nope");
  assert.equal(missing.status, 404);
  assert.match(missing.body, /Missing/);
  assert.equal(missing.headers["cache-control"], "no-cache");

  assert.equal((await req("/api/health")).status, 404);
  assert.equal((await req("/", { method: "POST" })).status, 405);
});

test("path traversal and precompressed sidecar requests are blocked", async () => {
  assert.equal((await req("/%2e%2e%2fpackage.json")).status, 404);
  assert.equal((await req("/styles.css.br")).status, 404);
  assert.equal(resolveStatic(distDir, "/../secret"), null);
});

test("serves precompressed br/gzip and plain fallbacks", async () => {
  const br = await req("/styles.css", { headers: { "accept-encoding": "gzip, br" } });
  assert.equal(br.headers["content-encoding"], "br");
  assert.equal(br.headers.vary, "Accept-Encoding");
  assert.equal(br.body, "BR-DATA");
  const gz = await req("/styles.css", { headers: { "accept-encoding": "gzip" } });
  assert.equal(gz.headers["content-encoding"], "gzip");
  assert.equal(gz.body, "GZ-DATA");
  const plain = await req("/styles.css");
  assert.equal(plain.headers["content-encoding"], undefined);
  assert.equal(plain.body, "body{}");
  const head = await req("/", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(head.body, "");
});

import { after } from "node:test";
after(() => new Promise((resolve) => server.close(resolve)));
