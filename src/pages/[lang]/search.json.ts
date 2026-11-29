import type { APIRoute } from "astro";
import { langs, type Lang } from "@/i18n/ui";
import { path, t } from "@/i18n/utils";
import { getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import type { SearchIndex } from "@/lib/search";

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const tr = t(lang);
  const posts = await getPosts(lang);
  const index: SearchIndex = {
    // Résumé and career come first: they're what recruiters look for.
    pages: [
      { title: tr("resume.title"), href: path(lang, "resume"), shortcut: "r" },
      { title: tr("career.title"), href: path(lang, "career"), shortcut: "c" },
      { title: tr("blog.title"), href: path(lang, "blog") },
      { title: tr("projects.title"), href: path(lang, "projects") },
      { title: tr("about.title"), href: path(lang, "about") },
      { title: "Home", href: path(lang) },
    ],
    posts: posts.map((p) => ({
      title: p.title,
      href: p.href,
      hash: p.hash,
      date: formatDate(p.date, lang),
      tags: p.tags,
      fallback: p.fallback,
    })),
  };
  return new Response(JSON.stringify(index), { headers: { "content-type": "application/json; charset=utf-8" } });
};
