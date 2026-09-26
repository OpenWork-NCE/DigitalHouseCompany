import type { Organization, WebSite, WithContext } from "schema-dts";
import { siteConfig } from "@/config/site";
import { company } from "@/content/registry";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { logos } from "@/lib/brand/assets";
import { localizedUrl } from "@/lib/seo";

/** The Organization node, referenced as publisher by the pages. */
export const organizationId = `${siteConfig.url}/#organization`;

function serialize(data: object) {
  // Prevents "</script>" inside a value from closing the tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** One JSON-LD block, typed with schema-dts by the caller. */
export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialize(data) }}
    />
  );
}

export function JsonLd({ locale }: { locale: Locale }) {
  const url = localizedUrl(locale, "/");

  const organization: WithContext<Organization> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: company.name,
    url: siteConfig.url,
    logo: new URL(logos.horizontal.light.src, siteConfig.url).toString(),
    email: company.email,
    telephone: company.phone,
    vatID: company.vat,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.locality,
      addressRegion: company.address.region,
      addressCountry: company.address.country,
    },
    sameAs: [company.linkedin],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: company.email,
      telephone: company.phone,
      availableLanguage: ["English", "French"],
      areaServed: ["BE", "EU", "CM", "Africa"],
    },
  };

  const website: WithContext<WebSite> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: company.name,
    url,
    inLanguage: [...routing.locales],
    publisher: { "@id": organizationId },
  };

  return (
    <>
      <StructuredData data={organization} />
      <StructuredData data={website} />
    </>
  );
}
