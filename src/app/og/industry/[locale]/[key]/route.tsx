import { getContent } from "@/content";
import { industries } from "@/content/registry";
import { ogParams, ogResponse, type OgRouteContext } from "@/lib/og-route";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ogParams(industries.map((industry) => industry.id));
}

export function GET(_request: Request, context: OgRouteContext) {
  return ogResponse(context, (locale, key) => {
    const industry = industries.find((entry) => entry.id === key);
    if (!industry) return null;
    const content = getContent(locale);
    return {
      eyebrow: `${content.industryPages.hub.eyebrow} · ${content.industries[industry.id].title}`,
      title: content.industryPages.pages[industry.id].title,
    };
  });
}
