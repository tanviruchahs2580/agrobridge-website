/**
 * AgroBridge mark: a bridge arch with deck and pillars, crowned by a
 * two-leaf sprout — physical network, connection and growth in one glyph.
 * Solid fills (no gradient ids) so the mark can appear several times on a
 * page without duplicate SVG ids. Mirrors app/icon.svg.
 */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="12" fill="#0e5a3c" />
      <path
        d="M9 33 C16 19 32 19 39 33"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path d="M9 33 H39" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M15 33 V39 M24 33 V39 M33 33 V39"
        stroke="#e4f2e9"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M24 24 V17" stroke="#a9c7a4" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 19 C20 19 17.5 16.5 17.5 13 C21 13 23.5 15.5 24 19 Z" fill="#a9c7a4" />
      <path d="M24 19 C28 19 30.5 16.5 30.5 13 C27 13 24.5 15.5 24 19 Z" fill="#d9a93f" />
    </svg>
  );
}

export function Wordmark({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span
      className={`text-[1.3rem] font-bold tracking-tight ${tone === "dark" ? "text-white" : "text-charcoal"}`}
    >
      Agro<span className={tone === "dark" ? "text-sage" : "text-forest"}>Bridge</span>
    </span>
  );
}
