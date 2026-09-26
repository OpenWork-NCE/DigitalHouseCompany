import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { getContent } from "@/content";
import { staticPages } from "@/content/registry";
import { resolveLocale } from "@/i18n/locale";
import type { StaticPathname } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

/**
 * Metadata and provisional page for a static route. Each page file stays a
 * two-line module until its real content lands.
 *
 *   const page = staticPage("/expertise/advise");
 *   export const generateMetadata = page.generateMetadata;
 *   export default page.Page;
 */
export function staticPage(pathname: StaticPathname) {
  async function generateMetadata({
    params,
  }: LocalePageProps): Promise<Metadata> {
    const locale = await resolveLocale(params);
    const copy = getContent(locale).pages[pathname];
    return buildMetadata({
      locale,
      href: pathname,
      title: pathname === "/" ? undefined : copy.title,
    });
  }

  async function Page({ params }: LocalePageProps) {
    const locale = await resolveLocale(params);
    const copy = getContent(locale).pages[pathname];
    return (
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        visual={staticPages[pathname]}
      />
    );
  }

  return { generateMetadata, Page };
}
