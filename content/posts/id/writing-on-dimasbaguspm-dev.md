---
title: "Nulis di dimasbaguspm.dev: cara catatan tayang"
description: "Lihat singkat gimana situs ini nampilin catatan Markdown dan cara nulis catatan yang langsung rapi saat tayang."
pubDate: 2026-08-29
tags: ["meta", "writing", "astro"]
---

Situs ini dibangun pakai **Astro** mode statis. Catatan disimpan sebagai file Markdown di `content/posts/`. Jadi nulis catatan cukup edit file lalu commit: nggak perlu buka panel admin, nggak perlu ngurus database.

```ts
// satu catatan cuma Markdown + frontmatter, gampang dibawa ke mana aja
export const prerender = false;
```

## Bentuk satu catatan

Setiap file diawali frontmatter. Tiga kolom yang paling penting:

- `title` jadi judul H1
- `description` jadi teks buat SEO dan preview saat dibagikan
- `pubDate` buat urutan, yang terbaru di atas

Tag muncul sebagai `#tag` kecil di bawah judul. Usahain pendek dan huruf kecil semua.

## Tampilan yang sudah diurus

`code` di dalam teks dapat gaya pill abu-abu. Blok kode dapat tema gelap GitHub:

```bash
pnpm build   # jalanin kalau mau cek hasilnya di lokal
```

Link dikasih garis bawah warna aksen. Kutipan dapat garis kiri. Tabel bisa digeser di HP. Warna aksennya hijau kalem.

## Aturan yang bikin aman

Tag SEO dibikin otomatis dari frontmatter. Tulis `description` yang beneran jelas, dan kamu nggak perlu nyentuh meta tag manual.

Simpel aja, biar nggak ribet.
