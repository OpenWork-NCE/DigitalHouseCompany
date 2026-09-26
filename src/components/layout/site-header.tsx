import { getTranslations } from "next-intl/server";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { HeaderShell } from "@/components/layout/header-shell";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { getNavigation } from "@/components/layout/navigation-data";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { TransitionLink } from "@/components/transition/transition-link";
import { ButtonLink } from "@/components/ui/button-link";
import { ThemedImage } from "@/components/ui/themed-image";
import type { Locale } from "@/i18n/routing";
import { logos } from "@/lib/brand/assets";

export async function SiteHeader({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Header" });
  const items = await getNavigation(locale);

  return (
    <HeaderShell>
      <div className="container-site flex h-(--header-h) items-center justify-between gap-4 2xl:gap-6">
        <TransitionLink
          href="/"
          className="relative shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus"
        >
          {/*
           * The SVG canvas includes the H/4 protection area. The artwork is
           * kept at the 240px minimum from tokens.json and its left edge on
           * the container gutter; the transparent margin overflows the bar.
           */}
          <span className="-my-3 -ml-[13.76px] block w-[267.5px] max-md:-my-2.5">
            <ThemedImage
              asset={{
                light: logos.horizontal.light,
                dark: logos.horizontal.dark,
              }}
              alt="Digital House Company"
              priority
              className="h-auto w-full"
            />
          </span>
        </TransitionLink>

        <DesktopNav items={items} className="hidden xl:flex" />

        <div className="flex items-center gap-1">
          <LocaleSwitcher className="hidden xl:block" />
          <ThemeToggle className="hidden xl:grid" />
          <ButtonLink
            href="/contact"
            size="sm"
            magnetic
            className="ml-2 hidden xl:inline-flex"
          >
            {t("bookCall")}
          </ButtonLink>
          <MobileMenu items={items} className="xl:hidden" />
        </div>
      </div>
    </HeaderShell>
  );
}
