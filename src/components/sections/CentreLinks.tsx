import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { centres } from "@/data/centres";
import { localizedPath, type Locale } from "@/i18n/locales";

/** Compact linked list of operating centres (form asides, contact page). */
export function CentreLinks({ lang }: { lang: Locale }) {
  const bn = lang === "bn";
  return (
    <ul className="space-y-3">
      {centres.map((centre) => (
        <li key={centre.id}>
          <Link
            href={localizedPath(lang, `/locations/${centre.id}`)}
            className="group flex items-center gap-4 rounded-xl border border-line bg-white p-4 transition-colors hover:border-forest/30"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-forest">
              <Icon name="pin" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-charcoal">{bn ? centre.nameBn : centre.nameEn}</span>
              <span className="block text-sm text-charcoal/70">{bn ? centre.areaBn : centre.areaEn}</span>
            </span>
            <Icon name="arrowRight" className="h-4 w-4 text-forest transition-transform group-hover:translate-x-0.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
