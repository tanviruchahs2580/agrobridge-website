"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { isLocale, locales, type Locale } from "@/i18n/locales";

export function LanguageSwitch({
  lang,
  labels,
}: {
  lang: Locale;
  labels: Dictionary["lang"];
}) {
  const pathname = usePathname() ?? `/${lang}`;
  const segments = pathname.split("/").filter(Boolean);
  const rest = isLocale(segments[0] ?? "") ? segments.slice(1) : segments;
  const restPath = rest.length > 0 ? `/${rest.join("/")}` : "";

  return (
    <nav aria-label={labels.label} className="flex items-center gap-1">
      {locales.map((locale) => {
        const active = locale === lang;
        return (
          <Link
            key={locale}
            href={locale === "en" ? `/en${restPath}` : restPath || "/"}
            aria-current={active ? "true" : undefined}
            className={
              active
                ? "rounded-full bg-forest px-3 py-1.5 text-sm font-semibold text-white"
                : "rounded-full px-3 py-1.5 text-sm font-semibold text-charcoal/70 transition-colors hover:text-forest"
            }
          >
            {locale === "bn" ? labels.bn : labels.en}
          </Link>
        );
      })}
    </nav>
  );
}
