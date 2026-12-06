import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import type { Service } from "@/data/services";
import { localizedPath, type Locale } from "@/i18n/locales";
import { IconBadge, StatusBadge } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icons";

/** Route for a service's detail page (some services live on other pages). */
export function servicePath(service: Service): string {
  if (service.pageSlug === "farmers") return "/farmers";
  if (service.pageSlug === "technology") return "/technology/agrobridge-app";
  return `/services/${service.pageSlug}`;
}

/**
 * Icon-led service card. Photography was removed from cards in the
 * 2026-12 overhaul: consistent iconography reads as a system, loads
 * faster, and avoids stock people being mistaken for AgroBridge staff.
 * The whole card is one link target (stretched link) for easy tapping.
 */
export function ServiceCard({
  service,
  lang,
  dict,
  headingLevel = 3,
}: {
  service: Service;
  lang: Locale;
  dict: Dictionary;
  /** 2 when the grid sits directly under the page h1 (no section h2). */
  headingLevel?: 2 | 3;
}) {
  const bn = lang === "bn";
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-[0_1px_2px_rgba(16,24,20,0.04)] transition-shadow hover:border-forest/30 hover:shadow-[0_12px_32px_-12px_rgba(10,61,42,0.25)] has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-forest has-[:focus-visible]:ring-offset-2">
      <div className="flex items-start justify-between gap-4">
        <IconBadge name={service.icon} />
        <StatusBadge status={service.status} labels={dict.common} />
      </div>
      <Heading className="mt-6 text-lg font-bold leading-snug text-charcoal">
        <Link
          href={localizedPath(lang, servicePath(service))}
          className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
        >
          {bn ? service.titleBn : service.titleEn}
        </Link>
      </Heading>
      <p className="mt-2.5 flex-1 leading-relaxed text-charcoal/75">
        {bn ? service.summaryBn : service.summaryEn}
      </p>
      <span
        aria-hidden="true"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest"
      >
        {dict.common.learnMore}
        <Icon
          name="arrowRight"
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </article>
  );
}
