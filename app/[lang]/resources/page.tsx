import Link from "next/link";
import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/ui/icons";
import { IconBadge, PageHeader, Section } from "@/components/ui/ui";
import { resourceArticles } from "@/data/content";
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
    path: "/resources",
    title: dict.pages.resources.title,
    description: dict.pages.resources.intro,
  });
}

const ARTICLE_ICONS: Record<string, IconName> = {
  "safe-pesticide-use": "shield",
  "fertilizer-basics": "sack",
  "preparing-for-drone-service": "drone",
};

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const bn = lang === "bn";

  return (
    <>
      <PageHeader eyebrow={dict.pages.resources.eyebrow} title={dict.pages.resources.title} intro={dict.pages.resources.intro} />
      <Section tone="soft">
        <div className="grid gap-5 md:grid-cols-3">
          {resourceArticles.map((article) => (
            <article
              key={article.slug}
              className="group relative flex flex-col rounded-2xl border border-line bg-white p-7 transition-shadow hover:border-forest/30 hover:shadow-[0_12px_32px_-12px_rgba(10,61,42,0.25)] has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-forest has-[:focus-visible]:ring-offset-2"
            >
              <div className="flex items-start justify-between gap-4">
                <IconBadge name={ARTICLE_ICONS[article.slug] ?? "leaf"} />
                <span className="rounded-full bg-soft px-2.5 py-1 text-xs font-semibold text-charcoal/75">
                  {dict.pages.resources.guidanceLabel}
                </span>
              </div>
              <h2 className="mt-6 text-lg font-bold leading-snug text-charcoal">
                <Link
                  href={localizedPath(lang, `/resources/${article.slug}`)}
                  className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
                >
                  {bn ? article.titleBn : article.titleEn}
                </Link>
              </h2>
              <p className="mt-2.5 flex-1 leading-relaxed text-charcoal/75">{bn ? article.summaryBn : article.summaryEn}</p>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
                <span className="text-xs text-charcoal/70">
                  {dict.common.lastUpdated}: {formatDisplayDate(article.updated, lang)}
                </span>
                <span aria-hidden="true" className="inline-flex items-center gap-1 text-sm font-semibold text-forest">
                  {dict.common.readMore}
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
