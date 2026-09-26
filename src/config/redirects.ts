import type { NextConfig } from "next";
import { workSlugs } from "../i18n/routing";

type RedirectList = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>;

const permanent = (source: string, destination: string) => ({
  source,
  destination,
  permanent: true,
});

/**
 * Permanent (308) redirects, first match wins. The historical domain comes
 * first and keeps the path, so the legacy rules below then apply on
 * dhcompany.pro. The former site served French at the root; English is now
 * unprefixed and French lives under /fr. None of these sources is an English
 * route of this site, and next.config redirects run before the next-intl
 * proxy.
 */
export const redirects: RedirectList = [
  {
    source: "/:path*",
    has: [{ type: "host", value: "(www\\.)?digitalhousecompany\\.com" }],
    destination: "https://dhcompany.pro/:path*",
    permanent: true,
  },

  permanent("/expertises", "/fr/expertises"),
  permanent("/expertises/:slug", "/fr/expertises/:slug"),
  permanent("/secteurs", "/fr/secteurs"),
  permanent("/secteurs/:slug", "/fr/secteurs/:slug"),
  permanent("/produits", "/fr/produits"),
  permanent("/produits/:slug", "/fr/produits/:slug"),
  permanent("/souverainete", "/fr/souverainete"),

  permanent("/realisations", "/fr/realisations"),
  ...workSlugs.map((slug) =>
    permanent(`/realisations/${slug}`, `/fr/realisations/${slug}`),
  ),
  permanent("/realisations/:slug", "/fr/realisations"),

  permanent("/ressources", "/fr/ressources"),
  permanent("/actualites", "/fr/ressources"),
  permanent(
    "/actualites/lancement-nouveau-site",
    "/fr/ressources/nouveau-site",
  ),
  permanent(
    "/actualites/ia-generative-pme",
    "/fr/ressources/ia-generative-pme",
  ),
  permanent(
    "/actualites/cybersecurite-5-gestes",
    "/fr/ressources/cybersecurite-5-gestes",
  ),
  permanent(
    "/actualites/jurisis-nouveautes",
    "/fr/ressources/jurisis-nouveautes",
  ),
  permanent("/actualites/:slug", "/fr/ressources"),

  permanent("/a-propos", "/fr/a-propos"),
  permanent("/nous-contacter", "/fr/contact"),
  permanent("/contact-us", "/contact"),
];
