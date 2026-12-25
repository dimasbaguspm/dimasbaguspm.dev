// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Fully static: pages are pre-rendered HTML; the tiny Node server only adds
// comments, admin auth, and static serving.
export default defineConfig({
  site: "https://dimasbaguspm.dev",
  trailingSlash: "never",
  build: { format: "file" },
  vite: { plugins: [tailwindcss()] },
  markdown: {
    shikiConfig: { theme: "github-dark", wrap: false },
  },
});
