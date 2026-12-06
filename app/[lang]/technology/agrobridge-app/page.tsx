import Image from "next/image";
import type { Metadata } from "next";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { type IconName } from "@/components/ui/icons";
import {
  ButtonLink,
  CtaBand,
  IconBadge,
  PageHeader,
  Section,
  SectionHeading,
  StatusBadge,
} from "@/components/ui/ui";
import { siteConfig } from "@/config/site";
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
    path: "/technology/agrobridge-app",
    title: dict.pages.technology.title,
    description: dict.pages.technology.intro,
  });
}

const FEATURE_ICONS: IconName[] = ["users", "clipboard", "store"];

export default async function TechnologyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.technology;
  const bn = lang === "bn";
  const appUrl = siteConfig.androidAppUrl;

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
        <div className="flex flex-wrap gap-3">
          {appUrl ? (
            <ButtonLink href={appUrl} variant="gold" icon>
              {page.downloadCta}
            </ButtonLink>
          ) : null}
          <ButtonLink href={localizedPath(lang, "/locations")} variant={appUrl ? "outlineLight" : "gold"}>
            {dict.common.findCentre}
          </ButtonLink>
        </div>
      </PageHeader>

      <Section labelledBy="available-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={images.farmerTech.src}
                alt={bn ? images.farmerTech.altBn : images.farmerTech.altEn}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-charcoal/70">{dict.hero.imageCaption}</figcaption>
          </figure>
          <div>
            <SectionHeading id="available-title" title={page.availableTitle} />
            <ul className="mt-8 space-y-4">
              {page.availableItems.map((item, index) => (
                <li key={item.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                  <IconBadge name={FEATURE_ICONS[index] ?? "smartphone"} />
                  <div>
                    <h3 className="font-bold text-charcoal">{item.title}</h3>
                    <p className="mt-1 leading-relaxed text-charcoal/75">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="dark" labelledBy="integration-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading id="integration-title" tone="dark" title={page.integrationTitle} lead={page.integrationText} />
          <ArchitectureDiagram labels={dict.appHome.architecture} />
        </div>
      </Section>

      <Section tone="soft" labelledBy="roadmap-title">
        <SectionHeading id="roadmap-title" title={page.roadmapTitle} lead={page.roadmapText} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {page.roadmapItems.map((item) => (
            <li key={item} className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-white p-6">
              <span className="font-semibold text-charcoal">{item}</span>
              <StatusBadge status="coming-soon" labels={dict.common} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title={page.downloadTitle} text={page.downloadText}>
        {appUrl ? (
          <ButtonLink href={appUrl} variant="gold" icon>
            {page.downloadCta}
          </ButtonLink>
        ) : null}
        <ButtonLink href={localizedPath(lang, "/locations")} variant={appUrl ? "outlineLight" : "gold"}>
          {dict.common.findCentre}
        </ButtonLink>
      </CtaBand>
    </>
  );
}
