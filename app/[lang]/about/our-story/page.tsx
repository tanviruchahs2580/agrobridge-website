import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHeader, Section, SectionHeading } from "@/components/ui/ui";
import { formatCount } from "@/lib/format";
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
    title: dict.pages.about.ourStory.eyebrow,
    description: dict.pages.about.ourStory.intro,
  });
}

export default async function OurStoryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const about = dict.pages.about;
  const story = about.ourStory;

  return (
    <>
      <PageHeader eyebrow={story.eyebrow} title={story.title} intro={story.intro} />
      <Section>
        <ol className="relative mx-auto max-w-3xl">
          {story.chapters.map((chapter, index) => {
            const last = index === story.chapters.length - 1;
            return (
              <li key={chapter.title} className="relative flex gap-6 pb-12 last:pb-0">
                {!last ? (
                  <span aria-hidden="true" className="absolute left-5 top-12 bottom-0 w-px bg-line" />
                ) : null}
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    index === 2 ? "bg-forest text-white" : "bg-brand-100 text-forest"
                  }`}
                >
                  {formatCount(index + 1, lang)}
                </span>
                <div className="pt-1.5">
                  <h2 className="text-xl font-bold text-charcoal sm:text-2xl">{chapter.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-charcoal/80">{chapter.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>
      <Section tone="soft" labelledBy="positioning-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="positioning-title" title={about.positioningTitle} />
          </div>
          <p className="text-lg leading-relaxed text-charcoal/80 lg:col-span-7">{about.positioning}</p>
        </div>
      </Section>
      <ClosingCta lang={lang} dict={dict} />
    </>
  );
}
