"use client";

import { useTranslations } from "next-intl";
import { openConsentSettings } from "@/lib/consent";

/** "Cookie settings", in the footer of every page: consent can be withdrawn at any time. */
export function ConsentSettingsButton({ className }: { className?: string }) {
  const t = useTranslations("Consent");
  return (
    <button
      type="button"
      data-consent-settings-link=""
      onClick={openConsentSettings}
      className={className}
    >
      {t("footer")}
    </button>
  );
}
