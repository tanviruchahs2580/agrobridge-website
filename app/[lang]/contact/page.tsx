import Link from "next/link";
import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { CentreLinks } from "@/components/sections/CentreLinks";
import { FormLayout } from "@/components/sections/FormLayout";
import { Icon, type IconName } from "@/components/ui/icons";
import { IconBadge, PageHeader, Section, SectionHeading } from "@/components/ui/ui";
import { emailHref, phoneHref, siteConfig, whatsappHref } from "@/config/site";
import { centres } from "@/data/centres";
import { localizedPath } from "@/i18n/locales";
import { loadPage, pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return pageMetadata({
    lang,
    dict,
    path: "/contact",
    title: dict.nav.contact,
    description: dict.pages.contact.intro,
  });
}

const ROUTES: Array<{ icon: IconName; path: string }> = [
  { icon: "sprout", path: "/farmers" },
  { icon: "chart", path: "/investors" },
  { icon: "handshake", path: "/partners" },
];

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const page = dict.pages.contact;
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({ id: c.id, label: bn ? c.nameBn : c.nameEn }));

  // Only owner-configured channels are shown — never a placeholder.
  const channels: Array<{ icon: IconName; label: string; value: string; href: string }> = [];
  if (phoneHref && siteConfig.phoneDisplay) {
    channels.push({ icon: "phone", label: dict.common.callUs, value: siteConfig.phoneDisplay, href: phoneHref });
  }
  if (whatsappHref) {
    channels.push({ icon: "message", label: dict.common.whatsapp, value: `+${siteConfig.whatsappNumber}`, href: whatsappHref });
  }
  if (emailHref && siteConfig.contactEmail) {
    channels.push({ icon: "mail", label: dict.common.emailUs, value: siteConfig.contactEmail, href: emailHref });
  }

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      <Section labelledBy="routes-title">
        <SectionHeading id="routes-title" title={page.routesTitle} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {page.routes.map((route, index) => (
            <Link
              key={route.title}
              href={localizedPath(lang, ROUTES[index]?.path ?? "/contact")}
              className="group flex flex-col rounded-2xl border border-line bg-white p-7 transition-shadow hover:border-forest/30 hover:shadow-[0_12px_32px_-12px_rgba(10,61,42,0.25)]"
            >
              <IconBadge name={ROUTES[index]?.icon ?? "message"} />
              <span className="mt-5 block text-lg font-bold text-charcoal">{route.title}</span>
              <span className="mt-2 block flex-1 leading-relaxed text-charcoal/75">{route.text}</span>
              <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-forest">
                {route.cta}
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <FormLayout
        id="message"
        eyebrow={page.eyebrow}
        title={page.formTitle}
        lead={page.formLead}
        aside={
          <div className="space-y-8">
            {channels.length > 0 ? (
              <div>
                <h3 className="font-bold text-charcoal">{page.channelsTitle}</h3>
                <ul className="mt-4 space-y-3">
                  {channels.map((channel) => (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="flex items-center gap-4 rounded-xl border border-line bg-white p-4 transition-colors hover:border-forest/30"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-forest">
                          <Icon name={channel.icon} />
                        </span>
                        <span>
                          <span className="block text-sm text-charcoal/70">{channel.label}</span>
                          <span className="block break-all font-semibold text-charcoal">{channel.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div>
              <h3 className="font-bold text-charcoal">{page.centresTitle}</h3>
              <div className="mt-4">
                <CentreLinks lang={lang} />
              </div>
            </div>
            <div className="rounded-xl border-l-4 border-harvest bg-white p-5">
              <h3 className="font-bold text-charcoal">{page.grievance.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-charcoal/80">{page.grievance.text}</p>
            </div>
          </div>
        }
      >
        <LeadForm
          labels={dict.forms}
          common={dict.common}
          defaultType="contact"
          phoneDisplay={siteConfig.phoneDisplay}
          centreOptions={centreOptions}
        />
      </FormLayout>
    </>
  );
}
