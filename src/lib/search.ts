export interface SearchIndex {
  pages: { title: string; href: string; shortcut?: string }[];
  posts: { title: string; href: string; hash: string; date: string; tags: string[]; fallback: boolean }[];
}

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Every word of the query must appear somewhere in the item (accent-insensitive). */
export function matches(value: string, search: string, keywords: string[] = []): number {
  const haystack = normalize([value, ...keywords].join(" "));
  const words = normalize(search).split(/\s+/).filter(Boolean);
  return words.every((w) => haystack.includes(w)) ? 1 : 0;
}
