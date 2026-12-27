import type { APIRoute } from "astro";
import { getContent, type Lang } from "../data/site";
import { getSortedPosts, postPath } from "../lib/posts";

const origin = "https://dimasbaguspm.dev";

async function section(lang: Lang) {
  const content = getContent(lang);
  const { identity } = content;
  const posts = await getSortedPosts(lang);
  const label =
    lang === "id"
      ? {
          heading: "Bahasa Indonesia",
          summary: "Ringkasan",
          pages: "Halaman utama",
          services: "Layanan",
          notes: "Catatan terbaru",
          contact: "Kontak",
        }
      : {
          heading: "English",
          summary: "Summary",
          pages: "Main pages",
          services: "Services",
          notes: "Recent notes",
          contact: "Contact",
        };
  const lines = [
    `## ${label.heading}`,
    "",
    `- ${label.summary}: ${identity.headline}`,
    `- Location: ${identity.location} (${identity.timezone})`,
    `- Availability: ${identity.availability}`,
    "",
    `### ${label.pages}`,
    `- [Home](${origin}/${lang}): ${identity.shortName}, ${identity.role}.`,
    `- [Services](${origin}/${lang}/services): ${content.services.map((s) => s.title).join(", ")}.`,
    `- [Projects](${origin}/${lang}/projects): ${content.projects.map((p) => p.name).join(", ")}.`,
    `- [Notes](${origin}/${lang}/posts): ${label.notes.toLowerCase()} on software, tools, and everyday life.`,
    "",
    `### ${label.services}`,
  ];
  for (const service of content.services) {
    const extra =
      service.slug === "deployment-care"
        ? lang === "id"
          ? " Support WhatsApp jam kerja WIB, monitoring 24/7."
          : " WhatsApp support during working hours WIB, monitoring 24/7."
        : "";
    lines.push(
      `- [${service.title}](${origin}/${lang}/services/${service.slug}): ${service.summary}${extra}`,
    );
  }
  lines.push("", `### ${label.notes}`);
  for (const post of posts.slice(0, 5)) {
    lines.push(
      `- [${post.data.title}](${origin}${postPath(lang, post)}): ${post.data.description}`,
    );
  }
  lines.push(
    "",
    `### ${label.contact}`,
    `- Email: ${identity.email}`,
    `- WhatsApp (Jaga Website): +62 877-4820-7313`,
    ...identity.links.map((link) => `- ${link.label}: ${link.href}`),
    "",
  );
  return lines.join("\n");
}

export const GET: APIRoute = async () => {
  const en = await section("en");
  const id = await section("id");
  const body = [
    "# Dimas Bagus Prayogo Mukti (Dimas Mukti)",
    "",
    `> Product Engineer in Yogyakarta, Indonesia. 6 years building web apps, backends, and self-hosted tools. Open for freelance projects and consulting. Services include Deployment & Website Care (Jaga Website & Server) for small businesses in Indonesia from Rp 50.000/month.`,
    "",
    `Canonical site: ${origin}`,
    `Sitemap: ${origin}/sitemap.xml`,
    "",
    en,
    id,
  ].join("\n");
  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
