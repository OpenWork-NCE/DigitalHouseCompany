import { env } from "@/lib/env";

export const siteConfig = {
  name: "Digital House Company",
  url: env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, ""),
} as const;
