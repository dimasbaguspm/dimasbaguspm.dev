import type { APIRoute } from "astro";
import { getContent, LANGS, type Lang } from "../data/site";
import { getSortedPosts, postPath, postTagPath } from "../lib/posts";

const xmlEscape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const origin = "https://dimasbaguspm.dev";

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const entries = new Map<string, { lastmod: string; priority: string }>();
  const add = (path: string, lastmod = today, priority = "0.7") => {
    entries.set(path, { lastmod, priority });
  };

  for (const lang of LANGS as Lang[]) {
    const content = getContent(lang);
    const base = `${origin}/${lang}`;
    const posts = await getSortedPosts(lang);
    const tags = [...new Set(posts.flatMap((post) => post.data.tags))];
    add(base, today, "1.0");
    add(`${base}/services`, today, "0.9");
    add(`${base}/projects`, today, "0.8");
    add(`${base}/posts`, posts[0]?.data.pubDate.toISOString().slice(0, 10) ?? today, "0.8");
    for (const service of content.services) add(`${base}/services/${service.slug}`, today, "0.8");
    for (const project of content.projects) add(`${base}/projects/${project.slug}`, today, "0.6");
    for (const post of posts) {
      add(`${origin}${postPath(lang, post)}`, post.data.pubDate.toISOString().slice(0, 10), "0.7");
    }
    for (const tag of tags) add(`${origin}${postTagPath(lang, tag)}`, today, "0.4");
  }

  const urls = [...entries.entries()].map(([loc, meta]) => {
    const path = loc.replace(origin, "");
    const bare = path.replace(/^\/(en|id)/, "");
    const enUrl = `${origin}/en${bare}`;
    const idUrl = `${origin}/id${bare}`;
    return [
      "  <url>",
      `    <loc>${xmlEscape(loc)}</loc>`,
      `    <lastmod>${meta.lastmod}</lastmod>`,
      "    <changefreq>monthly</changefreq>",
      `    <priority>${meta.priority}</priority>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${xmlEscape(enUrl)}" />`,
      `    <xhtml:link rel="alternate" hreflang="id" href="${xmlEscape(idUrl)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(enUrl)}" />`,
      "  </url>",
    ].join("\n");
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
