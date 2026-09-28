import type { Lang } from "@/i18n/ui";

const locale = (lang: Lang) => (lang === "pt" ? "pt-BR" : "en-US");

/** "30 jun 2026" / "Jun 30, 2026" */
export function formatDate(date: Date, lang: Lang): string {
  const s = new Intl.DateTimeFormat(locale(lang), { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(date);
  return lang === "pt" ? s.replace(/ de /g, " ").replace(".", "") : s;
}

/** git's own date style, always in English: "Tue Jun 30 2026" */
export function gitDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    .format(date)
    .replace(/,/g, "");
}

/** "2025-11" → "nov/2025" | "Nov 2025"; null → "atual" | "present" */
export function formatYearMonth(ym: string | null, lang: Lang): string {
  if (!ym) return lang === "pt" ? "atual" : "present";
  const [y, m] = ym.split("-").map(Number);
  const month = new Intl.DateTimeFormat(locale(lang), { month: "short", timeZone: "UTC" })
    .format(new Date(Date.UTC(y, m - 1, 1)))
    .replace(".", "");
  return lang === "pt" ? `${month}/${y}` : `${month} ${y}`;
}
