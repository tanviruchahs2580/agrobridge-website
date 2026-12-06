import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";

/**
 * Platform architecture: farmer → app → central operating record, which
 * service centres and field teams also write to. Plain HTML boxes so the
 * labels stay real text (translatable, readable by screen readers).
 * Designed for a dark surface.
 */
function Node({
  icon,
  children,
  emphasis = false,
}: {
  icon: IconName;
  children: ReactNode;
  emphasis?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl px-4 py-3.5 ${
        emphasis
          ? "border border-harvest/60 bg-harvest/10 text-white"
          : "border border-white/15 bg-white/[0.06] text-white/90"
      }`}
    >
      <Icon name={icon} className={`h-5 w-5 shrink-0 ${emphasis ? "text-harvest" : "text-sage"}`} />
      <span className="text-[15px] font-semibold leading-snug">{children}</span>
    </div>
  );
}

function Connector() {
  return (
    <div aria-hidden="true" className="flex justify-center py-1.5">
      <span className="h-6 w-px bg-white/30" />
    </div>
  );
}

export function ArchitectureDiagram({
  labels,
}: {
  labels: { title: string; farmer: string; app: string; record: string; centres: string; field: string };
}) {
  return (
    <figure className="rounded-2xl border border-white/12 bg-white/[0.03] p-6 sm:p-8">
      <figcaption className="text-[13px] font-semibold uppercase tracking-[0.14em] text-harvest">
        {labels.title}
      </figcaption>
      <div className="mt-6">
        <Node icon="users">{labels.farmer}</Node>
        <Connector />
        <Node icon="smartphone">{labels.app}</Node>
        <Connector />
        <Node icon="database" emphasis>
          {labels.record}
        </Node>
        <div aria-hidden="true" className="grid grid-cols-2 gap-3">
          <Connector />
          <Connector />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Node icon="store">{labels.centres}</Node>
          <Node icon="truck">{labels.field}</Node>
        </div>
      </div>
    </figure>
  );
}
