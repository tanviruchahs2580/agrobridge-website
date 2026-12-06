import Image from "next/image";
import type { Metadata } from "next";
import { Icon } from "@/components/ui/icons";
import {
  ButtonLink,
  CtaBand,
  IconBadge,
  PageHeader,
  Section,
  SectionHeading,
  StatusBadge,
  TextLink,
} from "@/components/ui/ui";
import { phoneHref, siteConfig } from "@/config/site";
import { centres } from "@/data/centres";
import { images } from "@/data/images";
import { localizedPath } from "@/i18n/locales";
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
    description: dict.pages.locations.intro,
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

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {centres.map((centre) => (
            <article key={centre.id} className="flex flex-col rounded-2xl border border-line bg-white p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <IconBadge name="store" size="lg" />
                <StatusBadge status="available" labels={dict.common} current={page.statusOperating} />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-charcoal">{bn ? centre.nameBn : centre.nameEn}</h2>
              <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line text-[15px]">
                <div className="bg-soft px-4 py-3">
                  <dt className="text-sm text-charcoal/70">{page.districtLabel}</dt>
                  <dd className="mt-0.5 font-semibold text-charcoal">{dict.snapshot.operatingDistrictValue}</dd>
                </div>
                <div className="bg-soft px-4 py-3">
                  <dt className="text-sm text-charcoal/70">{page.areaLabel}</dt>
                  <dd className="mt-0.5 font-semibold text-charcoal">{bn ? centre.areaBn : centre.areaEn}</dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <TextLink href={localizedPath(lang, `/locations/${centre.id}`)}>{dict.common.centreProfile}</TextLink>
                <TextLink href={localizedPath(lang, "/contact")}>{dict.common.askDirections}</TextLink>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 flex max-w-4xl items-start gap-3 text-sm leading-relaxed text-charcoal/70">
          <Icon name="document" className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
          {page.coreServicesNote}
        </p>
      </Section>

      <Section tone="soft" labelledBy="coverage-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={images.cropRows.src}
                alt={bn ? images.cropRows.altBn : images.cropRows.altEn}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-charcoal/70">{dict.hero.imageCaption}</figcaption>
          </figure>
          <div>
            <SectionHeading id="coverage-title" title={page.coverageTitle} lead={page.coverageText} />
            <div className="mt-8">
              <TextLink href={`${localizedPath(lang, "/investors")}#strategy`}>{dict.pages.investors.roadmap.title}</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand title={page.visitTitle} text={page.visitText}>
        <ButtonLink href={localizedPath(lang, "/contact")} variant="gold" icon>
          {dict.common.contactUs}
        </ButtonLink>
        {phoneHref && siteConfig.phoneDisplay ? (
          <ButtonLink href={phoneHref} variant="outlineLight">
            {dict.common.callUs}: {siteConfig.phoneDisplay}
          </ButtonLink>
        ) : null}
      </CtaBand>
    </>
  );
}
