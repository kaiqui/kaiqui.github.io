import type { ThemeRegistration } from "shiki";

/** Minimal Tokyo Night Day theme (Shiki ships only the dark Tokyo Night). */
export const tokyoNightDay: ThemeRegistration = {
  name: "tokyo-night-day",
  type: "light",
  colors: {
    "editor.background": "#d5d6dd",
    "editor.foreground": "#31569f",
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#5c6288", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "storage.type", "keyword.control"], settings: { foreground: "#6f34bd" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#2554ac" } },
    { scope: ["string", "string.quoted", "markup.inline.raw"], settings: { foreground: "#46652a" } },
    { scope: ["constant.numeric", "constant.language", "constant.character"], settings: { foreground: "#834300" } },
    { scope: ["entity.name.type", "support.type", "support.class", "entity.name.class"], settings: { foreground: "#005f7e" } },
    { scope: ["variable", "variable.other"], settings: { foreground: "#31569f" } },
    { scope: ["variable.parameter"], settings: { foreground: "#6f5320" } },
    { scope: ["keyword.operator", "punctuation"], settings: { foreground: "#4c5378" } },
    { scope: ["entity.name.tag", "meta.tag"], settings: { foreground: "#9e2a41" } },
    { scope: ["entity.other.attribute-name", "support.type.property-name", "meta.object-literal.key"], settings: { foreground: "#005f7e" } },
    { scope: ["markup.inserted"], settings: { foreground: "#46652a" } },
    { scope: ["markup.deleted"], settings: { foreground: "#9e2a41" } },
  ],
};
