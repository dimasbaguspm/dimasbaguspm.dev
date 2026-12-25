// Post-build assets: static OG screenshots, /cv PDF, and precompressed text.
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { brotliCompressSync, constants as zlibConstants, gzipSync } from "node:zlib";
import { chromium } from "playwright";
import { startDistServer } from "./serve-dist.mjs";

const distDir = path.resolve("dist");

function findFiles(dir, predicate) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...findFiles(full, predicate));
    else if (predicate(full)) out.push(full);
  }
  return out;
}

function findChromium() {
  const candidates = [
    process.env.CHROMIUM_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  return candidates.find((candidate) => existsSync(candidate));
}

const server = await startDistServer(distDir);
const executablePath = findChromium();
const browser = await chromium.launch({
  executablePath,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  // 1. OG screenshots: every /og/... page at 1200x630.
  const ogDir = path.join(distDir, "og");
  const ogPages = existsSync(ogDir)
    ? findFiles(ogDir, (file) => file.endsWith(".html")).sort()
    : [];
  if (ogPages.length === 0) throw new Error("no OG pages found in dist/og");

  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  for (const file of ogPages) {
    const rel = path
      .relative(distDir, file)
      .replace(/\.html$/, "")
      .split(path.sep)
      .join("/");
    await page.goto(`${server.url}/${rel}`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const png = file.replace(/\.html$/, ".png");
    await page.screenshot({ path: png, type: "png" });
    if (statSync(png).size < 5000) throw new Error(`OG image looks empty: ${png}`);
    rmSync(file);
  }
  await context.close();

  // 2. /cv PDF from the same HTML/CSS used for the preview.
  const cvContext = await browser.newContext();
  const cvPage = await cvContext.newPage();
  await cvPage.goto(`${server.url}/cv`, { waitUntil: "load" });
  await cvPage.evaluate(() => document.fonts.ready);
  const pdfPath = path.join(distDir, "cv.pdf");
  await cvPage.pdf({ path: pdfPath, preferCSSPageSize: true, printBackground: true });
  const pdfSize = statSync(pdfPath).size;
  if (pdfSize < 15_000) throw new Error(`CV PDF looks empty (${pdfSize} bytes)`);
  await cvContext.close();

  console.log(`postbuild: ${ogPages.length} OG images, cv.pdf ${(pdfSize / 1024).toFixed(1)} KB`);
} finally {
  await browser.close();
  await server.close();
}

// 3. Precompress text assets for the nginx-free static server.
const compressible = new Set([".html", ".css", ".js", ".mjs", ".json", ".xml", ".txt", ".svg"]);
let compressed = 0;
for (const file of findFiles(distDir, (name) =>
  compressible.has(path.extname(name).toLowerCase()),
)) {
  const data = readFileSync(file);
  writeFileSync(
    `${file}.br`,
    brotliCompressSync(data, {
      params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 11 },
    }),
  );
  writeFileSync(`${file}.gz`, gzipSync(data, { level: 9 }));
  compressed += 1;
}
console.log(`postbuild: precompressed ${compressed} text files (br + gzip)`);
