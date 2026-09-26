import type { BreadcrumbList, WithContext } from "schema-dts";
import { getTranslations } from "next-intl/server";
import { StructuredData } from "@/components/seo/json-ld";
import { getContent } from "@/content";
import type {
  ArticleSlug,
  Locale,
  ProductSlug,
  StaticPathname,
  WorkSlug,
} from "@/i18n/routing";
import type { IndustryId, PoleId } from "@/content/types";
import { localizedUrl, type LocalizedHref } from "@/lib/seo";

type Crumb = { name: string; href: LocalizedHref };

/**
 * BreadcrumbList for every page but the home page, derived from the
 * page's internal href: home, the section hub, then the page.
 */
export async function BreadcrumbJsonLd({
  locale,
  href,
}: {
  locale: Locale;
  href: LocalizedHref;
}) {
  const content = getContent(locale);
  const tContact = await getTranslations({ locale, namespace: "Contact" });
  const hub = (pathname: StaticPathname): Crumb => ({
    name: content.pages[pathname].title,
    href: pathname,
  });

  const trail: Crumb[] = [{ name: content.pages["/"].eyebrow, href: "/" }];
  const pathname = typeof href === "string" ? href : href.pathname;
  const slug =
    typeof href === "string"
      ? href.split("/")[2]
      : ((href as { params?: { slug?: string } }).params?.slug ?? "");

  if (pathname.startsWith("/expertise/")) {
    trail.push(hub("/expertise"), {
      name: content.poles[slug as PoleId].title,
      href,
    });
  } else if (pathname.startsWith("/products/")) {
    trail.push(hub("/products"), {
      name: content.products[slug as ProductSlug].title,
      href,
    });
  } else if (pathname.startsWith("/industries/")) {
    trail.push(hub("/industries"), {
      name: content.industries[slug as IndustryId].title,
      href,
    });
  } else if (pathname.startsWith("/work/")) {
    trail.push(hub("/work"), {
      name: content.work.projects[slug as WorkSlug].client,
      href,
    });
  } else if (pathname.startsWith("/insights/")) {
    trail.push(hub("/insights"), {
      name: content.insights.articles[slug as ArticleSlug].title,
      href,
    });
  } else if (pathname === "/contact") {
    trail.push({ name: tContact("eyebrow"), href });
  } else {
    trail.push(hub(pathname as StaticPathname));
  }

  const data: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: localizedUrl(locale, crumb.href),
    })),
  };
  return <StructuredData data={data} />;
}
