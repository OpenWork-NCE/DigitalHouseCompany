import "server-only";

import { getTranslations } from "next-intl/server";
import { getContent } from "@/content";
import { industries, poles, products } from "@/content/registry";
import type { Locale } from "@/i18n/routing";
import type { NavItem } from "@/components/layout/nav-types";

/** Serializable navigation tree shared by the header, mobile menu and footer. */
export async function getNavigation(locale: Locale): Promise<NavItem[]> {
  const t = await getTranslations({ locale, namespace: "Nav" });
  const content = getContent(locale);

  return [
    {
      type: "menu",
      id: "expertise",
      label: t("expertise"),
      overview: { href: "/expertise", label: t("expertise") },
      columns: 2,
      entries: poles.map((pole) => ({
        id: pole.id,
        href: pole.href,
        title: content.poles[pole.id].title,
        description: content.poles[pole.id].description,
      })),
      featured: {
        title: t("expertiseFeatured.title"),
        body: t("expertiseFeatured.body"),
        visual: "sovereign-architecture",
        link: { href: "/sovereignty", label: t("expertiseFeatured.link") },
      },
    },
    {
      type: "menu",
      id: "products",
      label: t("products"),
      columns: 2,
      entries: products.map((product) => ({
        id: product.slug,
        href: {
          pathname: "/products/[slug]",
          params: { slug: product.slug },
        },
        title: content.products[product.slug].title,
        description: content.products[product.slug].description,
      })),
      featured: {
        body: t("productsFeatured.body"),
        visual: "ai-neural-flow",
        link: { href: "/products", label: t("productsFeatured.link") },
      },
    },
    {
      type: "menu",
      id: "industries",
      label: t("industries"),
      columns: 2,
      entries: industries.map((industry) => ({
        id: industry.id,
        href: industry.href,
        title: content.industries[industry.id].title,
        description: content.industries[industry.id].description,
      })),
      featured: {
        body: t("industriesFeatured.body"),
        visual: "transformation-layers",
        link: { href: "/industries", label: t("industriesFeatured.link") },
      },
    },
    { type: "link", id: "work", label: t("work"), href: "/work" },
    { type: "link", id: "academy", label: t("academy"), href: "/academy" },
    {
      type: "menu",
      id: "company",
      label: t("company"),
      columns: 1,
      entries: [
        {
          id: "about",
          href: "/about",
          title: t("about"),
          description: t("aboutDescription"),
        },
        {
          id: "sovereignty",
          href: "/sovereignty",
          title: t("sovereignty"),
          description: t("sovereigntyDescription"),
        },
        {
          id: "insights",
          href: "/insights",
          title: t("insights"),
          description: t("insightsDescription"),
        },
        {
          id: "contact",
          href: "/contact",
          title: t("contact"),
          description: t("contactDescription"),
        },
      ],
      featured: {
        title: t("companyFeatured.title"),
        body: `${content.company.offices.brussels} · ${content.company.offices.yaounde}`,
        visual: "europe-africa-nodes",
        link: { href: "/contact", label: t("contact") },
      },
    },
  ];
}
