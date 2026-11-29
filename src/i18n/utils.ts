import { defaultLang, langs, sections, ui, type Lang, type Section, type UIKey } from "./ui";

export function isLang(value: string | undefined): value is Lang {
  return !!value && (langs as string[]).includes(value);
}

/** First path segment decides the language; anything else falls back to the default. */
export function getLang(url: URL): Lang {
  const [, first] = url.pathname.split("/");
  return isLang(first) ? first : defaultLang;
}

export function t(lang: Lang) {
  return (key: UIKey, vars: Record<string, string | number> = {}): string =>
    (ui[lang][key] ?? ui[defaultLang][key]).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

/** "/pt/carreira/", "/en/blog/some-post/", "/pt/" (pages always end in "/", see trailingSlash in astro.config) */
export function path(lang: Lang, section?: Section, ...rest: string[]): string {
  const parts = [lang, section ? sections[section][lang] : undefined, ...rest].filter(Boolean);
  return "/" + parts.join("/") + "/";
}

/** Which section a URL belongs to (used for the ⎇ branch chip and the active nav item). */
export function getSection(url: URL): Section | undefined {
  const [, , seg] = url.pathname.split("/");
  if (!seg) return undefined;
  return (Object.keys(sections) as Section[]).find((s) =>
    langs.some((l) => sections[s][l] === seg),
  );
}

export function branchFor(section: Section | undefined): string {
  return section ? sections[section].branch : "main";
}

/**
 * Same page in the other language. Section pages map 1:1; posts map through
 * `translations` (slug per lang) and fall back to the blog index when missing.
 */
export function alternatePath(
  url: URL,
  target: Lang,
  translations?: Partial<Record<Lang, string>>,
): string {
  const section = getSection(url);
  const [, , , slug] = url.pathname.split("/");
  if (section === "blog" && slug) {
    const other = translations?.[target];
    return other ? path(target, "blog", other) : path(target, "blog");
  }
  return path(target, section);
}
