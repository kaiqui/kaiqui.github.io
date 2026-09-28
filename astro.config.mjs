// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { transformerNotationDiff, transformerNotationHighlight } from "@shikijs/transformers";
import { tokyoNightDay } from "./src/lib/shiki-tokyo-day.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://kailima.me",
  trailingSlash: "never",
  i18n: {
    locales: ["pt", "en"],
    defaultLocale: "pt",
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    react(),
    mdx(),
    sitemap({
      i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en" } },
      filter: (page) => !page.includes("/_kit"),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: tokyoNightDay, dark: "tokyo-night" },
      defaultColor: false,
      wrap: false,
      transformers: [transformerNotationDiff(), transformerNotationHighlight()],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
