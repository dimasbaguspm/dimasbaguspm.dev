import type { APIRoute } from "astro";
import { getContent, LANGS, normalizeLang } from "../../data/site";
import { getSortedPosts, postPath } from "../../lib/posts";

const xmlEscape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params }) => {
  const lang = normalizeLang(params.lang);
  const content = getContent(lang);
  const t = (en: string, id: string) => (lang === "id" ? id : en);
  const posts = await getSortedPosts(lang);
  const feedUrl = `${content.site.url}/${lang}/rss.xml`;
  const items = posts
    .map((post) => {
      const link = `${content.site.url}${postPath(lang, post)}`;
      return [
        "    <item>",
        `      <title>${xmlEscape(post.data.title)}</title>`,
        `      <link>${xmlEscape(link)}</link>`,
        `      <guid isPermaLink="true">${xmlEscape(link)}</guid>`,
        `      <description>${xmlEscape(post.data.description)}</description>`,
        `      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>`,
        ...post.data.tags.map((tag) => `      <category>${xmlEscape(tag)}</category>`),
        "    </item>",
      ].join("\n");
    })
    .join("\n");
  const title = `${xmlEscape(content.identity.name)} - ${t("Notes", "Catatan")}`;
  const description = xmlEscape(
    t(
      "Honest notes on software engineering, self-hosted tools, and everyday life.",
      "Catatan jujur soal software engineering, tools self-hosted, dan keseharian.",
    ),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${title}</title>
    <link>${content.site.url}/${lang}/posts</link>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    <description>${description}</description>
    <language>${lang}</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
