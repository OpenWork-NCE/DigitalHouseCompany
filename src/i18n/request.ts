import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locale as localeParam } from "next/root-params";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale, requestLocale }) => {
  let resolved = locale;

  if (!resolved) {
    try {
      const fromRoot = await localeParam();
      if (hasLocale(routing.locales, fromRoot)) {
        resolved = fromRoot;
      }
    } catch {
      resolved = undefined;
    }
  }

  if (!resolved) {
    const requested = await requestLocale;
    if (hasLocale(routing.locales, requested)) {
      resolved = requested;
    }
  }

  if (!hasLocale(routing.locales, resolved)) {
    resolved = routing.defaultLocale;
  }

  return {
    locale: resolved,
    messages: (await import(`../../messages/${resolved}.json`)).default,
  };
});
