import path from "node:path";
import { serve } from "@hono/node-server";
import { createApp } from "./app.mjs";
import { createAuth } from "./auth.mjs";
import { dbPathFromEnv, openDb } from "./db.mjs";

const port = Number(process.env.PORT || 4321);
const hostname = process.env.HOST || "0.0.0.0";
const distDir = process.env.DIST_DIR || path.resolve("dist");
const db = openDb(dbPathFromEnv(process.env));

let auth = null;
try {
  auth = await createAuth(db, process.env);
} catch (error) {
  console.error("admin auth disabled:", error instanceof Error ? error.message : error);
}

const app = createApp({
  db,
  auth,
  distDir,
  adminEmail: process.env.ADMIN_EMAIL || "",
});

const server = serve({ fetch: app.fetch, port, hostname }, (info) => {
  console.log(`dimasbaguspm.dev listening on http://${hostname}:${info.port}`);
  console.log(`admin auth: ${auth ? "enabled" : "disabled"}`);
});

let closing = false;
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.once(signal, () => {
    if (closing) return;
    closing = true;
    server.close(() => {
      try {
        db.close();
      } catch {
        // ignore close errors during shutdown
      }
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 5000).unref();
  });
}
