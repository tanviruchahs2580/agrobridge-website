import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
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
        title={bn ? item.titleBn : item.titleEn}
        intro={bn ? item.excerptBn : item.excerptEn}
      />
      <Section>
        <div className={`${containerClass} max-w-3xl px-0`}>
          <p className="text-sm font-semibold text-charcoal/70">{formatDisplayDate(item.date, lang)}</p>
          <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
            {bn ? item.excerptBn : item.excerptEn}
          </p>
          <Link
            href={localizedPath(lang, "/news")}
            className="mt-10 inline-block font-semibold text-forest underline-offset-4 hover:underline"
          >
            {dict.pages.news.title}
          </Link>
        </div>
      </Section>
    </>
  );
}
