"use client";

import { useEffect } from "react";
import Link from "next/link";

/*
 * Route-segment error boundary. Must be a client component, and cannot render
 * SiteHeader/SiteFooter safely — if the failure came from shared chrome, those
 * would throw again here. Kept self-contained on purpose.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      className="grid-pattern flex min-h-screen grow items-center justify-center p-4"
      id="main"
    >
      <div className="brutalist-border brutalist-shadow w-full max-w-xl bg-paper-white p-8 md:p-12">
        <p className="mb-6 inline-block bg-error px-3 py-1 font-code text-label-code uppercase tracking-widest text-on-error">
          ERROR_500
        </p>
        <h1 className="mb-4 font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">
          Something went wrong.
        </h1>
        <p className="mb-8 text-body-lg text-on-surface-variant">
          An unexpected error interrupted this page. Trying again often clears
          it.
        </p>
        {error.digest ? (
          <p className="mb-8 font-code text-xs text-outline">
            Reference: {error.digest}
          </p>
        ) : null}
        <div className="flex flex-col gap-4 sm:flex-row">
          <button
            className="brutalist-shadow rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary"
            onClick={reset}
            type="button"
          >
            Try again
          </button>
          <Link
            className="brutalist-border flex items-center justify-center rounded-sm px-8 py-4 font-display text-button text-ink-black transition-colors hover:bg-surface-container"
            href="/"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
