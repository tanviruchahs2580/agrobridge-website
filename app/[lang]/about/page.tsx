import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { LeadershipGrid } from "@/components/sections/LeadershipGrid";
import { Icon, type IconName } from "@/components/ui/icons";
import { Eyebrow, FeatureCard, IconBadge, PageHeader, Section, SectionHeading } from "@/components/ui/ui";
import { images } from "@/data/images";
import { leadership } from "@/data/leadership";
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
    path: "/about",
    title: dict.nav.about,
    description: dict.pages.about.intro,
  });
}

const PHILOSOPHY_ICONS: IconName[] = ["expert", "smartphone", "pin", "shield"];
const GOVERNANCE_ICONS: IconName[] = ["store", "chart", "leaf", "database"];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.about;
  const bn = lang === "bn";

  const nextLinks: Array<{ icon: IconName; path: string; title: string; text: string }> = [
    { icon: "compass", path: "/about/our-story", title: page.ourStory.title, text: page.ourStory.intro },
    {
      icon: "shield",
      path: "/quality-compliance",
      title: page.aboutCompliance.title,
      text: page.aboutCompliance.intro,
    },
  ];

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      {/* Vision & mission */}
      <Section labelledBy="vision-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={images.cornRows.src}
                alt={bn ? images.cornRows.altBn : images.cornRows.altEn}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-charcoal/70">{dict.hero.imageCaption}</figcaption>
          </figure>
          <div className="space-y-10">
            <div>
              <Eyebrow>{page.visionTitle}</Eyebrow>
              <h2 id="vision-title" className="mt-4 text-2xl font-bold leading-snug text-charcoal sm:text-3xl">
                {page.vision}
              </h2>
            </div>
            <div className="border-t border-line pt-10">
              <Eyebrow>{page.missionTitle}</Eyebrow>
              <p className="mt-4 text-xl leading-relaxed text-charcoal/85">{page.mission}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* How we operate */}
      <Section tone="soft" labelledBy="philosophy-title">
        <SectionHeading id="philosophy-title" title={page.philosophyTitle} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.philosophy.map((item, index) => (
            <FeatureCard key={item.title} icon={PHILOSOPHY_ICONS[index] ?? "leaf"} title={item.title} text={item.text} />
          ))}
        </div>
      </Section>

      {/* Positioning + maturity */}
      <Section labelledBy="positioning-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="positioning-title" title={page.positioningTitle} />
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-charcoal/80">{page.positioning}</p>
            <div className="mt-10 rounded-2xl border-l-4 border-harvest bg-soft p-7 sm:p-8">
              <h3 className="text-lg font-bold text-charcoal">{page.maturityTitle}</h3>
              <p className="mt-3 leading-relaxed text-charcoal/80">{page.maturity}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Governance */}
      <Section tone="dark" labelledBy="governance-title">
        <SectionHeading
          id="governance-title"
          tone="dark"
          eyebrow={page.governance.eyebrow}
          title={page.governance.title}
          lead={page.governance.lead}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.governance.areas.map((area, index) => (
            <FeatureCard
              key={area.title}
              tone="dark"
              icon={GOVERNANCE_ICONS[index] ?? "layers"}
              title={area.title}
              text={area.text}
            />
          ))}
        </div>
      </Section>

      {leadership.length > 0 ? (
        <Section labelledBy="leadership-title">
          <SectionHeading id="leadership-title" eyebrow={page.leadership.eyebrow} title={page.leadership.title} />
          <div className="mt-12">
            <LeadershipGrid leaders={leadership} lang={lang} />
          </div>
        </Section>
      ) : null}

      {/* Further reading */}
      <Section tone="soft">
        <div className="grid gap-5 md:grid-cols-2">
          {nextLinks.map((link) => (
            <Link
              key={link.path}
              href={localizedPath(lang, link.path)}
              className="group flex gap-5 rounded-2xl border border-line bg-white p-7 transition-shadow hover:border-forest/30 hover:shadow-[0_12px_32px_-12px_rgba(10,61,42,0.25)]"
            >
              <IconBadge name={link.icon} />
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-lg font-bold text-charcoal">
                  {link.title}
                  <Icon name="arrowRight" className="h-4 w-4 text-forest transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 block leading-relaxed text-charcoal/75">{link.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <ClosingCta lang={lang} dict={dict} />
    </>
  );
}
