import Image from "next/image";
import type { Leader } from "@/data/leadership";
import type { Locale } from "@/i18n/locales";

/**
 * Leadership profiles. Renders nothing while src/data/leadership.ts is
 * empty — an empty "team" grid would undermine trust more than its absence.
 */
export function LeadershipGrid({ leaders, lang }: { leaders: Leader[]; lang: Locale }) {
  if (leaders.length === 0) return null;
  const bn = lang === "bn";
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {leaders.map((leader) => {
        const name = bn ? leader.nameBn : leader.nameEn;
        return (
          <li key={leader.id} className="rounded-2xl border border-line bg-white p-7">
            <div className="flex items-center gap-4">
              {leader.photo ? (
                <Image
                  src={leader.photo}
                  alt={name}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-full object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-forest"
                >
                  {leader.nameEn.trim().charAt(0)}
                </span>
              )}
              <div>
                <h3 className="text-lg font-bold text-charcoal">{name}</h3>
                <p className="text-sm font-medium text-forest">{bn ? leader.roleBn : leader.roleEn}</p>
              </div>
            </div>
            <p className="mt-5 leading-relaxed text-charcoal/75">{bn ? leader.bioBn : leader.bioEn}</p>
          </li>
        );
      })}
    </ul>
  );
}
