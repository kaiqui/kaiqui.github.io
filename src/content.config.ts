import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const lang = z.enum(["pt", "en"]);
const i18nText = z.object({ pt: z.string(), en: z.string() });
const org = z.object({ id: z.string(), name: z.string() });
/** "2025-11" */
const yearMonth = z.string().regex(/^\d{4}-\d{2}$/);

const posts = defineCollection({
  // id = "pt/slug" | "en/slug"
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      lang,
      /** Same value in every language version of a post. */
      translationKey: z.string(),
      series: z.object({ id: z.string(), part: z.number().int().positive() }).optional(),
      draft: z.boolean().default(false),
      mediumUrl: z.url().optional(),
      cover: image().optional(),
    }),
});

const series = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/series" }),
  schema: z.object({
    title: i18nText,
    /** Branch name shown in the graph, e.g. "serie/datadog-custo". */
    branch: z.string(),
    plannedParts: z.number().int().positive(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/projects" }),
  schema: z.object({
    name: z.string(),
    description: i18nText,
    language: z.string(),
    color: z.string(),
    repo: z.url().optional(),
    branch: z.string().default("main"),
    featured: z.boolean().default(false),
    /** translationKey of the post that explains the project. */
    postKey: z.string().optional(),
    order: z.number().default(0),
    placeholder: z.boolean().default(false),
    /** One-line result shown on the home. */
    highlight: i18nText.optional(),
  }),
});

const career = defineCollection({
  // id = "pt" | "en"
  loader: glob({ pattern: "*.yaml", base: "./src/content/career" }),
  schema: z.object({
    headline: z.string(),
    summary: z.string(),
    location: z.string(),
    contacts: z.object({ email: z.string(), linkedin: z.string(), github: z.string().optional() }),
    skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })),
    jobs: z.array(
      z.object({
        id: z.string(),
        org,
        role: z.string(),
        start: yearMonth,
        end: yearMonth.nullable(),
        location: z.string().optional(),
        bullets: z.array(z.string()).default([]),
        /** Opening sentence, for jobs described by grouped items instead of plain bullets. */
        intro: z.string().optional(),
        groups: z.array(z.object({ title: z.string(), items: z.array(z.string()) })).default([]),
        stack: z.array(z.string()).default([]),
        /** Links to project cards (by their collection id) instead of describing them in full. */
        projects: z.array(z.object({ id: z.string(), label: z.string() })).default([]),
      }),
    ),
    education: z.array(
      z.object({
        id: z.string(),
        org,
        title: z.string(),
        status: z.enum(["done", "planned", "ongoing"]),
        /** Year it ended, or when it starts for planned courses. */
        date: z.string(),
        note: z.string().optional(),
      }),
    ),
    languages: z.array(z.object({ name: z.string(), level: z.string() })).default([]),
  }),
});

const about = defineCollection({
  // id = "pt" | "en"
  loader: glob({ pattern: "*.yaml", base: "./src/content/about" }),
  schema: z.object({
    bio: z.array(z.string()),
    config: z.array(z.tuple([z.string(), z.string()])),
    now: z.object({
      updated: z.string(),
      modified: z.array(z.string()),
      untracked: z.array(z.string()),
    }),
  }),
});

export const collections = { posts, series, projects, career, about };
