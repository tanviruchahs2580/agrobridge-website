import Link from "next/link";
import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import {
  PageHeader,
  PrimaryLink,
  Section,
  StatusBadge,
  containerClass,
  statusFromKey,
} from "@/components/ui/ui";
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
    path: "/investors",
    title: dict.pages.investors.title,
  });
}

function InvestorHeading({ children }: { children: string }) {
  return (
    <h2 className="text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
      {children}
    </h2>
  );
}

export default async function InvestorsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.investors;
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({
    id: c.id,
    label: bn ? c.nameBn : c.nameEn,
  }));

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} />
      <Section>
        <InvestorHeading>{page.atAGlance.title}</InvestorHeading>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {page.atAGlance.items.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-forest/20 bg-soft p-5"
            >
              <dt className="text-sm font-semibold text-charcoal/60">{item.label}</dt>
              <dd className="mt-1.5 font-bold leading-snug text-charcoal">{item.value}</dd>
            </div>
          ))}
        </dl>
        <article className="mt-8 rounded-3xl border border-dashed border-charcoal/25 bg-white p-7">
          <h3 className="text-lg font-bold text-charcoal">{page.team.title}</h3>
          <p className="mt-2 max-w-3xl leading-relaxed text-charcoal/80">{page.team.text}</p>
        </article>

        <div className="mt-14 grid gap-14 lg:grid-cols-2">
          <div>
            <InvestorHeading>{page.problemTitle}</InvestorHeading>
            <ul className="mt-5 space-y-3">
              {page.problemPoints.map((point) => (
                <li
                  key={point}
                  className="rounded-xl bg-soft px-5 py-4 leading-relaxed text-charcoal/85"
                >
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed text-charcoal/70">{page.problemNote}</p>
          </div>

          <div>
            <InvestorHeading>{page.solutionTitle}</InvestorHeading>
            <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
              {page.solutionText}
            </p>

            <InvestorHeading>{page.tractionTitle}</InvestorHeading>
            <ul className="mt-5 space-y-2.5">
              {page.tractionItems.map((item) => (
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
            <p className="mt-4 leading-relaxed text-charcoal/70">
              {page.tractionNote}
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-soft p-7 sm:p-9">
          <InvestorHeading>{page.modelTitle}</InvestorHeading>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/80">
            {page.modelText}
          </p>
          <Link
            href={localizedPath(lang, "/business-model")}
            className="mt-4 inline-block font-semibold text-forest underline-offset-4 hover:underline"
          >
            {dict.nav.businessModel}
          </Link>
        </div>

        <div className="mt-16">
          <InvestorHeading>{page.unitEconomics.title}</InvestorHeading>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/75">
            {page.unitEconomics.intro}
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-charcoal/10">
            <table className="w-full min-w-[560px] text-left">
              <tbody>
                {page.unitEconomics.rows.map((row) => (
                  <tr key={row.name} className="border-t border-charcoal/10 first:border-t-0">
                    <td className="px-5 py-4 font-medium text-charcoal">{row.name}</td>
                    <td className="px-5 py-4 text-charcoal/75">{row.desc}</td>
                    <td className="px-5 py-4 text-right font-semibold text-charcoal/50">
                      {dict.common.notReported}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-16">
          <InvestorHeading>{page.expansionTitle}</InvestorHeading>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.phases.map((phase) => (
            <article
              key={phase.name}
              className="rounded-2xl border border-charcoal/10 p-6"
            >
              <StatusBadge
                status={statusFromKey(
                  phase.statusKey as "available" | "pilot" | "comingSoon",
                )}
                labels={dict.common}
              />
              <h3 className="mt-3 font-bold text-charcoal">{phase.name}</h3>
              <p className="mt-2 leading-relaxed text-charcoal/75">{phase.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-charcoal/70">{page.expansionNote}</p>

        <div className="mt-14 rounded-3xl bg-soft p-7 sm:p-9">
          <InvestorHeading>{page.expansionPlaybook.title}</InvestorHeading>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/80">
            {page.expansionPlaybook.intro}
          </p>
          <ol className="mt-5 space-y-2.5">
            {page.expansionPlaybook.steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-charcoal/85">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-white"
                >
                  {index + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14">
          <InvestorHeading>{page.risks.title}</InvestorHeading>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {page.risks.items.map((risk) => (
              <article
                key={risk.title}
                className="rounded-2xl border border-charcoal/10 p-6"
              >
                <h3 className="font-bold text-charcoal">{risk.title}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/75">{risk.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-forest/25 bg-soft p-7 sm:p-9">
          <InvestorHeading>{page.capitalPlan.title}</InvestorHeading>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/80">
            {page.capitalPlan.text}
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <InvestorHeading>{page.fundingTitle}</InvestorHeading>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {page.fundingAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-xl border border-charcoal/10 px-4 py-3 text-[15px] leading-relaxed text-charcoal/85"
                >
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed text-charcoal/70">{page.fundingNote}</p>
          </div>

          <div className="rounded-3xl border border-forest/25 bg-soft p-7 sm:p-8">
            <InvestorHeading>{page.dataRoomTitle}</InvestorHeading>
            <p className="mt-3 leading-relaxed text-charcoal/80">
              {page.dataRoomText}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PrimaryLink href="#request-deck">
                {page.requestDeckCta}
              </PrimaryLink>
              <Link
                href={localizedPath(lang, "/contact")}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-forest/40 px-6 py-3 font-semibold text-forest transition-colors hover:bg-white"
              >
                {page.discussCta}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <section id="request-deck" className="scroll-mt-24 border-t border-charcoal/10">
        <div className={`${containerClass} max-w-3xl py-14 sm:py-20`}>
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            {page.requestDeckCta}
          </h2>
          <div className="mt-8">
            <LeadForm
              labels={dict.forms}
              common={dict.common}
              defaultType="investor" lockType="investor" phoneDisplay={siteConfig.phoneDisplay}
              centreOptions={centreOptions}
            />
          </div>
        </div>
      </section>
    </>
  );
}
