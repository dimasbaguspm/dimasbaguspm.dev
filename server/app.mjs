import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { Hono } from "hono";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
};

const COMMENT_SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/;
const COMPRESSIBLE = new Set([".html", ".css", ".js", ".mjs", ".json", ".xml", ".txt", ".svg"]);

export function resolveStatic(distDir, urlPath) {
  if (!urlPath.startsWith("/")) return null;
  if (/\.(br|gz)$/.test(urlPath)) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  if (decoded.includes("\0") || decoded.includes("\\")) return null;
  const segments = decoded.split("/").filter(Boolean);
  if (segments.some((segment) => segment.startsWith(".") || segment === "..")) {
    return null;
  }
  const rel = segments.join("/");
  const candidates = rel === "" ? ["index.html"] : [rel, `${rel}.html`, `${rel}/index.html`];
  const root = path.resolve(distDir);
  for (const candidate of candidates) {
    const resolved = path.resolve(root, candidate);
    if (!resolved.startsWith(root + path.sep)) continue;
    try {
      if (statSync(resolved).isFile()) return resolved;
    } catch {
      // try next candidate
    }
  }
  return null;
}

function cacheHeader(urlPath, file) {
  if (urlPath.startsWith("/_astro/")) return "public, max-age=31536000, immutable";
  if (file.endsWith(".html")) return "no-cache";
  if (urlPath === "/cv.pdf") return "public, max-age=3600";
  if (urlPath.startsWith("/og/")) return "public, max-age=86400";
  if (urlPath === "/rss.xml" || urlPath === "/sitemap.xml") return "public, max-age=3600";
  if (urlPath === "/favicon.svg" || urlPath === "/robots.txt") return "public, max-age=86400";
  return "public, max-age=3600";
}

export function createApp({
  db,
  auth = null,
  distDir = path.resolve("dist"),
  adminEmail = process.env.ADMIN_EMAIL || "",
  now = () => Date.now(),
  rateLimit = { windowMs: 10 * 60 * 1000, max: 5 },
} = {}) {
  if (!db) throw new Error("createApp requires a db");
  const app = new Hono();
  const attempts = new Map();

  app.use("*", async (c, next) => {
    await next();
    c.header("X-Content-Type-Options", "nosniff");
    c.header("X-Frame-Options", "DENY");
    c.header("Referrer-Policy", "strict-origin-when-cross-origin");
    c.header("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    c.header("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    c.header(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://s3-api.dimasbaguspm.dev; media-src 'self' https://s3-api.dimasbaguspm.dev; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
    );
  });

  app.get("/api/health", (c) => c.json({ ok: true }));

  // --- Comments API ---
  app.get("/api/comments", (c) => {
    const slug = c.req.query("slug") || "";
    if (!COMMENT_SLUG_RE.test(slug)) {
      return c.json({ error: "Invalid post." }, 400);
    }
    const rows = db
      .prepare(
        "SELECT id, name, body, created_at FROM comments WHERE post_slug = ? AND approved = 1 ORDER BY created_at ASC, id ASC",
      )
      .all(slug);
    return c.json({ comments: rows.map((row) => ({ ...row })) });
  });

  app.post("/api/comments", async (c) => {
    let payload;
    try {
      payload = await c.req.json();
    } catch {
      return c.json({ error: "Invalid request." }, 400);
    }

    const okBody = { ok: true, message: "Thanks! Your comment is waiting for review." };

    // Honeypot: silently accept so bots do not learn anything.
    if (typeof payload.website === "string" && payload.website.trim() !== "") {
      return c.json(okBody, 201);
    }

    const startedAt = Number(payload.startedAt);
    const elapsed = now() - startedAt;
    if (!Number.isFinite(startedAt) || elapsed < 1500 || elapsed > 24 * 60 * 60 * 1000) {
      return c.json(
        { error: "Form expired or submitted too quickly. Please reload and try again." },
        400,
      );
    }

    const slug = typeof payload.postSlug === "string" ? payload.postSlug.trim() : "";
    if (!COMMENT_SLUG_RE.test(slug) || !existsSync(path.join(distDir, "posts", `${slug}.html`))) {
      return c.json({ error: "Unknown post." }, 400);
    }

    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    const body = typeof payload.body === "string" ? payload.body.trim() : "";
    if (name.length < 1 || name.length > 60) {
      return c.json({ error: "Name must be 1–60 characters." }, 400);
    }
    if (body.length < 2 || body.length > 2000) {
      return c.json({ error: "Comment must be 2–2000 characters." }, 400);
    }

    const ip =
      c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ||
      c.req.header("x-real-ip") ||
      "unknown";
    const cutoff = now() - rateLimit.windowMs;
    const recent = (attempts.get(ip) || []).filter((time) => time > cutoff);
    if (recent.length >= rateLimit.max) {
      return c.json({ error: "Too many comments. Please try again later." }, 429);
    }
    recent.push(now());
    attempts.set(ip, recent);
    if (attempts.size > 5000) {
      for (const [key, times] of attempts) {
        if (!times.some((time) => time > cutoff)) attempts.delete(key);
      }
    }

    db.prepare("INSERT INTO comments (post_slug, name, body, approved) VALUES (?, ?, ?, 0)").run(
      slug,
      name,
      body,
    );
    return c.json(okBody, 201);
  });

  // --- Auth (Better Auth handles /api/auth/*) ---
  app.on(["GET", "POST"], "/api/auth/*", (c) => {
    if (!auth) return c.json({ error: "Admin auth is not configured." }, 503);
    return auth.handler(c.req.raw);
  });

  const isAdminEmail = (email) =>
    Boolean(adminEmail) && String(email || "").toLowerCase() === adminEmail.toLowerCase();

  const requireAdmin = async (c) => {
    if (!auth) return { error: c.json({ error: "Admin auth is not configured." }, 503) };
    let session = null;
    try {
      session = await auth.api.getSession({ headers: c.req.raw.headers });
    } catch {
      session = null;
    }
    if (!session?.user || !isAdminEmail(session.user.email)) {
      return { error: c.json({ error: "Unauthorized." }, 401) };
    }
    return { session };
  };

  app.get("/api/admin/me", async (c) => {
    if (!auth) return c.json({ configured: false, email: null });
    try {
      const session = await auth.api.getSession({ headers: c.req.raw.headers });
      if (session?.user && isAdminEmail(session.user.email)) {
        return c.json({ configured: true, email: session.user.email });
      }
    } catch {
      // ignore and report signed out
    }
    return c.json({ configured: true, email: null });
  });

  app.get("/api/admin/comments", async (c) => {
    const guard = await requireAdmin(c);
    if (guard.error) return guard.error;
    const status = c.req.query("status") === "all" ? "all" : "pending";
    const rows =
      status === "all"
        ? db
            .prepare(
              "SELECT id, post_slug, name, body, approved, created_at FROM comments ORDER BY created_at DESC, id DESC",
            )
            .all()
        : db
            .prepare(
              "SELECT id, post_slug, name, body, approved, created_at FROM comments WHERE approved = 0 ORDER BY created_at ASC, id ASC",
            )
            .all();
    return c.json({ comments: rows.map((row) => ({ ...row })) });
  });

  const commentId = (value) => (/^\d+$/.test(value) ? Number(value) : null);

  app.post("/api/admin/comments/:id/approve", async (c) => {
    const guard = await requireAdmin(c);
    if (guard.error) return guard.error;
    const id = commentId(c.req.param("id"));
    if (id === null) return c.json({ error: "Invalid id." }, 400);
    const result = db.prepare("UPDATE comments SET approved = 1 WHERE id = ?").run(id);
    if (result.changes === 0) return c.json({ error: "Not found." }, 404);
    return c.json({ ok: true });
  });

  app.post("/api/admin/comments/:id/delete", async (c) => {
    const guard = await requireAdmin(c);
    if (guard.error) return guard.error;
    const id = commentId(c.req.param("id"));
    if (id === null) return c.json({ error: "Invalid id." }, 400);
    const result = db.prepare("DELETE FROM comments WHERE id = ?").run(id);
    if (result.changes === 0) return c.json({ error: "Not found." }, 404);
    return c.json({ ok: true });
  });

  // --- Static files (prerendered site) ---
  app.on(["GET", "HEAD"], "*", (c) => {
    const urlPath = c.req.path;
    let file = resolveStatic(distDir, urlPath);
    let status = 200;

    if (!file) {
      const notFound = resolveStatic(distDir, "/404.html");
      if (!notFound) return c.text("Not found", 404);
      file = notFound;
      status = 404;
    }

    const ext = path.extname(file).toLowerCase();
    const headers = new Headers({
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": cacheHeader(urlPath, file),
    });

    let bodyFile = file;
    if (COMPRESSIBLE.has(ext)) {
      const accept = c.req.header("accept-encoding") || "";
      if (/\bbr\b/.test(accept) && existsSync(`${file}.br`)) {
        bodyFile = `${file}.br`;
        headers.set("Content-Encoding", "br");
      } else if (/\bgzip\b/.test(accept) && existsSync(`${file}.gz`)) {
        bodyFile = `${file}.gz`;
        headers.set("Content-Encoding", "gzip");
      }
      headers.set("Vary", "Accept-Encoding");
    }

    headers.set("Content-Length", String(statSync(bodyFile).size));
    const body = c.req.method === "HEAD" ? null : readFileSync(bodyFile);
    return new Response(body, { status, headers });
  });

  return app;
}
