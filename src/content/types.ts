import type {
  AbstractKey,
  BrandPageKey,
  HeroKey,
  IndustryVisualKey,
  PoleVisualKey,
  ArticleCoverKey,
  ImageAsset,
  ProductLogoKey,
} from "@/lib/brand/assets";
import type {
  ArticleSlug,
  ProductSlug,
  StaticPathname,
  WorkSlug,
} from "@/i18n/routing";

export type PoleId = "advise" | "build" | "operate" | "train" | "invest";

export type IndustryId =
  | "healthcare"
  | "industry"
  | "public-sector"
  | "smb"
  | "legal"
  | "education"
  | "finance"
  | "communication";

/** Page visual resolved through the brand asset registry. */
export type PageVisual =
  | { kind: "hero"; key: HeroKey }
  | { kind: "abstract"; key: AbstractKey }
  | { kind: "pole"; key: PoleVisualKey }
  | { kind: "industry"; key: IndustryVisualKey }
  | { kind: "brand-page"; key: BrandPageKey };

export type Pole = {
  id: PoleId;
  href: Extract<StaticPathname, `/expertise/${string}`>;
  visual: PoleVisualKey;
};

/** The three SaaS products; the other three are open hubs. */
export type SaasSlug = Extract<ProductSlug, "formia" | "jurisis" | "indibot">;
export type HubSlug = Exclude<ProductSlug, SaasSlug>;

export type Product =
  | { slug: SaasSlug; logo: ProductLogoKey; kind: "saas" }
  | {
      slug: HubSlug;
      logo: ProductLogoKey;
      kind: "hub";
      /** The hub's own site, or null while it does not answer. */
      site: string | null;
    };

export type Industry = {
  id: IndustryId;
  href: Extract<StaticPathname, `/industries/${string}`>;
  visual: IndustryVisualKey;
  poles: PoleId[];
  products: ProductSlug[];
};

/** How a case study cover sits in a 4:3 card without cropping text or logos. */
export type CoverFraming = {
  width: number;
  height: number;
  /** width / height of the original. */
  ratio: number;
  /** contain: screenshots whose edges carry a logo or text, over `backdrop`. */
  fit: "cover" | "contain";
  /** CSS object-position. */
  position: string;
  /** CSS background behind a contained cover, sampled from its edges. */
  backdrop?: string;
};

export type WorkProject = {
  slug: WorkSlug;
  industry: IndustryId;
  poles: PoleId[];
  product?: ProductSlug;
  cover: CoverFraming;
};

export type TeamMember = {
  id: string;
  /** True until the entry holds a real person. */
  placeholder: boolean;
  /** Shown instead of the generic avatar once provided. */
  photo?: ImageAsset;
  linkedin?: string;
};

export type ArticleCategory = "news" | "guides" | "product-updates";

export type ArticleEntry = {
  slug: ArticleSlug;
  category: ArticleCategory;
  /** ISO date. */
  date: string;
  cover: ArticleCoverKey;
};

export type Office = {
  id: "brussels" | "yaounde";
  timeZone: string;
};

/** Localized copy for a pole, product or industry. */
export type EntryCopy = {
  title: string;
  description?: string;
};

export type PageHeroCopy = {
  eyebrow: string;
  title: string;
};

/** Everything the site needs per locale, outside of messages/*.json. */
export type SiteContent = {
  company: {
    address: string;
    offices: Record<Office["id"], string>;
  };
  poles: Record<PoleId, EntryCopy & { description: string }>;
  products: Record<ProductSlug, EntryCopy & { description: string }>;
  industries: Record<IndustryId, EntryCopy & { description: string }>;
  pages: Record<StaticPathname, PageHeroCopy>;
  home: HomeContent;
  expertise: ExpertiseContent;
  sovereignty: SovereigntyContent;
  productPages: ProductsContent;
  industryPages: IndustriesContent;
  work: WorkContent;
  academyPage: AcademyContent;
  about: AboutContent;
  insights: InsightsContent;
  legal: LegalContent;
  seo: SeoOverrides;
};

/** A deliverable line, or a product linked to its page. */
export type Deliverable = string | { product: ProductSlug };

export type Practice = {
  title: string;
  hook: string;
  deliverables: Deliverable[];
};

export type IconName =
  | "zap"
  | "target"
  | "map"
  | "handshake"
  | "file-check"
  | "plug"
  | "code"
  | "bot"
  | "calendar-clock"
  | "server"
  | "life-buoy"
  | "user-cog"
  | "book-open"
  | "pen-tool"
  | "mic"
  | "graduation-cap"
  | "key-round"
  | "cloud"
  | "network"
  | "flask"
  | "file-search"
  | "clipboard-list"
  | "layout-dashboard"
  | "factory"
  | "gauge"
  | "trending-up"
  | "shield-check"
  | "workflow"
  | "landmark"
  | "layers"
  | "scale"
  | "files"
  | "school"
  | "presentation"
  | "chart-column"
  | "megaphone"
  | "newspaper"
  | "lightbulb"
  | "database"
  | "component"
  | "palette"
  | "git-merge"
  | "globe";

export type EngagementFormat = {
  title: string;
  text: string;
  icon: IconName;
};

export type PoleInsert =
  | { kind: "academy"; title: string; text: string; cta: string }
  | { kind: "products"; cta: string };

export type PolePage = {
  title: string;
  lead: string;
  practices: Practice[];
  formats: EngagementFormat[];
  related: ProductSlug[];
  insert?: PoleInsert;
};

export type ExpertiseContent = {
  hub: {
    eyebrow: string;
    title: string;
    lead: string;
    loop: {
      eyebrow: string;
      title: string;
      steps: { label: string; legend: string }[];
    };
    layer: { eyebrow: string; title: string; lead: string; tags: string[] };
    sovereigntyCard: { title: string; text: string; cta: string };
  };
  poles: Record<PoleId, PolePage>;
};

export type SovereigntyContent = {
  eyebrow: string;
  title: string;
  lead: string;
  cta: string;
  risks: {
    eyebrow: string;
    title: string;
    items: {
      title: string;
      text: string;
      lever: { title: string; text: string };
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: { title: string; text: string }[];
  };
  frameworks: {
    eyebrow: string;
    title: string;
    lead: string;
    badges: string[];
  };
  call: { title: string; text: string; cta: string };
};

/**
 * A figure. A number is animated by Counter; a string (a range, "24/7")
 * is shown as is. Rendered as: before, value + suffix, label.
 */
export type Figure = {
  value: number | string;
  suffix?: string;
  before?: string;
  label?: string;
};

export type ProofIcon =
  "building" | "layers" | "globe" | "graduation" | "smile";
export type MethodWellKey = "checklist" | "prototype" | "curve" | "runbook";
export type SpotlightProduct = "jurisis" | "indibot" | "formia";

export type HomeContent = {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    partnersLabel: string;
  };
  proofs: (Figure & { value: number; label: string; icon: ProofIcon })[];
  plunge: string;
  method: {
    eyebrow: string;
    steps: { title: string; text: string; well: MethodWellKey }[];
  };
  practices: { eyebrow: string; title: string; lead: string; link: string };
  products: {
    eyebrow: string;
    title: string;
    lead: string;
    cardLink: string;
    allLink: string;
    spotlight: Record<
      SpotlightProduct,
      { promise: string; figures: [Figure, Figure] }
    >;
  };
  industries: { eyebrow: string; title: string };
  sovereignty: {
    eyebrow: string;
    title: string;
    lead: string;
    problems: string[];
    cta: string;
  };
  values: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string }[];
  };
  academy: {
    eyebrow: string;
    title: string;
    lead: string;
    figures: Figure[];
    cta: string;
    caption: string;
  };
};

export type FaqEntry = { question: string; answer: string };

export type ProductFeature = {
  title: string;
  text: string;
  /** Tile icon of the open hubs' feature grid. */
  icon?: IconName;
};

export type ProductPageContent = {
  /** Shown after the product's number: "02 LegalTech". */
  category: string;
  title: string;
  lead: string;
  problem: string;
  solution: string;
  kpis?: Figure[];
  features: ProductFeature[];
  useCases: string[];
  audience: string[];
  faq: FaqEntry[];
  /** `visit` labels the open hubs' external button. */
  cta: { title: string; text: string; visit?: string };
};

export type ProductsContent = {
  hub: {
    eyebrow: string;
    title: string;
    lead: string;
    philosophy: { title: string; text: string };
  };
  pages: Record<ProductSlug, ProductPageContent>;
};

export type IndustryPageContent = {
  title: string;
  lead: string;
  useCases: {
    title: string;
    items: { title: string; text: string; icon: IconName }[];
  };
  tools?: string[];
  compliance?: string[];
};

export type IndustriesContent = {
  hub: {
    eyebrow: string;
    title: string;
    lead: string;
    call: { title: string; text: string };
  };
  pages: Record<IndustryId, IndustryPageContent>;
};

export type CaseCopy = {
  client: string;
  shortTitle: string;
  title: string;
  lead: string;
  /** Omitted when the location is not shown. */
  location?: string;
  challenge: string;
  deliverables: string[];
  outcome: string;
  scope: string[];
};

export type WorkContent = {
  hub: {
    eyebrow: string;
    title: string;
    lead: string;
    engagement: string;
    call: { title: string; text: string };
  };
  home: { eyebrow: string; title: string; cta: string };
  projects: Record<WorkSlug, CaseCopy>;
};

export type AcademyContent = {
  hero: { eyebrow: string; title: string; lead: string };
  domains: {
    eyebrow: string;
    title: string;
    items: { title: string; tags: string[] }[];
  };
  formats: {
    eyebrow: string;
    title: string;
    headers: { format: string; duration: string; objective: string };
    rows: { format: string; duration: string; objective: string }[];
  };
  pedagogy: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string; icon: IconName }[];
  };
  call: { title: string; text: string };
};

export type AboutContent = {
  hero: { eyebrow: string; title: string; lead: string };
  mission: { eyebrow: string; text: string };
  ambition: { eyebrow: string; text: string };
  model: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string; icon: IconName }[];
    link: string;
  };
  europe: {
    eyebrow: string;
    title: string;
    lead: string;
    offices: Record<Office["id"], { city: string; country: string }>;
    /** Region names set over the map. */
    regions: { europe: string; africa: string };
  };
  team: {
    eyebrow: string;
    title: string;
    /** Provisional copy for the placeholder entries of the team registry. */
    placeholder: { name: string; role: string };
    members: Record<string, { name: string; role: string }>;
  };
  partners: { eyebrow: string; title: string };
};

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; cite?: string };

export type ArticleCopy = {
  title: string;
  lead: string;
  blocks: ArticleBlock[];
};

export type InsightsContent = {
  hub: { eyebrow: string; title: string; lead: string };
  home: { eyebrow: string; title: string; cta: string };
  articles: Record<ArticleSlug, ArticleCopy>;
};

export type LegalSection = {
  /** Anchor of the section, listed in the table of contents. */
  id: string;
  title: string;
  blocks: ArticleBlock[];
};

export type LegalDoc = {
  title: string;
  description: string;
  /** ISO date of the last update. */
  updated: string;
  sections: LegalSection[];
};

export type LegalContent = { notice: LegalDoc; privacy: LegalDoc };

/** Per-page search title and description, keyed by internal pathname. */
export type SeoOverrides = Record<
  string,
  { title?: string; description?: string }
>;
