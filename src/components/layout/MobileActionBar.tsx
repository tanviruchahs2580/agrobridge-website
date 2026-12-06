import Link from "next/link";
import { localizedPath, type Locale } from "@/i18n/locales";
import { Icon } from "@/components/ui/icons";

interface MobileActionBarProps {
  lang: Locale;
  navLabel: string;
  centreLabel: string;
  serviceLabel: string;
  callLabel: string;
  phoneHref: string | null;
}

/**
 * Sticky mobile action bar: Call / Find centre / Request service.
 * Call renders only when an official phone number is configured — never a
 * placeholder. Safe-area aware; a spacer in the layout keeps it from
 * covering footer content.
 */
export function MobileActionBar({
  lang,
  navLabel,
  centreLabel,
  serviceLabel,
  callLabel,
  phoneHref,
}: MobileActionBarProps) {
  const itemClass =
    "flex min-h-14 flex-col items-center justify-center gap-1 px-2 py-2 text-[12px] font-semibold text-charcoal";
  return (
    <nav
      aria-label={navLabel}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <div className={`grid ${phoneHref ? "grid-cols-3" : "grid-cols-2"}`}>
        {phoneHref ? (
          <a href={phoneHref} className={itemClass}>
            <Icon name="phone" />
            {callLabel}
          </a>
        ) : null}
        <Link href={localizedPath(lang, "/locations")} className={itemClass}>
          <Icon name="pin" />
          {centreLabel}
        </Link>
        <Link
          href={localizedPath(lang, "/services")}
          className="flex min-h-14 flex-col items-center justify-center gap-1 bg-forest px-2 py-2 text-[12px] font-semibold text-white"
        >
          <Icon name="arrowRight" />
          {serviceLabel}
        </Link>
      </div>
    </nav>
  );
}
