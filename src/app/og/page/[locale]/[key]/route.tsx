import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { ogParams, ogResponse, type OgRouteContext } from "@/lib/og-route";
import { pageOgKeys, type PageOgKey } from "@/lib/og-images";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ogParams(Object.values(pageOgKeys));
}

async function copyFor(locale: Locale, key: PageOgKey) {
  const content = getContent(locale);
  const brand = siteConfig.name;
  switch (key) {
    case "home": {
      const t = await getTranslations({ locale, namespace: "Metadata" });
      return { eyebrow: brand, title: t("ogTitle") };
    }
    case "expertise":
      return {
        eyebrow: content.expertise.hub.eyebrow,
        title: content.expertise.hub.title,
      };
    case "sovereignty":
      return {
        eyebrow: content.sovereignty.eyebrow,
        title: content.sovereignty.title,
      };
    case "products":
      return {
        eyebrow: content.productPages.hub.eyebrow,
        title: content.productPages.hub.title,
      };
    case "industries":
      return {
        eyebrow: content.industryPages.hub.eyebrow,
        title: content.industryPages.hub.title,
      };
    case "work":
      return {
        eyebrow: content.work.hub.eyebrow,
        title: content.work.hub.title,
      };
    case "academy":
      return {
        eyebrow: content.academyPage.hero.eyebrow,
        title: content.academyPage.hero.title,
      };
    case "about":
      return {
        eyebrow: content.about.hero.eyebrow,
        title: content.about.hero.title,
      };
    case "insights":
      return {
        eyebrow: content.insights.hub.eyebrow,
        title: content.insights.hub.title,
      };
    case "contact": {
      const t = await getTranslations({ locale, namespace: "Contact" });
      return { eyebrow: t("eyebrow"), title: t("title") };
    }
    case "legal-notice":
      return { eyebrow: brand, title: content.legal.notice.title };
    case "privacy":
      return { eyebrow: brand, title: content.legal.privacy.title };
  }
}

export function GET(_request: Request, context: OgRouteContext) {
  return ogResponse(context, (locale, key) =>
    (Object.values(pageOgKeys) as string[]).includes(key)
      ? copyFor(locale, key as PageOgKey)
      : null,
  );
}
