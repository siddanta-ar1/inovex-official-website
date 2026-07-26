import { ImageResponse } from "next/og";

/*
 * Every page shared one static /opengraph-image.png, so a link to /career and a
 * link to /contact produced an identical card in Slack, WhatsApp and search
 * previews. This renders a per-page card instead, driven by query params, which
 * keeps it to one route rather than an opengraph-image.tsx in all fourteen
 * route folders.
 *
 * Usage from a page's metadata:
 *   openGraph: { images: [ogImage("Career", "#JOIN_US")] }
 */

export const runtime = "edge";

/* Light-mode brand values, hard-coded: this renders on the server with no
 * stylesheet, so the CSS custom properties in globals.css are not available. */
const INK = "#0a0a0b";
const PAPER = "#fdfdfd";
const PRIMARY = "#b5c4ff";
const TERTIARY = "#ffb59b";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? "Inovex").slice(0, 90);
  const eyebrow = (searchParams.get("eyebrow") ?? "").slice(0, 40);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          padding: "72px",
          /* Mirrors the tech-grid backdrop used across the site. */
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex" }}>
          {eyebrow ? (
            <div
              style={{
                display: "flex",
                border: `2px solid ${TERTIARY}`,
                color: TERTIARY,
                fontSize: 24,
                letterSpacing: "0.15em",
                padding: "8px 20px",
                textTransform: "uppercase",
              }}
            >
              {eyebrow}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: title.length > 40 ? 76 : 96,
            fontWeight: 700,
            color: PAPER,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `2px solid ${PRIMARY}`,
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: PAPER }}>
            inovex
          </div>
          <div style={{ display: "flex", fontSize: 26, color: PRIMARY }}>
            Learn. Innovate. Code. Hack.
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
