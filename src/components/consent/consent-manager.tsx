"use client";

/*
 * Consent banner and cookie settings (lib/consent.ts).
 *
 * Banner: shown until the visitor chooses, never a wall (the page stays
 * usable). "Refuse all" and "Accept all" carry the same weight; "Customise"
 * opens the settings. Level 2, bottom left from 768px, a bottom sheet on
 * phones; it enters with a 16px rise and a fade (CSS, 400ms).
 * The banner stays until the visitor makes an explicit choice; a refusal is
 * then respected as an acceptance would be (six months).
 * Settings: a modal (focus kept inside, Escape closes, focus returns to the
 * opener), one switch per optional category, off by default. Opened again
 * from "Cookie settings" in the footer. A browser sending Global Privacy
 * Control keeps everything optional off until the visitor decides; the
 * settings say so.
 */
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { TransitionLink } from "@/components/transition/transition-link";
import { Button } from "@/components/ui/button";
import {
  CONSENT_OPEN_EVENT,
  hasGpcSignal,
  saveConsent,
  useConsent,
  type ConsentChoices,
} from "@/lib/consent";
import { cn } from "@/lib/utils";

const optional = ["analytics", "external"] as const;
type Optional = (typeof optional)[number];

const none: ConsentChoices = { analytics: false, external: false };
const all: ConsentChoices = { analytics: true, external: true };

function Switch({
  checked,
  onChange,
  labelledBy,
  describedBy,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  labelledBy: string;
  describedBy: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      data-consent-switch=""
      onClick={() => onChange(!checked)}
      className="group/switch relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-input bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus"
    >
      {/* On: an accent layer fades in over the track (opacity only). */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -inset-px rounded-full bg-accent transition-opacity duration-(--dur-2) ease-ui",
          checked ? "opacity-100" : "opacity-0",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "relative ml-1 grid size-5 place-items-center rounded-full bg-ink-muted transition-transform duration-(--dur-2) ease-ui",
          checked ? "translate-x-5" : "translate-x-0",
        )}
      >
        <span
          className={cn(
            "size-full rounded-full bg-accent-fg transition-opacity duration-(--dur-2) ease-ui",
            checked ? "opacity-100" : "opacity-0",
          )}
        />
      </span>
    </button>
  );
}

export function ConsentManager() {
  const t = useTranslations("Consent");
  const consent = useConsent();
  const { stop, start } = useSmoothScroll();
  const scroll = useRef({ stop, start });
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const baseId = useId();
  const [choices, setChoices] = useState<ConsentChoices>(none);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    scroll.current = { stop, start };
  }, [stop, start]);

  const openSettings = useCallback(() => {
    setChoices({
      analytics: consent?.analytics ?? false,
      external: consent?.external ?? false,
    });
    setGpc(hasGpcSignal());
    opener.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSettingsOpen(true);
  }, [consent]);

  useEffect(() => {
    window.addEventListener(CONSENT_OPEN_EVENT, openSettings);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, openSettings);
  }, [openSettings]);

  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  /*
   * A modal of our own rather than <dialog>.showModal(): the top layer would
   * sit above the custom cursor. While open, the page behind is inert and
   * still, Tab stays inside, Escape closes; closing gives the focus back.
   */
  useEffect(() => {
    if (!settingsOpen) return;
    const node = panel.current;
    const behind = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-app-region], [data-page-nav], [data-consent-banner]",
      ),
    );
    behind.forEach((element) => (element.inert = true));
    scroll.current.stop();
    const frame = requestAnimationFrame(() =>
      node?.querySelector<HTMLElement>("[data-consent-close]")?.focus(),
    );
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSettingsOpen(false);
        return;
      }
      if (event.key !== "Tab" || !node) return;
      const focusable = Array.from(
        node.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !node.contains(active))) {
        event.preventDefault();
        last?.focus();
      } else if (
        !event.shiftKey &&
        (active === last || !node.contains(active))
      ) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      behind.forEach((element) => (element.inert = false));
      scroll.current.start();
      opener.current?.focus({ preventScroll: true });
    };
  }, [settingsOpen]);

  // A browser's Global Privacy Control signal is kept with the choice.
  const decide = (next: ConsentChoices) => {
    saveConsent(next, hasGpcSignal());
    setSettingsOpen(false);
  };

  // The banner shows once hydrated, while no choice is recorded.
  const bannerOpen = consent === null;
  useEffect(() => {
    document.documentElement.toggleAttribute("data-consent-open", bannerOpen);
    return () => document.documentElement.removeAttribute("data-consent-open");
  }, [bannerOpen]);

  const titleId = `${baseId}-title`;
  const bannerTitleId = `${baseId}-banner-title`;
  const bannerTextId = `${baseId}-banner-text`;

  return (
    <>
      {bannerOpen ? (
        <section
          role="region"
          aria-labelledby={bannerTitleId}
          aria-describedby={bannerTextId}
          data-consent-banner=""
          className={cn(
            "fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-65 rounded-lg bg-surface p-5 text-ink elev-2 md:right-auto md:bottom-6 md:left-6 md:w-[27rem] md:p-6",
            "transition-[opacity,translate] duration-400 ease-out starting:translate-y-4 starting:opacity-0",
          )}
        >
          <h2 id={bannerTitleId} className="type-h3 text-ink">
            {t("banner.title")}
          </h2>
          <p
            id={bannerTextId}
            className="mt-3 text-sm leading-relaxed text-ink-2"
          >
            {t("banner.text")}{" "}
            <TransitionLink
              href="/privacy"
              className="font-medium text-accent-text underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {t("banner.policy")}
            </TransitionLink>
          </p>
          {/* Refusing is exactly as easy as accepting: same style, same size. */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              data-consent-refuse=""
              onClick={() => decide(none)}
            >
              {t("banner.refuseAll")}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              data-consent-accept=""
              onClick={() => decide(all)}
            >
              {t("banner.acceptAll")}
            </Button>
          </div>
          <button
            type="button"
            data-consent-customise=""
            onClick={openSettings}
            className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-ink underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            {t("banner.customise")}
          </button>
        </section>
      ) : null}

      {settingsOpen ? (
        <div
          data-lenis-prevent=""
          className="fixed inset-0 z-105 grid place-items-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={closeSettings}
            className="absolute inset-0 bg-inverse-bg/60 transition-opacity duration-400 ease-out starting:opacity-0"
          />
          <div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            data-consent-settings=""
            className="relative max-h-[min(88dvh,46rem)] w-[min(40rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-lg bg-surface text-ink elev-2 transition-[opacity,translate] duration-400 ease-out starting:translate-y-4 starting:opacity-0"
          >
            <div className="p-5 md:p-7">
              <div className="flex items-start justify-between gap-4">
                <h2 id={titleId} className="type-h2 text-ink">
                  {t("settings.title")}
                </h2>
                <button
                  type="button"
                  data-consent-close=""
                  onClick={closeSettings}
                  aria-label={t("settings.close")}
                  className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-ink-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
              <p className="mt-3 text-ink-2">{t("settings.intro")}</p>
              {gpc ? (
                <p
                  data-consent-gpc=""
                  className="mt-4 rounded-md bg-accent-soft px-4 py-3 text-sm text-ink"
                >
                  {t("settings.gpc")}
                </p>
              ) : null}

              <ul className="mt-6 divide-y divide-line border-y border-line">
                {(["essential", ...optional] as const).map((category) => {
                  const id = `${baseId}-${category}`;
                  const essential = category === "essential";
                  return (
                    <li
                      key={category}
                      data-consent-category={category}
                      className="flex items-start gap-4 py-5"
                    >
                      <div className="min-w-0 flex-1">
                        <h3
                          id={`${id}-title`}
                          className="font-heading text-lg font-bold text-ink"
                        >
                          {t(`settings.categories.${category}.title`)}
                        </h3>
                        <div id={`${id}-text`}>
                          <p className="mt-1 text-sm leading-relaxed text-ink-2">
                            {t(`settings.categories.${category}.text`)}
                          </p>
                          <p className="mt-2 text-xs text-ink-muted">
                            {t("settings.services")}
                            {" "}:{" "}
                            {t(`settings.categories.${category}.services`)}
                          </p>
                        </div>
                      </div>
                      {essential ? (
                        <span className="mt-1 shrink-0 rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-ink-2">
                          {t("settings.alwaysOn")}
                        </span>
                      ) : (
                        <Switch
                          checked={choices[category as Optional]}
                          onChange={(checked) =>
                            setChoices((current) => ({
                              ...current,
                              [category]: checked,
                            }))
                          }
                          labelledBy={`${id}-title`}
                          describedBy={`${id}-text`}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="grid grid-cols-2 gap-3 sm:flex">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => decide(none)}
                  >
                    {t("settings.refuseAll")}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => decide(all)}
                  >
                    {t("settings.acceptAll")}
                  </Button>
                </div>
                <Button
                  type="button"
                  size="sm"
                  data-consent-save=""
                  onClick={() => decide(choices)}
                >
                  {t("settings.save")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
