import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/icons";
import { PageHeader, Section, TextLink } from "@/components/ui/ui";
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
  const others = resourceArticles.filter((a) => a.slug !== article.slug);

  return (
    <>
      <PageHeader
        eyebrow={dict.pages.resources.title}
        title={bn ? article.titleBn : article.titleEn}
        intro={bn ? article.summaryBn : article.summaryEn}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-charcoal/70">
              <span className="rounded-full bg-soft px-2.5 py-1 text-xs font-semibold text-charcoal/75">
                {dict.pages.resources.guidanceLabel}
              </span>
              <span>
                {dict.common.lastUpdated}: <time dateTime={article.updated}>{formatDisplayDate(article.updated, lang)}</time>
              </span>
            </p>
            <div className="mt-8 max-w-[68ch] space-y-6">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-[1.8] text-charcoal/85">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="mt-10 flex max-w-[68ch] items-start gap-3 rounded-xl border-l-4 border-harvest bg-soft p-5 text-[15px] leading-relaxed text-charcoal/80">
              <Icon name="expert" className="mt-0.5 h-5 w-5 shrink-0 text-harvest-ink" />
              {dict.pages.resources.intro}
            </p>
            <div className="mt-10">
              <TextLink href={localizedPath(lang, "/resources")}>{dict.pages.resources.title}</TextLink>
            </div>
          </article>
          {others.length > 0 ? (
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-line bg-soft p-6 lg:sticky lg:top-28">
                <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-harvest-ink">
                  {dict.common.readMore}
                </h2>
                <ul className="mt-4 divide-y divide-line">
                  {others.map((other) => (
                    <li key={other.slug} className="py-3">
                      <Link
                        href={localizedPath(lang, `/resources/${other.slug}`)}
                        className="font-semibold leading-snug text-charcoal hover:text-forest"
                      >
                        {bn ? other.titleBn : other.titleEn}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          ) : null}
        </div>
      </Section>
    </>
  );
}
