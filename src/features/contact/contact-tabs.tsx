"use client";

/*
 * "Book a call" and "Send a message" as an accessible tablist: arrow keys,
 * Home and End move between tabs (automatic activation). The active
 * indicator glides under its tab through transform only (translateX and
 * scaleX from a fixed base width). A panel enters with a fade and an 8px
 * rise, 300ms, "enter". ?product= or ?topic= opens the message tab.
 */
import { useTranslations } from "next-intl";
import { parseAsString, useQueryStates } from "nuqs";
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { CalendarPanel } from "@/features/contact/calendar-panel";
import { cn } from "@/lib/utils";

type TabKey = "book" | "message";
const order: TabKey[] = ["book", "message"];
const BASE = 100;

export function ContactTabs({
  meetingsUrl,
  form,
}: {
  /** Brevo Meetings page; without it the calendar tab points to the form. */
  meetingsUrl?: string;
  form: ReactNode;
}) {
  const t = useTranslations("Contact.tabs");
  const uid = useId();
  const [query] = useQueryStates({
    product: parseAsString,
    topic: parseAsString,
  });
  const [active, setActive] = useState<TabKey>(
    query.product || query.topic ? "message" : "book",
  );
  const tabs = useRef<Record<TabKey, HTMLButtonElement | null>>({
    book: null,
    message: null,
  });
  const indicator = useRef<HTMLSpanElement>(null);

  // Measure the active tab; the indicator only ever changes its transform.
  useLayoutEffect(() => {
    const place = () => {
      const tab = tabs.current[active];
      const bar = indicator.current;
      if (!tab || !bar) return;
      bar.style.transform = `translateX(${tab.offsetLeft}px) scaleX(${tab.offsetWidth / BASE})`;
    };
    place();
    const observer = new ResizeObserver(place);
    Object.values(tabs.current).forEach((tab) => tab && observer.observe(tab));
    return () => observer.disconnect();
  }, [active]);

  const select = (key: TabKey, focus = false) => {
    setActive(key);
    if (focus) tabs.current[key]?.focus();
  };

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const index = order.indexOf(active);
    const moves: Record<string, number> = {
      ArrowRight: (index + 1) % order.length,
      ArrowLeft: (index - 1 + order.length) % order.length,
      Home: 0,
      End: order.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(order[moves[event.key]], true);
  }

  const tabId = (key: TabKey) => `${uid}-tab-${key}`;
  const panelId = (key: TabKey) => `${uid}-panel-${key}`;

  return (
    <div>
      <div
        role="tablist"
        aria-label={t("label")}
        className="relative flex gap-2 border-b border-line"
      >
        {order.map((key) => (
          <button
            key={key}
            ref={(node) => {
              tabs.current[key] = node;
            }}
            id={tabId(key)}
            type="button"
            role="tab"
            aria-selected={active === key}
            aria-controls={panelId(key)}
            tabIndex={active === key ? 0 : -1}
            data-tab={key}
            onClick={() => select(key)}
            onKeyDown={onKeyDown}
            className={cn(
              "relative min-h-12 px-4 pb-3 text-base font-medium transition-colors duration-(--dur-2) ease-ui",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              active === key ? "text-ink" : "text-ink-muted hover:text-ink",
            )}
          >
            {t(key)}
          </button>
        ))}
        <span
          ref={indicator}
          aria-hidden="true"
          className="absolute -bottom-px left-0 h-0.5 origin-left bg-accent transition-transform duration-(--dur-2) ease-out"
          style={{ width: BASE }}
        />
      </div>

      {order.map((key) => (
        <div
          key={key}
          id={panelId(key)}
          role="tabpanel"
          aria-labelledby={tabId(key)}
          tabIndex={0}
          hidden={active !== key}
          data-panel={key}
          className="pt-5 outline-hidden transition-[opacity,translate] duration-(--dur-2) ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus focus-visible:outline-solid starting:translate-y-2 starting:opacity-0"
        >
          {key === "book" ? (
            <CalendarPanel
              url={meetingsUrl}
              onOpenForm={() => select("message", true)}
            />
          ) : (
            form
          )}
        </div>
      ))}
    </div>
  );
}
