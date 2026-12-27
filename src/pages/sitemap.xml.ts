import type { APIRoute } from "astro";
import { getContent, LANGS, type Lang } from "../data/site";
import { getSortedPosts, postPath, postTagPath } from "../lib/posts";

const xmlEscape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls: string[] = [];
  for (const lang of LANGS as Lang[]) {
    const content = getContent(lang);
    const base = `${content.site.url}/${lang}`;
    const posts = await getSortedPosts(lang);
    const tags = [...new Set(posts.flatMap((post) => post.data.tags))];
    const add = (path: string, lastmod = today, priority = "0.7") => {
      urls.push(
        `  <url><loc>${xmlEscape(path)}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>${priority}</priority></url>`,
      );
    };
    add(base, today, "1.0");
    add(`${base}/services`, today, "0.9");
    add(`${base}/projects`, today, "0.8");
    add(`${base}/posts`, posts[0]?.data.pubDate.toISOString().slice(0, 10) ?? today, "0.8");
    for (const service of content.services) add(`${base}/services/${service.slug}`);
    for (const project of content.projects) add(`${base}/projects/${project.slug}`, today, "0.6");
    for (const post of posts) {
      add(
        `${content.site.url}${postPath(lang, post)}`,
        post.data.pubDate.toISOString().slice(0, 10),
      );
    }
    for (const tag of tags) add(`${content.site.url}${postTagPath(lang, tag)}`, today, "0.4");
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
