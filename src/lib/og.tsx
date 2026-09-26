import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { logos } from "@/lib/brand/assets";

export const ogSize = { width: 1200, height: 630 };

/**
 * The brand's Open Graph card: symbol, accent rule, an optional eyebrow and
 * the title in Bricolage 800, on the brand black.
 */
export async function renderOgCard({
  title,
  eyebrow,
}: {
  title: string;
  eyebrow?: string;
}) {
  // Satori cannot parse variable fonts: this is a static 800 instance of the brand TTF.
  const [bricolage, symbol] = await Promise.all([
    readFile(
      join(process.cwd(), "src/app/fonts/og/bricolage-grotesque-800.ttf"),
    ),
    readFile(join(process.cwd(), "public", logos.symbol.white.src)),
  ]);
  const symbolUri = `data:image/svg+xml;base64,${symbol.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#121212",
        color: "#F7F7F5",
        padding: "72px 80px",
        fontFamily: "Bricolage Grotesque",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders a plain img. */}
      <img
        src={symbolUri}
        width={160}
        height={Math.round(
          (160 * logos.symbol.white.height) / logos.symbol.white.width,
        )}
        alt=""
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div style={{ width: 120, height: 6, background: "#6C3BFF" }} />
        {eyebrow ? (
          <div
            style={{ fontSize: 30, color: "#A68CFF", letterSpacing: "0.02em" }}
          >
            {eyebrow}
          </div>
        ) : null}
        <div
          style={{
            fontSize: title.length > 60 ? 60 : 76,
            lineHeight: 0.98,
            letterSpacing: "-0.035em",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        {
          name: "Bricolage Grotesque",
          data: bricolage,
          weight: 800,
          style: "normal",
        },
      ],
    },
  );
}
