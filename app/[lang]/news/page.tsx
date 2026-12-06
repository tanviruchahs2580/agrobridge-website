import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui/ui";
import { newsItems } from "@/data/content";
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
    path: "/news",
    title: dict.pages.news.title,
  });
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
      <PageHeader title={dict.pages.news.title} intro={dict.pages.news.intro} />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {newsItems.map((item) => (
            <article
              key={item.slug}
              className="rounded-3xl border border-charcoal/10 p-7"
            >
              <p className="text-xs font-semibold text-charcoal/70">{formatDisplayDate(item.date, lang)}</p>
              <h2 className="mt-2 text-lg font-bold leading-snug text-charcoal">
                {bn ? item.titleBn : item.titleEn}
              </h2>
              <p className="mt-2.5 leading-relaxed text-charcoal/75">
                {bn ? item.excerptBn : item.excerptEn}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
