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

/**
 * Months between "2024-07" and "2025-11" (or now when end is null).
 * Short: "1a 4m" | "1y 4m". Long: "1 ano e 4 meses" | "1 year, 4 months".
 */
export function formatDuration(start: string, end: string | null, lang: Lang, now = new Date(), long = false): string {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end ? end.split("-").map(Number) : [now.getUTCFullYear(), now.getUTCMonth() + 1];
  const months = Math.max(1, (ey - sy) * 12 + (em - sm));
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (long) {
    const pl = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
    const yy = y ? (lang === "pt" ? pl(y, "ano", "anos") : pl(y, "year", "years")) : "";
    const mm = m ? (lang === "pt" ? pl(m, "mês", "meses") : pl(m, "month", "months")) : "";
    return [yy, mm].filter(Boolean).join(lang === "pt" ? " e " : ", ");
  }
  const yl = lang === "pt" ? "a" : "y";
  return [y && `${y}${yl}`, m && `${m}m`].filter(Boolean).join(" ");
}
