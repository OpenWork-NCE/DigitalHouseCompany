"use client";

/*
 * Cookie consent (GDPR, ePrivacy, CNIL guidance). The visitor's choice is a
 * first-party, essential cookie: version, date and one flag per optional
 * category. It lasts six months; past that, or when CONSENT_VERSION changes,
 * the banner asks again. Nothing optional runs before a choice, and a
 * browser sending Global Privacy Control is recorded as refusing everything.
 *
 *   const consent = useConsent();          // undefined while hydrating, null if never asked
 *   if (consent?.analytics) …
 *   saveConsent({ analytics: true, external: false });
 *   openConsentSettings();                 // the footer's "Cookie settings"
 */
import { useSyncExternalStore } from "react";

export const CONSENT_COOKIE = "dhc-consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 182; // six months, in seconds

export const CONSENT_CHANGE_EVENT = "dhc:consent-change";
export const CONSENT_OPEN_EVENT = "dhc:consent-open";

export type ConsentChoices = {
  /** Audience measurement: Vercel Web Analytics and Speed Insights. */
  analytics: boolean;
  /** External content: the Brevo booking calendar. */
  external: boolean;
};

export type Consent = ConsentChoices & {
  version: number;
  /** ISO date of the choice, kept as proof. */
  date: string;
  /** Recorded from the Global Privacy Control signal. */
  gpc?: boolean;
};

function readCookie() {
  const entry = document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${CONSENT_COOKIE}=`));
  return entry
    ? decodeURIComponent(entry.slice(CONSENT_COOKIE.length + 1))
    : "";
}

function parse(raw: string): Consent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<Consent>;
    if (value.version !== CONSENT_VERSION || typeof value.date !== "string") {
      return null;
    }
    const age = Date.now() - new Date(value.date).getTime();
    if (!Number.isFinite(age) || age > CONSENT_MAX_AGE * 1000) return null;
    return {
      version: value.version,
      date: value.date,
      analytics: value.analytics === true,
      external: value.external === true,
      ...(value.gpc ? { gpc: true } : {}),
    };
  } catch {
    return null;
  }
}

export function saveConsent(choices: ConsentChoices, gpc = false) {
  const consent: Consent = {
    version: CONSENT_VERSION,
    date: new Date().toISOString(),
    analytics: choices.analytics,
    external: choices.external,
    ...(gpc ? { gpc: true } : {}),
  };
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(
    JSON.stringify(consent),
  )}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

export function readConsent() {
  return parse(readCookie());
}

/** The Global Privacy Control signal, where the browser exposes it. */
export function hasGpcSignal() {
  return (
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl === true
  );
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

// Snapshots are cached by the raw cookie so React sees a stable value.
let cachedRaw: string | null = null;
let cachedConsent: Consent | null = null;

function snapshot() {
  const raw = readCookie();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedConsent = parse(raw);
  }
  return cachedConsent;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
}

/** The recorded choice: undefined on the server and while hydrating, null when none. */
export function useConsent(): Consent | null | undefined {
  return useSyncExternalStore<Consent | null | undefined>(
    subscribe,
    snapshot,
    () => undefined,
  );
}
