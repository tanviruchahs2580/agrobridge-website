import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { LeadForm } from "@/components/forms/LeadForm";
import { CentreLinks } from "@/components/sections/CentreLinks";
import { FormLayout } from "@/components/sections/FormLayout";
import {
  ButtonLink,
  CheckList,
  PageHeader,
  Section,
  SectionHeading,
  StatusBadge,
  TextLink,
} from "@/components/ui/ui";
import { centres } from "@/data/centres";
import { siteConfig } from "@/config/site";
import { servicePhotos } from "@/data/service-photos";
import { serviceBySlug, services } from "@/data/services";
import { localizedPath, type Locale } from "@/i18n/locales";
import { PhotoCreditLine } from "./PhotoCredits";
import { ServiceCard } from "./ServiceCard";

/**
 * Request block shared by every service page: what happens after a
 * request and the centres (left), the locked service-request form (right).
 */
export function ServiceRequestSection({
  lang,
  dict,
  title,
  text,
}: {
  lang: Locale;
  dict: Dictionary;
  title: string;
  text: string;
}) {
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({ id: c.id, label: bn ? c.nameBn : c.nameEn }));
  return (
    <FormLayout
      id="request"
      eyebrow={dict.common.requestService}
      title={title}
      lead={text}
      aside={<CentreLinks lang={lang} />}
    >
      <LeadForm
        labels={dict.forms}
        common={dict.common}
        defaultType="service"
        lockType="service"
        phoneDisplay={siteConfig.phoneDisplay}
        centreOptions={centreOptions}
      />
    </FormLayout>
  );
}

export function ServiceSubPage({
  lang,
  dict,
  serviceSlug,
  title,
  intro,
  points,
  howTitle,
  howText,
}: {
  lang: Locale;
  dict: Dictionary;
  /** Canonical record in src/data/services.ts (status, icon, related). */
  serviceSlug: string;
  title: string;
  intro: string;
  points: string[];
  howTitle: string;
  howText: string;
}) {
  const bn = lang === "bn";
  const service = serviceBySlug(serviceSlug);
  const photo = servicePhotos[serviceSlug];
  // Next three services in catalogue order (wrapping), so every page
  // cross-links to different neighbours.
  const start = Math.max(0, services.findIndex((s) => s.slug === serviceSlug));
  const related = [1, 2, 3].map((offset) => services[(start + offset) % services.length]);

  return (
    <>
      <PageHeader eyebrow={dict.pages.services.eyebrow} title={title} intro={intro}>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="#request" variant="gold" icon>
            {dict.common.requestService}
          </ButtonLink>
          <ButtonLink href={localizedPath(lang, "/locations")} variant="outlineLight">
            {dict.common.findCentre}
          </ButtonLink>
          {service ? (
            <span className="ml-1 inline-flex items-center gap-2 text-sm text-white/75">
              {dict.common.statusLabel}:
              <StatusBadge status={service.status} labels={dict.common} />
            </span>
          ) : null}
        </div>
      </PageHeader>

      <Section labelledBy="included-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {photo ? (
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-soft">
                <Image
                  src={photo.image}
                  alt={bn ? photo.altBn : photo.altEn}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photo.position ?? "center" }}
                />
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-charcoal/70">
                {dict.hero.imageCaption} · <PhotoCreditLine credit={photo.credit} label={dict.common.photoBy} />
              </figcaption>
            </figure>
          ) : null}
          <div>
            <SectionHeading id="included-title" title={dict.common.included} />
            <CheckList items={points} className="mt-8" />
          </div>
        </div>
      </Section>

      <ServiceRequestSection lang={lang} dict={dict} title={howTitle} text={howText} />

      <Section labelledBy="related-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="related-title" title={dict.common.relatedServices} />
          <TextLink href={localizedPath(lang, "/services")}>{dict.whatWeDo.viewAll}</TextLink>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => (
            <ServiceCard key={s.slug} service={s} lang={lang} dict={dict} />
          ))}
        </div>
      </Section>
    </>
  );
}
