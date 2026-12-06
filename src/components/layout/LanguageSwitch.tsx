"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { isLocale, locales, type Locale } from "@/i18n/locales";

export function LanguageSwitch({
  lang,
  labels,
  tone = "light",
}: {
  lang: Locale;
  labels: Dictionary["lang"];
  tone?: "light" | "dark";
}) {
  const pathname = usePathname() ?? `/${lang}`;
  const segments = pathname.split("/").filter(Boolean);
  const rest = isLocale(segments[0] ?? "") ? segments.slice(1) : segments;
  const restPath = rest.length > 0 ? `/${rest.join("/")}` : "";

  const shell =
    tone === "dark"
      ? "inline-flex items-center rounded-full border border-white/25 bg-white/10 p-0.5"
      : "inline-flex items-center rounded-full border border-line bg-soft p-0.5";

  return (
    <nav aria-label={labels.label} className={shell}>
      {locales.map((locale) => {
        const active = locale === lang;
        const stateClass = active
          ? tone === "dark"
            ? "bg-white text-forest-dark shadow-sm"
            : "bg-forest text-white shadow-sm"
          : tone === "dark"
            ? "text-white/75 hover:text-white"
            : "text-charcoal/70 hover:text-forest";
        return (
          <Link
            key={locale}
            href={locale === "en" ? `/en${restPath}` : restPath || "/"}
            aria-current={active ? "true" : undefined}
            className={`inline-flex min-h-8 items-center rounded-full px-3 text-[13px] font-semibold transition-colors ${stateClass}`}
          >
            {locale === "bn" ? labels.bn : labels.en}
          </Link>
        );
      })}
    </nav>
  );
}
