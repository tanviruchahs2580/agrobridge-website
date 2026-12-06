import type { Locale } from "@/i18n/locales";

/** Locale-aware display date (PRD §17.3/§16: Intl, not hardcoded formats). */
export function formatDisplayDate(isoDate: string, lang: Locale): string {
  const parsed = new Date(
    isoDate.length === 10 ? `${isoDate}T00:00:00Z` : isoDate,
  );
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
