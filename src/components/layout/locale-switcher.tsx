"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * EN / FR, keeping the equivalent page through the localized pathnames.
 * A switch is a full document load, not a client navigation: the locale is
 * the root of the document (html lang, head, messages), and re-rendering it
 * on the client would re-run the head's boot script through React and leave
 * the pinned home scene measured for the other language. Modified clicks
 * (new tab, new window) keep the link's own behaviour.
 */
export function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations("LocaleSwitcher");
  const tHeader = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();

  // usePathname returns the internal template ("/products/[slug]"); params fill it.
  const filled = Object.fromEntries(
    Object.entries(params).filter(([key]) => key !== "locale"),
  );
  // An unknown slug renders the not-found page through the [...rest] route:
  // its params cannot fill the template, so the switch leads home.
  const missing = [...pathname.matchAll(/\[([^\]]+)\]/g)].some(
    ([, key]) => !(key in filled),
  );
  const href = (missing
    ? "/"
    : { pathname, params: filled }) as unknown as Parameters<
    typeof Link
  >[0]["href"];

  return (
    <nav aria-label={tHeader("language")} className={className}>
      <ul className="flex items-center">
        {routing.locales.map((entry, index) => {
          const active = entry === locale;
          return (
            <li key={entry} className="flex items-center">
              {index > 0 ? (
                <span aria-hidden="true" className="text-ink-muted">
                  /
                </span>
              ) : null}
              <Link
                href={href}
                locale={entry}
                // A prefetch made under the old locale cookie would cache a redirect back.
                prefetch={false}
                onClick={(event) => {
                  if (
                    event.defaultPrevented ||
                    event.button !== 0 ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return;
                  event.preventDefault();
                  if (!active) window.location.assign(event.currentTarget.href);
                }}
                hrefLang={entry}
                lang={entry}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "relative inline-flex size-11 items-center justify-center text-sm font-medium tracking-wide",
                  "after:absolute after:inset-x-3 after:bottom-2.5 after:h-px after:origin-left after:bg-current after:transition-[scale] after:duration-(--dur-2) after:ease-ui",
                  active
                    ? "text-ink after:scale-x-100"
                    : "text-ink-muted after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                )}
              >
                {t(entry)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
