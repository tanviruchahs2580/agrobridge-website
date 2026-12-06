import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui/ui";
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
  });
}

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const bn = lang === "bn";

  return (
    <>
      <PageHeader
        title={dict.pages.resources.title}
        intro={dict.pages.resources.intro}
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {resourceArticles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col rounded-3xl border border-charcoal/10 p-7"
            >
              <h2 className="text-lg font-bold leading-snug text-charcoal">
                {bn ? article.titleBn : article.titleEn}
              </h2>
              <p className="mt-2.5 flex-1 leading-relaxed text-charcoal/75">
                {bn ? article.summaryBn : article.summaryEn}
              </p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-charcoal/70">
                  {dict.common.lastUpdated}: {formatDisplayDate(article.updated, lang)}
                  {!article.reviewedBy ? ` · ${dict.pages.resources.reviewPending}` : null}
                </span>
                <Link
                  href={localizedPath(lang, `/resources/${article.slug}`)}
                  className="text-sm font-semibold text-forest underline-offset-4 hover:underline"
                >
                  {dict.common.readMore}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
