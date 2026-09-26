import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Everything is open to crawlers except technical routes. /_next and /og
 * stay open: search engines need the assets to render, social networks
 * need the Open Graph cards.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/monitoring", "/_vercel/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
