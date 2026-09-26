/*
 * Typed map of the brand assets served from /public, as documented in
 * public/README.md and public/brand/manifest-selection.json.
 * This module has no imports so scripts/check-assets.ts can load it with
 * plain Node type stripping.
 */

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
};

export type ThemedAsset = {
  light: ImageAsset;
  dark: ImageAsset;
};

export type ResponsiveThemedAsset = {
  desktop: ThemedAsset;
  mobile: ThemedAsset;
};

function image(src: string, width: number, height: number): ImageAsset {
  return { src, width, height };
}

function themed(
  base: string,
  width: number,
  height: number,
  ext = "svg",
): ThemedAsset {
  return {
    light: image(`${base}-light.${ext}`, width, height),
    dark: image(`${base}-dark.${ext}`, width, height),
  };
}

function responsive(
  dir: string,
  desktop: [number, number],
  mobile: [number, number],
): ResponsiveThemedAsset {
  return {
    desktop: themed(`${dir}/desktop`, desktop[0], desktop[1]),
    mobile: themed(`${dir}/mobile`, mobile[0], mobile[1]),
  };
}

function record<K extends string, V>(
  keys: readonly K[],
  build: (key: K) => V,
): Record<K, V> {
  return Object.fromEntries(keys.map((key) => [key, build(key)])) as Record<
    K,
    V
  >;
}

const LOGO_W = 933.0164;
const SYMBOL_W = 641.05;
const LOGO_H = 288.15;

export const logos = {
  horizontal: {
    light: image("/brand/logos/logo-horizontal-light.svg", LOGO_W, LOGO_H),
    dark: image("/brand/logos/logo-horizontal-dark.svg", LOGO_W, LOGO_H),
    white: image("/brand/logos/logo-horizontal-white.svg", LOGO_W, LOGO_H),
    black: image("/brand/logos/logo-horizontal-black.svg", LOGO_W, LOGO_H),
  },
  symbol: {
    light: image("/brand/logos/logo-symbol-light.svg", SYMBOL_W, LOGO_H),
    dark: image("/brand/logos/logo-symbol-dark.svg", SYMBOL_W, LOGO_H),
    white: image("/brand/logos/logo-symbol-white.svg", SYMBOL_W, LOGO_H),
    black: image("/brand/logos/logo-symbol-black.svg", SYMBOL_W, LOGO_H),
  },
} as const;

export const productLogoKeys = [
  "formia",
  "jurisis",
  "indibot",
  "ia4africa",
  "figmani",
  "uxdesign",
] as const;
export type ProductLogoKey = (typeof productLogoKeys)[number];

export const productLogos = record(productLogoKeys, (key) =>
  themed(`/brand/logos/products/${key}`, 1024, 1024),
);

export const icons = {
  svg: "/icons/favicon.svg",
  ico: "/icons/favicon.ico",
  png: [16, 24, 32, 48, 64, 128].map((size) => ({
    src: `/icons/favicon-${size}.png`,
    size,
  })),
  appleTouch: "/icons/apple-touch-icon.png",
  application: {
    light: {
      192: "/icons/application-light-192.png",
      512: "/icons/application-light-512.png",
    },
    dark: {
      192: "/icons/application-dark-192.png",
      512: "/icons/application-dark-512.png",
    },
  },
  manifest: "/site.webmanifest",
} as const;

export const fonts = {
  bricolageGrotesque: "/brand/fonts/BricolageGrotesque-Variable.ttf",
  hostGrotesk: "/brand/fonts/HostGrotesk-Variable.ttf",
} as const;

const backgroundKeys = ["minimal", "gradient", "abstract"] as const;
export const backgrounds = record(backgroundKeys, (key) => ({
  desktop: themed(`/brand/backgrounds/desktop/${key}`, 1920, 1080),
  mobile: themed(`/brand/backgrounds/mobile/${key}`, 1080, 1920),
}));

export const abstractKeys = [
  "ai-neural-flow",
  "data-grid",
  "sovereign-architecture",
  "europe-africa-nodes",
  "transformation-layers",
] as const;
export type AbstractKey = (typeof abstractKeys)[number];
export const abstracts = record(abstractKeys, (key) =>
  responsive(`/brand/abstracts/${key}`, [1600, 900], [800, 800]),
);

export const heroKeys = [
  "homepage",
  "product",
  "api",
  "security",
  "confidential-computing",
  "transformation",
] as const;
export type HeroKey = (typeof heroKeys)[number];
export const heroes = record(heroKeys, (key) =>
  responsive(`/brand/heroes/${key}`, [2560, 1080], [1200, 1200]),
);

const homeRasterWidths = [960, 1920, 3840] as const;
function homeRaster(kind: "large" | "macro", theme: "light" | "dark") {
  return homeRasterWidths.map((width) =>
    image(
      `/brand/heroes/homepage/${kind}-${theme}-${width}.webp`,
      width,
      (width * 9) / 16,
    ),
  );
}

// Continuous zoom: the macro view is the large view at scale(3) around this origin.
export const homeHeroRaster = {
  large: {
    light: homeRaster("large", "light"),
    dark: homeRaster("large", "dark"),
  },
  macro: {
    light: homeRaster("macro", "light"),
    dark: homeRaster("macro", "dark"),
  },
  zoom: { origin: "90.625% 54.1667%", scale: 3 },
} as const;

// The two other homepage directions: WebP copies of their 1920 x 1080 PNGs.
function homeSeries(
  dir: string,
  kind: "accueil" | "macro",
  theme: "light" | "dark",
) {
  return [960, 1920].map((width) =>
    image(
      `/brand/heroes/homepage/${dir}/${kind}-${theme}-${width}.webp`,
      width,
      (width * 9) / 16,
    ),
  );
}

function homeSlide(dir: string) {
  return {
    large: {
      light: homeSeries(dir, "accueil", "light"),
      dark: homeSeries(dir, "accueil", "dark"),
    },
    macro: {
      light: homeSeries(dir, "macro", "light"),
      dark: homeSeries(dir, "macro", "dark"),
    },
  };
}

/**
 * The hero's three stills, shown in turn: Atelier Humain (the LCP, the
 * files above), then Architecture de confiance and Matiere connectee. Each
 * brings its own macro for the scroll dive.
 */
export const homeHeroSlides = [
  { large: homeHeroRaster.large, macro: homeHeroRaster.macro },
  homeSlide("architecture-confiance"),
  homeSlide("matiere-connectee"),
] as const;

export const poleVisualKeys = [
  "conseiller",
  "construire",
  "former",
  "investir",
  "operer",
] as const;
export type PoleVisualKey = (typeof poleVisualKeys)[number];
export const poleVisuals = record(poleVisualKeys, (key) =>
  responsive(`/brand/pages/poles/${key}`, [1600, 900], [1200, 1200]),
);

export const industryVisualKeys = [
  "communication",
  "droit",
  "education",
  "finance",
  "industrie",
  "pme",
  "public",
  "sante",
] as const;
export type IndustryVisualKey = (typeof industryVisualKeys)[number];
export const industryVisuals = record(industryVisualKeys, (key) =>
  responsive(`/brand/pages/secteurs/${key}`, [1600, 900], [1200, 1200]),
);

export const brandPageKeys = ["academy", "a-propos", "produits"] as const;
export type BrandPageKey = (typeof brandPageKeys)[number];
export const brandPages = record(brandPageKeys, (key) =>
  responsive(`/brand/pages/pages-marque/${key}`, [1600, 900], [1200, 1200]),
);

const methodKeys = ["checklist", "prototype", "curve", "runbook"] as const;
export const method = record(methodKeys, (key) =>
  themed(`/brand/method/${key}`, 960, 720),
);

export const academyKeys = [
  "intelligence-artificielle",
  "data-analytics",
  "cloud-devops",
  "automation-no-code",
  "cyber-conformite",
  "experience-transformation",
] as const;
export const academy = record(academyKeys, (key) =>
  themed(`/brand/academy/${key}`, 1600, 1000),
);

export const articleKeys = [
  "lancement-nouveau-site",
  "ia-generative-pme",
  "cybersecurite-5-gestes",
  "jurisis-nouveautes",
  "souverainete-numerique",
  "formation-adoption",
] as const;
export type ArticleCoverKey = (typeof articleKeys)[number];
export const articles = record(articleKeys, (key) =>
  themed(`/brand/articles/${key}`, 1600, 900),
);

const photoKeys = [
  "office-brussels",
  "office-yaounde",
  "academy-brussels",
  "academy-yaounde",
] as const;
const photoWidths = [
  [1536, 1024],
  [960, 640],
  [640, 427],
] as const;
// Generated illustrations: always captioned as fictional (see public/README.md).
export const photos = record(photoKeys, (key) =>
  photoWidths.map(([width, height]) =>
    image(`/brand/photos/${key}-${width}.webp`, width, height),
  ),
);

const formKeys = ["liaison", "portique", "arc-ouvert", "strate"] as const;
// Proprietary shapes, never to be used as a logo.
export const forms = record(formKeys, (key) =>
  image(`/brand/forms/${key}.svg`, 800, 800),
);

// Tiles to repeat whole, never cropped mid-tile.
export const patterns = {
  liaisons: image("/brand/patterns/liaisons.svg", 288, 384),
  portiques: image("/brand/patterns/portiques.svg", 288, 288),
  dataLattice: image("/brand/patterns/data-lattice.svg", 256, 256),
  dhcMonogramme: image("/brand/patterns/dhc-monogramme.svg", 400, 180),
} as const;

export const overlays = {
  grid: themed("/brand/overlays/grid-on", 1920, 1080),
  lignesDigitales: themed("/brand/overlays/lignes-digitales-on", 1920, 1080),
  reseau: themed("/brand/overlays/reseau-on", 1920, 1080),
  verre: themed("/brand/overlays/verre-on", 1920, 1080),
  meshOnDark: image("/brand/overlays/mesh-on-dark.svg", 1920, 1080),
  haloOnDark: image("/brand/overlays/halo-on-dark.svg", 1920, 1080),
  glowProduitOnDark: image(
    "/brand/overlays/glow-produit-on-dark.svg",
    1920,
    1080,
  ),
  // 256px tiles, never scaled up.
  grain: themed("/brand/overlays/grain-on", 256, 256, "png"),
} as const;

export const maps = {
  europeAfrique: themed("/brand/maps/map-europe-afrique", 800, 800),
  // Derived copy without the outlined "Europe" and "Afrique" words, which the
  // site sets in HTML in the visitor's language (public/README.md).
  europeAfriqueUnlabelled: themed(
    "/brand/maps/derived/map-europe-afrique",
    800,
    800,
  ),
} as const;

export const diagrams = {
  learningLoop: themed("/brand/diagrams/learning-loop", 1400, 900),
  sovereigntyProcess: themed("/brand/diagrams/sovereignty-process", 1800, 600),
} as const;

export const traceKeys = [
  "learning-loop",
  "sovereignty-links",
  "sovereignty-path",
  "brussels-yaounde-arc",
  "symbol-contours",
  "symbol-preload",
] as const;
export type TraceKey = (typeof traceKeys)[number];
// Inline these in the DOM (see DrawPath); an <img> hides the paths.
export const traces = record(traceKeys, (key) => `/brand/traces/${key}.svg`);

/*
 * Case study covers, downloaded from the former site. The original is kept;
 * WebP copies exist at 960 and 1600 px and at the original width, never
 * upscaled (none of the originals reaches 2400 px).
 */
export type WorkCoverAsset = {
  original: ImageAsset;
  /** WebP widths, smallest first. */
  sizes: ImageAsset[];
};

function workCover(
  slug: string,
  width: number,
  height: number,
  ext: string,
): WorkCoverAsset {
  const widths = [960, 1600, 2400].filter((w) => w < width).concat(width);
  return {
    original: image(`/work/${slug}/original.${ext}`, width, height),
    sizes: widths.map((w) =>
      image(`/work/${slug}/${w}.webp`, w, Math.round((height * w) / width)),
    ),
  };
}

export const workCovers = {
  "les-ecuadors": workCover("les-ecuadors", 2304, 1664, "webp"),
  jurisis: workCover("jurisis", 1600, 940, "jpg"),
  "hyla-shop": workCover("hyla-shop", 1526, 988, "jpg"),
  "ecole-du-numerique": workCover("ecole-du-numerique", 1600, 940, "jpg"),
  "black-history-month": workCover("black-history-month", 1526, 988, "jpg"),
} as const;

// Raster of logos/logo-horizontal-light.svg for email clients, which do not
// render SVG. Same geometry and colours (public/README.md).
export const emailAssets = {
  logo: image("/brand/email/logo-horizontal-light-480.png", 480, 148),
} as const;

export const brandData = {
  tokens: "/brand/tokens.json",
  gradients: "/brand/gradients.css",
  manifest: "/brand/manifest-selection.json",
} as const;

export const assets = {
  logos,
  productLogos,
  icons,
  fonts,
  backgrounds,
  abstracts,
  heroes,
  homeHeroRaster,
  poleVisuals,
  industryVisuals,
  brandPages,
  method,
  academy,
  articles,
  photos,
  forms,
  patterns,
  overlays,
  maps,
  diagrams,
  traces,
  workCovers,
  emailAssets,
  brandData,
} as const;
