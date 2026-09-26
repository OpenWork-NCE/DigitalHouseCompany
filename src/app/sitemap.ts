import type { MetadataRoute } from "next";
import { articleEntries, staticPages } from "@/content/registry";
import {
  productSlugs,
  routing,
  workSlugs,
  type StaticPathname,
} from "@/i18n/routing";
import { localeAlternates, localizedUrl, type LocalizedHref } from "@/lib/seo";

/**
 * Every page in both languages, each with its alternates. lastModified is
 * the article's date for articles, the build date otherwise.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const built = new Date();
  const entries: { href: LocalizedHref; lastModified: Date }[] = [
    ...(Object.keys(staticPages) as StaticPathname[]).map((href) => ({
      href,
      lastModified: built,
    })),
    ...productSlugs.map((slug) => ({
      href: { pathname: "/products/[slug]" as const, params: { slug } },
      lastModified: built,
    })),
    ...workSlugs.map((slug) => ({
      href: { pathname: "/work/[slug]" as const, params: { slug } },
      lastModified: built,
    })),
    // Articles are static localized pathnames (English and French slugs).
    ...articleEntries.map((entry) => ({
      href: `/insights/${entry.slug}` as const,
      lastModified: new Date(`${entry.date}T00:00:00Z`),
    })),
  ];

  return entries.flatMap(({ href, lastModified }) => {
    const languages = localeAlternates(href);
    return routing.locales.map((locale) => ({
      url: localizedUrl(locale, href),
      lastModified,
      alternates: { languages },
    }));
  });
}
