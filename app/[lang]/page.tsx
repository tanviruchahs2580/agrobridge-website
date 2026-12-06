import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { MarketStats } from "@/components/sections/MarketStats";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { Icon, type IconName } from "@/components/ui/icons";
import {
  ButtonLink,
  CheckList,
  Eyebrow,
  FeatureCard,
  IconBadge,
  NumberedSteps,
  Section,
  SectionHeading,
  SourceNote,
  StatGrid,
  TextLink,
  containerClass,
} from "@/components/ui/ui";
import { siteConfig } from "@/config/site";
import { centres } from "@/data/centres";
import { images } from "@/data/images";
import { snapshotMetrics } from "@/data/metrics";
import { services } from "@/data/services";
import { localizedPath } from "@/i18n/locales";
import { formatCount, formatDisplayDate } from "@/lib/format";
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
    path: "",
    title: dict.meta.siteName,
    description: dict.meta.defaultDescription,
  });
}

const PILLAR_ICONS: IconName[] = ["store", "drone", "expert", "smartphone"];
const AUDIENCES: Array<{ icon: IconName; path: string }> = [
  { icon: "sprout", path: "/farmers" },
  { icon: "chart", path: "/investors" },
  { icon: "handshake", path: "/partners" },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const bn = lang === "bn";
  const metrics = snapshotMetrics;

  return (
    <>
      {/* Hero */}
      <section className="surface-dark relative isolate overflow-hidden bg-brand-900 text-white">
        <Image
          src={images.hero.src}
          alt={bn ? images.hero.altBn : images.hero.altEn}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-900 via-brand-900/75 to-brand-900/30 lg:bg-gradient-to-r lg:from-brand-900/95 lg:via-brand-900/70 lg:to-brand-900/10"
        />
        <div className={`${containerClass} pb-36 pt-20 sm:pt-28 lg:pb-44 lg:pt-36`}>
          <div className="max-w-3xl">
            <Eyebrow tone="gold">{dict.hero.eyebrow}</Eyebrow>
            <h1 className="mt-5 text-[2.15rem] font-bold leading-[1.2] tracking-tight sm:text-5xl sm:leading-[1.12] lg:text-[3.6rem]">
              {dict.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
              {dict.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={localizedPath(lang, "/services")} variant="gold" icon>
                {dict.hero.primaryCta}
              </ButtonLink>
              <ButtonLink href={localizedPath(lang, "/investors")} variant="outlineLight">
                {dict.hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>
        </div>
        <p className="absolute bottom-24 right-5 text-[11px] text-white/70 sm:right-8 lg:bottom-32">
          {dict.hero.imageCaption}
        </p>
      </section>

      {/* Operating snapshot — overlaps the hero */}
      <section aria-labelledby="snapshot-title" className="relative z-10 -mt-20 lg:-mt-24">
        <div className={containerClass}>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgba(7,42,29,0.45)] sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>{dict.snapshot.eyebrow}</Eyebrow>
                <h2 id="snapshot-title" className="mt-3 text-xl font-bold text-charcoal sm:text-2xl">
                  {dict.snapshot.title}
                </h2>
              </div>
              <TextLink href={`${localizedPath(lang, "/impact")}#methodology`}>{dict.snapshot.verifyLink}</TextLink>
            </div>
            <div className="mt-6">
              <StatGrid
                items={[
                  { value: formatCount(metrics.serviceCentres, lang), label: dict.snapshot.serviceCentres },
                  { value: formatCount(metrics.registeredFarmers, lang), label: dict.snapshot.registeredFarmers },
                  { value: formatCount(metrics.serviceCategories, lang), label: dict.snapshot.serviceCategories },
                  {
                    value: dict.snapshot.operatingDistrictValue,
                    label: dict.snapshot.operatingDistrict,
                    hint: dict.snapshot.operatingDistrictHint,
                  },
                ]}
              />
            </div>
            <SourceNote>
              {dict.snapshot.note.replace("{date}", formatDisplayDate(metrics.lastUpdated, lang))}
            </SourceNote>
          </div>
        </div>
      </section>

      {/* The model */}
      <Section labelledBy="model-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="model-title" eyebrow={dict.model.eyebrow} title={dict.model.title} lead={dict.model.lead} />
            <div className="mt-8">
              <TextLink href={localizedPath(lang, "/business-model")}>{dict.model.cta}</TextLink>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {dict.model.pillars.map((pillar, index) => (
              <FeatureCard key={pillar.title} icon={PILLAR_ICONS[index]} title={pillar.title} text={pillar.text} />
            ))}
          </div>
        </div>
      </Section>

      {/* Products & services */}
      <Section tone="soft" labelledBy="services-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="services-title"
            eyebrow={dict.whatWeDo.eyebrow}
            title={dict.whatWeDo.title}
            lead={dict.whatWeDo.subtitle}
          />
          <TextLink href={localizedPath(lang, "/services")}>{dict.whatWeDo.viewAll}</TextLink>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} lang={lang} dict={dict} />
          ))}
          <Link
            href={localizedPath(lang, "/locations")}
            className="surface-dark group flex flex-col justify-between rounded-2xl bg-forest-dark p-7 text-white transition-colors hover:bg-brand-900"
          >
            <IconBadge name="pin" tone="dark" />
            <span className="mt-6 block text-lg font-bold leading-snug">{dict.common.findCentre}</span>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-harvest">
              {dict.networkHome.cta}
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </Section>

      {/* Market context */}
      <Section tone="brand" labelledBy="market-title">
        <SectionHeading
          id="market-title"
          tone="dark"
          eyebrow={dict.market.eyebrow}
          title={dict.market.title}
          lead={dict.market.lead}
        />
        <div className="mt-12">
          <MarketStats market={dict.market} sourceLabel={dict.common.sourceLabel} tone="dark" />
        </div>
      </Section>

      {/* How it works */}
      <Section labelledBy="how-title">
        <SectionHeading
          id="how-title"
          eyebrow={dict.howItWorks.eyebrow}
          title={dict.howItWorks.title}
          lead={dict.howItWorks.subtitle}
        />
        <div className="mt-12">
          <NumberedSteps lang={lang} steps={dict.howItWorks.steps} />
        </div>
      </Section>

      {/* Network */}
      <Section tone="soft" labelledBy="network-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="network-title"
              eyebrow={dict.networkHome.eyebrow}
              title={dict.networkHome.title}
              lead={dict.networkHome.text}
            />
            <ul className="mt-8 space-y-3">
              {centres.map((centre) => (
                <li key={centre.id}>
                  <Link
                    href={localizedPath(lang, `/locations/${centre.id}`)}
                    className="group flex items-center gap-4 rounded-xl border border-line bg-white p-4 transition-colors hover:border-forest/30"
                  >
                    <IconBadge name="store" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-charcoal">{bn ? centre.nameBn : centre.nameEn}</span>
                      <span className="block text-sm text-charcoal/70">{bn ? centre.areaBn : centre.areaEn}</span>
                    </span>
                    <span className="hidden text-xs font-semibold text-forest sm:inline">
                      {dict.pages.locations.statusOperating}
                    </span>
                    <Icon name="arrowRight" className="h-4 w-4 text-forest transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href={localizedPath(lang, "/locations")} variant="secondary" icon>
                {dict.networkHome.cta}
              </ButtonLink>
            </div>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={images.wheatField.src}
                alt={bn ? images.wheatField.altBn : images.wheatField.altEn}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-charcoal/70">{dict.hero.imageCaption}</figcaption>
          </figure>
        </div>
      </Section>

      {/* Technology */}
      <Section tone="dark" labelledBy="tech-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="tech-title"
              tone="dark"
              eyebrow={dict.appHome.eyebrow}
              title={dict.appHome.title}
              lead={dict.appHome.text}
            />
            <CheckList items={dict.appHome.features} tone="dark" className="mt-8" />
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={localizedPath(lang, "/technology/agrobridge-app")} variant="light" icon>
                {dict.appHome.cta}
              </ButtonLink>
              {siteConfig.androidAppUrl ? (
                <ButtonLink href={siteConfig.androidAppUrl} variant="outlineLight">
                  {dict.pages.technology.downloadCta}
                </ButtonLink>
              ) : null}
            </div>
          </div>
          <ArchitectureDiagram labels={dict.appHome.architecture} />
        </div>
      </Section>

      {/* Audiences */}
      <Section labelledBy="audiences-title">
        <SectionHeading id="audiences-title" eyebrow={dict.audiences.eyebrow} title={dict.audiences.title} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {dict.audiences.items.map((item, index) => (
            <Link
              key={item.title}
              href={localizedPath(lang, AUDIENCES[index].path)}
              className="group flex flex-col rounded-2xl border border-line bg-white p-7 transition-shadow hover:border-forest/30 hover:shadow-[0_12px_32px_-12px_rgba(10,61,42,0.25)]"
            >
              <IconBadge name={AUDIENCES[index].icon} size="lg" />
              <span className="mt-6 block text-xl font-bold text-charcoal">{item.title}</span>
              <span className="mt-2.5 block flex-1 leading-relaxed text-charcoal/75">{item.text}</span>
              <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-forest">
                {item.cta}
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <ClosingCta lang={lang} dict={dict} />
    </>
  );
}
