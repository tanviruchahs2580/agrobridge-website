import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/ui/icons";
import { PageHeader, Section, TextLink } from "@/components/ui/ui";
import { newsItems } from "@/data/content";
import { localizedPath } from "@/i18n/locales";
import { formatDisplayDate } from "@/lib/format";
import { loadPage, pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  const base = pageMetadata({
    lang,
    dict,
    path: "/news",
    title: dict.pages.news.title,
    description: dict.pages.news.intro,
  });
  // An empty newsroom is kept out of search results until it has content.
  return newsItems.length === 0 ? { ...base, robots: { index: false, follow: true } } : base;
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const bn = lang === "bn";

  return (
    <>
      <PageHeader eyebrow={dict.meta.siteName} title={dict.pages.news.title} intro={dict.pages.news.intro} />
      <Section>
        {newsItems.length === 0 ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-soft p-8 text-center">
            <Icon name="document" className="mx-auto h-8 w-8 text-forest" />
            <p className="mt-4 text-lg leading-relaxed text-charcoal/80">{dict.pages.news.emptyText}</p>
            <div className="mt-6 flex justify-center">
              <TextLink href={localizedPath(lang, "/contact")}>{dict.common.contactUs}</TextLink>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {newsItems.map((item) => (
              <article key={item.slug} className="flex flex-col rounded-2xl border border-line bg-white p-7">
                <time dateTime={item.date} className="text-xs font-semibold uppercase tracking-[0.1em] text-harvest-ink">
                  {formatDisplayDate(item.date, lang)}
                </time>
                <h2 className="mt-3 text-lg font-bold leading-snug text-charcoal">
                  <Link href={localizedPath(lang, `/news/${item.slug}`)} className="hover:text-forest">
                    {bn ? item.titleBn : item.titleEn}
                  </Link>
                </h2>
                <p className="mt-2.5 flex-1 leading-relaxed text-charcoal/75">{bn ? item.excerptBn : item.excerptEn}</p>
              </article>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
