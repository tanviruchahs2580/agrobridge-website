import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/ui/icons";
import { ButtonLink, CtaBand, FeatureCard, PageHeader, Section, SectionHeading } from "@/components/ui/ui";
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
    path: "/quality-compliance",
    title: dict.pages.compliance.title,
    description: dict.pages.compliance.intro,
  });
}

const POLICY_ICONS: IconName[] = ["document", "clipboard", "shield", "truck", "lock", "message"];

export default async function CompliancePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.compliance;

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      <Section labelledBy="policies-title">
        <SectionHeading id="policies-title" title={page.policiesTitle} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {page.items.map((item, index) => (
            <FeatureCard key={item.title} icon={POLICY_ICONS[index] ?? "shield"} title={item.title} text={item.text} />
          ))}
        </div>
      </Section>

      <Section tone="soft" labelledBy="areas-title">
        <SectionHeading id="areas-title" title={page.areasTitle} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {page.areas.map((area) => (
            <li key={area.title} className="bg-white p-6">
              <Icon name="scale" className="h-5 w-5 text-forest" />
              <h3 className="mt-4 font-bold text-charcoal">{area.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-charcoal/75">{area.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title={page.docsTitle} text={page.docsText}>
        <ButtonLink href={`${localizedPath(lang, "/investors")}#enquiry`} variant="gold" icon>
          {dict.nav.investorRelations}
        </ButtonLink>
        <ButtonLink href={`${localizedPath(lang, "/partners")}#apply`} variant="outlineLight">
          {dict.nav.partners}
        </ButtonLink>
      </CtaBand>
    </>
  );
}
