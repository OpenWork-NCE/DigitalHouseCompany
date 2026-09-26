import { getContent } from "@/content";
import { poles } from "@/content/registry";
import { ogParams, ogResponse, type OgRouteContext } from "@/lib/og-route";
import { ordinal } from "@/lib/utils";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ogParams(poles.map((pole) => pole.id));
}

export function GET(_request: Request, context: OgRouteContext) {
  return ogResponse(context, (locale, key) => {
    const index = poles.findIndex((pole) => pole.id === key);
    if (index < 0) return null;
    const content = getContent(locale);
    const id = poles[index].id;
    return {
      eyebrow: `${ordinal(index + 1)} ${content.poles[id].title}`,
      title: content.expertise.poles[id].title,
    };
  });
}
