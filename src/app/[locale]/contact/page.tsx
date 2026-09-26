import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LocalTime } from "@/components/layout/local-time";
import { Section } from "@/components/layout/primitives";
import { Reveal } from "@/components/motion/reveal";
import { DetailHero } from "@/components/page/detail-hero";
import type { LocalePageProps } from "@/components/page/static-page";
import { getContent } from "@/content";
import { company, offices, products } from "@/content/registry";
import { ContactForm } from "@/features/contact/contact-form";
import { ContactTabs } from "@/features/contact/contact-tabs";
import { resolveLocale } from "@/i18n/locale";
import type { ProductSlug } from "@/i18n/routing";
import { env } from "@/lib/env";
import { turnstileSiteKey } from "@/lib/security/turnstile";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "Contact" });
  return buildMetadata({
    locale,
    href: "/contact",
    title: t("eyebrow"),
    description: t("lead"),
  });
}

export default async function ContactPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "Contact" });
  const tFooter = await getTranslations({ locale, namespace: "Footer" });
  const tNav = await getTranslations({ locale, namespace: "PageNav" });
  const content = getContent(locale);
  const productNames = Object.fromEntries(
    products.map((product) => [
      product.slug,
      content.products[product.slug].title,
    ]),
  ) as Record<ProductSlug, string>;
  const heading = "type-eyebrow text-ink-2";

  return (
    <>
      <BreadcrumbJsonLd locale={locale} href={"/contact"} />
      <DetailHero eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />

      <Section
        spacing="none"
        navLabel={tNav("reachUs")}
        className="pb-(--section-y)"
      >
        <div className="grid-site gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <ContactTabs
              meetingsUrl={env.NEXT_PUBLIC_BREVO_MEETINGS_URL}
              form={
                <ContactForm
                  siteKey={turnstileSiteKey()}
                  productNames={productNames}
                />
              }
            />
          </div>

          <aside
            aria-labelledby="contact-details-title"
            className="col-span-12 lg:col-span-4 lg:col-start-9"
          >
            <h2 id="contact-details-title" className="sr-only">
              {t("details.title")}
            </h2>
            <Reveal
              group
              as="dl"
              className="space-y-6 border-t border-line pt-6"
            >
              <div>
                <dt className={heading}>{t("details.email")}</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${company.email}`}
                    className="text-lg font-medium text-ink underline-offset-4 hover:underline"
                  >
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={heading}>{t("details.phone")}</dt>
                <dd className="mt-2">
                  <a
                    href={company.phoneHref}
                    className="text-lg font-medium text-ink underline-offset-4 hover:underline"
                  >
                    {company.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={heading}>{t("details.offices")}</dt>
                <dd className="mt-3">
                  <ul className="divide-y divide-line border-y border-line">
                    {offices.map((office) => {
                      const place = content.about.europe.offices[office.id];
                      return (
                        <li key={office.id} className="py-4">
                          <p className="flex items-baseline justify-between gap-4">
                            <span className="font-medium text-ink">
                              {place.city}, {place.country}
                            </span>
                            <span className="font-heading text-lg font-bold text-ink">
                              <span className="sr-only">
                                {tFooter("localTime")}{" "}
                              </span>
                              <LocalTime timeZone={office.timeZone} />
                            </span>
                          </p>
                          {office.id === "brussels" ? (
                            <address className="mt-2 text-sm text-ink-2 not-italic">
                              {content.company.address}
                            </address>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className={heading}>{t("details.follow")}</dt>
                <dd className="mt-2">
                  <a
                    href={company.linkedin}
                    target="_blank"
                    rel="noopener"
                    className="text-lg font-medium text-ink underline-offset-4 hover:underline"
                  >
                    LinkedIn
                  </a>
                </dd>
              </div>
            </Reveal>
          </aside>
        </div>
      </Section>
    </>
  );
}
