import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LocalTime } from "@/components/layout/local-time";
import { getNavigation } from "@/components/layout/navigation-data";
import type { NavEntry, NavHref } from "@/components/layout/nav-types";
import { TransitionLink } from "@/components/transition/transition-link";
import { ConsentSettingsButton } from "@/components/consent/consent-settings-button";
import { ButtonLink } from "@/components/ui/button-link";
import { getContent } from "@/content";
import { company, offices } from "@/content/registry";
import type { Locale } from "@/i18n/routing";
import { logos, overlays } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

// Dense on fine pointers, 44px targets on touch screens.
const linkClass =
  "inline-flex min-h-8 items-center text-ink-2 hover:text-ink pointer-coarse:min-h-11 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus";

// Underline drawn from the left on hover, for the large contact links.
const bigLinkClass = cn(
  "relative inline-flex min-h-11 items-center text-ink",
  "after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:bg-line-strong after:content-['']",
  "before:absolute before:inset-x-0 before:bottom-1.5 before:z-1 before:h-px before:origin-left before:scale-x-0 before:bg-ink before:transition-[scale] before:duration-500 before:ease-out before:content-[''] hover:before:scale-x-100",
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
);

const headingClass = "type-eyebrow text-ink-muted";

function FooterColumn({
  id,
  title,
  links,
  className,
}: {
  id: string;
  title: string;
  links: { id: string; href: NavHref; title: string }[];
  className?: string;
}) {
  return (
    <nav aria-labelledby={id} className={className}>
      <h2 id={id} className={headingClass}>
        {title}
      </h2>
      <ul className="mt-3">
        {links.map((link) => (
          <li key={link.id}>
            <TransitionLink href={link.href} className={linkClass}>
              {link.title}
            </TransitionLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/*
 * Revealed footer, built to fit one screen: a footer taller than the
 * viewport would keep its top hidden under a sticky reveal. When it still
 * does not fit (phones, short screens), FooterStage puts it back in the
 * flow. It ends with room for the page navigation pill, fixed bottom right,
 * so none of its links sits underneath.
 */
export async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  const tHeader = await getTranslations({ locale, namespace: "Header" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const content = getContent(locale);
  const navigation = await getNavigation(locale);
  const entriesOf = (id: string): NavEntry[] => {
    const item = navigation.find((entry) => entry.id === id);
    return item?.type === "menu" ? item.entries : [];
  };

  const companyLinks = [
    { id: "work", href: "/work" as const, title: tNav("work") },
    { id: "academy", href: "/academy" as const, title: tNav("academy") },
    { id: "about", href: "/about" as const, title: tNav("about") },
    {
      id: "sovereignty",
      href: "/sovereignty" as const,
      title: tNav("sovereignty"),
    },
    { id: "insights", href: "/insights" as const, title: tNav("insights") },
  ];

  return (
    <footer
      data-app-region=""
      data-site-footer=""
      data-offstage=""
      className="tone-inverse sticky bottom-0 z-1 overflow-hidden data-flow:relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.08]"
        style={{ backgroundImage: `url(${overlays.lignesDigitales.dark.src})` }}
      />

      <div className="relative container-site flex min-h-[80vh] flex-col pt-9 pb-[calc(3.25rem+2rem+env(safe-area-inset-bottom))] md:pt-10.5 md:pb-[calc(3.25rem+3rem)]">
        {/* Call to action and direct contact, the official symbol on the right. */}
        <div className="grid-site items-start gap-y-8">
          <div className="col-span-12 lg:col-span-9">
            <p className="max-w-[24ch] type-h2 text-ink">{t("cta")}</p>
            <div className="mt-6 flex flex-wrap items-end gap-x-12 gap-y-4.5">
              <ButtonLink href="/contact" size="lg" arrow magnetic>
                {tHeader("bookCall")}
              </ButtonLink>
              <p className="flex flex-col">
                <span className="type-small text-ink-muted">
                  {t("writeToUs")}
                </span>
                <a
                  href={`mailto:${company.email}`}
                  className={cn(bigLinkClass, "text-xl md:text-2xl")}
                >
                  {company.email}
                </a>
              </p>
            </div>
          </div>
          <div className="col-span-12 hidden justify-end lg:col-span-3 lg:flex">
            <Image
              src={logos.symbol.white.src}
              width={logos.symbol.white.width}
              height={logos.symbol.white.height}
              alt=""
              unoptimized
              className="h-auto w-[clamp(120px,11vw,176px)]"
            />
          </div>
        </div>

        {/* Links, contact details and the two offices, in one dense row. */}
        <div className="mt-7.5 grid-site gap-y-6 border-t border-line pt-5">
          <FooterColumn
            id="footer-expertise"
            title={t("columns.expertise")}
            links={entriesOf("expertise")}
            className="col-span-6 md:col-span-3 lg:col-span-2"
          />
          <FooterColumn
            id="footer-products"
            title={t("columns.products")}
            links={entriesOf("products")}
            className="col-span-6 md:col-span-3 lg:col-span-2"
          />
          <FooterColumn
            id="footer-company"
            title={t("columns.company")}
            links={companyLinks}
            className="col-span-6 md:col-span-3 lg:col-span-2"
          />
          <div className="col-span-6 md:col-span-3 lg:col-span-3">
            <h2 className={headingClass}>{t("columns.contact")}</h2>
            <ul className="mt-3">
              <li>
                <TransitionLink href="/contact" className={linkClass}>
                  {tNav("contact")}
                </TransitionLink>
              </li>
              <li>
                <a href={company.phoneHref} className={linkClass}>
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={company.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn
                </a>
              </li>
            </ul>
            <address className="mt-2 max-w-64 text-sm text-ink-muted not-italic">
              {content.company.address}
            </address>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <h2 className={headingClass}>{t("localTime")}</h2>
            <ul className="mt-3 divide-y divide-line">
              {offices.map((office) => (
                <li
                  key={office.id}
                  className="flex items-baseline justify-between gap-4 py-2 first:pt-1"
                >
                  <span className="text-ink-2">
                    {content.company.offices[office.id]}
                  </span>
                  <span className="font-heading text-lg font-bold text-ink">
                    <LocalTime timeZone={office.timeZone} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/*
         * The name set large across the container: HTML type, not a logo
         * replica. Sized in container units so it always spans the width;
         * two lines on phones.
         */}
        <div className="@container mt-auto pt-8">
          <p
            aria-hidden="true"
            className="pb-[0.14em] font-heading text-[14cqi] leading-[0.85] font-extrabold tracking-[-0.045em] text-ink md:text-[10.1cqi] md:leading-[0.8] md:whitespace-nowrap"
          >
            Digital House Company
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-line pt-4 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>{t("legal", { year: new Date().getFullYear() })}</p>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <TransitionLink href="/legal-notice" className={linkClass}>
                {t("legalNotice")}
              </TransitionLink>
            </li>
            <li>
              <TransitionLink href="/privacy" className={linkClass}>
                {t("privacy")}
              </TransitionLink>
            </li>
            <li>
              <ConsentSettingsButton
                className={cn(linkClass, "cursor-pointer")}
              />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
