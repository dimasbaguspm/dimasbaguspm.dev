// Tiny static file server used by postbuild (OG screenshots + CV PDF) and tests.
import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { resolveStatic } from "../server/static.mjs";

export function startDistServer(distDir, port = 0) {
  const root = path.resolve(distDir);
  const server = createServer((req, res) => {
    const urlPath = new URL(req.url || "/", "http://localhost").pathname;
    const file = resolveStatic(root, urlPath) || resolveStatic(root, "/404.html");
    if (!file) {
      res.writeHead(404).end("Not found");
      return;
    }
    const ext = path.extname(file).toLowerCase();
    const types = {
      ".html": "text/html; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".js": "text/javascript; charset=utf-8",
      ".svg": "image/svg+xml",
      ".png": "image/png",
      ".xml": "application/xml; charset=utf-8",
      ".txt": "text/plain; charset=utf-8",
      ".woff2": "font/woff2",
    };
    res.writeHead(file.endsWith("404.html") ? 404 : 200, {
      "Content-Type": types[ext] || "application/octet-stream",
      "Content-Length": String(statSync(file).size),
    });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => {
    server.listen(port, "127.0.0.1", () => {
      const address = server.address();
      const actualPort = typeof address === "object" && address ? address.port : port;
      resolve({
        port: actualPort,
        url: `http://127.0.0.1:${actualPort}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}
