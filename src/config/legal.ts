/*
 * Legal registry: the facts the legal notice and the privacy policy print.
 * No imports, so next.config.ts can read it and warn at build time while a
 * required field is empty. Empty fields are never displayed.
 */
export type LegalRegistry = {
  companyName: string;
  /** e.g. "SRL" / "BV". Unknown for now: fill in before going live. */
  legalForm: string;
  enterpriseNumber: string;
  vat: string;
  address: {
    street: string;
    postalCode: string;
    locality: string;
    country: { en: string; fr: string };
  };
  email: string;
  phone: string;
  /** Person responsible for the publication. Unknown for now. */
  publicationManager: string;
  host: {
    name: string;
    address: string;
    website: string;
  };
  /** Belgian supervisory authority, for complaints. */
  authority: {
    name: { en: string; fr: string };
    address: string;
    website: string;
    email: string;
  };
};

export const legal: LegalRegistry = {
  companyName: "Digital House Company",
  legalForm: "",
  enterpriseNumber: "0788.226.057",
  vat: "BE 0788.226.057",
  address: {
    street: "Avenue de la Basilique 385",
    postalCode: "1081",
    locality: "Koekelberg",
    country: { en: "Belgium", fr: "Belgique" },
  },
  email: "hello@dhcompany.pro",
  phone: "+32 465 557 109",
  publicationManager: "",
  // Checked on vercel.com/legal/terms and vercel.com/legal/privacy-policy (2026-09-26).
  host: {
    name: "Vercel Inc.",
    address: "440 N Barranca Avenue #4133, Covina, CA 91723, United States",
    website: "https://vercel.com",
  },
  // Checked on autoriteprotectiondonnees.be/citoyen/nous-contacter (2026-09-26).
  authority: {
    name: {
      en: "Belgian Data Protection Authority",
      fr: "Autorité de protection des données",
    },
    address: "Rue de la Presse 35, 1000 Bruxelles",
    website: "https://www.autoriteprotectiondonnees.be",
    email: "contact@apd-gba.be",
  },
};

/** Required fields still empty; next.config.ts warns about them at build. */
export function missingLegalFields() {
  return (
    [
      ["legalForm", legal.legalForm],
      ["publicationManager", legal.publicationManager],
    ] as const
  )
    .filter(([, value]) => value.trim() === "")
    .map(([key]) => key);
}
