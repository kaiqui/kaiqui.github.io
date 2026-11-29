import type { APIRoute, GetStaticPaths } from "astro";
import { langs, sections, type Section } from "@/i18n/ui";
import { t } from "@/i18n/utils";
import { getCareer, getOwnPosts, getSeriesMap } from "@/lib/content";
import { gitDate } from "@/lib/format";
import { longHash } from "@/lib/hash";
import { renderOg, type OgInput } from "@/lib/og";

const HOST = new URL(import.meta.env.SITE).host;

/**
 * /pt/og/index.png, /pt/og/carreira.png, /pt/og/blog/<slug>.png …
 * Base.astro points og:image at the matching file (see lib/og-path.ts).
 */
export const getStaticPaths = (async () => {
  const paths = [];
  const series = await getSeriesMap();
  for (const lang of langs) {
    const tr = t(lang);
    const career = await getCareer(lang);
    const pages: [string, Section | undefined, string, string][] = [
      ["index", undefined, "Kaique Lima", career.headline],
      [sections.blog[lang], "blog", tr("blog.title"), `Kaique Lima · ${career.headline}`],
      [sections.career[lang], "career", tr("career.title"), career.headline],
      [sections.resume[lang], "resume", "Kaique Lima", `${tr("resume.title")} · ${career.headline}`],
      [sections.projects[lang], "projects", tr("projects.title"), tr("projects.lede")],
      [sections.about[lang], "about", tr("about.title"), `Kaique Lima · ${career.location}`],
    ];
    for (const [path, section, title, subtitle] of pages) {
      const og: OgInput = {
        title,
        subtitle,
        hash: longHash("og", lang, path).slice(0, 12),
        branch: section ? sections[section].branch : "main",
        head: true,
        footer: `${HOST}/${lang}`,
      };
      paths.push({ params: { lang, path }, props: { og } });
    }
    const posts = await getOwnPosts(lang);
    for (const [i, p] of posts.entries()) {
      const og: OgInput = {
        title: p.title,
        hash: longHash(p.key, p.date.toISOString()).slice(0, 12),
        branch: p.series ? (series[p.series.id]?.branch ?? "main") : "main",
        head: i === 0,
        date: gitDate(p.date),
        words: p.words,
        tags: p.tags,
        footer: HOST,
      };
      paths.push({ params: { lang, path: `blog/${p.slug}` }, props: { og } });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg((props as { og: OgInput }).og);
  return new Response(new Uint8Array(png), { headers: { "content-type": "image/png" } });
};
