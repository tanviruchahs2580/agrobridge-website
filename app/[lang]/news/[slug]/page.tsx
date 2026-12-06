import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader, Section, TextLink } from "@/components/ui/ui";
import { newsBySlug, newsItems } from "@/data/content";
import { localizedPath } from "@/i18n/locales";
import { formatDisplayDate } from "@/lib/format";
import { loadPage, pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  const { slug } = await params;
  const item = newsBySlug(slug);
  if (!item) notFound();
  return pageMetadata({
    lang,
    dict,
    path: `/news/${slug}`,
    title: lang === "bn" ? item.titleBn : item.titleEn,
    description: lang === "bn" ? item.excerptBn : item.excerptEn,
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const { slug } = await params;
  const item = newsBySlug(slug);
  if (!item) notFound();
  const bn = lang === "bn";

  return (
    <>
      <PageHeader
        eyebrow={dict.pages.news.title}
        title={bn ? item.titleBn : item.titleEn}
        intro={bn ? item.excerptBn : item.excerptEn}
      />
      <Section>
        <article className="max-w-[68ch]">
          <time dateTime={item.date} className="text-sm font-semibold text-harvest-ink">
            {formatDisplayDate(item.date, lang)}
          </time>
          <p className="mt-5 text-lg leading-[1.8] text-charcoal/85">{bn ? item.excerptBn : item.excerptEn}</p>
          <div className="mt-10">
            <TextLink href={localizedPath(lang, "/news")}>{dict.pages.news.title}</TextLink>
          </div>
        </article>
      </Section>
    </>
  );
}
