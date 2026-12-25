# dimasbaguspm.dev

Personal site of **Dimas Bagus Prayogo Mukti** — services, projects, notes, and a downloadable ATS-friendly CV.

- **Astro 7** static build (no SSR), **Tailwind CSS 4**, self-hosted **Plus Jakarta Sans**, **Three.js** satellite/terrain scene (lazy, home hero only, static SVG + reduced-motion fallback)
- Content and offers live in [`src/data/site.ts`](src/data/site.ts) and Markdown posts in [`content/posts/`](content/posts/)
- **One container**: Node 24 serves the static files plus a tiny API for pre-moderated comments and Google-only admin login via **Better Auth**
- Storage: Node's built-in **SQLite** (`/data/app.db`); uploads run by a plain CLI
- SEO: static OG images, ATS-style `/cv` with build-time `cv.pdf`, RSS, sitemap, JSON-LD, security headers

## Local development

Requires Node 24 and pnpm 12 (`corepack pnpm@12.30.1`).

```sh
cp .env.example .env
pnpm install
pnpm dev              # http://localhost:4321
```

`pnpm build` builds the site, screenshots OG images (Chromium), prints `/cv` to `dist/cv.pdf`, and precompresses text assets. It needs Chromium: either Google Chrome installed locally or `pnpm exec playwright install chromium`.

```sh
pnpm check            # astro check
pnpm lint             # oxlint
pnpm test             # node:test (comments API, auth, CLI, static server)
pnpm format:check     # oxfmt
```

## Content

- `src/data/site.ts` — identity, services, differentiators, skills, experience, education, certifications, projects, reviews. Everything on the site (including `/cv` and the PDF) comes from this file.
- `content/posts/*.md` — notes with frontmatter (`title`, `description`, `pubDate`, `tags`). A build fails if frontmatter is invalid.
- `testimonials` is curated in `site.ts`; the Reviews section stays hidden while empty.

Post media is referenced by URL from Markdown (currently `s3-api.dimasbaguspm.dev`). If you move media, update the URLs in `content/posts/`.

## Run it (single container)

```sh
# build + run locally (one container, one command after the build)
docker build -t dimasbaguspm.dev:local .
docker run -d --name dimasbaguspm -p 4321:4321 -v dimasbaguspm-data:/data --env-file .env dimasbaguspm.dev:local

# or pull the published image
docker compose up -d
```

Health check: `GET /api/health`. Data (comments + auth) lives in the `/data` volume at `/data/app.db`.

### Environment

See [`.env.example`](.env.example). `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `ADMIN_EMAIL` enable `/admin`; without them the site runs normally but `/admin` is disabled. Google OAuth redirect URI:

```
https://dimasbaguspm.dev/api/auth/callback/google
```

Only `ADMIN_EMAIL` is allowed to create a session or use admin APIs (enforced in the auth hook and on every admin request).

### CLI

Run inside the running container against the same `/data` volume:

```sh
# docker compose
docker compose exec web node server/cli.mjs comments list --pending
docker compose exec web node server/cli.mjs comments approve <id>
docker compose exec web node server/cli.mjs comments delete <id>
docker compose exec web node server/cli.mjs backup
docker compose exec web node server/cli.mjs migrate

# or plain docker run (--name dimasbaguspm)
docker exec dimasbaguspm node server/cli.mjs comments list --pending
```

`backup` writes a consistent SQLite copy to `/data/backups/`. Schedule it (host cron or Dokploy) if comments matter to you.

Admin UI lives at `/admin` (noindex, disallowed in `robots.txt`): Google sign-in, pending/all comments, approve/delete. Comments are always stored pending and only shown after approval.

## Deploy

Push to `main` → GitHub Actions runs format, lint, type check, tests, build, PDF text check, then builds and pushes the image to GHCR and triggers Dokploy. Release publishes also tag the image with the release version.

Dokploy: one service from the image, mount a volume at `/data`, set env vars. Static cache headers are handled in `server/app.mjs` (`/_astro/*` immutable, HTML no-cache).
