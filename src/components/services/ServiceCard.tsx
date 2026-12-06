import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import type { Service } from "@/data/services";
import { servicePhotos } from "@/data/service-photos";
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
 * Service card: a real, relevant photograph (self-hosted, credited in
 * src/data/service-photos.ts and on /services#photo-credits), the service
 * icon, status, title and summary. Photos are illustrative — they show
 * farming practice in Bangladesh and the region, never AgroBridge staff.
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
  const photo = servicePhotos[service.slug];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(16,24,20,0.04)] transition-shadow hover:border-forest/30 hover:shadow-[0_12px_32px_-12px_rgba(10,61,42,0.25)] has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-forest has-[:focus-visible]:ring-offset-2">
      <div className="relative aspect-[16/10] overflow-hidden bg-soft">
        {photo ? (
          <Image
            src={photo.image}
            alt={bn ? photo.altBn : photo.altEn}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            style={{ objectPosition: photo.position ?? "center" }}
          />
        ) : (
          // No honest photo exists yet (e.g. the app): a branded panel,
          // never a stock substitute or a mock-up.
          <div
            aria-hidden="true"
            className="surface-dark flex h-full items-center justify-center bg-brand-800 bg-[radial-gradient(circle_at_30%_20%,rgba(217,169,63,0.18),transparent_55%),repeating-linear-gradient(135deg,rgba(255,255,255,0.04)_0_1px,transparent_1px_14px)]"
          >
            <Icon name={service.icon} className="h-16 w-16 text-harvest" strokeWidth={1.4} />
          </div>
        )}
        <div className="absolute right-4 top-4">
          <StatusBadge status={service.status} labels={dict.common} />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-7 pb-7">
        <div className="-mt-6">
          <span className="relative inline-flex rounded-xl bg-white ring-4 ring-white">
            <IconBadge name={service.icon} />
          </span>
        </div>
        <Heading className="mt-5 text-lg font-bold leading-snug text-charcoal">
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
      </div>
    </article>
  );
}
