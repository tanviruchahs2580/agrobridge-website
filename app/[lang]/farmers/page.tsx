import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
import { centres } from "@/data/centres";
import { siteConfig } from "@/config/site";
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
    path: "/farmers",
    title: dict.pages.farmers.title,
  });
}

export default async function FarmersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.farmers;
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({
    id: c.id,
    label: bn ? c.nameBn : c.nameEn,
  }));

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <ol className="grid gap-6 md:grid-cols-3">
          {page.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-charcoal/10 p-6"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-base font-bold text-white"
              >
                {index + 1}
              </span>
              <h2 className="mt-4 text-lg font-bold text-charcoal">{step.title}</h2>
              <p className="mt-2 leading-relaxed text-charcoal/75">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-charcoal">{page.helpTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {page.helpItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-charcoal/85">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-forest"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="self-start rounded-2xl bg-soft p-6 leading-relaxed text-charcoal/80">
            {page.complaintText}
          </p>
        </div>

        <h2 className="mt-14 text-2xl font-bold text-charcoal">{page.rights.title}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {page.rights.items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-charcoal/10 p-6"
            >
              <h3 className="font-bold text-charcoal">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-charcoal/75">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <section id="register" className="scroll-mt-24 border-t border-charcoal/10">
        <div className={`${containerClass} max-w-3xl py-14 sm:py-20`}>
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            {page.registrationTitle}
          </h2>
          <p className="mt-3 leading-relaxed text-charcoal/75">
            {page.registrationNote}
          </p>
          <div className="mt-8">
            <LeadForm
              labels={dict.forms}
              common={dict.common}
              defaultType="farmer" lockType="farmer" phoneDisplay={siteConfig.phoneDisplay}
              centreOptions={centreOptions}
            />
          </div>
        </div>
      </section>
    </>
  );
}
