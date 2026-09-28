import { createHash } from "node:crypto";

/** Stable 7-char "commit hash" for a piece of content. Build-time only. */
export function shortHash(...parts: string[]): string {
  return createHash("sha1").update(parts.join("\0")).digest("hex").slice(0, 7);
}

/** Longer form for the `git show` header. */
export function longHash(...parts: string[]): string {
  return createHash("sha1").update(parts.join("\0")).digest("hex").slice(0, 16);
}
