import Link from "next/link";
import { localizedPath, type Locale } from "@/i18n/locales";

interface MobileActionBarProps {
  lang: Locale;
  navLabel: string;
  centreLabel: string;
  serviceLabel: string;
  callLabel: string;
  phoneHref: string | null;
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

function ServiceIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

/**
 * Sticky mobile action bar (PRD §5.3): Call / Find centre / Request service.
 * The Call action renders only when an official phone number is configured
 * (F-02/F-05) — never a placeholder number. Safe-area aware; a matching
 * spacer in the layout prevents it obscuring footer content.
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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/97 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <div
        className={`grid ${phoneHref ? "grid-cols-3" : "grid-cols-2"}`}
      >
        {phoneHref ? (
          <a href={phoneHref} className={itemClass}>
            <PhoneIcon />
            {callLabel}
          </a>
        ) : null}
        <Link href={localizedPath(lang, "/locations")} className={itemClass}>
          <PinIcon />
          {centreLabel}
        </Link>
        <Link
          href={localizedPath(lang, "/farmers")}
          className="flex min-h-14 flex-col items-center justify-center gap-1 bg-forest px-2 py-2 text-[12px] font-semibold text-white"
        >
          <ServiceIcon />
          {serviceLabel}
        </Link>
      </div>
    </nav>
  );
}
