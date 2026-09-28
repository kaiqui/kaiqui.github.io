/**
 * Imports posts from the Medium RSS feed into src/content/posts/pt/*.md.
 *
 *   pnpm import:medium            # writes new posts, skips existing files
 *   pnpm import:medium --force    # overwrites existing files
 *
 * Images are downloaded to src/assets/posts/<slug>/ so astro:assets optimizes them.
 * Imported posts are plain Markdown (.md): Medium HTML often contains `<` and `{`
 * that MDX would try to parse. Review the output (code block languages, slugs)
 * before committing.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import TurndownService from "turndown";

const FEED = "https://medium.com/feed/@kailima";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = join(ROOT, "src/content/posts/pt");
const ASSETS_DIR = join(ROOT, "src/assets/posts");
const force = process.argv.includes("--force");

/** Medium post id → short slug and optional series. Unknown ids fall back to a slug from the title. */
const KNOWN: Record<string, { slug: string; series?: { id: string; part: number } }> = {
  "5000a56dd3d8": { slug: "turboquant-sem-hospedar-o-modelo" },
  "438f69e0109c": { slug: "armadilha-do-sidecar-no-kubernetes", series: { id: "datadog-custo", part: 2 } },
};
/** Titles → slug/series for posts whose id isn't in KNOWN (matched by prefix). */
const BY_TITLE: [string, { slug: string; series?: { id: string; part: number } }][] = [
  ["Confused Deputy", { slug: "confused-deputy-em-agentes-de-ia" }],
  ["Como o MDM da Apple", { slug: "como-o-mdm-da-apple-funciona" }],
  ["DevSecOps na Prática", { slug: "devsecops-sca-na-esteira-ci-cd" }],
  ["Custom metrics no Datadog", { slug: "custom-metrics-no-datadog", series: { id: "datadog-custo", part: 3 } }],
  ["Por que compressão e KV cache", { slug: "compressao-e-kv-cache-vs-prompt-engineering" }],
  ["Reduzindo a Conta do Datadog", { slug: "datadog-infra-host", series: { id: "datadog-custo", part: 1 } }],
  ["Tirando sua empresa da era da pedra", { slug: "langchain-e-vector-store" }],
  ["Enriquecimento de Spans", { slug: "enriquecimento-de-spans-no-datadog" }],
];

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]).trim() : "";
};
const tags = (xml: string, name: string) =>
  [...xml.matchAll(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "g"))].map((m) => decode(m[1]).trim());

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .split("-")
    .filter(Boolean)
    .slice(0, 7)
    .join("-");

const exists = (p: string) =>
  access(p).then(
    () => true,
    () => false,
  );

const yamlStr = (s: string) => JSON.stringify(s);

function turndown() {
  const td = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-", emDelimiter: "*" });
  // Medium code blocks are <pre> with <br> and spans, usually without <code>
  td.addRule("mediumPre", {
    filter: "pre",
    replacement: (_content, node) => {
      const html = (node as HTMLElement).innerHTML ?? "";
      const text = decode(html.replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, ""));
      return `\n\n\`\`\`\n${text.replace(/\n+$/, "")}\n\`\`\`\n\n`;
    },
  });
  // figure → image + italic caption
  td.addRule("figure", {
    filter: "figure",
    replacement: (content) => `\n\n${content.trim()}\n\n`,
  });
  td.addRule("figcaption", {
    filter: "figcaption",
    replacement: (content) => (content.trim() ? `\n\n*${content.trim()}*\n\n` : ""),
  });
  return td;
}

async function download(url: string, dest: string) {
  const res = await fetch(url, { headers: { "user-agent": "kailima.me-import/1.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
}

async function main() {
  const res = await fetch(FEED, { headers: { "user-agent": "Mozilla/5.0 kailima.me-import" } });
  if (!res.ok) throw new Error(`feed: ${res.status}`);
  const xml = await res.text();
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  const td = turndown();
  await mkdir(POSTS_DIR, { recursive: true });

  for (const item of items) {
    const title = tag(item, "title");
    const link = tag(item, "link").split("?")[0];
    const id = link.split("-").pop() ?? "";
    const pubDate = new Date(tag(item, "pubDate"));
    const categories = tags(item, "category");
    let html = tag(item, "content:encoded");

    const known = KNOWN[id] ?? BY_TITLE.find(([prefix]) => title.startsWith(prefix))?.[1];
    const slug = known?.slug ?? slugify(title);
    const file = join(POSTS_DIR, `${slug}.md`);
    if (!force && (await exists(file))) {
      console.log(`skip  ${slug} (exists)`);
      continue;
    }

    // drop Medium's tracking pixel
    html = html.replace(/<img[^>]+medium\.com\/_\/stat[^>]*>/g, "");
    // The feed truncates long titles with "…"; the full title is usually the first heading. Use it and drop it from the body.
    let fullTitle = title.replace(/…$/, "").trim();
    const lead = html.match(/^\s*<h[34][^>]*>([\s\S]*?)<\/h[34]>/);
    if (lead) {
      const text = decode(lead[1].replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
      if (text.slice(0, 30) === fullTitle.slice(0, 30)) {
        fullTitle = text;
        html = html.slice(lead[0].length);
      }
    }

    // download images and point to local copies
    let n = 0;
    const imgs = [...html.matchAll(/<img[^>]+src="([^"]+)"[^>]*>/g)];
    for (const [, src] of imgs) {
      n += 1;
      const ext = (src.match(/\.(png|jpe?g|gif|webp)(?:$|\?)/i)?.[1] ?? "png").toLowerCase().replace("jpg", "jpeg");
      const dest = join(ASSETS_DIR, slug, `${n}.${ext}`);
      try {
        await download(src, dest);
        html = html.replace(src, relative(POSTS_DIR, dest));
      } catch (e) {
        console.warn(`  image failed: ${src} (${(e as Error).message})`);
      }
    }

    let md = td.turndown(html);
    // Medium uses h3/h4 for sections; shift so the post title stays the only h1
    md = md.replace(/^### /gm, "## ").replace(/^#### /gm, "### ");
    md = md.replace(/ /g, " ").replace(/\n{3,}/g, "\n\n").trim();

    const firstPara =
      md
        .split("\n\n")
        .find((p) => p && !p.startsWith("#") && !p.startsWith("!") && !p.startsWith("*") && !p.startsWith("```")) ?? "";
    const plain = firstPara.replace(/^>\s*/, "").replace(/[*_`[\]]|\(http[^)]*\)/g, "").replace(/\s+/g, " ").trim();
    const description = plain.length > 180 ? plain.slice(0, 177).replace(/\s+\S*$/, "") + "…" : plain;

    const fm = [
      "---",
      `title: ${yamlStr(fullTitle)}`,
      `description: ${yamlStr(description)}`,
      `pubDate: ${pubDate.toISOString().slice(0, 10)}`,
      `tags: [${categories.map(yamlStr).join(", ")}]`,
      "lang: pt",
      `translationKey: ${slug}`,
      known?.series ? `series: { id: ${known.series.id}, part: ${known.series.part} }` : null,
      `mediumUrl: ${link}`,
      "---",
    ]
      .filter(Boolean)
      .join("\n");

    await writeFile(file, `${fm}\n\n${md}\n`);
    console.log(`wrote ${slug}.md (${n} images)`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
