"use client";

import * as Sentry from "@sentry/nextjs";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Rendered outside the locale layout: no messages, no global CSS.
const copy = {
  en: {
    title: "Something went wrong on our side.",
    body: "Please try again in a moment.",
    retry: "Try again",
  },
  fr: {
    title: "Un problème est survenu de notre côté.",
    body: "Merci de réessayer dans un instant.",
    retry: "Réessayer",
  },
} as const;

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  const pathname = usePathname();
  const locale = /^\/fr(\/|$)/.test(pathname ?? "") ? "fr" : "en";
  const text = copy[locale];

  return (
    <html lang={locale}>
      <head>
        <meta name="robots" content="noindex" />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          padding: "1.5rem",
          background: "#121212",
          color: "#F7F7F5",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <main style={{ maxWidth: "36rem" }}>
          <h1
            style={{
              fontSize: "clamp(2rem, 1.5rem + 2vw, 3rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            {text.title}
          </h1>
          <p
            style={{ color: "#D6D6D9", fontSize: "1.1875rem", lineHeight: 1.5 }}
          >
            {text.body}
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: "1.5rem",
              minHeight: "3rem",
              padding: "0 1.5rem",
              border: 0,
              borderRadius: "9999px",
              background: "#6C3BFF",
              color: "#FFFFFF",
              font: "inherit",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            {text.retry}
          </button>
        </main>
      </body>
    </html>
  );
}
