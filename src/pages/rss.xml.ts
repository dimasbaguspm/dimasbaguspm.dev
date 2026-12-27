import type { APIRoute } from "astro";
import { getContent } from "../data/site";

// Kept for old feed readers; points to the English feed.
export const GET: APIRoute = async () => {
  const base = getContent("en").site.url;
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Notes</title><link>${base}/en/posts</link></channel></rss>\n`,
    {
      headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
    },
  );
};
