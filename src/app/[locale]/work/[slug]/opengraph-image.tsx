import { hasLocale } from "next-intl";
import { getContent } from "@/content";
import { routing, workSlugs, type WorkSlug } from "@/i18n/routing";
import { ogSize, renderOgCard } from "@/lib/og";

export const alt = "Digital House Company";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return workSlugs.map((slug) => ({ slug }));
}

/** The case card: the client name, under the Work eyebrow. */
export default async function WorkOpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: requested, slug } = await params;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const known = (workSlugs as readonly string[]).includes(slug);
  const work = getContent(locale).work;
  const project = work.projects[(known ? slug : workSlugs[0]) as WorkSlug];
  return renderOgCard({ eyebrow: work.hub.eyebrow, title: project.client });
}
