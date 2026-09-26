import { getTranslations } from "next-intl/server";

export async function SkipLink() {
  const t = await getTranslations("Header");
  return (
    <a
      href="#main-content"
      className="sr-only fixed top-3 left-3 z-120 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-fg focus:not-sr-only focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus"
    >
      {t("skip")}
    </a>
  );
}
