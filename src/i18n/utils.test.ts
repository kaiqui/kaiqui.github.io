import { describe, expect, it } from "vitest";
import { alternatePath, branchFor, getLang, getSection, path } from "./utils";

const u = (p: string) => new URL(p, "https://kaiqui.github.io");

describe("i18n utils", () => {
  it("reads the language from the first segment", () => {
    expect(getLang(u("/en/career"))).toBe("en");
    expect(getLang(u("/pt"))).toBe("pt");
    expect(getLang(u("/whatever"))).toBe("pt");
  });

  it("builds localized paths", () => {
    expect(path("pt", "career")).toBe("/pt/carreira/");
    expect(path("en", "career")).toBe("/en/career/");
    expect(path("en", "blog", "x")).toBe("/en/blog/x/");
    expect(path("pt")).toBe("/pt/");
  });

  it("detects sections in both languages", () => {
    expect(getSection(u("/pt/sobre"))).toBe("about");
    expect(getSection(u("/en/about"))).toBe("about");
    expect(getSection(u("/en"))).toBeUndefined();
    expect(branchFor(getSection(u("/pt/carreira")))).toBe("carreira");
    expect(branchFor(undefined)).toBe("main");
  });

  it("maps to the alternate language", () => {
    expect(alternatePath(u("/pt/carreira/"), "en")).toBe("/en/career/");
    expect(alternatePath(u("/pt/"), "en")).toBe("/en/");
    expect(alternatePath(u("/pt/blog/foo/"), "en", { en: "foo-en" })).toBe("/en/blog/foo-en/");
    expect(alternatePath(u("/pt/blog/foo/"), "en")).toBe("/en/blog/");
  });
});
