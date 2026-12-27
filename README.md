# dimasbaguspm.dev

Personal site of **Dimas Bagus Prayogo Mukti** - services, projects, notes, and a downloadable CV. Fully static, no runtime API or database.

- **Astro 7** static build, **Tailwind CSS 4**, self-hosted **Plus Jakarta Sans**, lazy Three.js terrain scene (home hero only, static SVG + reduced-motion fallback)
- Bilingual (`en` / `id`) with automatic device language detection (`Accept-Language`) and no manual language switcher
- Content lives in [`src/data/site.ts`](src/data/site.ts) (English), [`src/data/site.id.ts`](src/data/site.id.ts) (Indonesian), and Markdown posts in `content/posts/en/` + `content/posts/id/`
- **One container**: Node 24 serves the static files (stdlib only, no runtime dependencies)
- SEO: static OG images, ATS-style `/cv` with build-time `cv.pdf`, RSS, sitemap, JSON-LD, security headers

## Local development

Requires Node 24 and pnpm 12 (`corepack pnpm@12.30.1`).

```sh
pnpm install
pnpm dev              # http://localhost:4321
```

`pnpm build` builds the site, screenshots OG images (Chromium), prints `/cv` to `dist/cv.pdf`, and precompresses text assets. It needs Chromium: either Google Chrome installed locally or `pnpm exec playwright install chromium`.

```sh
pnpm check            # astro check
pnpm lint             # oxlint
pnpm test             # node:test (static server)
pnpm format:check     # oxfmt
```

## Content

- `src/data/site.ts` - identity, services, differentiators, skills, experience, education, certifications, projects, reviews. Everything on the site (including `/cv` and the PDF) comes from this file.
- `content/posts/*.md` - notes with frontmatter (`title`, `description`, `pubDate`, `tags`). A build fails if frontmatter is invalid.
- `testimonials` is curated in `site.ts`; the Reviews section stays hidden while empty.

Post media is referenced by URL from Markdown (currently `s3-api.dimasbaguspm.dev`). If you move media, update the URLs in `content/posts/`.

Edit content, commit, push to `main`. English and Indonesian pages are built under `/en` and `/id`; the Node server redirects unprefixed paths like `/` or `/services` based on the device `Accept-Language` header.

## Run it (single container)

```sh
# build + run locally
docker build -t dimasbaguspm.dev:local .
docker run -d --name dimasbaguspm -p 4321:4321 dimasbaguspm.dev:local

# or pull the published image
docker compose up -d
```

Health check: `GET /` (200). Cache headers are handled in `server/static.mjs` (`/_astro/*` immutable, HTML no-cache). No env vars or volumes required.

## Deploy

Push to `main` -> GitHub Actions runs format, lint, type check, tests, build, PDF text check, then builds and pushes the image to GHCR. Releases also tag the image with the release version.

Dokploy runs the image as one service (port `4321`, no volume, no env). A Dokploy cron job every 10 minutes redeploys the latest `:latest` image so content pushed to git goes live automatically.

- The site is fully static: no admin, no comments, no SQLite, no API.
- Reviews/testimonials remain curated in `src/data/site.ts`.
