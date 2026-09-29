import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import type { Lang } from "@/i18n/ui";
import { path } from "@/i18n/utils";
import { shortHash } from "./hash";
import { countWords, readingMinutes } from "./reading";
import type { SeriesInfo } from "./graphs";

export interface PostView {
  entry: CollectionEntry<"posts">;
  key: string;
  slug: string;
  lang: Lang;
  href: string;
  title: string;
  description: string;
  date: Date;
  tags: string[];
  words: number;
  minutes: number;
  hash: string;
  series?: { id: string; part: number };
  /** Shown in `lang` but only available in the other language. */
  fallback: boolean;
  /** slug per language, for the language switch and hreflang. */
  translations: Partial<Record<Lang, string>>;
  /** Conventional-commit style type, e.g. "post(ai)". */
  type: string;
}

const slugOf = (entry: CollectionEntry<"posts">) => entry.id.split("/").slice(1).join("/");
const published = (e: CollectionEntry<"posts">) => !e.data.draft || import.meta.env.DEV;

let cache: Promise<CollectionEntry<"posts">[]> | undefined;
const allPosts = () => (cache ??= getCollection("posts", published));

function toView(entry: CollectionEntry<"posts">, shownIn: Lang, all: CollectionEntry<"posts">[]): PostView {
  const { data } = entry;
  const words = countWords(entry.body ?? "");
  const translations: Partial<Record<Lang, string>> = {};
  for (const e of all) if (e.data.translationKey === data.translationKey) translations[e.data.lang] = slugOf(e);
  return {
    entry,
    key: data.translationKey,
    slug: slugOf(entry),
    lang: data.lang,
    href: path(data.lang, "blog", slugOf(entry)),
    title: data.title,
    description: data.description,
    date: data.pubDate,
    tags: data.tags,
    words,
    minutes: readingMinutes(words),
    hash: shortHash(data.translationKey, data.pubDate.toISOString()),
    series: data.series,
    fallback: data.lang !== shownIn,
    translations,
    type: `post(${data.tags[0] ?? "blog"})`,
  };
}

/**
 * Posts to list in `lang`, newest first. English lists include Portuguese
 * posts that have no English version yet (marked `fallback`).
 */
export async function getPosts(lang: Lang): Promise<PostView[]> {
  const all = await allPosts();
  const own = all.filter((e) => e.data.lang === lang);
  const ownKeys = new Set(own.map((e) => e.data.translationKey));
  const other = all.filter((e) => e.data.lang !== lang && !ownKeys.has(e.data.translationKey) && e.data.lang === "pt");
  return [...own, ...other]
    .map((e) => toView(e, lang, all))
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

/** Posts that have a page in `lang` (no fallbacks). */
export async function getOwnPosts(lang: Lang): Promise<PostView[]> {
  return (await getPosts(lang)).filter((p) => !p.fallback);
}

export async function getSeriesMap(): Promise<Record<string, SeriesInfo & { title: { pt: string; en: string } }>> {
  const series = await getCollection("series");
  return Object.fromEntries(series.map((s) => [s.id, s.data]));
}

export async function getCareer(lang: Lang) {
  const entry = await getEntry("career", lang);
  if (!entry) throw new Error(`missing src/content/career/${lang}.yaml`);
  return entry.data;
}

export async function getAbout(lang: Lang) {
  const entry = await getEntry("about", lang);
  if (!entry) throw new Error(`missing src/content/about/${lang}.yaml`);
  return entry.data;
}

export async function getProjects() {
  return (await getCollection("projects"))
    .map((p) => ({ id: p.id, ...p.data }))
    .sort((a, b) => a.order - b.order);
}

export function allTags(posts: PostView[]): [string, number][] {
  const counts = new Map<string, number>();
  for (const p of posts) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
