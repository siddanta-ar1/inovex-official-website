/*
 * The admin panel's visual contract, as plain functions.
 *
 * WHY THIS FILE EXISTS. Before it, the five admin pages each hand-rolled their
 * own chrome: primary buttons were written five different ways, status pills
 * four (`bg-accent-electric px-2 py-1`, a `rounded-full border-2` capsule, a
 * bare `bg-surface-container` chip, and `bg-error text-error-container` — that
 * last one being the wrong foreground for the surface). Adding a sixth panel
 * meant inventing a sixth dialect. Every tone below is a token pair that
 * globals.css already documents as contrast-checked, so panels compose from a
 * fixed vocabulary instead of picking colours per call site.
 *
 * NOT a "use client" module. Several of these are read by server components,
 * and importing a plain value out of a client module hands back a client
 * reference stub rather than the value — the same trap documented in
 * app/lib/theme.ts.
 */

/* -------------------------------------------------------------------------- */
/* Buttons                                                                     */
/* -------------------------------------------------------------------------- */

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

const BUTTON_BASE =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-sm font-display text-button transition-colors disabled:pointer-events-none disabled:opacity-40";

const BUTTON_VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary shadow-1 hover:bg-primary-container",
  secondary:
    "border border-card-border-strong bg-paper-white text-ink-black hover:bg-surface-container",
  ghost: "text-on-surface-variant hover:bg-surface-container hover:text-ink-black",
  /* Outlined rather than filled: destructive actions should be findable
   * without dominating a toolbar they sit in permanently. */
  danger:
    "border border-error text-error hover:bg-error-container hover:text-on-error-container",
};

const BUTTON_SIZE: Record<ButtonSize, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5",
};

export function buttonClass({
  variant = "secondary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return `${BUTTON_BASE} ${BUTTON_VARIANT[variant]} ${BUTTON_SIZE[size]} ${className}`.trim();
}

/**
 * Square icon-only button. Sized to a 40px hit area rather than the glyph, so
 * the row-action buttons in tables stay tappable on a phone.
 */
export function iconButtonClass({
  variant = "ghost",
  className = "",
}: { variant?: ButtonVariant; className?: string } = {}): string {
  return `inline-flex size-10 shrink-0 items-center justify-center rounded-sm transition-colors ${BUTTON_VARIANT[variant]} ${className}`.trim();
}

/* -------------------------------------------------------------------------- */
/* Badges                                                                      */
/* -------------------------------------------------------------------------- */

/*
 * Seven tones, no more. There is deliberately no green: the palette has no
 * success ramp, and inventing one would mean shipping an unverified pair into
 * a theme whose contrast ratios are individually documented. `primary` carries
 * "good / live / approved" instead, which is what the public site already does.
 */
export type BadgeTone =
  | "neutral"
  | "primary"
  | "info"
  | "warm"
  | "danger"
  | "ink"
  | "muted";

const BADGE_TONE: Record<BadgeTone, string> = {
  neutral: "bg-surface-container-high text-on-surface",
  primary: "bg-primary text-on-primary",
  /* `*-fixed` roles do not flip between themes, so these two read identically
   * on a light card and a dark one. */
  info: "bg-primary-fixed text-on-primary-fixed",
  warm: "bg-tertiary-fixed text-on-tertiary-fixed",
  danger: "bg-error-container text-on-error-container",
  ink: "bg-ink-black text-paper-white",
  muted: "border border-outline text-outline",
};

/** The dot needs its own colour: on `muted` and `info` the text colour is too low-contrast to read as a status light. */
const BADGE_DOT: Record<BadgeTone, string> = {
  neutral: "bg-on-surface-variant",
  primary: "bg-on-primary",
  info: "bg-primary",
  warm: "bg-tertiary-container",
  danger: "bg-error",
  ink: "bg-paper-white",
  muted: "bg-outline",
};

export function badgeClass(tone: BadgeTone = "neutral", className = ""): string {
  return `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-code text-xs leading-none whitespace-nowrap ${BADGE_TONE[tone]} ${className}`.trim();
}

export function badgeDotClass(tone: BadgeTone = "neutral"): string {
  return `size-1.5 shrink-0 rounded-full ${BADGE_DOT[tone]}`;
}

/* -------------------------------------------------------------------------- */
/* Status vocabularies                                                         */
/* -------------------------------------------------------------------------- */

/*
 * One mapping per status word, shared by every panel that shows it. The point
 * is cross-panel consistency: "Active" is the same blue on the applications
 * table, the users table and the dashboard, so the colour itself carries
 * meaning instead of being decoration chosen per page.
 */
export const STATUS_TONE: Record<string, BadgeTone> = {
  /* Live / approved / good */
  Active: "primary",
  Published: "primary",
  Approved: "primary",
  Answered: "primary",
  Verified: "primary",
  Open: "info",

  /* In flight */
  Interviewing: "warm",
  Screening: "warm",
  Review: "warm",
  Pending: "warm",
  Invited: "warm",
  Unread: "warm",

  /* Not yet live */
  Applied: "neutral",
  Draft: "ink",
  Scheduled: "info",

  /* Ended or blocked */
  Alumni: "muted",
  Archived: "muted",
  Declined: "muted",
  Suspended: "danger",
  Failed: "danger",
};

export function statusTone(status: string): BadgeTone {
  return STATUS_TONE[status] ?? "neutral";
}

/* -------------------------------------------------------------------------- */
/* Layout                                                                      */
/* -------------------------------------------------------------------------- */

/** Outer padding for a panel's <main>. Every panel uses exactly this. */
export const PANEL_MAIN = "flex w-full grow flex-col gap-8 px-4 py-8 md:px-8";

/** The card surface every block sits on. `card-quiet` owns its own border and radius — never pair it with `card-edge`. */
export const SURFACE = "card-quiet bg-paper-white";

/** Interior padding for a surface that holds prose or a form rather than a table. */
export const SURFACE_PAD = "p-6 md:p-8";
