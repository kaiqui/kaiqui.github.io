// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { transformerNotationDiff, transformerNotationHighlight } from "@shikijs/transformers";
import { tokyoNightDay } from "./src/lib/shiki-tokyo-day.ts";
import { tokyoNight } from "./src/lib/shiki-tokyo-night.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://kaiqui.github.io",
  trailingSlash: "always",
  // the résumé page was merged into career
  redirects: {
    "/pt/curriculo": "/pt/carreira/",
    "/en/resume": "/en/career/",
  },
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
      // "/" only redirects to /pt or /en; kit exists only in dev
      filter: (page) => !/\/kit\/?$/.test(page) && !/\/404\/?$/.test(page) && new URL(page).pathname !== "/",
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: tokyoNightDay, dark: tokyoNight },
      defaultColor: false,
      wrap: false,
      transformers: [transformerNotationDiff(), transformerNotationHighlight()],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
