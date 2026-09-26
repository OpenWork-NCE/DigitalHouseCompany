import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

// Only reached by requests the proxy does not handle; localized 404s live in [locale].
export default function RootNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          background: "#F7F7F5",
          color: "#121212",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <main style={{ textAlign: "center", padding: "1.5rem" }}>
          <h1 style={{ letterSpacing: "-0.03em" }}>
            This page went off the map.
          </h1>
          <p>
            <Link href="/" style={{ color: "#5B2EE6" }}>
              Back to home
            </Link>
            {" · "}
            <Link href="/fr" lang="fr" style={{ color: "#5B2EE6" }}>
              Retour à l’accueil
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
