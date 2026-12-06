import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ServiceCard } from "@/components/services/ServiceCard";
import {
  PrimaryLink,
  SecondaryLink,
  Section,
  SectionTitle,
  containerClass,
} from "@/components/ui/ui";
import { siteConfig } from "@/config/site";
import { centres } from "@/data/centres";
import { newsItems } from "@/data/content";
import { images } from "@/data/images";
import { snapshotMetrics } from "@/data/metrics";
import { services } from "@/data/services";
import { localizedPath } from "@/i18n/locales";
import { formatDisplayDate } from "@/lib/format";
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

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const bn = lang === "bn";
  const metrics = snapshotMetrics;

  const metricTiles = [
    { label: dict.snapshot.registeredFarmers, value: String(metrics.registeredFarmers) },
    { label: dict.snapshot.serviceCentres, value: String(metrics.serviceCentres) },
    {
      label: dict.snapshot.operatingArea,
      value: bn ? metrics.operatingArea.bn : metrics.operatingArea.en,
    },
    {
      label: dict.snapshot.digitalPlatform,
      value: bn ? metrics.digitalPlatform.bn : metrics.digitalPlatform.en,
    },
    { label: dict.snapshot.serviceCategories, value: String(metrics.serviceCategories) },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative flex items-end overflow-hidden bg-charcoal md:min-h-[86vh]">
        <Image
          src={images.hero.src}
          alt={bn ? images.hero.altBn : images.hero.altEn}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/10"
        />
        <div className={`relative ${containerClass} pb-28 pt-16 sm:pt-24 md:pb-20 md:pt-40`}>
          <p className="inline-flex rounded-full bg-forest-dark/60 px-3.5 py-1.5 text-[13px] font-bold tracking-wide text-white backdrop-blur-sm">
            {dict.hero.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-[2rem] font-bold leading-[1.25] tracking-tight text-white sm:text-5xl sm:leading-[1.15] lg:text-6xl">
            {dict.hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl">
            {dict.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryLink href={localizedPath(lang, "/services")}>
              {dict.hero.primaryCta}
            </PrimaryLink>
            <Link
              href={localizedPath(lang, "/about")}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              {dict.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Current snapshot */}
      <Section soft>
        <SectionTitle title={dict.snapshot.title} subtitle={dict.snapshot.subtitle} />
        <dl className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {metricTiles.map((tile) => (
            <div
              key={tile.label}
              className="rounded-2xl border border-charcoal/10 bg-white p-5"
            >
              <dd
                className={
                  tile.value.length <= 3
                    ? "text-3xl font-bold tabular-nums text-forest sm:text-4xl"
                    : "text-xl font-bold tabular-nums leading-snug text-forest sm:text-2xl"
                }
              >
                {tile.value}
              </dd>
              <dt className="mt-1.5 text-sm font-medium text-charcoal/70">
                {tile.label}
              </dt>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-3xl leading-relaxed text-charcoal/70">
          {dict.snapshot.note}
        </p>
        <p className="mt-2 text-sm text-charcoal/70">
          {dict.snapshot.footnote} {dict.common.lastUpdated}: {formatDisplayDate(metrics.lastUpdated, lang)}
        </p>
        <Link
          href={`${localizedPath(lang, "/impact")}#methodology`}
          className="mt-3 inline-block font-semibold text-forest underline-offset-4 hover:underline"
        >
          {dict.snapshot.verifyLink}
        </Link>
      </Section>

      {/* What we do */}
      <Section>
        <SectionTitle title={dict.whatWeDo.title} subtitle={dict.whatWeDo.subtitle} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} lang={lang} dict={dict} />
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section soft>
        <SectionTitle title={dict.howItWorks.title} subtitle={dict.howItWorks.subtitle} />
        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {dict.howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-charcoal/10 bg-white p-6"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-base font-bold text-white"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-charcoal">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-charcoal/75">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Physical network */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle title={dict.networkHome.title} />
            <p className="mt-4 text-lg leading-relaxed text-charcoal/75">
              {dict.networkHome.text}
            </p>
            <ul className="mt-6 space-y-3">
              {centres.map((centre) => (
                <li
                  key={centre.id}
                  className="flex flex-wrap items-baseline gap-x-3 rounded-xl border border-charcoal/10 bg-soft px-4 py-3"
                >
                  <span className="font-bold text-charcoal">
                    {bn ? centre.nameBn : centre.nameEn}
                  </span>
                  <span className="text-charcoal/70">
                    {bn ? centre.areaBn : centre.areaEn}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <SecondaryLink href={localizedPath(lang, "/locations")}>
                {dict.networkHome.cta}
              </SecondaryLink>
            </div>
          </div>
          <div className="relative h-72 overflow-hidden rounded-3xl sm:h-96">
            <Image
              src={images.riceField.src}
              alt={bn ? images.riceField.altBn : images.riceField.altEn}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Digital AgroBridge */}
      <section className="bg-forest-dark text-white">
        <div className={`${containerClass} grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2`}>
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
              {dict.appHome.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">
              {dict.appHome.text}
            </p>
            <ul className="mt-6 space-y-3">
              {dict.appHome.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="mt-1 h-5 w-5 shrink-0 text-sage"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                  <span className="text-white/90">{feature}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localizedPath(lang, "/technology/agrobridge-app")}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-forest-dark transition-colors hover:bg-soft"
              >
                {dict.appHome.cta}
              </Link>
              {siteConfig.androidAppUrl ? (
                <a
                  href={siteConfig.androidAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {dict.pages.technology.downloadCta}
                </a>
              ) : null}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[300px]">
            <div className="rounded-[2.5rem] border-[6px] border-charcoal bg-white p-4 text-charcoal shadow-2xl">
              <p className="text-center text-sm font-bold text-forest">AgroBridge</p>
              <div className="mt-4 space-y-2.5">
                {services.slice(0, 4).map((service) => (
                  <div
                    key={service.slug}
                    className="rounded-xl bg-soft px-3.5 py-2.5 text-sm font-medium"
                  >
                    {bn ? service.titleBn : service.titleEn}
                  </div>
                ))}
                <div className="rounded-xl bg-forest px-3.5 py-2.5 text-center text-sm font-semibold text-white">
                  {dict.common.getService}
                </div>
              </div>
              <p className="mt-4 text-center text-[11px] text-charcoal/70">
                {bn ? "চিত্রণমূলক প্রিভিউ" : "Illustrative preview"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Farmer stories — honest empty state until documented */}
      <Section>
        <div className="max-w-3xl">
          <SectionTitle title={dict.stories.title} />
          <p className="mt-4 rounded-2xl border border-dashed border-charcoal/25 bg-soft p-6 leading-relaxed text-charcoal/75">
            {dict.stories.text}
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-forest/25 bg-soft p-7 sm:p-9">
            <h2 className="text-2xl font-bold text-charcoal">
              {dict.investorHighlight.title}
            </h2>
            <p className="mt-3 leading-relaxed text-charcoal/75">
              {dict.investorHighlight.text}
            </p>
            <div className="mt-6">
              <PrimaryLink href={localizedPath(lang, "/investors")}>
                {dict.investorHighlight.cta}
              </PrimaryLink>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-charcoal">
              {dict.partnersHome.title}
            </h2>
            <p className="mt-3 leading-relaxed text-charcoal/75">
              {dict.partnersHome.text}
            </p>
            <div className="mt-5">
              <SecondaryLink href={localizedPath(lang, "/partners")}>
                {dict.partnersHome.cta}
              </SecondaryLink>
            </div>

            <h3 className="mt-10 text-lg font-bold text-charcoal">
              {dict.pages.news.title}
            </h3>
            <ul className="mt-3 divide-y divide-charcoal/10">
              {newsItems.map((item) => (
                <li key={item.slug} className="py-3.5">
                  <p className="text-xs font-semibold text-charcoal/70">
                    {formatDisplayDate(item.date, lang)}
                  </p>
                  <Link
                    href={localizedPath(lang, "/news")}
                    className="mt-0.5 block font-medium text-charcoal underline-offset-4 hover:text-forest hover:underline"
                  >
                    {bn ? item.titleBn : item.titleEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
