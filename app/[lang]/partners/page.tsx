import Link from "next/link";
import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
import { centres } from "@/data/centres";
import { siteConfig } from "@/config/site";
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
    path: "/partners",
    title: dict.pages.partners.title,
  });
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.partners;
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({
    id: c.id,
    label: bn ? c.nameBn : c.nameEn,
  }));

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {page.cards.map((card, index) => (
            <article
              key={card.title}
              className="flex flex-col rounded-3xl border border-charcoal/10 p-7"
            >
              <h2 className="text-xl font-bold text-charcoal">{card.title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-charcoal/75">
                {card.text}
              </p>
              <Link
                href={localizedPath(
                  lang,
                  index === 2 ? "/partners/institutions" : "/partners/suppliers",
                )}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-5 py-2.5 font-semibold text-white transition-colors hover:bg-forest-dark"
              >
                {card.cta}
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-charcoal/60">{page.logosNote}</p>
      </Section>

      <section id="apply" className="scroll-mt-24 border-t border-charcoal/10">
        <div className={`${containerClass} max-w-3xl py-14 sm:py-20`}>
          <LeadForm
            labels={dict.forms}
            common={dict.common}
            defaultType="partner" lockType="partner" phoneDisplay={siteConfig.phoneDisplay}
            centreOptions={centreOptions}
          />
        </div>
      </section>
    </>
  );
}
