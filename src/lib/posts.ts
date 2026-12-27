import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "../data/site";

export type Post = CollectionEntry<"posts">;

export function postLang(post: Post): Lang {
  return post.id.startsWith("id/") ? "id" : "en";
}

export function postSlug(post: Post): string {
  const parts = post.id.split("/");
  return parts.length > 1 ? parts.slice(1).join("/") : post.id;
}

export async function getSortedPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection("posts");
  return posts
    .filter((post) => postLang(post) === lang)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function postPath(lang: Lang, post: Post): string {
  return `/${lang}/posts/${postSlug(post)}`;
}

export function postTagPath(lang: Lang, tag: string): string {
  return `/${lang}/posts/tag/${tag}`;
}

export function formatDate(date: Date, lang: Lang = "en"): string {
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function readingTime(body = "", lang: Lang = "en"): string {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return lang === "id" ? `${minutes} menit baca` : `${minutes} min read`;
}
