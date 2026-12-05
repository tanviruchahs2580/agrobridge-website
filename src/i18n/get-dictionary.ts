import type { Locale } from "./locales";
import { isLocale } from "./locales";
import type { Dictionary } from "./dictionaries/bn";
import { bn } from "./dictionaries/bn";
import { en } from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { bn, en };

export async function getDictionary(lang: string): Promise<Dictionary> {
  if (!isLocale(lang)) {
    throw new Error(`Unsupported locale: ${lang}`);
  }
  return dictionaries[lang];
}
