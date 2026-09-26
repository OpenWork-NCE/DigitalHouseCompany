"use client";

import { useLocale } from "next-intl";
import type { ComponentProps, MouseEvent } from "react";
import { usePageTransition } from "@/components/transition/page-transition";
import { Link } from "@/i18n/navigation";

export type TransitionLinkProps = ComponentProps<typeof Link> & {
  /** "morph": a View Transition (case card to case hero); curtain otherwise. */
  transition?: "curtain" | "morph";
};

/**
 * next-intl Link that plays the curtain for internal page changes. Anchors,
 * external URLs, new tabs, modified clicks and locale switches behave natively.
 */
export function TransitionLink({
  onClick,
  locale,
  target,
  transition = "curtain",
  ...props
}: TransitionLinkProps) {
  const { navigate, morph } = usePageTransition();
  const currentLocale = useLocale();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    if (target && target !== "_self") return;
    if (locale && locale !== currentLocale) return;

    const url = new URL(event.currentTarget.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname) return;

    event.preventDefault();
    const next = `${url.pathname}${url.search}${url.hash}`;
    if (transition === "morph") morph(next);
    else navigate(next);
  }

  return (
    <Link locale={locale} target={target} onClick={handleClick} {...props} />
  );
}
