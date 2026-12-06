import Link from "next/link";
import type { ReactNode } from "react";
import type { ServiceStatus } from "@/data/services";
import { Icon, type IconName } from "./icons";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export const containerClass = "mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8";

type Tone = "white" | "soft" | "dark" | "brand";

const SECTION_TONES: Record<Tone, string> = {
  white: "bg-white",
  soft: "bg-soft",
  dark: "surface-dark bg-brand-900 text-white",
  brand: "surface-dark bg-forest-dark text-white bg-field-lines",
};

export function Section({
  children,
  soft = false,
  tone,
  id,
  className = "",
  innerClassName = "",
  labelledBy,
}: {
  children: ReactNode;
  /** Legacy shorthand for tone="soft". */
  soft?: boolean;
  tone?: Tone;
  id?: string;
  className?: string;
  innerClassName?: string;
  labelledBy?: string;
}) {
  const resolved: Tone = tone ?? (soft ? "soft" : "white");
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${SECTION_TONES[resolved]} ${className}`}
    >
      <div className={`${containerClass} py-16 sm:py-20 lg:py-24 ${innerClassName}`}>
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Typography                                                          */
/* ------------------------------------------------------------------ */

export function Eyebrow({
  children,
  tone = "brand",
  className = "",
}: {
  children: ReactNode;
  tone?: "brand" | "light" | "gold";
  className?: string;
}) {
  const color =
    tone === "light"
      ? "text-sage"
      : tone === "gold"
        ? "text-harvest"
        : "text-harvest-ink";
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] ${color} ${className}`}
    >
      <span aria-hidden="true" className="h-px w-6 bg-current" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  id?: string;
  align?: "left" | "center";
  /** "light" = on a light surface (dark text); "dark" = on a dark surface. */
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div
      className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      {eyebrow ? (
        <Eyebrow tone={dark ? "gold" : "brand"} className={centered ? "justify-center" : ""}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Heading
        id={id}
        className={`${eyebrow ? "mt-4" : ""} text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </Heading>
      {lead ? (
        <p
          className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/80" : "text-charcoal/75"}`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** Backwards-compatible alias used by existing pages. */
export function SectionTitle({
  title,
  subtitle,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  return <SectionHeading eyebrow={eyebrow} title={title} lead={subtitle} />;
}

/* ------------------------------------------------------------------ */
/* Page hero for inner pages                                           */
/* ------------------------------------------------------------------ */

export function PageHeader({
  title,
  intro,
  eyebrow,
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  /** Optional actions or facts rendered under the intro. */
  children?: ReactNode;
}) {
  return (
    <div className="surface-dark relative overflow-hidden bg-brand-900 text-white">
      <div aria-hidden="true" className="bg-field-lines absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-forest/40 blur-3xl"
      />
      <div className={`relative ${containerClass} py-16 sm:py-20 lg:py-24`}>
        {eyebrow ? <Eyebrow tone="gold">{eyebrow}</Eyebrow> : null}
        <h1
          className={`${eyebrow ? "mt-4" : ""} max-w-4xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.5rem]`}
        >
          {title}
        </h1>
        {intro ? (
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80 sm:text-xl">
            {intro}
          </p>
        ) : null}
        {children ? <div className="mt-9">{children}</div> : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Actions                                                             */
/* ------------------------------------------------------------------ */

type ButtonVariant = "primary" | "secondary" | "light" | "outlineLight" | "gold";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-forest text-white hover:bg-forest-dark shadow-sm",
  secondary: "border border-forest/30 bg-white text-forest hover:border-forest hover:bg-brand-50",
  light: "bg-white text-forest-dark hover:bg-brand-100",
  outlineLight: "border border-white/40 text-white hover:border-white hover:bg-white/10",
  gold: "bg-harvest text-brand-900 hover:bg-[#e6ba57] shadow-sm",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  /** Show a trailing arrow. */
  icon?: boolean;
  className?: string;
}) {
  const classes = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-colors ${BUTTON_VARIANTS[variant]} ${className}`;
  const content = (
    <>
      {children}
      {icon ? (
        <Icon
          name="arrowRight"
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );
  if (href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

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
    <ButtonLink href={href} variant="primary" className={className}>
      {children}
    </ButtonLink>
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
    <ButtonLink href={href} variant="secondary" className={className}>
      {children}
    </ButtonLink>
  );
}

export function TextLink({
  href,
  children,
  tone = "light",
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline ${
        tone === "dark" ? "text-harvest" : "text-forest"
      }`}
    >
      {children}
      <Icon
        name="arrowRight"
        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Data display                                                        */
/* ------------------------------------------------------------------ */

export interface StatItem {
  value: string;
  label: string;
  hint?: string;
}

export function StatGrid({
  items,
  tone = "light",
  columns = 4,
}: {
  items: StatItem[];
  tone?: "light" | "dark";
  columns?: 3 | 4;
}) {
  const dark = tone === "dark";
  const cols = columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <dl
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl ${cols} ${
        dark ? "bg-white/15" : "bg-line"
      }`}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={`flex flex-col-reverse justify-end p-6 sm:p-7 ${dark ? "bg-brand-900" : "bg-white"}`}
        >
          <dt
            className={`mt-2 text-sm font-medium leading-snug ${dark ? "text-white/75" : "text-charcoal/70"}`}
          >
            {item.label}
            {item.hint ? (
              <span className={`mt-1 block text-xs font-normal ${dark ? "text-white/70" : "text-charcoal/70"}`}>
                {item.hint}
              </span>
            ) : null}
          </dt>
          <dd
            className={`font-bold tabular-nums tracking-tight ${
              item.value.length <= 6
                ? "text-4xl sm:text-5xl"
                : "text-2xl leading-tight sm:text-[1.75rem]"
            } ${dark ? "text-white" : "text-forest"}`}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function IconBadge({
  name,
  tone = "light",
  size = "md",
}: {
  name: IconName;
  tone?: "light" | "dark" | "gold";
  size?: "md" | "lg";
}) {
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : "h-12 w-12 rounded-xl";
  const icon = size === "lg" ? "h-7 w-7" : "h-6 w-6";
  const color =
    tone === "dark"
      ? "bg-white/10 text-harvest ring-1 ring-white/15"
      : tone === "gold"
        ? "bg-harvest/15 text-harvest-ink"
        : "bg-brand-100 text-forest";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${box} ${color}`}>
      <Icon name={name} className={icon} strokeWidth={1.8} />
    </span>
  );
}

export function FeatureCard({
  icon,
  title,
  text,
  tone = "light",
  children,
  as: Heading = "h3",
}: {
  icon?: IconName;
  title: string;
  text?: string;
  tone?: "light" | "dark";
  children?: ReactNode;
  as?: "h2" | "h3";
}) {
  const dark = tone === "dark";
  return (
    <article
      className={`flex h-full flex-col rounded-2xl p-7 ${
        dark
          ? "border border-white/12 bg-white/[0.04]"
          : "border border-line bg-white shadow-[0_1px_2px_rgba(16,24,20,0.04)]"
      }`}
    >
      {icon ? <IconBadge name={icon} tone={dark ? "dark" : "light"} /> : null}
      <Heading
        className={`${icon ? "mt-5" : ""} text-lg font-bold leading-snug ${dark ? "text-white" : "text-charcoal"}`}
      >
        {title}
      </Heading>
      {text ? (
        <p className={`mt-2.5 leading-relaxed ${dark ? "text-white/75" : "text-charcoal/75"}`}>
          {text}
        </p>
      ) : null}
      {children}
    </article>
  );
}

export function CheckList({
  items,
  tone = "light",
  className = "",
}: {
  items: string[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              dark ? "bg-harvest/20 text-harvest" : "bg-brand-100 text-forest"
            }`}
          >
            <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          <span className={`leading-relaxed ${dark ? "text-white/85" : "text-charcoal/85"}`}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function NumberedSteps({
  steps,
  columns = 4,
  lang = "en",
  headingLevel = 3,
}: {
  steps: Array<{ title: string; text: string }>;
  columns?: 3 | 4 | 5;
  /** Numeral system for the step numbers (Bangla digits on Bangla pages). */
  lang?: "bn" | "en";
  /** 2 when the steps sit directly under the page h1 (no section h2). */
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const number = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-GB", { minimumIntegerDigits: 2 });
  const cols =
    columns === 3 ? "lg:grid-cols-3" : columns === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
  return (
    <ol className={`grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 ${cols}`}>
      {steps.map((step, index) => (
        <li key={step.title} className="bg-white p-7">
          <span
            aria-hidden="true"
            className="text-sm font-bold tabular-nums tracking-[0.14em] text-harvest-ink"
          >
            {number.format(index + 1)}
          </span>
          <Heading className="mt-3 text-lg font-bold text-charcoal">{step.title}</Heading>
          <p className="mt-2 leading-relaxed text-charcoal/75">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function SourceNote({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={`mt-5 max-w-4xl text-[13px] leading-relaxed ${
        tone === "dark" ? "text-white/70" : "text-charcoal/70"
      }`}
    >
      {children}
    </p>
  );
}

export function CtaBand({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  children: ReactNode;
}) {
  return (
    <section className="surface-dark relative overflow-hidden bg-forest-dark text-white">
      <div aria-hidden="true" className="bg-field-lines absolute inset-0" />
      <div
        className={`relative ${containerClass} flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between`}
      >
        <div className="max-w-2xl">
          {eyebrow ? <Eyebrow tone="gold">{eyebrow}</Eyebrow> : null}
          <h2 className={`${eyebrow ? "mt-4" : ""} text-3xl font-bold leading-tight tracking-tight sm:text-4xl`}>
            {title}
          </h2>
          {text ? <p className="mt-4 text-lg leading-relaxed text-white/80">{text}</p> : null}
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Status                                                              */
/* ------------------------------------------------------------------ */

const STATUS_STYLES: Record<ServiceStatus, string> = {
  available: "border-forest/30 bg-brand-100 text-forest-dark",
  limited: "border-warning/30 bg-[#fbf1dc] text-warning",
  pilot: "border-sage bg-brand-50 text-charcoal",
  "coming-soon": "border-charcoal/20 bg-soft text-charcoal/80",
  unavailable: "border-danger/30 bg-danger/10 text-danger",
};

export function StatusBadge({
  status,
  labels,
  current,
}: {
  status: ServiceStatus;
  labels: {
    available: string;
    limited: string;
    pilot: string;
    comingSoon: string;
    unavailable: string;
  };
  /** Override label (e.g. "Current phase") while keeping the status colour. */
  current?: string;
}) {
  const text =
    current ??
    (status === "available"
      ? labels.available
      : status === "limited"
        ? labels.limited
        : status === "pilot"
          ? labels.pilot
          : status === "unavailable"
            ? labels.unavailable
            : labels.comingSoon);
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {text}
    </span>
  );
}

export const STATUS_KEYS = ["available", "limited", "pilot", "comingSoon"] as const;

/**
 * Map a dictionary statusKey to a ServiceStatus. Dictionary values are
 * plain strings, so unknown keys fall back to the most conservative status
 * ("Planned") — a typo can never make something read as live.
 * tests/dictionaries.test.ts asserts every statusKey is a known key.
 */
export function statusFromKey(key: string): ServiceStatus {
  switch (key) {
    case "available":
    case "limited":
    case "pilot":
      return key;
    default:
      return "coming-soon";
  }
}
