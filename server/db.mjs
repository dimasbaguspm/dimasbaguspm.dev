import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export function dbPathFromEnv(env = process.env) {
  if (env.DB_PATH) return env.DB_PATH;
  const dataDir = env.DATA_DIR || path.resolve("data");
  return path.join(dataDir, "app.db");
}

export function openDb(dbPath) {
  if (dbPath !== ":memory:") {
    mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec(`CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_slug TEXT NOT NULL,
    name TEXT NOT NULL,
    body TEXT NOT NULL,
    approved INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );`);
  db.exec(
    "CREATE INDEX IF NOT EXISTS idx_comments_slug_approved ON comments(post_slug, approved, created_at);",
  );
  return db;
}
