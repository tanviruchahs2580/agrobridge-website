import Link from "next/link";
import type { ReactNode } from "react";
import type { ServiceStatus } from "@/data/services";

export const containerClass = "mx-auto w-full max-w-6xl px-5";

export function PrimaryLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 py-3 font-semibold text-white transition-colors hover:bg-forest-dark ${className}`}
    >
      {children}
    </Link>
  );
}

export function SecondaryLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border border-forest/40 bg-white px-6 py-3 font-semibold text-forest transition-colors hover:bg-soft ${className}`}
    >
      {children}
    </Link>
  );
}

export function PageHeader({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="border-b border-charcoal/10 bg-soft">
      <div className={`${containerClass} py-12 sm:py-16`}>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-charcoal sm:text-5xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-charcoal/75">
            {intro}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function Section({
  children,
  soft = false,
  className = "",
}: {
  children: ReactNode;
  soft?: boolean;
  className?: string;
}) {
  return (
    <section className={`${soft ? "bg-soft " : ""}${className}`}>
      <div className={`${containerClass} py-14 sm:py-20`}>{children}</div>
    </section>
  );
}

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-bold tracking-tight text-charcoal sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-lg leading-relaxed text-charcoal/70">{subtitle}</p>
      ) : null}
    </div>
  );
}

const STATUS_STYLES: Record<ServiceStatus, string> = {
  available: "border-forest/40 bg-forest/10 text-forest",
  limited: "border-warning/40 bg-warning/10 text-warning",
  pilot: "border-sage bg-sage/25 text-charcoal",
  "coming-soon": "border-charcoal/30 bg-charcoal/10 text-charcoal/75",
  unavailable: "border-danger/30 bg-danger/10 text-danger",
};

export function StatusBadge({
  status,
  labels,
}: {
  status: ServiceStatus;
  labels: {
    available: string;
    limited: string;
    pilot: string;
    comingSoon: string;
    unavailable: string;
  };
}) {
  const text =
    status === "available"
      ? labels.available
      : status === "limited"
        ? labels.limited
        : status === "pilot"
          ? labels.pilot
          : status === "unavailable"
            ? labels.unavailable
            : labels.comingSoon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />
      {text}
    </span>
  );
}

export function statusFromKey(
  key: "available" | "pilot" | "comingSoon",
): ServiceStatus {
  return key === "comingSoon" ? "coming-soon" : key;
}
