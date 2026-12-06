import type { ReactNode } from "react";
import { Section, SectionHeading } from "@/components/ui/ui";

/**
 * Standard two-column form block: context on the left (heading, lead and
 * optional aside such as centre links or a confidentiality note), the form
 * on a raised card on the right. One layout for every lead form on the site.
 */
export function FormLayout({
  id,
  eyebrow,
  title,
  lead,
  aside,
  headingLevel = "h2",
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
  headingLevel?: "h1" | "h2";
  children: ReactNode;
}) {
  return (
    <Section tone="soft" id={id} labelledBy={`${id}-title`}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id={`${id}-title`} as={headingLevel} eyebrow={eyebrow} title={title} lead={lead} />
          {aside ? <div className="mt-8">{aside}</div> : null}
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_12px_40px_-20px_rgba(10,61,42,0.25)] sm:p-9">
            {children}
          </div>
        </div>
      </div>
    </Section>
  );
}
