import { siteConfig } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";

/**
 * Generated Open Graph cards, one next/og route per page type under /og
 * (prerendered at build): pole, product, industry, article, and generic
 * pages. Case studies keep their own opengraph-image file.
 */
export const pageOgKeys = {
  "/": "home",
  "/expertise": "expertise",
  "/sovereignty": "sovereignty",
  "/products": "products",
  "/industries": "industries",
  "/work": "work",
  "/academy": "academy",
  "/about": "about",
  "/insights": "insights",
  "/contact": "contact",
  "/legal-notice": "legal-notice",
  "/privacy": "privacy",
} as const;

export type PageOgKey = (typeof pageOgKeys)[keyof typeof pageOgKeys];

const url = (path: string) => new URL(path, siteConfig.url).toString();

/** The card for a page, from its internal pathname with params filled. */
export function ogImageFor(locale: Locale, key: string) {
  const [, section, slug] = key.split("/");
  if (slug && section === "expertise") return url(`/og/pole/${locale}/${slug}`);
  if (slug && section === "products")
    return url(`/og/product/${locale}/${slug}`);
  if (slug && section === "industries")
    return url(`/og/industry/${locale}/${slug}`);
  if (slug && section === "insights")
    return url(`/og/article/${locale}/${slug}`);
  if (slug && section === "work") {
    const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
    return url(`${prefix}/work/${slug}/opengraph-image`);
  }
  const page = pageOgKeys[key as keyof typeof pageOgKeys];
  return url(`/og/page/${locale}/${page ?? "home"}`);
}
