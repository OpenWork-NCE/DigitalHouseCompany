"use client";

import { useLocale } from "next-intl";
import { useMemo, useSyncExternalStore } from "react";

function subscribeToMinutes(onTick: () => void) {
  let interval: number | undefined;
  const timeout = window.setTimeout(
    () => {
      onTick();
      interval = window.setInterval(onTick, 60_000);
    },
    60_000 - (Date.now() % 60_000),
  );
  return () => {
    window.clearTimeout(timeout);
    window.clearInterval(interval);
  };
}

const currentMinute = () => Math.floor(Date.now() / 60_000);

/**
 * Live 24h clock for an office. Rendered on the client only: the server
 * snapshot is null, so hydration never disagrees about the minute.
 */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const locale = useLocale();
  const minute = useSyncExternalStore(
    subscribeToMinutes,
    currentMinute,
    () => null,
  );
  const format = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }),
    [locale, timeZone],
  );

  if (minute === null) {
    return (
      <span aria-hidden="true" className="tabular-nums opacity-0">
        00:00
      </span>
    );
  }

  const date = new Date(minute * 60_000);
  return (
    <time dateTime={date.toISOString()} className="tabular-nums">
      {format.format(date)}
    </time>
  );
}
