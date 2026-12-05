import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 text-center">
      <h1 className="text-3xl font-bold text-charcoal">
        পেজটি পাওয়া যায়নি · Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-charcoal/70">
        আপনি যে পেজটি খুঁজছেন তা নেই অথবা সরিয়ে দেওয়া হয়েছে। · The page
        you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/bn"
          className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 py-3 font-semibold text-white hover:bg-forest-dark"
        >
          হোমে ফিরে যান
        </Link>
        <Link
          href="/en"
          className="inline-flex min-h-12 items-center rounded-full border border-forest/40 px-6 py-3 font-semibold text-forest hover:bg-soft"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
