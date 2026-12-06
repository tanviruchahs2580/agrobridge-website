/**
 * In-page section navigation for long pages (Investor Relations).
 * Sticks below the main header; scrolls horizontally on small screens.
 * Plain anchor links — no client JS — so it works without hydration.
 */
export function SectionNav({
  label,
  items,
}: {
  label: string;
  items: Array<{ id: string; label: string }>;
}) {
  return (
    <nav
      aria-label={label}
      className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur lg:top-[72px]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <ul className="-mx-1 flex gap-1 overflow-x-auto py-2.5 [scrollbar-width:none]">
          {items.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold text-charcoal/75 transition-colors hover:bg-brand-50 hover:text-forest"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
