import Link from "next/link";
import type { Metadata } from "next";
import { PartnerApplication } from "@/components/sections/PartnerApplication";
import { Icon, type IconName } from "@/components/ui/icons";
import { ButtonLink, IconBadge, PageHeader, Section } from "@/components/ui/ui";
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
    title: dict.nav.partners,
    description: dict.pages.partners.intro,
  });
}

const CARDS: Array<{ icon: IconName; path: string }> = [
  { icon: "truck", path: "/partners/suppliers" },
  { icon: "drone", path: "/partners/suppliers" },
  { icon: "handshake", path: "/partners/institutions" },
];

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.partners;

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
        <ButtonLink href="#apply" variant="gold" icon>
          {page.formTitle}
        </ButtonLink>
      </PageHeader>
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {page.cards.map((card, index) => (
            <Link
              key={card.title}
              href={localizedPath(lang, CARDS[index]?.path ?? "/partners")}
              className="group flex flex-col rounded-2xl border border-line bg-white p-7 transition-shadow hover:border-forest/30 hover:shadow-[0_12px_32px_-12px_rgba(10,61,42,0.25)]"
            >
              <IconBadge name={CARDS[index]?.icon ?? "handshake"} size="lg" />
              <span className="mt-6 block text-xl font-bold text-charcoal">{card.title}</span>
              <span className="mt-2.5 block flex-1 leading-relaxed text-charcoal/75">{card.text}</span>
              <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-forest">
                {card.cta}
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <PartnerApplication lang={lang} dict={dict} title={page.formTitle} lead={page.intro} />
    </>
  );
}
