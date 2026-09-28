/**
 * Open Graph images (1200×630) rendered at build time with satori + resvg,
 * styled as a `git show` card in Tokyo Night.
 */
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFile(require.resolve(`${pkg}/files/${file}`));

let fonts: Promise<Parameters<typeof satori>[1]["fonts"]> | undefined;
const loadFonts = () =>
  (fonts ??= Promise.all([
    font("@fontsource/jetbrains-mono", "jetbrains-mono-latin-400-normal.woff"),
    font("@fontsource/jetbrains-mono", "jetbrains-mono-latin-800-normal.woff"),
    font("@fontsource/ibm-plex-sans", "ibm-plex-sans-latin-400-normal.woff"),
  ]).then(([mono, monoBold, sans]) => [
    { name: "JetBrains Mono", data: mono, weight: 400 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: monoBold, weight: 800 as const, style: "normal" as const },
    { name: "IBM Plex Sans", data: sans, weight: 400 as const, style: "normal" as const },
  ]));

const C = {
  bg: "#1a1b26",
  surf: "#1f2335",
  line: "#292e42",
  ink: "#c0caf5",
  ink2: "#a9b1d6",
  mu: "#7a82ae",
  acc: "#7aa2f7",
  hash: "#e0af68",
  head: "#7dcfff",
  branch: "#9ece6a",
  remote: "#f7768e",
};

type Node = { type: string; props: { style?: Record<string, unknown>; children?: unknown } };
// satori needs an explicit display on every div with more than one child
const el = (type: string, style: Record<string, unknown>, ...children: unknown[]): Node => ({
  type,
  props: {
    style: type === "div" ? { display: "flex", ...style } : style,
    children: children.length === 0 ? undefined : children.length === 1 ? children[0] : children,
  },
});
const span = (color: string, text: string, extra: Record<string, unknown> = {}) => el("span", { color, ...extra }, text);

export interface OgInput {
  /** Big line: post title, or the page name. */
  title: string;
  /** Line under the title (pages only). */
  subtitle?: string;
  hash: string;
  branch: string;
  head?: boolean;
  /** "Tue Jun 30 2026" */
  date?: string;
  words?: number;
  tags?: string[];
  footer: string;
}

export async function renderOg(o: OgInput): Promise<Buffer> {
  const titleSize = o.title.length > 90 ? 48 : o.title.length > 55 ? 56 : 66;
  const plus = o.words ? "+".repeat(Math.max(1, Math.min(28, Math.round(o.words / 130)))) : "";

  const refs = o.head
    ? [span(C.mu, "(", { marginLeft: 14 }), span(C.head, "HEAD ->", { fontWeight: 800, marginRight: 12 }), span(C.branch, o.branch, { fontWeight: 800 }), span(C.mu, ")")]
    : [span(C.mu, "(", { marginLeft: 14 }), span(C.branch, o.branch, { fontWeight: 800 }), span(C.mu, ")")];

  const tree = el(
    "div",
    { width: 1200, height: 630, display: "flex", background: C.bg, fontFamily: "JetBrains Mono", color: C.ink },
    // graph rail
    el(
      "div",
      { width: 96, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 76 },
      el("div", { width: 22, height: 22, borderRadius: 11, background: C.acc }),
      el("div", { width: 4, flexGrow: 1, background: C.acc, opacity: 0.55 }),
    ),
    el(
      "div",
      { flexDirection: "column", width: 1104, padding: "64px 72px 56px 8px" },
      el("div", { display: "flex", fontSize: 26 }, span(C.hash, `commit ${o.hash}`), ...refs),
      el("div", { display: "flex", fontSize: 24, marginTop: 10, color: C.ink2 }, span(C.mu, "Author:", { width: 130 }), "Kaique Lima"),
      o.date ? el("div", { display: "flex", fontSize: 24, marginTop: 4, color: C.ink2 }, span(C.mu, "Date:", { width: 130 }), o.date) : el("div", {}),
      el(
        "div",
        { display: "flex", fontSize: titleSize, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1.5, marginTop: 40, color: C.ink },
        o.title,
      ),
      o.subtitle
        ? el("div", { display: "flex", fontFamily: "IBM Plex Sans", fontSize: 30, lineHeight: 1.4, marginTop: 22, color: C.ink2 }, o.subtitle)
        : el("div", {}),
      el("div", { flexGrow: 1, display: "flex" }),
      el(
        "div",
        { display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 22, color: C.mu, borderTop: `2px solid ${C.line}`, paddingTop: 22 },
        o.words
          ? el("div", { display: "flex" }, span(C.branch, `+${o.words} ${plus}`), span(C.mu, (o.tags ?? []).slice(0, 3).map((t) => `#${t}`).join(" "), { marginLeft: 20 }))
          : el("div", { display: "flex" }, span(C.mu, (o.tags ?? []).join("  "))),
        el("div", { display: "flex", color: C.ink, fontWeight: 800 }, o.footer),
      ),
    ),
  );

  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: await loadFonts() });
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
