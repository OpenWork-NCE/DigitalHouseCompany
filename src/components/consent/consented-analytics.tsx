"use client";

/*
 * Vercel Web Analytics and Speed Insights, mounted only once the visitor
 * has allowed audience measurement, and only where Vercel serves their
 * scripts (elsewhere they would 404). Withdrawing consent unmounts them.
 */
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useConsent } from "@/lib/consent";

export function ConsentedAnalytics({ enabled }: { enabled: boolean }) {
  const consent = useConsent();
  if (!enabled || !consent?.analytics) return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
