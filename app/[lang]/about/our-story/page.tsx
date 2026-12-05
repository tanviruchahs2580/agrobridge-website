import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui/ui";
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
    path: "/about/our-story",
    title: dict.pages.about.ourStory.title,
  });
}

export default async function OurStoryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { dict } = await loadPage(params);
  const about = dict.pages.about;

  return (
    <>
      <PageHeader title={about.ourStory.title} intro={about.ourStory.intro} />
      <Section>
        <div className="max-w-3xl space-y-12">
          <article>
            <h2 className="text-2xl font-bold text-charcoal">
              {about.positioningTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/80">
              {about.positioning}
            </p>
          </article>
          <article className="rounded-3xl bg-soft p-7 sm:p-9">
            <h2 className="text-xl font-bold text-charcoal">{about.maturityTitle}</h2>
            <p className="mt-3 leading-relaxed text-charcoal/80">{about.maturity}</p>
          </article>
        </div>
      </Section>
    </>
  );
}
