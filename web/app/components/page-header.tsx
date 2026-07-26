import type { ReactNode } from "react";

/*
 * Every public page opened the same way: a contained <header> on the same
 * `grid-pattern` backdrop, holding a badge, an <h1> and a lead paragraph at
 * identical size and spacing. Five of seven pages were literally
 * `<main className="grid-pattern grow">`, so the site had one silhouette and
 * arriving on a new page felt like staying on the old one.
 *
 * This makes the opener an edge-to-edge band and gives it a tone, so pages can
 * differ from each other at a glance while still being obviously the same site.
 * The measure lives on the inner container, matching the homepage's approach.
 */

export type PageHeaderTone = "paper" | "ink" | "warm";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: PageHeaderTone;
  /** Buttons or links rendered under the lead. */
  actions?: ReactNode;
  /** Optional visual; when present the band becomes a 7/5 split on desktop. */
  media?: ReactNode;
};

const TONE: Record<PageHeaderTone, {
  band: string;
  eyebrow: string;
  title: string;
  lead: string;
}> = {
  paper: {
    band: "bg-background grid-pattern border-b-2 border-ink-black",
    eyebrow: "border-ink-black bg-ink-black text-paper-white",
    title: "text-ink-black",
    lead: "text-on-surface-variant",
  },
  /* `bg-ink-black` would flip to near-white and turn this band into a glaring
   * light slab; a band that is already dark has no reason to invert. */
  ink: {
    band: "bg-band-ink tech-grid border-b-2 border-band-ink",
    eyebrow: "border-on-dark bg-transparent text-on-dark",
    title: "text-on-dark",
    lead: "text-on-dark-variant",
  },
  warm: {
    band: "bg-surface-warm border-b-2 border-ink-black",
    eyebrow: "border-tertiary bg-tertiary text-on-tertiary",
    title: "text-ink-black",
    lead: "text-on-surface-variant",
  },
};

export function PageHeader({
  eyebrow,
  title,
  lead,
  tone = "paper",
  actions,
  media,
}: PageHeaderProps) {
  const c = TONE[tone];

  return (
    <section className={`relative w-full overflow-hidden ${c.band}`}>
      <div className="mx-auto w-full max-w-7xl px-margin-mobile py-20 md:px-margin-desktop md:py-28">
        <div
          className={
            media
              ? "grid grid-cols-1 items-center gap-gutter lg:grid-cols-12"
              : ""
          }
        >
          <div className={media ? "lg:col-span-7" : "max-w-4xl"}>
            {eyebrow ? (
              <p
                className={`mb-6 inline-block border-2 px-3 py-1 font-code text-label-code uppercase tracking-widest ${c.eyebrow}`}
              >
                {eyebrow}
              </p>
            ) : null}

            <h1
              className={`mb-6 font-display text-headline-lg-mobile md:text-display ${c.title}`}
            >
              {title}
            </h1>

            {lead ? (
              <p className={`max-w-2xl text-body-lg ${c.lead}`}>{lead}</p>
            ) : null}

            {actions ? (
              <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
                {actions}
              </div>
            ) : null}
          </div>

          {media ? <div className="lg:col-span-5">{media}</div> : null}
        </div>
      </div>
    </section>
  );
}
