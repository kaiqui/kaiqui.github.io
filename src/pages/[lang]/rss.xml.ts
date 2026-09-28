import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { langs, type Lang } from "@/i18n/ui";
import { getOwnPosts } from "@/lib/content";

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params, site }) => {
  const lang = params.lang as Lang;
  const posts = await getOwnPosts(lang);
  return rss({
    title: "Kaique Lima",
    description: lang === "pt" ? "Blog técnico de Kaique Lima" : "Kaique Lima's tech blog",
    site: site!,
    customData: `<language>${lang === "pt" ? "pt-BR" : "en"}</language>`,
    items: posts.map((p) => ({
      title: p.title,
      description: p.description,
      pubDate: p.date,
      link: p.href,
      categories: p.tags,
    })),
  });
};
