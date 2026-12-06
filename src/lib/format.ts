import type { Locale } from "@/i18n/locales";

/** Locale-aware display date (Intl, not hardcoded formats). */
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

/** Locale-aware integer (Bangla digits on Bangla pages, e.g. ১০০). */
export function formatCount(value: number, lang: Locale): string {
  return new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-GB", {
    maximumFractionDigits: 0,
  }).format(value);
}
