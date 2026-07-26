import Link from "next/link";

/*
 * Every section opener on the site was the same shape: a 40px `headline-lg`
 * pushed left, a `w-24 h-1 bg-ink-black` rule pushed right, `mb-12` below.
 * Three sections on the homepage alone repeated it verbatim, so no section
 * could announce itself as more important than its neighbours.
 *
 * This gives an opener two levels instead of one — a mono eyebrow that says
 * what kind of content follows, then the title at the new `section` step —
 * and carries a tone so the same component works on paper and on the dark and
 * warm full-bleed bands.
 */

type Tone = "ink" | "inverse";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  /** Optional supporting line. Kept short — this is a signpost, not a paragraph. */
  lead?: string;
  tone?: Tone;
  action?: { label: string; href: string };
  className?: string;
};

const TONE = {
  ink: {
    eyebrow: "text-primary",
    rule: "bg-primary/30",
    title: "text-ink-black",
    lead: "text-on-surface-variant",
    action: "text-primary",
  },
  /* Used only on surfaces that are dark in both themes, so the foregrounds
   * must not flip — `paper-white` here went near-black and took the section
   * title with it. */
  inverse: {
    eyebrow: "text-tertiary-fixed",
    rule: "bg-tertiary-fixed/30",
    title: "text-on-dark",
    lead: "text-on-dark-variant",
    action: "text-tertiary-fixed",
  },
} satisfies Record<Tone, Record<string, string>>;

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "ink",
  action,
  className = "",
}: SectionHeadingProps) {
  const c = TONE[tone];

  return (
    <div className={`mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-3">
          <span className={`font-code text-label-code uppercase tracking-widest ${c.eyebrow}`}>
            {eyebrow}
          </span>
          <span aria-hidden="true" className={`h-px w-12 ${c.rule}`} />
        </div>
        <h2 className={`font-display text-section-mobile md:text-section ${c.title}`}>
          {title}
        </h2>
        {lead ? <p className={`mt-4 text-body-lg ${c.lead}`}>{lead}</p> : null}
      </div>

      {action ? (
        <Link
          className={`group inline-flex shrink-0 items-center gap-2 font-code text-label-code uppercase tracking-widest hover:underline underline-offset-4 ${c.action}`}
          href={action.href}
        >
          {action.label}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </Link>
      ) : null}
    </div>
  );
}
