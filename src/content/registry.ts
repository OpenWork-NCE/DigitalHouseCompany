import type { StaticPathname } from "@/i18n/routing";
import type { ArticleSlug, ProductSlug, WorkSlug } from "@/i18n/routing";
import type {
  ArticleEntry,
  Industry,
  IndustryId,
  Office,
  PageVisual,
  Pole,
  Product,
  TeamMember,
  WorkProject,
} from "@/content/types";

export const company = {
  name: "Digital House Company",
  email: "hello@dhcompany.pro",
  phone: "+32 465 557 109",
  phoneHref: "tel:+32465557109",
  vat: "BE 0788.226.057",
  linkedin: "https://www.linkedin.com/company/digital-house-company",
  address: {
    street: "Avenue de la Basilique 385",
    postalCode: "1081",
    locality: "Koekelberg",
    region: "Brussels",
    country: "BE",
  },
} as const;

export const offices: readonly Office[] = [
  { id: "brussels", timeZone: "Europe/Brussels" },
  { id: "yaounde", timeZone: "Africa/Douala" },
];

export const poles: readonly Pole[] = [
  { id: "advise", href: "/expertise/advise", visual: "conseiller" },
  { id: "build", href: "/expertise/build", visual: "construire" },
  { id: "operate", href: "/expertise/operate", visual: "operer" },
  { id: "train", href: "/expertise/train", visual: "former" },
  { id: "invest", href: "/expertise/invest", visual: "investir" },
];

/** In the site's order: the three SaaS products, then the open hubs. */
export const products: readonly Product[] = [
  { slug: "formia", logo: "formia", kind: "saas" },
  { slug: "jurisis", logo: "jurisis", kind: "saas" },
  { slug: "indibot", logo: "indibot", kind: "saas" },
  {
    slug: "ia4africa",
    logo: "ia4africa",
    kind: "hub",
    site: "https://ia4africa.org",
  },
  { slug: "figmani", logo: "figmani", kind: "hub", site: "https://figmani.be" },
  // https://uxdesign.cm served a certificate for another host and an error
  // page on 2026-09-26: its button leads to /contact until the site is back.
  { slug: "uxdesign-cm", logo: "uxdesign", kind: "hub", site: null },
];

export function productBySlug(slug: ProductSlug): Product {
  const product = products.find((entry) => entry.slug === slug);
  if (!product) throw new Error(`Unknown product: ${slug}`);
  return product;
}

export const industries: readonly Industry[] = [
  {
    id: "healthcare",
    href: "/industries/healthcare",
    visual: "sante",
    poles: ["build", "operate"],
    products: [],
  },
  {
    id: "industry",
    href: "/industries/industry",
    visual: "industrie",
    poles: ["build", "operate"],
    products: [],
  },
  {
    id: "public-sector",
    href: "/industries/public-sector",
    visual: "public",
    poles: ["advise", "build"],
    products: ["indibot"],
  },
  {
    id: "smb",
    href: "/industries/smb",
    visual: "pme",
    poles: ["build", "train"],
    products: ["indibot"],
  },
  {
    id: "legal",
    href: "/industries/legal",
    visual: "droit",
    poles: ["build", "advise"],
    products: ["jurisis"],
  },
  {
    id: "education",
    href: "/industries/education",
    visual: "education",
    poles: ["train", "build"],
    products: ["formia", "figmani", "uxdesign-cm"],
  },
  {
    id: "finance",
    href: "/industries/finance",
    visual: "finance",
    poles: ["build", "operate"],
    products: [],
  },
  {
    id: "communication",
    href: "/industries/communication",
    visual: "communication",
    poles: ["build"],
    products: ["indibot"],
  },
];

/** Every static route, with the visual its provisional hero shows. */
export const staticPages: Record<StaticPathname, PageVisual | null> = {
  "/": { kind: "hero", key: "homepage" },
  "/expertise": { kind: "hero", key: "transformation" },
  "/expertise/advise": { kind: "pole", key: "conseiller" },
  "/expertise/build": { kind: "pole", key: "construire" },
  "/expertise/operate": { kind: "pole", key: "operer" },
  "/expertise/train": { kind: "pole", key: "former" },
  "/expertise/invest": { kind: "pole", key: "investir" },
  "/sovereignty": { kind: "hero", key: "confidential-computing" },
  "/products": { kind: "brand-page", key: "produits" },
  "/industries": { kind: "abstract", key: "transformation-layers" },
  "/industries/healthcare": { kind: "industry", key: "sante" },
  "/industries/industry": { kind: "industry", key: "industrie" },
  "/industries/public-sector": { kind: "industry", key: "public" },
  "/industries/smb": { kind: "industry", key: "pme" },
  "/industries/legal": { kind: "industry", key: "droit" },
  "/industries/education": { kind: "industry", key: "education" },
  "/industries/finance": { kind: "industry", key: "finance" },
  "/industries/communication": { kind: "industry", key: "communication" },
  "/work": { kind: "abstract", key: "data-grid" },
  "/academy": { kind: "brand-page", key: "academy" },
  "/insights": { kind: "abstract", key: "ai-neural-flow" },
  "/about": { kind: "brand-page", key: "a-propos" },
  "/contact": { kind: "abstract", key: "europe-africa-nodes" },
  "/legal-notice": null,
  "/privacy": null,
};

/**
 * Case studies, in the site's order. Covers are framed per image so a 4:3
 * card never crops a client's text or logo: the screenshots whose edges
 * carry them are contained over a backdrop sampled from their own edges.
 */
export const workProjects: readonly WorkProject[] = [
  {
    slug: "les-ecuadors",
    industry: "smb",
    poles: ["build", "operate", "train"],
    cover: {
      width: 2304,
      height: 1664,
      ratio: 1.3846,
      fit: "cover",
      position: "50% 40%",
    },
  },
  {
    slug: "jurisis",
    industry: "legal",
    poles: ["build", "invest"],
    product: "jurisis",
    cover: {
      width: 1600,
      height: 940,
      ratio: 1.7021,
      fit: "contain",
      position: "50% 50%",
      backdrop: "#101012",
    },
  },
  {
    slug: "hyla-shop",
    industry: "smb",
    poles: ["build", "train"],
    cover: {
      width: 1526,
      height: 988,
      ratio: 1.5445,
      fit: "contain",
      position: "50% 50%",
      backdrop: "linear-gradient(#e7f2f4 50%, #716c64 50%)",
    },
  },
  {
    slug: "ecole-du-numerique",
    industry: "education",
    poles: ["build", "train"],
    cover: {
      width: 1600,
      height: 940,
      ratio: 1.7021,
      fit: "cover",
      position: "50% 30%",
    },
  },
  {
    slug: "black-history-month",
    industry: "communication",
    poles: ["build"],
    cover: {
      width: 1526,
      height: 988,
      ratio: 1.5445,
      fit: "cover",
      position: "50% 40%",
    },
  },
];

export function workBySlug(slug: WorkSlug): WorkProject {
  const project = workProjects.find((entry) => entry.slug === slug);
  if (!project) throw new Error(`Unknown case study: ${slug}`);
  return project;
}

export function workForIndustry(id: IndustryId) {
  return workProjects.filter((project) => project.industry === id);
}

/** Team entries, filled later; a photo replaces the generic avatar. */
export const team: readonly TeamMember[] = [
  { id: "member-1", placeholder: true },
  { id: "member-2", placeholder: true },
  { id: "member-3", placeholder: true },
];

/** Articles, most recent first. */
export const articleEntries: readonly ArticleEntry[] = (
  [
    {
      slug: "new-website",
      category: "news",
      date: "2026-10-01",
      cover: "lancement-nouveau-site",
    },
    {
      slug: "generative-ai-smbs",
      category: "guides",
      date: "2026-06-01",
      cover: "ia-generative-pme",
    },
    {
      slug: "cybersecurity-five-habits",
      category: "guides",
      date: "2026-05-15",
      cover: "cybersecurite-5-gestes",
    },
    {
      slug: "jurisis-updates",
      category: "product-updates",
      date: "2026-04-20",
      cover: "jurisis-nouveautes",
    },
  ] satisfies ArticleEntry[]
)
  .slice()
  .sort((a, b) => b.date.localeCompare(a.date));

export function articleBySlug(slug: ArticleSlug): ArticleEntry {
  const entry = articleEntries.find((article) => article.slug === slug);
  if (!entry) throw new Error(`Unknown article: ${slug}`);
  return entry;
}

/** Technology partners, shown as text in the home hero marquee. */
export const partners = [
  "OpenAI",
  "Anthropic",
  "Microsoft",
  "Google Cloud",
  "Mistral AI",
  "Databricks",
  "Snowflake",
  "Odoo",
  "n8n",
  "OVHcloud",
  "Brevo",
] as const;
