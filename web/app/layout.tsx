import type { Metadata } from "next";
import { Space_Grotesk, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import { SmoothScroller } from "./components/smooth-scroller";
import { MouseFollower } from "./components/mouse-follower";
import { SITE_URL } from "./lib/site-url";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const TITLE = "Inovex — Empowering Youth Through Technology";
const DESCRIPTION =
  "Inovex bridges grassroots community initiatives and professional tech ecosystems — career guidance, research, startups, and community-driven IT programs.";

/* `app/opengraph-image.png` and `app/icon.png` are picked up by file convention,
 * so the brand lockup is what surfaces in tabs and social cards. */
export const metadata: Metadata = {
  /* Absolute base for social image URLs; without it they resolve to localhost. */
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Inovex",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="noise-bg flex min-h-screen flex-col">
        <a
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:brutalist-border focus-visible:bg-paper-white focus-visible:px-4 focus-visible:py-2 focus-visible:font-display focus-visible:text-button focus-visible:text-ink-black"
          href="#main"
        >
          Skip to main content
        </a>
        <MouseFollower />
        <SmoothScroller />
        {children}
      </body>
    </html>
  );
}
