import type { APIRoute } from "astro";

// Legacy root feed; localized feeds live at /en/rss.xml and /id/rss.xml.
export const GET: APIRoute = async () =>
  new Response(null, {
    status: 302,
    headers: {
      Location: "/en/rss.xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
