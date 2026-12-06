import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
    description: dict.pages.locations.intro,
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
  const others = centres.filter((c) => c.id !== centre.id);

  const facts: Array<[string, string]> = [
    [dict.common.statusLabel, page.statusOperating],
    [page.districtLabel, dict.snapshot.operatingDistrictValue],
    [page.areaLabel, bn ? centre.areaBn : centre.areaEn],
  ];

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={bn ? centre.nameBn : centre.nameEn} intro={bn ? centre.areaBn : centre.areaEn}>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href={localizedPath(lang, "/contact")} variant="gold" icon>
            {dict.common.askDirections}
          </ButtonLink>
          <ButtonLink href={localizedPath(lang, "/services")} variant="outlineLight">
            {dict.common.requestService}
          </ButtonLink>
        </div>
      </PageHeader>

      <Section labelledBy="services-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-line bg-white p-7">
              <div className="flex items-center justify-between gap-4">
                <IconBadge name="store" />
                <StatusBadge status="available" labels={dict.common} current={page.statusOperating} />
              </div>
              <dl className="mt-6 divide-y divide-line">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-3 text-[15px]">
                    <dt className="text-charcoal/70">{label}</dt>
                    <dd className="text-right font-semibold text-charcoal">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading id="services-title" title={page.servicesAtCentre} lead={page.coreServicesNote} />
            <div className="mt-6">
              <TextLink href={localizedPath(lang, "/services")}>{dict.whatWeDo.viewAll}</TextLink>
            </div>
            <div className="mt-10 border-t border-line pt-10">
              <h2 className="text-xl font-bold text-charcoal">{page.coverageTitle}</h2>
              <p className="mt-3 leading-relaxed text-charcoal/75">{page.coverageText}</p>
            </div>
            {others.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-3">
                {others.map((other) => (
                  <li key={other.id}>
                    <Link
                      href={localizedPath(lang, `/locations/${other.id}`)}
                      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-forest hover:border-forest/40"
                    >
                      <Icon name="pin" className="h-4 w-4" />
                      {bn ? other.nameBn : other.nameEn}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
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
