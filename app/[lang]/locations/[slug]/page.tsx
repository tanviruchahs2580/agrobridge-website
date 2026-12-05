import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader, Section } from "@/components/ui/ui";
import { centres, mapsDirectionsUrl } from "@/data/centres";
import { services } from "@/data/services";
import { localizedPath } from "@/i18n/locales";
import { loadPage, pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return centres.map((centre) => ({ slug: centre.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  const { slug } = await params;
  const centre = centres.find((c) => c.id === slug);
  if (!centre) notFound();
  return pageMetadata({
    lang,
    dict,
    path: `/locations/${slug}`,
    title: lang === "bn" ? centre.nameBn : centre.nameEn,
  });
}

export default async function CentreProfilePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const { slug } = await params;
  const centre = centres.find((c) => c.id === slug);
  if (!centre) notFound();
  const bn = lang === "bn";
  const page = dict.pages.locations;
  const serviceTitle = (serviceSlug: string) => {
    const service = services.find((s) => s.slug === serviceSlug);
    if (!service) return serviceSlug;
    return bn ? service.titleBn : service.titleEn;
  };

  return (
    <>
      <PageHeader
        title={bn ? centre.nameBn : centre.nameEn}
        intro={bn ? centre.areaBn : centre.areaEn}
      />
      <Section>
        <div className="max-w-3xl">
          {centre.verificationStatus === "pending" ? (
            <p className="rounded-2xl border border-sage bg-sage/15 px-5 py-4 leading-relaxed text-charcoal/85">
              {page.pendingNote}
            </p>
          ) : null}

          <h2 className="mt-10 text-sm font-bold uppercase tracking-wide text-charcoal/50">
            {page.servicesAtCentre}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {centre.serviceSlugs.map((serviceSlug) => (
              <li
                key={serviceSlug}
                className="rounded-full bg-soft px-3 py-1.5 text-sm font-medium text-charcoal/85"
              >
                {serviceTitle(serviceSlug)}
              </li>
            ))}
          </ul>

          <p className="mt-8 leading-relaxed text-charcoal/75">
            {page.coverageText}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={mapsDirectionsUrl(centre)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center rounded-full border border-forest/40 px-5 py-2.5 font-semibold text-forest transition-colors hover:bg-soft"
            >
              {dict.common.directions}
            </a>
            <Link
              href={localizedPath(lang, "/locations")}
              className="inline-flex min-h-12 items-center px-2 font-semibold text-forest underline-offset-4 hover:underline"
            >
              {page.title}
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
