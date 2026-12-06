import type { Dictionary } from "@/i18n/dictionaries/bn";
import { ButtonLink, CtaBand } from "@/components/ui/ui";
import { localizedPath, type Locale } from "@/i18n/locales";

/** Standard end-of-page call to action: contact + investor relations. */
export function ClosingCta({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <CtaBand eyebrow={dict.closingCta.eyebrow} title={dict.closingCta.title} text={dict.closingCta.text}>
      <ButtonLink href={localizedPath(lang, "/contact")} variant="gold" icon>
        {dict.common.contactUs}
      </ButtonLink>
      <ButtonLink href={localizedPath(lang, "/investors")} variant="outlineLight">
        {dict.nav.investorRelations}
      </ButtonLink>
    </CtaBand>
  );
}
