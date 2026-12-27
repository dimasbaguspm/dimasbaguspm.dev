import { createServer } from "node:http";
import path from "node:path";
import { createRequestHandler } from "./static.mjs";

const port = Number(process.env.PORT || 4321);
const hostname = process.env.HOST || "0.0.0.0";
const distDir = process.env.DIST_DIR || path.resolve("dist");

const server = createServer(createRequestHandler(distDir));
server.listen(port, hostname, () => {
  console.log(`dimasbaguspm.dev listening on http://${hostname}:${port}`);
});

let closing = false;
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.once(signal, () => {
    if (closing) return;
    closing = true;
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 5000).unref();
  });
}
