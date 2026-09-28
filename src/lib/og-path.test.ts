import { describe, expect, it } from "vitest";
import { ogImagePath } from "./og-path";

describe("ogImagePath", () => {
  it("maps pages and posts to their images", () => {
    expect(ogImagePath("/pt", "pt")).toBe("/pt/og/index.png");
    expect(ogImagePath("/en/career", "en")).toBe("/en/og/career.png");
    expect(ogImagePath("/pt/blog/foo", "pt")).toBe("/pt/og/blog/foo.png");
    expect(ogImagePath("/pt/blog/tag/ai", "pt")).toBe("/pt/og/blog.png");
    expect(ogImagePath("/404", "pt")).toBe("/pt/og/index.png");
  });
});
