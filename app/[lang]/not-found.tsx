import Link from "next/link";
import { bn } from "@/i18n/dictionaries/bn";
import { en } from "@/i18n/dictionaries/en";

/**
 * not-found receives no route params, so the locale is unknown here:
 * show both languages, each with a route back to its own home page.
 */
export default function NotFound() {
  return (
    <section className="bg-soft">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:py-32">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-harvest-ink">404</p>
        <h1 className="mt-4 text-3xl font-bold text-charcoal sm:text-4xl">
          <span lang="bn">{bn.notFound.title}</span>
          <span aria-hidden="true" className="mx-3 text-charcoal/30">·</span>
          <span lang="en">{en.notFound.title}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-charcoal/75">
          <span lang="bn">{bn.notFound.text}</span> <span lang="en">{en.notFound.text}</span>
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            lang="bn"
            className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 py-3 font-semibold text-white hover:bg-forest-dark"
          >
            {bn.notFound.cta}
          </Link>
          <Link
            href="/en"
            lang="en"
            className="inline-flex min-h-12 items-center rounded-full border border-forest/30 bg-white px-6 py-3 font-semibold text-forest hover:border-forest"
          >
            {en.notFound.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
