import type { Dictionary } from "@/i18n/dictionaries/bn";
import { SourceNote } from "@/components/ui/ui";

/**
 * Official market statistics with their source on every figure.
 * These are context, never AgroBridge performance data (note rendered).
 */
export function MarketStats({
  market,
  sourceLabel,
  tone = "light",
}: {
  market: Dictionary["market"];
  sourceLabel: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <>
      <dl
        className={`grid gap-px overflow-hidden rounded-2xl md:grid-cols-3 ${dark ? "bg-white/15" : "border border-line bg-line"}`}
      >
        {market.stats.map((stat) => (
          <div
            key={stat.label}
            className={`flex flex-col-reverse justify-end p-7 sm:p-8 ${dark ? "bg-forest-dark" : "bg-white"}`}
          >
            <dt>
              <span className={`mt-2 block text-base font-medium ${dark ? "text-white/85" : "text-charcoal/80"}`}>
                {stat.label}
              </span>
              <span className={`mt-4 block text-xs leading-relaxed ${dark ? "text-white/65" : "text-charcoal/65"}`}>
                {sourceLabel}: {stat.source}
              </span>
            </dt>
            <dd
              className={`text-4xl font-bold tracking-tight sm:text-5xl ${dark ? "text-harvest" : "text-forest"}`}
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      <SourceNote tone={tone}>{market.note}</SourceNote>
    </>
  );
}
