import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHeader, Section, containerClass } from "@/components/ui/ui";
import { emailHref, phoneHref, siteConfig, whatsappHref } from "@/config/site";
import { centres } from "@/data/centres";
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
    title: dict.pages.contact.title,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang, dict } = await loadPage(params);
  const bn = lang === "bn";
  const centreOptions = centres.map((c) => ({
    id: c.id,
    label: bn ? c.nameBn : c.nameEn,
  }));

  const channels: Array<{ label: string; value: string; href: string }> = [];
  if (phoneHref && siteConfig.phoneDisplay) {
    channels.push({
      label: dict.common.callUs,
      value: siteConfig.phoneDisplay,
      href: phoneHref,
    });
  }
  if (whatsappHref) {
    channels.push({
      label: dict.common.whatsapp,
      value: siteConfig.whatsappNumber ?? "",
      href: whatsappHref,
    });
  }
  if (emailHref && siteConfig.contactEmail) {
    channels.push({
      label: dict.common.emailUs,
      value: siteConfig.contactEmail,
      href: emailHref,
    });
  }

  return (
    <>
      <PageHeader
        title={dict.pages.contact.title}
        intro={dict.pages.contact.intro}
      />
      <Section>
        <h2 className="text-xl font-bold text-charcoal">
          {dict.pages.contact.channelsTitle}
        </h2>
        {channels.length > 0 ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                className="rounded-2xl border border-charcoal/10 p-5 transition-colors hover:border-forest/40 hover:bg-soft"
              >
                <span className="block text-sm font-semibold text-forest">
                  {channel.label}
                </span>
                {channel.value ? (
                  <span className="mt-1 block font-medium text-charcoal">
                    {channel.value}
                  </span>
                ) : null}
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-5 max-w-3xl rounded-2xl bg-soft p-5 leading-relaxed text-charcoal/80">
            {dict.pages.contact.noChannelText}
          </p>
        )}

        <ul className="mt-8 space-y-2 text-charcoal/80">
          {centres.map((centre) => (
            <li key={centre.id}>
              <span className="font-semibold text-charcoal">
                {bn ? centre.nameBn : centre.nameEn}
              </span>{" "}
              · {bn ? centre.areaBn : centre.areaEn}
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-3xl rounded-3xl bg-soft p-7">
          <h2 className="text-lg font-bold text-charcoal">
            {dict.pages.contact.grievance.title}
          </h2>
          <p className="mt-2 leading-relaxed text-charcoal/80">
            {dict.pages.contact.grievance.text}
          </p>
        </div>
      </Section>

      <section className="border-t border-charcoal/10">
        <div className={`${containerClass} max-w-3xl py-14 sm:py-20`}>
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            {dict.pages.contact.formTitle}
          </h2>
          <div className="mt-8">
            <LeadForm
              labels={dict.forms}
              common={dict.common}
              defaultType="contact" phoneDisplay={siteConfig.phoneDisplay}
              centreOptions={centreOptions}
            />
          </div>
        </div>
      </section>
    </>
  );
}
