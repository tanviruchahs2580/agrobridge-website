import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { images } from "@/data/images";
import type { Service } from "@/data/services";
import { localizedPath, type Locale } from "@/i18n/locales";
import { StatusBadge } from "@/components/ui/ui";

export function ServiceCard({
  service,
  lang,
  dict,
}: {
  service: Service;
  lang: Locale;
  dict: Dictionary;
}) {
  const image = images[service.imageKey];
  const pagePath =
    service.pageSlug === "farmers"
      ? "/farmers"
      : service.pageSlug === "technology"
        ? "/technology/agrobridge-app"
        : `/services/${service.pageSlug}`;
  const requestHref =
    service.pageSlug === "farmers"
      ? `${localizedPath(lang, pagePath)}#register`
      : service.pageSlug === "technology"
        ? localizedPath(lang, pagePath)
        : `${localizedPath(lang, pagePath)}#request`;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white">
      <div className="relative h-44">
        <Image
          src={image.src}
          alt={lang === "bn" ? image.altBn : image.altEn}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-charcoal">
            {lang === "bn" ? service.titleBn : service.titleEn}
          </h3>
          <StatusBadge status={service.status} labels={dict.common} />
        </div>
        <p className="mt-2 flex-1 leading-relaxed text-charcoal/75">
          {lang === "bn" ? service.summaryBn : service.summaryEn}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
          <Link
            href={localizedPath(lang, pagePath)}
            className="text-forest underline-offset-4 hover:underline"
          >
            {dict.common.learnMore}
          </Link>
          <Link
            href={requestHref}
            className="text-forest underline-offset-4 hover:underline"
          >
            {dict.common.requestService}
          </Link>
        </div>
      </div>
    </article>
  );
}
