import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { before, test } from "node:test";
import { createApp } from "../server/app.mjs";
import { openDb } from "../server/db.mjs";

let distDir;
let db;
let clock = 1_000_000_000;
let app;

before(() => {
  distDir = mkdtempSync(path.join(tmpdir(), "site-dist-"));
  mkdirSync(path.join(distDir, "posts"), { recursive: true });
  writeFileSync(path.join(distDir, "index.html"), "<h1>Home</h1>");
  writeFileSync(path.join(distDir, "404.html"), "<h1>Missing</h1>");
  writeFileSync(path.join(distDir, "posts", "test-post.html"), "<h1>Post</h1>");
  writeFileSync(path.join(distDir, "styles.css"), "body{}");
  writeFileSync(path.join(distDir, "styles.css.br"), "BR-DATA");
  writeFileSync(path.join(distDir, "styles.css.gz"), "GZ-DATA");
  db = openDb(":memory:");
  app = createApp({
    db,
    distDir,
    now: () => clock,
    rateLimit: { windowMs: 60_000, max: 2 },
  });
});

const jsonPost = (body, headers = {}) =>
  app.request("http://localhost/api/comments", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });

const valid = (overrides = {}) => ({
  postSlug: "test-post",
  name: "Rani",
  body: "Great write-up, thanks!",
  website: "",
  startedAt: clock - 3000,
  ...overrides,
});

test("comment is stored pending and not publicly visible", async () => {
  const res = await jsonPost(valid());
  assert.equal(res.status, 201);
  const list = await app.request("http://localhost/api/comments?slug=test-post");
  assert.equal(list.status, 200);
  assert.deepEqual(await list.json(), { comments: [] });
  const row = db.prepare("SELECT approved FROM comments WHERE name = 'Rani'").get();
  assert.equal(row.approved, 0);
});

test("approved comments are returned with no internal fields", async () => {
  db.prepare("UPDATE comments SET approved = 1 WHERE name = 'Rani'").run();
  const res = await app.request("http://localhost/api/comments?slug=test-post");
  const data = await res.json();
  assert.equal(data.comments.length, 1);
  assert.deepEqual(Object.keys(data.comments[0]).sort(), ["body", "created_at", "id", "name"]);
});

test("honeypot silently drops spam", async () => {
  const before = db.prepare("SELECT COUNT(*) AS n FROM comments").get().n;
  const res = await jsonPost(valid({ website: "http://spam.example", name: "Bot" }));
  assert.equal(res.status, 201);
  const after = db.prepare("SELECT COUNT(*) AS n FROM comments").get().n;
  assert.equal(after, before);
});

test("validation rejects fast, invalid, and oversized submissions", async () => {
  assert.equal((await jsonPost(valid({ startedAt: clock - 100 }))).status, 400);
  assert.equal((await jsonPost(valid({ postSlug: "unknown-post" }))).status, 400);
  assert.equal((await jsonPost(valid({ postSlug: "../etc" }))).status, 400);
  assert.equal((await jsonPost(valid({ name: "" }))).status, 400);
  assert.equal((await jsonPost(valid({ name: "x".repeat(61) }))).status, 400);
  assert.equal((await jsonPost(valid({ body: "x" }))).status, 400);
  assert.equal((await jsonPost(valid({ body: "x".repeat(2001) }))).status, 400);
  const badSlug = await app.request("http://localhost/api/comments?slug=nope!");
  assert.equal(badSlug.status, 400);
});

test("rate limit blocks a burst from one IP and recovers later", async () => {
  clock += 60_000;
  assert.equal((await jsonPost(valid(), { "x-forwarded-for": "1.2.3.4" })).status, 201);
  clock += 1000;
  assert.equal((await jsonPost(valid(), { "x-forwarded-for": "1.2.3.4" })).status, 201);
  clock += 1000;
  assert.equal((await jsonPost(valid(), { "x-forwarded-for": "1.2.3.4" })).status, 429);
  assert.equal((await jsonPost(valid(), { "x-forwarded-for": "5.6.7.8" })).status, 201);
  clock += 61_000;
  assert.equal((await jsonPost(valid(), { "x-forwarded-for": "1.2.3.4" })).status, 201);
});

test("admin routes are closed without auth", async () => {
  const me = await app.request("http://localhost/api/admin/me");
  assert.deepEqual(await me.json(), { configured: false, email: null });
  const list = await app.request("http://localhost/api/admin/comments");
  assert.equal(list.status, 503);
  const approve = await app.request("http://localhost/api/admin/comments/1/approve", {
    method: "POST",
  });
  assert.equal(approve.status, 503);
});

test("static serving, clean URLs, 404s, and traversal safety", async () => {
  const home = await app.request("http://localhost/");
  assert.equal(home.status, 200);
  assert.match(await home.text(), /Home/);
  const post = await app.request("http://localhost/posts/test-post");
  assert.equal(post.status, 200);
  assert.match(await post.text(), /Post/);
  const missing = await app.request("http://localhost/nope");
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /Missing/);
  assert.equal(missing.headers.get("x-content-type-options"), "nosniff");
  assert.match(missing.headers.get("content-security-policy") || "", /default-src 'self'/);
  const traversal = await app.request("http://localhost/%2e%2e%2fpackage.json");
  assert.equal(traversal.status, 404);
  const sidecar = await app.request("http://localhost/styles.css.br");
  assert.equal(sidecar.status, 404);
  const compressed = await app.request("http://localhost/styles.css", {
    headers: { "accept-encoding": "gzip, br" },
  });
  assert.equal(compressed.status, 200);
  assert.equal(compressed.headers.get("content-encoding"), "br");
  assert.equal(await compressed.text(), "BR-DATA");
  assert.equal(compressed.headers.get("vary"), "Accept-Encoding");
  const gzipped = await app.request("http://localhost/styles.css", {
    headers: { "accept-encoding": "gzip" },
  });
  assert.equal(gzipped.headers.get("content-encoding"), "gzip");
  assert.equal(await gzipped.text(), "GZ-DATA");
  const plain = await app.request("http://localhost/styles.css");
  assert.equal(plain.headers.get("content-encoding"), null);
  assert.equal(await plain.text(), "body{}");
  const head = await app.request("http://localhost/", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");

  const auth = await app.request("http://localhost/api/auth/get-session");
  assert.equal(auth.status, 503);
  const health = await app.request("http://localhost/api/health");
  assert.deepEqual(await health.json(), { ok: true });
});
