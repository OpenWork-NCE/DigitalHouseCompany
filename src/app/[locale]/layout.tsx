import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BackToTop } from "@/components/chrome/back-to-top";
import { Cursor } from "@/components/chrome/cursor";
import { ConsentManager } from "@/components/consent/consent-manager";
import { ConsentedAnalytics } from "@/components/consent/consented-analytics";
import { Preloader } from "@/components/chrome/preloader";
import { SkipLink } from "@/components/chrome/skip-link";
import { FooterStage } from "@/components/layout/footer-stage";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AppProviders } from "@/components/providers/app-providers";
import { JsonLd } from "@/components/seo/json-ld";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { icons } from "@/lib/brand/assets";
import { bootScript } from "@/lib/motion/preload";
import "../globals.css";

const display = localFont({
  src: "../fonts/bricolage-grotesque.woff2",
  variable: "--font-display",
  weight: "200 800",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const body = localFont({
  src: "../fonts/host-grotesk.woff2",
  variable: "--font-body",
  weight: "300 800",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F5" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t("title"),
      template: `%s · ${siteConfig.name}`,
    },
    description: t("description"),
    applicationName: siteConfig.name,
    icons: {
      icon: [
        { url: icons.svg, type: "image/svg+xml" },
        { url: icons.ico, sizes: "any" },
        ...icons.png.map(({ src, size }) => ({
          url: src,
          sizes: `${size}x${size}`,
          type: "image/png",
        })),
      ],
      apple: { url: icons.appleTouch, sizes: "180x180" },
    },
    manifest: icons.manifest,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  // Per-request CSP nonce from proxy.ts. Reading it renders every page
  // dynamically, which a nonce requires (a prerendered page has none).
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html
      lang={locale}
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: bootScript }}
        />
      </head>
      <body>
        <NextIntlClientProvider>
          <AppProviders nonce={nonce}>
            <SkipLink />
            <Preloader />
            <SiteHeader locale={locale} />
            <main
              id="main-content"
              tabIndex={-1}
              data-app-region=""
              className="relative z-2 flex min-h-dvh flex-col bg-page outline-none"
            >
              {children}
              <FooterStage />
            </main>
            <SiteFooter locale={locale} />
            <BackToTop />
            <ConsentManager />
            <div aria-hidden="true" className="grain-layer" />
            <Cursor />
            <Toaster closeButton />
          </AppProviders>
        </NextIntlClientProvider>
        <JsonLd locale={locale} />
        {/* Audience measurement only with consent; served by Vercel only. */}
        <ConsentedAnalytics enabled={Boolean(process.env.VERCEL)} />
      </body>
    </html>
  );
}
