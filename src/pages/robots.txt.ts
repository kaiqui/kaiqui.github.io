import type { APIRoute } from "astro";

// Generated so the sitemap URL follows `site` in astro.config.
export const GET: APIRoute = ({ site }) =>
  new Response(
    ["User-agent: *", "Allow: /", "Disallow: /pt/search.json", "Disallow: /en/search.json", "", `Sitemap: ${new URL("sitemap-index.xml", site)}`, ""].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
