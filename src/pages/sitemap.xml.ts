import type { APIRoute } from "astro";
import { projects, services, site } from "../data/site";
import { getSortedPosts, postPath, postTagPath } from "../lib/posts";

const xmlEscape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();
  const tags = [...new Set(posts.flatMap((post) => post.data.tags))];
  const today = new Date().toISOString().slice(0, 10);

  const urls: string[] = [
    `  <url><loc>${site.url}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>`,
    `  <url><loc>${site.url}/services</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>`,
    `  <url><loc>${site.url}/services/jaga-website</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>`,
    `  <url><loc>${site.url}/projects</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`,
    `  <url><loc>${site.url}/posts</loc><lastmod>${posts[0]?.data.pubDate.toISOString().slice(0, 10) ?? today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`,
    ...services.map(
      (service) =>
        `  <url><loc>${site.url}/services/${service.slug}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>`,
    ),
    ...projects.map(
      (project) =>
        `  <url><loc>${site.url}/projects/${project.slug}</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>`,
    ),
    ...posts.map(
      (post) =>
        `  <url><loc>${xmlEscape(site.url + postPath(post))}</loc><lastmod>${post.data.pubDate.toISOString().slice(0, 10)}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`,
    ),
    ...tags.map(
      (tag) =>
        `  <url><loc>${xmlEscape(site.url + postTagPath(tag))}</loc><changefreq>weekly</changefreq><priority>0.4</priority></url>`,
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
