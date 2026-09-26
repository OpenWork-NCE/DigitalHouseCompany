import type { Breadcrumb, ErrorEvent, Event } from "@sentry/nextjs";

/**
 * Strips anything personal from an event before it leaves the app: request
 * bodies (contact form fields), cookies, headers, query strings, the user,
 * and the payloads carried by fetch and form breadcrumbs. Errors keep their
 * stack and route, which is all the triage needs.
 */
export function scrubEvent<T extends ErrorEvent | Event>(event: T): T {
  if (event.request) {
    delete event.request.data;
    delete event.request.cookies;
    delete event.request.headers;
    delete event.request.query_string;
  }
  delete event.user;
  if (event.breadcrumbs) {
    event.breadcrumbs = event.breadcrumbs.map(scrubBreadcrumb);
  }
  return event;
}

function scrubBreadcrumb(breadcrumb: Breadcrumb): Breadcrumb {
  if (!breadcrumb.data) return breadcrumb;
  const keep = ["method", "status_code", "url"] as const;
  const data = Object.fromEntries(
    keep
      .filter((key) => key in (breadcrumb.data ?? {}))
      .map((key) => [key, breadcrumb.data?.[key]]),
  );
  return { ...breadcrumb, data };
}
