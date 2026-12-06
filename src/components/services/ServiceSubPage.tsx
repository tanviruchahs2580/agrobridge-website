import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
import { centres } from "@/data/centres";
import { siteConfig } from "@/config/site";
import { images, type ImageKey } from "@/data/images";
import type { Locale } from "@/i18n/locales";

export function ServiceSubPage({
  lang,
  dict,
  title,
  intro,
  imageKey,
  points,
  howTitle,
  howText,
}: {
  lang: Locale;
  dict: Dictionary;
  title: string;
  intro: string;
  imageKey: ImageKey;
  points: string[];
  howTitle: string;
  howText: string;
}) {
  const image = images[imageKey];
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({
    id: c.id,
    label: bn ? c.nameBn : c.nameEn,
  }));

  return (
    <>
      <PageHeader title={title} intro={intro} />
      <Section>
        <div className="relative h-64 overflow-hidden rounded-3xl sm:h-80">
          <Image
            src={image.src}
            alt={bn ? image.altBn : image.altEn}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 rounded-2xl border border-charcoal/10 bg-white p-5"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12.5l5 5L20 6.5" />
              </svg>
              <span className="leading-relaxed text-charcoal/85">{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-3xl bg-soft p-7 sm:p-9">
          <h2 className="text-xl font-bold text-charcoal">{howTitle}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/75">{howText}</p>
        </div>
      </Section>

      <section id="request" className="scroll-mt-24 border-t border-charcoal/10">
        <div className={`${containerClass} max-w-3xl py-14 sm:py-20`}>
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            {dict.common.requestService}
          </h2>
          <div className="mt-8">
            <LeadForm
              labels={dict.forms}
              common={dict.common}
              defaultType="service" lockType="service" phoneDisplay={siteConfig.phoneDisplay}
              centreOptions={centreOptions}
            />
          </div>
        </div>
      </section>
    </>
  );
}
