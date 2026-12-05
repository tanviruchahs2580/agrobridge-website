export const locales = ["bn", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "bn";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localizedPath(lang: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const suffix = clean === "/" ? "" : clean;
  // Bangla is canonical at the root (no prefix); English is under /en.
  return lang === "en" ? `/en${suffix}` : suffix || "/";
}

export function alternatePath(currentLang: Locale, path: string): string {
  return localizedPath(currentLang === "bn" ? "en" : "bn", path);
}
