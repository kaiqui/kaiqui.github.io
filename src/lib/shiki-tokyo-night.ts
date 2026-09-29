import type { ThemeRegistration } from "shiki";

/**
 * Tokyo Night (dark), with the comment color lightened from #565f89 to #767fa6
 * so it clears WCAG AA (4.5:1) on the code background. Everything else follows
 * the standard Tokyo Night palette.
 */
export const tokyoNight: ThemeRegistration = {
  name: "tokyo-night",
  type: "dark",
  colors: {
    "editor.background": "#16161e",
    "editor.foreground": "#c0caf5",
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#767fa6", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "storage.type", "keyword.control"], settings: { foreground: "#bb9af7" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#7aa2f7" } },
    { scope: ["string", "string.quoted", "markup.inline.raw"], settings: { foreground: "#9ece6a" } },
    { scope: ["constant.numeric", "constant.language", "constant.character"], settings: { foreground: "#ff9e64" } },
    { scope: ["entity.name.type", "support.type", "support.class", "entity.name.class"], settings: { foreground: "#2ac3de" } },
    { scope: ["variable", "variable.other"], settings: { foreground: "#c0caf5" } },
    { scope: ["variable.parameter"], settings: { foreground: "#e0af68" } },
    { scope: ["keyword.operator"], settings: { foreground: "#89ddff" } },
    { scope: ["punctuation"], settings: { foreground: "#9aa5ce" } },
    { scope: ["entity.name.tag", "meta.tag"], settings: { foreground: "#f7768e" } },
    { scope: ["entity.other.attribute-name", "support.type.property-name", "meta.object-literal.key"], settings: { foreground: "#7dcfff" } },
    { scope: ["markup.inserted"], settings: { foreground: "#9ece6a" } },
    { scope: ["markup.deleted"], settings: { foreground: "#f7768e" } },
  ],
};
