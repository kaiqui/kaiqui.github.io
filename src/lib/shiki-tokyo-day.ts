import type { ThemeRegistration } from "shiki";

/** Minimal Tokyo Night Day theme (Shiki ships only the dark Tokyo Night). */
export const tokyoNightDay: ThemeRegistration = {
  name: "tokyo-night-day",
  type: "light",
  colors: {
    "editor.background": "#d5d6dd",
    "editor.foreground": "#3760bf",
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#6c73a0", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "storage.type", "keyword.control"], settings: { foreground: "#8043d6" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#2e62c9" } },
    { scope: ["string", "string.quoted", "markup.inline.raw"], settings: { foreground: "#46652a" } },
    { scope: ["constant.numeric", "constant.language", "constant.character"], settings: { foreground: "#9a4e00" } },
    { scope: ["entity.name.type", "support.type", "support.class", "entity.name.class"], settings: { foreground: "#006a8e" } },
    { scope: ["variable", "variable.other"], settings: { foreground: "#343b58" } },
    { scope: ["variable.parameter"], settings: { foreground: "#80612f" } },
    { scope: ["keyword.operator", "punctuation"], settings: { foreground: "#4c5378" } },
    { scope: ["entity.name.tag", "meta.tag"], settings: { foreground: "#b4304a" } },
    { scope: ["entity.other.attribute-name", "support.type.property-name", "meta.object-literal.key"], settings: { foreground: "#006a8e" } },
    { scope: ["markup.inserted"], settings: { foreground: "#46652a" } },
    { scope: ["markup.deleted"], settings: { foreground: "#b4304a" } },
  ],
};
