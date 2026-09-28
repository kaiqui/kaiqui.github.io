export const languages = { pt: "Português", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "pt";
export const langs = Object.keys(languages) as Lang[];

/** Section ids → localized URL segment. Blog keeps the same slug in both languages. */
export const sections = {
  blog: { pt: "blog", en: "blog", branch: "main" },
  career: { pt: "carreira", en: "career", branch: "carreira" },
  projects: { pt: "projetos", en: "projects", branch: "projetos" },
  about: { pt: "sobre", en: "about", branch: "sobre" },
} as const;
export type Section = keyof typeof sections;

export const ui = {
  pt: {
    "nav.blog": "blog",
    "nav.career": "carreira",
    "nav.projects": "projetos",
    "nav.about": "sobre",
    "nav.search": "buscar",
    "theme.toggle": "Alternar tema claro/escuro",
    "lang.switch": "Mudar idioma",
    "footer.shortcutCareer": "carreira",
    "footer.shortcutSearch": "buscar",
    "footer.build": "build",
    "skip": "Pular para o conteúdo",
  },
  en: {
    "nav.blog": "blog",
    "nav.career": "career",
    "nav.projects": "projects",
    "nav.about": "about",
    "nav.search": "search",
    "theme.toggle": "Toggle light/dark theme",
    "lang.switch": "Switch language",
    "footer.shortcutCareer": "career",
    "footer.shortcutSearch": "search",
    "footer.build": "build",
    "skip": "Skip to content",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)["pt"];
