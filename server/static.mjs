import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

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

const COMPRESSIBLE = new Set([".html", ".css", ".js", ".mjs", ".json", ".xml", ".txt", ".svg"]);

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://s3-api.dimasbaguspm.dev; media-src 'self' https://s3-api.dimasbaguspm.dev; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};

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
  if (segments.some((segment) => segment.startsWith(".") || segment === "..")) return null;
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

function cacheHeader(urlPath, file, status) {
  if (status !== 200) return "no-cache";
  if (urlPath.startsWith("/_astro/")) return "public, max-age=31536000, immutable";
  if (file.endsWith(".html")) return "no-cache";
  if (urlPath === "/cv.pdf") return "public, max-age=3600";
  if (urlPath.startsWith("/og/")) return "public, max-age=86400";
  if (urlPath === "/rss.xml" || urlPath === "/sitemap.xml") return "public, max-age=3600";
  if (urlPath === "/favicon.svg" || urlPath === "/robots.txt") return "public, max-age=86400";
  return "public, max-age=3600";
}

export function createRequestHandler(distDir = path.resolve("dist")) {
  const root = path.resolve(distDir);
  return (req, res) => {
    const method = req.method || "GET";
    if (method !== "GET" && method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD", ...SECURITY_HEADERS });
      res.end("Method not allowed");
      return;
    }
    const urlPath = new URL(req.url || "/", "http://localhost").pathname;
    let file = resolveStatic(root, urlPath);
    let status = 200;
    if (!file) {
      const notFound = resolveStatic(root, "/404.html");
      if (!notFound) {
        res.writeHead(404, SECURITY_HEADERS);
        res.end("Not found");
        return;
      }
      file = notFound;
      status = 404;
    }
    const ext = path.extname(file).toLowerCase();
    const headers = {
      ...SECURITY_HEADERS,
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": cacheHeader(urlPath, file, status),
    };
    let bodyFile = file;
    if (COMPRESSIBLE.has(ext)) {
      const accept = req.headers["accept-encoding"] || "";
      if (/\bbr\b/.test(accept) && existsSync(`${file}.br`)) {
        bodyFile = `${file}.br`;
        headers["Content-Encoding"] = "br";
      } else if (/\bgzip\b/.test(accept) && existsSync(`${file}.gz`)) {
        bodyFile = `${file}.gz`;
        headers["Content-Encoding"] = "gzip";
      }
      headers.Vary = "Accept-Encoding";
    }
    headers["Content-Length"] = String(statSync(bodyFile).size);
    res.writeHead(status, headers);
    if (method === "HEAD") {
      res.end();
      return;
    }
    res.end(readFileSync(bodyFile));
  };
}
