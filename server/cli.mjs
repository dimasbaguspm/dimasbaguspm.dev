import { mkdirSync } from "node:fs";
import path from "node:path";
import { backup } from "node:sqlite";
import { createAuth, isAuthConfigured } from "./auth.mjs";
import { dbPathFromEnv, openDb } from "./db.mjs";

const usage = `Usage: node server/cli.mjs <command>

Commands:
  comments list [--pending]     List all comments (or only pending)
  comments approve <id>         Approve a comment
  comments delete <id>          Delete a comment
  backup [destDir]              Copy the SQLite database (default: $DATA_DIR/backups)
  migrate                       Create/update comments and auth tables
`;

function fail(message, code = 1) {
  console.error(message);
  process.exit(code);
}

const args = process.argv.slice(2);
const [group, action, ...rest] = args;
if (!group || group === "--help" || group === "-h") {
  console.log(usage);
  process.exit(0);
}

const env = { ...process.env };
const dbPath = dbPathFromEnv(env);
const db = openDb(dbPath);

if (group === "migrate") {
  if (isAuthConfigured(env)) {
    await createAuth(db, env);
    console.log("migrated: comments + auth tables");
  } else {
    console.log(
      "migrated: comments table (auth not configured; set GOOGLE_CLIENT_ID etc. to migrate auth tables)",
    );
  }
  db.close();
  process.exit(0);
}

if (group === "backup") {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const destDir = path.resolve(
    rest[0] || path.join(env.DATA_DIR || path.resolve("data"), "backups"),
  );
  mkdirSync(destDir, { recursive: true });
  const dest = path.join(destDir, `app-${stamp}.db`);
  db.exec("PRAGMA wal_checkpoint(TRUNCATE);");
  await backup(db, dest);
  db.close();
  console.log(`backup written: ${dest}`);
  process.exit(0);
}

if (group === "comments") {
  if (action === "list") {
    const pendingOnly = rest.includes("--pending");
    const rows = pendingOnly
      ? db
          .prepare(
            "SELECT id, post_slug, name, body, approved, created_at FROM comments WHERE approved = 0 ORDER BY id",
          )
          .all()
      : db
          .prepare(
            "SELECT id, post_slug, name, body, approved, created_at FROM comments ORDER BY id",
          )
          .all();
    if (rows.length === 0) {
      console.log(pendingOnly ? "No pending comments." : "No comments.");
    } else {
      for (const row of rows) {
        const state = row.approved ? "approved" : "pending";
        console.log(`#${row.id} [${state}] ${row.post_slug} · ${row.name} · ${row.created_at}`);
        console.log(`  ${row.body.replace(/\s+/g, " ").slice(0, 200)}`);
      }
    }
    db.close();
    process.exit(0);
  }

  if (action === "approve" || action === "delete") {
    const id = rest[0];
    if (!/^\d+$/.test(id || "")) fail("comment id must be a number\n\n" + usage);
    const result =
      action === "approve"
        ? db.prepare("UPDATE comments SET approved = 1 WHERE id = ?").run(Number(id))
        : db.prepare("DELETE FROM comments WHERE id = ?").run(Number(id));
    if (result.changes === 0) fail(`comment #${id} not found`);
    db.close();
    console.log(`comment #${id} ${action === "approve" ? "approved" : "deleted"}`);
    process.exit(0);
  }

  fail(`unknown comments action: ${action || "(missing)"}\n\n${usage}`);
}

fail(`unknown command: ${group}\n\n${usage}`);
