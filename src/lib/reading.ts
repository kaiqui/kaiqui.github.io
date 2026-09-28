/** Words in a Markdown body, ignoring code blocks, image/link URLs and syntax. */
export function countWords(markdown: string): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|-]/g, " ");
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/** Reading time in minutes at ~200 words/min (technical text), minimum 1. */
export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 200));
}
