import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { createApp } from "../server/app.mjs";
import { createAuth, isAuthConfigured } from "../server/auth.mjs";
import { openDb } from "../server/db.mjs";

const authEnv = {
  BETTER_AUTH_SECRET: "test-secret-0123456789abcdef0123456789abcdef",
  BETTER_AUTH_URL: "http://localhost:4321",
  GOOGLE_CLIENT_ID: "test-client-id",
  GOOGLE_CLIENT_SECRET: "test-client-secret",
  ADMIN_EMAIL: "owner@example.com",
};

test("auth migrates tables and starts Google OIDC", async () => {
  assert.equal(isAuthConfigured(authEnv), true);
  const db = openDb(":memory:");
  const auth = await createAuth(db, authEnv);
  assert.ok(auth);
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
    .all()
    .map((row) => row.name);
  for (const table of ["user", "session", "account", "verification", "comments"]) {
    assert.ok(tables.includes(table), `missing table ${table}`);
  }

  const app = createApp({ db, auth, adminEmail: authEnv.ADMIN_EMAIL });
  const me = await app.request("http://localhost/api/admin/me");
  assert.deepEqual(await me.json(), { configured: true, email: null });

  const res = await app.request("http://localhost/api/auth/sign-in/social", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "http://localhost:4321" },
    body: JSON.stringify({ provider: "google", callbackURL: "/admin" }),
  });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.match(data.url, /^https:\/\/accounts\.google\.com\//);
  assert.match(
    data.url,
    /redirect_uri=http%3A%2F%2Flocalhost%3A4321%2Fapi%2Fauth%2Fcallback%2Fgoogle/,
  );
});

test("only configured auth is enabled", async () => {
  assert.equal(isAuthConfigured({}), false);
  const db = openDb(":memory:");
  assert.equal(await createAuth(db, {}), null);
});

test("cli approves, deletes, lists, and backs up comments", () => {
  const dataDir = mkdtempSync(path.join(tmpdir(), "site-cli-"));
  const db = openDb(path.join(dataDir, "app.db"));
  db.prepare("INSERT INTO comments (post_slug, name, body) VALUES (?, ?, ?)").run(
    "hello-world",
    "Rani",
    "Pending one",
  );
  db.prepare("INSERT INTO comments (post_slug, name, body) VALUES (?, ?, ?)").run(
    "hello-world",
    "Budi",
    "Approved one",
  );
  db.prepare("UPDATE comments SET approved = 1 WHERE name = 'Budi'").run();
  db.close();

  const run = (...args) =>
    execFileSync(process.execPath, ["server/cli.mjs", ...args], {
      env: { ...process.env, DATA_DIR: dataDir },
      encoding: "utf8",
    });

  assert.match(run("comments", "list", "--pending"), /#1 \[pending\] hello-world · Rani/);
  assert.doesNotMatch(run("comments", "list", "--pending"), /Budi/);
  assert.match(run("comments", "list"), /Budi/);
  assert.match(run("comments", "approve", "1"), /approved/);
  const check = openDb(path.join(dataDir, "app.db"));
  assert.equal(check.prepare("SELECT approved FROM comments WHERE id = 1").get().approved, 1);
  check.close();
  assert.match(run("comments", "delete", "2"), /deleted/);
  const after = openDb(path.join(dataDir, "app.db"));
  assert.equal(after.prepare("SELECT COUNT(*) AS n FROM comments").get().n, 1);
  after.close();
  const backupOut = run("backup");
  const match = backupOut.match(/backup written: (.+\.db)/);
  assert.ok(match && existsSync(match[1].trim()));
});
