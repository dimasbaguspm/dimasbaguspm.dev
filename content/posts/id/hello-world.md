---
title: "Halo dunia: awal mula dimasbaguspm.dev"
description: "Kenapa situs ini dibangun pakai Astro: simpel, ramah SEO, dan catatannya cukup ditulis di Markdown lalu di-push ke git."
pubDate: 2026-08-24
tags: ["meta", "astro", "seo"]
---

Ini catatan pertama di situs ini. Situsnya dibangun pakai **Astro** dalam mode statis: halaman publik berupa HTML biasa yang ramah SEO, catatan ditulis dalam Markdown di `content/posts/`, lalu di-push lewat git. Nggak ada dashboard admin, nggak ada database.

```ts
// satu catatan cuma Markdown + frontmatter, gampang dilacak dan dibawa
export const prerender = false;
```

Gaya tampilannya pakai Tailwind v4, jadi nggak perlu konfigurasi CSS yang ribet.

Simpel aja, biar gampang dirawat.
