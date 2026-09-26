import { getContent } from "@/content";
import { productSlugs, type ProductSlug } from "@/i18n/routing";
import { ogParams, ogResponse, type OgRouteContext } from "@/lib/og-route";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ogParams(productSlugs);
}

export function GET(_request: Request, context: OgRouteContext) {
  return ogResponse(context, (locale, key) => {
    if (!(productSlugs as readonly string[]).includes(key)) return null;
    const content = getContent(locale);
    const slug = key as ProductSlug;
    const page = content.productPages.pages[slug];
    return {
      eyebrow: `${content.products[slug].title} · ${page.category}`,
      title: page.title,
    };
  });
}
