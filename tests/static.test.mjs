import assert from "node:assert/strict";
import { createServer, request } from "node:http";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import {
  createRequestHandler,
  detectLang,
  legacyRedirect,
  resolveStatic,
} from "../server/static.mjs";

let distDir;
let server;
let basePort;

before(async () => {
  distDir = mkdtempSync(path.join(tmpdir(), "site-dist-"));
  mkdirSync(path.join(distDir, "en", "posts"), { recursive: true });
  mkdirSync(path.join(distDir, "id", "posts"), { recursive: true });
  writeFileSync(path.join(distDir, "en", "index.html"), "<h1>Home EN</h1>");
  writeFileSync(path.join(distDir, "id", "index.html"), "<h1>Home ID</h1>");
  writeFileSync(path.join(distDir, "en", "services.html"), "<h1>Services EN</h1>");
  writeFileSync(path.join(distDir, "id", "services.html"), "<h1>Services ID</h1>");
  writeFileSync(path.join(distDir, "en", "posts", "test-post.html"), "<h1>Post EN</h1>");
  writeFileSync(path.join(distDir, "id", "posts", "test-post.html"), "<h1>Post ID</h1>");
  writeFileSync(path.join(distDir, "en", "404.html"), "<h1>Missing EN</h1>");
  writeFileSync(path.join(distDir, "id", "404.html"), "<h1>Missing ID</h1>");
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

test("detects language from device Accept-Language header", () => {
  assert.equal(detectLang("id-ID,id;q=0.9,en;q=0.8"), "id");
  assert.equal(detectLang("en-US,en;q=0.9"), "en");
  assert.equal(detectLang("fr-FR,id;q=0.7,en;q=0.5"), "id");
  assert.equal(detectLang(""), "en");
});

test("redirects unprefixed routes based on device language", async () => {
  const idHome = await req("/", { headers: { "accept-language": "id-ID,id;q=0.9,en;q=0.8" } });
  assert.equal(idHome.status, 302);
  assert.equal(idHome.headers.location, "/id");
  assert.equal(idHome.headers.vary, "Accept-Language");

  const enHome = await req("/?ref=wa", { headers: { "accept-language": "en-US,en;q=0.9" } });
  assert.equal(enHome.status, 302);
  assert.equal(enHome.headers.location, "/en?ref=wa");

  const idServices = await req("/services", { headers: { "accept-language": "id-ID" } });
  assert.equal(idServices.status, 302);
  assert.equal(idServices.headers.location, "/id/services");

  const enPost = await req("/posts/test-post", {
    headers: { "accept-language": "en-GB,en;q=0.9" },
  });
  assert.equal(enPost.status, 302);
  assert.equal(enPost.headers.location, "/en/posts/test-post");
});

test("redirects legacy service URLs permanently to deployment-care", async () => {
  assert.equal(legacyRedirect("/jaga", "id"), "/id/services/deployment-care");
  assert.equal(legacyRedirect("/services/deployment", "en"), "/en/services/deployment-care");
  assert.equal(legacyRedirect("/id/services/jaga-website", "id"), "/id/services/deployment-care");
  assert.equal(legacyRedirect("/en/services/deployment-care", "en"), null);

  const jaga = await req("/jaga", { headers: { "accept-language": "id-ID" } });
  assert.equal(jaga.status, 301);
  assert.equal(jaga.headers.location, "/id/services/deployment-care");

  const oldLocalized = await req("/en/services/deployment?ref=old");
  assert.equal(oldLocalized.status, 301);
  assert.equal(oldLocalized.headers.location, "/en/services/deployment-care?ref=old");

  const oldUnprefixed = await req("/services/jaga-website", {
    headers: { "accept-language": "id-ID" },
  });
  assert.equal(oldUnprefixed.status, 301);
  assert.equal(oldUnprefixed.headers.location, "/id/services/deployment-care");
});

test("serves localized pages with cleaned URLs and headers", async () => {
  const home = await req("/en");
  assert.equal(home.status, 200);
  assert.match(home.body, /Home EN/);
  assert.equal(home.headers["x-content-type-options"], "nosniff");
  assert.match(home.headers["content-security-policy"], /default-src 'self'/);
  assert.equal(home.headers["cache-control"], "no-cache");

  const idServices = await req("/id/services");
  assert.equal(idServices.status, 200);
  assert.match(idServices.body, /Services ID/);

  const enPost = await req("/en/posts/test-post");
  assert.equal(enPost.status, 200);
  assert.match(enPost.body, /Post EN/);

  assert.equal((await req("/api/health")).status, 404);
  assert.equal((await req("/", { method: "POST" })).status, 405);
});

test("localized 404 fallback by device language", async () => {
  const enMissing = await req("/nope", { headers: { "accept-language": "en-US" } });
  assert.equal(enMissing.status, 404);
  assert.match(enMissing.body, /Missing EN/);
  const idMissing = await req("/nope", { headers: { "accept-language": "id-ID" } });
  assert.equal(idMissing.status, 404);
  assert.match(idMissing.body, /Missing ID/);
  // /cv and static assets are not language-prefixed.
  assert.equal((await req("/cv", { headers: { "accept-language": "id-ID" } })).status, 404);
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
  const head = await req("/en", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(head.body, "");
});

after(() => new Promise((resolve) => server.close(resolve)));
