import Link from "next/link";
import type { ReactNode } from "react";
import {
  PANEL_MAIN,
  SURFACE,
  SURFACE_PAD,
  badgeClass,
  badgeDotClass,
  buttonClass,
  iconButtonClass,
  type BadgeTone,
  type ButtonSize,
  type ButtonVariant,
} from "./styles";

/*
 * Structural pieces shared by every admin panel.
 *
 * The public site has its own <PageHeader> in app/components — a full-bleed
 * band with a tone, sized for a marketing page. It is deliberately not reused
 * here: an admin panel opens inside a fixed-width content column beside a
 * sidebar, and a 28-unit vertical band would push the first table below the
 * fold on a laptop. Same vocabulary, different density.
 */

type IconComponent = (props: { className?: string }) => ReactNode;

/* -------------------------------------------------------------------------- */
/* Page scaffold                                                               */
/* -------------------------------------------------------------------------- */

/** The <main> every panel opens with. Owns the panel's outer padding and rhythm. */
export function PanelMain({
  children,
  id = "main",
}: {
  children: ReactNode;
  id?: string;
}) {
  return (
    <main className={PANEL_MAIN} id={id}>
      {children}
    </main>
  );
}

/**
 * The opener for every panel: eyebrow, title, lead, actions. Uniform across all
 * ten panels so moving between them feels like one product — previously each
 * page invented its own arrangement, and three of five used a different heading
 * size for the same level of heading.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  actions,
  icon: Icon,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  actions?: ReactNode;
  icon?: IconComponent;
}) {
  return (
    <header className="flex flex-col gap-6 border-b border-card-border pb-6 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="mb-2 font-code text-label-code uppercase tracking-widest text-primary">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="flex items-center gap-3 font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">
          {Icon ? <Icon className="size-7 shrink-0 text-primary" /> : null}
          {title}
        </h1>

        {lead ? (
          <p className="mt-2 max-w-2xl text-body-md text-on-surface-variant">
            {lead}
          </p>
        ) : null}
      </div>

      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
      ) : null}
    </header>
  );
}

/** Heading for a block inside a panel. One level below the panel's <h1>. */
export function SectionTitle({
  children,
  icon: Icon,
  actions,
  as: Tag = "h2",
}: {
  children: ReactNode;
  icon?: IconComponent;
  actions?: ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Tag className="flex items-center gap-2 font-display text-headline-md text-ink-black">
        {Icon ? <Icon className="size-5 shrink-0 text-primary" /> : null}
        {children}
      </Tag>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Surfaces                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * The card every block of content sits on.
 *
 * `flush` drops the interior padding, for panels whose content is a table or a
 * divided list that must run to the card's edge. The header keeps its padding
 * either way, so a flush panel and a padded one still line up.
 */
export function Panel({
  children,
  title,
  description,
  icon,
  actions,
  flush = false,
  className = "",
}: {
  children: ReactNode;
  title?: string;
  description?: string;
  icon?: IconComponent;
  actions?: ReactNode;
  flush?: boolean;
  className?: string;
}) {
  const Icon = icon;

  return (
    <section className={`${SURFACE} overflow-hidden ${className}`.trim()}>
      {title ? (
        <div className="flex flex-col gap-3 border-b border-card-border p-6 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 font-display text-headline-sm text-ink-black">
              {Icon ? <Icon className="size-5 shrink-0 text-primary" /> : null}
              {title}
            </h2>
            {description ? (
              <p className="mt-1 text-body-md text-on-surface-variant">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {actions}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className={flush ? "" : SURFACE_PAD}>{children}</div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Metrics                                                                     */
/* -------------------------------------------------------------------------- */

export function StatGrid({
  children,
  columns = 4,
}: {
  children: ReactNode;
  columns?: 2 | 3 | 4;
}) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return <div className={`grid grid-cols-1 gap-gutter ${cols}`}>{children}</div>;
}

/**
 * A single headline figure.
 *
 * `delta` is rendered as plain metadata rather than a red/green indicator: the
 * palette has no success ramp, and colouring "-2 alerts" red would say the
 * opposite of what it means. The direction lives in the text.
 */
export function StatCard({
  label,
  value,
  delta,
  hint,
  icon: Icon,
  href,
}: {
  label: string;
  value: string | number;
  delta?: string;
  hint?: string;
  icon?: IconComponent;
  href?: string;
}) {
  const body = (
    <>
      <div className="mb-4 flex items-start justify-between gap-3">
        {Icon ? (
          <span className="icon-tile bg-primary-fixed text-on-primary-fixed">
            <Icon className="size-5" />
          </span>
        ) : (
          <span />
        )}
        {delta ? (
          <span className={badgeClass("neutral")}>{delta}</span>
        ) : null}
      </div>

      <p className="font-code text-xs uppercase tracking-wider text-outline">
        {label}
      </p>
      <p className="mt-1 font-display text-headline-lg text-ink-black">{value}</p>
      {hint ? (
        <p className="mt-1 text-sm text-on-surface-variant">{hint}</p>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link
        className={`${SURFACE} flex flex-col p-6 transition-colors hover:border-card-border-strong`}
        href={href}
      >
        {body}
      </Link>
    );
  }

  return <div className={`${SURFACE} flex flex-col p-6`}>{body}</div>;
}

/* -------------------------------------------------------------------------- */
/* Badges                                                                      */
/* -------------------------------------------------------------------------- */

export function Badge({
  children,
  tone = "neutral",
  dot = false,
  className = "",
}: {
  children: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span className={badgeClass(tone, className)}>
      {dot ? <span aria-hidden className={badgeDotClass(tone)} /> : null}
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Buttons that navigate                                                       */
/* -------------------------------------------------------------------------- */

/**
 * A link styled as a button. Use this whenever the control goes somewhere;
 * <AdminAction> is for controls that would mutate something.
 */
export function ButtonLink({
  href,
  children,
  variant = "secondary",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <Link className={buttonClass({ variant, size, className })} href={href}>
      {children}
    </Link>
  );
}

export function IconButtonLink({
  href,
  label,
  children,
  variant = "ghost",
}: {
  href: string;
  label: string;
  children: ReactNode;
  variant?: ButtonVariant;
}) {
  return (
    <Link aria-label={label} className={iconButtonClass({ variant })} href={href} title={label}>
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Empty state                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Shown when a filter matches nothing, or a collection is genuinely empty.
 *
 * Distinct from the public site's <EmptyState>, which is addressed to a
 * visitor ("nothing open right now, here is what to do instead"). This one is
 * addressed to an operator, so it says what to do next in the panel.
 */
export function PanelEmpty({
  title,
  body,
  action,
  icon: Icon,
}: {
  title: string;
  body: string;
  action?: ReactNode;
  icon?: IconComponent;
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
      {Icon ? (
        <span className="icon-tile mb-1 bg-surface-container text-outline">
          <Icon className="size-5" />
        </span>
      ) : null}
      <h3 className="font-display text-headline-sm text-ink-black">{title}</h3>
      <p className="max-w-md text-body-md text-on-surface-variant">{body}</p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
