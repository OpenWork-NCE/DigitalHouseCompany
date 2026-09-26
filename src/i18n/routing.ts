import { defineRouting } from "next-intl/routing";

export const productSlugs = [
  "formia",
  "jurisis",
  "indibot",
  "ia4africa",
  "figmani",
  "uxdesign-cm",
] as const;

export type ProductSlug = (typeof productSlugs)[number];

export const workSlugs = [
  "les-ecuadors",
  "jurisis",
  "hyla-shop",
  "ecole-du-numerique",
  "black-history-month",
] as const;

export type WorkSlug = (typeof workSlugs)[number];

/**
 * Articles keep an English slug in English and a French one under /fr:
 * each is a static localized pathname, rewritten to /insights/[slug].
 */
export const articleSlugs = [
  "new-website",
  "generative-ai-smbs",
  "cybersecurity-five-habits",
  "jurisis-updates",
] as const;

export type ArticleSlug = (typeof articleSlugs)[number];

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  // Without a lasting cookie, next-intl would re-detect from Accept-Language
  // on every new session and override the visitor's explicit choice.
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
  localeDetection: true,
  alternateLinks: true,
  pathnames: {
    "/": "/",
    "/expertise": { en: "/expertise", fr: "/expertises" },
    "/expertise/advise": {
      en: "/expertise/advise",
      fr: "/expertises/conseiller",
    },
    "/expertise/build": {
      en: "/expertise/build",
      fr: "/expertises/construire",
    },
    "/expertise/operate": {
      en: "/expertise/operate",
      fr: "/expertises/operer",
    },
    "/expertise/train": { en: "/expertise/train", fr: "/expertises/former" },
    "/expertise/invest": {
      en: "/expertise/invest",
      fr: "/expertises/investir",
    },
    "/sovereignty": { en: "/sovereignty", fr: "/souverainete" },
    "/products": { en: "/products", fr: "/produits" },
    "/products/[slug]": { en: "/products/[slug]", fr: "/produits/[slug]" },
    "/industries": { en: "/industries", fr: "/secteurs" },
    "/industries/healthcare": {
      en: "/industries/healthcare",
      fr: "/secteurs/sante",
    },
    "/industries/industry": {
      en: "/industries/industry",
      fr: "/secteurs/industrie",
    },
    "/industries/public-sector": {
      en: "/industries/public-sector",
      fr: "/secteurs/secteur-public",
    },
    "/industries/smb": {
      en: "/industries/smb",
      fr: "/secteurs/pme-independants",
    },
    "/industries/legal": { en: "/industries/legal", fr: "/secteurs/droit" },
    "/industries/education": {
      en: "/industries/education",
      fr: "/secteurs/education",
    },
    "/industries/finance": {
      en: "/industries/finance",
      fr: "/secteurs/finance",
    },
    "/industries/communication": {
      en: "/industries/communication",
      fr: "/secteurs/communication",
    },
    "/work": { en: "/work", fr: "/realisations" },
    "/work/[slug]": { en: "/work/[slug]", fr: "/realisations/[slug]" },
    "/academy": "/academy",
    "/insights": { en: "/insights", fr: "/ressources" },
    "/insights/[slug]": { en: "/insights/[slug]", fr: "/ressources/[slug]" },
    "/insights/new-website": {
      en: "/insights/new-website",
      fr: "/ressources/nouveau-site",
    },
    "/insights/generative-ai-smbs": {
      en: "/insights/generative-ai-smbs",
      fr: "/ressources/ia-generative-pme",
    },
    "/insights/cybersecurity-five-habits": {
      en: "/insights/cybersecurity-five-habits",
      fr: "/ressources/cybersecurite-5-gestes",
    },
    "/insights/jurisis-updates": {
      en: "/insights/jurisis-updates",
      fr: "/ressources/jurisis-nouveautes",
    },
    "/about": { en: "/about", fr: "/a-propos" },
    "/contact": "/contact",
    "/legal-notice": { en: "/legal-notice", fr: "/mentions-legales" },
    "/privacy": { en: "/privacy", fr: "/confidentialite" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
export type ArticlePathname = `/insights/${ArticleSlug}`;
export type StaticPathname = Exclude<
  AppPathname,
  `${string}[slug]` | ArticlePathname
>;
