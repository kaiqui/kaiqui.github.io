/** schema.org data for search engines (rendered as JSON-LD by Base.astro). */
const SITE = import.meta.env.SITE.replace(/\/$/, "");

export function person(opts: { jobTitle: string; email: string; sameAs: string[]; worksFor?: string; lang: "pt" | "en" }) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE}/#person`,
    name: "Kaique Lima",
    url: `${SITE}/${opts.lang}/`,
    jobTitle: opts.jobTitle,
    email: `mailto:${opts.email}`,
    address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" },
    ...(opts.worksFor && { worksFor: { "@type": "Organization", name: opts.worksFor } }),
    sameAs: opts.sameAs,
  };
}

export function blogPosting(opts: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: Date;
  dateModified?: Date;
  lang: "pt" | "en";
  tags: string[];
  words: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: opts.url,
    image: opts.image,
    datePublished: opts.datePublished.toISOString(),
    dateModified: (opts.dateModified ?? opts.datePublished).toISOString(),
    inLanguage: opts.lang === "pt" ? "pt-BR" : "en",
    keywords: opts.tags.join(", "),
    wordCount: opts.words,
    author: { "@id": `${SITE}/#person`, "@type": "Person", name: "Kaique Lima", url: SITE },
  };
}
