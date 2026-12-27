# syntax=docker/dockerfile:1

# Build the static site + OG images + CV PDF (Chromium stays in this stage).
FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV CI=true
RUN npm install -g pnpm@12.30.1
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
RUN pnpm exec playwright install --with-deps chromium
COPY . .
RUN pnpm build

# Runtime: Node stdlib static server only - no dependencies, no volume, no env.
FROM node:24-alpine
WORKDIR /app
COPY server ./server
COPY --from=build /app/dist ./dist
USER node
EXPOSE 4321
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:4321/ >/dev/null || exit 1
CMD ["node", "server/index.mjs"]
