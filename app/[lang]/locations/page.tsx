import Image from "next/image";
import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui/ui";
import { centres, mapsDirectionsUrl } from "@/data/centres";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { loadPage, pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return pageMetadata({
    lang,
    dict,
    path: "/locations",
    title: dict.pages.locations.title,
  });
}

export default async function LocationsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.locations;
  const bn = lang === "bn";
  const serviceTitle = (slug: string) => {
    const service = services.find((s) => s.slug === slug);
    if (!service) return slug;
    return bn ? service.titleBn : service.titleEn;
  };

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <p className="max-w-3xl rounded-2xl border border-sage bg-sage/15 px-5 py-4 leading-relaxed text-charcoal/85">
          {page.pendingNote}
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {centres.map((centre) => (
            <article
              key={centre.id}
              className="rounded-3xl border border-charcoal/10 p-7 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-2xl font-bold text-charcoal">
                  {bn ? centre.nameBn : centre.nameEn}
                </h2>
                {centre.verificationStatus === "pending" ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sage bg-sage/20 px-3 py-1 text-xs font-semibold text-charcoal">
                    {dict.common.verificationPending}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 font-medium text-forest">
                {bn ? centre.areaBn : centre.areaEn}
              </p>

              <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-charcoal/50">
                {page.servicesAtCentre}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {centre.serviceSlugs.map((slug) => (
                  <li
                    key={slug}
                    className="rounded-full bg-soft px-3 py-1.5 text-sm font-medium text-charcoal/85"
                  >
                    {serviceTitle(slug)}
                  </li>
                ))}
              </ul>

              <a
                href={mapsDirectionsUrl(centre)}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex min-h-12 items-center rounded-full border border-forest/40 px-5 py-2.5 font-semibold text-forest transition-colors hover:bg-soft"
              >
                {dict.common.directions}
              </a>
            </article>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-charcoal/70">{page.bothCentresNote}</p>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <div className="relative h-64 overflow-hidden rounded-3xl sm:h-80">
            <Image
              src={images.cropRows.src}
              alt={bn ? images.cropRows.altBn : images.cropRows.altEn}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
              {page.coverageTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/80">
              {page.coverageText}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
