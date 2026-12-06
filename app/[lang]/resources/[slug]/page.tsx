import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
import { resourceArticles, resourceBySlug } from "@/data/content";
import { localizedPath } from "@/i18n/locales";
import { formatDisplayDate } from "@/lib/format";
import { loadPage, pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return resourceArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  const { slug } = await params;
  const article = resourceBySlug(slug);
  if (!article) notFound();
  return pageMetadata({
    lang,
    dict,
    path: `/resources/${slug}`,
    title: lang === "bn" ? article.titleBn : article.titleEn,
    description: lang === "bn" ? article.summaryBn : article.summaryEn,
  });
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const { slug } = await params;
  const article = resourceBySlug(slug);
  if (!article) notFound();
  const bn = lang === "bn";
  const paragraphs = bn ? article.paragraphsBn : article.paragraphsEn;

  return (
    <>
      <PageHeader
        title={bn ? article.titleBn : article.titleEn}
        intro={bn ? article.summaryBn : article.summaryEn}
      />
      <Section>
        <div className={`${containerClass} max-w-3xl px-0`}>
          <p className="text-sm text-charcoal/70">
            {dict.common.lastUpdated}: {formatDisplayDate(article.updated, lang)}
            {!article.reviewedBy ? ` · ${dict.pages.resources.reviewPending}` : null}
          </p>
          <div className="mt-5 space-y-5">
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-lg leading-relaxed text-charcoal/85"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <Link
            href={localizedPath(lang, "/resources")}
            className="mt-10 inline-block font-semibold text-forest underline-offset-4 hover:underline"
          >
            {dict.pages.resources.title}
          </Link>
        </div>
      </Section>
    </>
  );
}
