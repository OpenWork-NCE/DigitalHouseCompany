import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { getContent } from "@/content";
import { ogImageFor } from "@/lib/og-images";

export type LocalizedHref = Parameters<typeof getPathname>[0]["href"];

const ogLocales: Record<Locale, string> = { en: "en_GB", fr: "fr_BE" };

export function localizedUrl(locale: Locale, href: LocalizedHref) {
  return new URL(getPathname({ locale, href }), siteConfig.url).toString();
}

/** The generated card from app/[locale]/opengraph-image.tsx. */
export function openGraphImageUrl(locale: Locale) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return new URL(`${prefix}/opengraph-image`, siteConfig.url).toString();
}

export function localeAlternates(href: LocalizedHref) {
  return {
    ...Object.fromEntries(
      routing.locales.map((entry) => [entry, localizedUrl(entry, href)]),
    ),
    "x-default": localizedUrl(routing.defaultLocale, href),
  } as Record<Locale | "x-default", string>;
}

const TITLE_MAX = 60;

/** Internal pathname with its params filled: the key of the SEO overrides. */
export function hrefKey(href: LocalizedHref) {
  if (typeof href === "string") return href;
  const params = ("params" in href ? href.params : {}) as Record<
    string,
    string
  >;
  return href.pathname.replace(/\[(\w+)\]/g, (_, key: string) => params[key]);
}

type BuildMetadataInput = {
  locale: Locale;
  href: LocalizedHref;
  /** Page title; the layout template appends the brand. Omit on the home page. */
  title?: string;
  description?: string;
  noIndex?: boolean;
  /** A page's own card (e.g. its opengraph-image route); the site card otherwise. */
  image?: string;
  /** Open Graph type, "article" for insights. */
  type?: "website" | "article";
};

/** Single entry point for page metadata: canonical, hreflang and Open Graph. */
export async function buildMetadata({
  locale,
  href,
  title,
  description,
  noIndex,
  image: imageUrl,
  type = "website",
}: BuildMetadataInput): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const url = localizedUrl(locale, href);
  const override = getContent(locale).seo[hrefKey(href)];
  const pageTitle = override?.title ?? title;
  const resolvedDescription =
    override?.description ?? description ?? t("description");
  const resolvedTitle = pageTitle ?? t("title");
  // The layout appends " · Digital House Company"; past 60 characters the
  // page title stands alone.
  const fitsTemplate =
    pageTitle !== undefined &&
    `${pageTitle} · ${siteConfig.name}`.length <= TITLE_MAX;
  // A page-level openGraph object drops the inherited file-based image, so restate it.
  const image = {
    url: imageUrl ?? ogImageFor(locale, hrefKey(href)),
    width: 1200,
    height: 630,
    alt: siteConfig.name,
  };

  return {
    title:
      pageTitle === undefined
        ? { absolute: t("title") }
        : fitsTemplate
          ? pageTitle
          : { absolute: pageTitle },
    description: resolvedDescription,
    alternates: {
      canonical: url,
      languages: localeAlternates(href),
    },
    openGraph: {
      type,
      url,
      siteName: siteConfig.name,
      locale: ogLocales[locale],
      alternateLocale: routing.locales
        .filter((entry) => entry !== locale)
        .map((entry) => ogLocales[entry]),
      title: resolvedTitle,
      description: resolvedDescription,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
