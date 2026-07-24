import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { ArrowRightIcon } from "./components/icons";

export const metadata: Metadata = {
  title: "Page Not Found — Inovex",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main
        className="grid-pattern flex grow items-center justify-center px-margin-mobile py-section-gap md:px-margin-desktop"
        id="main"
      >
        <div className="brutalist-border brutalist-shadow w-full max-w-xl bg-paper-white p-8 md:p-12">
          <p className="mb-6 inline-block bg-ink-black px-3 py-1 font-code text-label-code uppercase tracking-widest text-paper-white">
            ERROR_404
          </p>
          <h1 className="mb-4 font-display text-headline-lg-mobile text-ink-black md:text-display">
            This page doesn&rsquo;t exist.
          </h1>
          <p className="mb-8 text-body-lg text-on-surface-variant">
            The link may be out of date, or the page may have moved. Everything
            else is still where you left it.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              className="brutalist-shadow flex items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary"
              href="/"
            >
              Back to home <ArrowRightIcon className="size-5" />
            </Link>
            <Link
              className="brutalist-border flex items-center justify-center gap-2 rounded-sm px-8 py-4 font-display text-button text-ink-black transition-colors hover:bg-surface-container"
              href="/projects"
            >
              Browse projects
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
