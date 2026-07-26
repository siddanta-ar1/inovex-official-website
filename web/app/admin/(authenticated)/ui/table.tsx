import type { ReactNode } from "react";

/*
 * One table treatment for the whole admin panel.
 *
 * Previously each panel wrote its own: the dashboard used `border-b
 * border-outline-variant` rows with `pb-4` headers, applications used
 * `divide-y-2` with `p-4` and a tinted header band, users used a third
 * arrangement. Column padding, header weight and row dividers all disagreed,
 * so two tables side by side on the same screen looked like two products.
 *
 * These are composable primitives rather than a `columns`-and-`rows` component
 * on purpose: every panel needs different cell content (badges, avatars,
 * action clusters), and a declarative API would have grown a render-prop for
 * each — which cannot cross the server/client boundary anyway. The styling
 * lives in the primitives, so consistency does not depend on the caller.
 */

/**
 * Horizontal scroll container. Tables get a `min-w` so columns never crush on a
 * phone; this is what keeps that overflow inside the card instead of making the
 * whole page scroll sideways.
 */
export function TableScroll({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`w-full overflow-x-auto ${className}`.trim()}>{children}</div>
  );
}

export function Table({
  children,
  minWidth = "min-w-[720px]",
  caption,
}: {
  children: ReactNode;
  /** Tailwind min-width class. Set it to the point where the columns stop fitting. */
  minWidth?: string;
  /** Visually hidden by default — gives screen readers the table's purpose. */
  caption?: string;
}) {
  return (
    <table className={`w-full border-collapse text-left ${minWidth}`}>
      {caption ? <caption className="sr-only">{caption}</caption> : null}
      {children}
    </table>
  );
}

export function Thead({ children }: { children: ReactNode }) {
  return (
    <thead className="border-b border-card-border bg-surface-container-low">
      <tr>{children}</tr>
    </thead>
  );
}

export function Th({
  children,
  align = "left",
  className = "",
}: {
  children: ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
}) {
  const alignment =
    align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left";

  return (
    <th
      className={`whitespace-nowrap px-4 py-3 font-code text-xs font-medium uppercase tracking-wider text-on-surface-variant first:pl-6 last:pr-6 ${alignment} ${className}`.trim()}
      scope="col"
    >
      {children}
    </th>
  );
}

export function Tbody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-card-border">{children}</tbody>;
}

export function Tr({
  children,
  muted = false,
}: {
  children: ReactNode;
  /** For records that are over — alumni, archived, declined. */
  muted?: boolean;
}) {
  return (
    <tr
      className={`transition-colors hover:bg-surface-container-low ${
        muted ? "opacity-65" : ""
      }`.trim()}
    >
      {children}
    </tr>
  );
}

export function Td({
  children,
  align = "left",
  className = "",
  /** Renders the cell as a row header — use it on the column that names the record. */
  header = false,
}: {
  children: ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
  header?: boolean;
}) {
  const alignment =
    align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left";
  const shared = `px-4 py-4 align-middle text-body-md first:pl-6 last:pr-6 ${alignment} ${className}`.trim();

  if (header) {
    return (
      <th
        className={`${shared} font-display text-button font-bold text-ink-black`}
        scope="row"
      >
        {children}
      </th>
    );
  }

  return <td className={`${shared} text-on-surface-variant`}>{children}</td>;
}

/** Right-aligned cluster of row actions. Keeps spacing identical across panels. */
export function RowActions({ children }: { children: ReactNode }) {
  return <div className="flex items-center justify-end gap-1">{children}</div>;
}

/** Secondary line inside a cell — an email under a name, a team under a role. */
export function CellMeta({ children }: { children: ReactNode }) {
  return (
    <span className="block font-code text-xs font-normal text-outline">
      {children}
    </span>
  );
}

/**
 * Footer strip for a table card: a result count on the left, pagination on the
 * right. Sits inside the card, below the scroll container.
 */
export function TableFooter({
  children,
  summary,
}: {
  children?: ReactNode;
  summary: string;
}) {
  return (
    <div className="flex flex-col gap-3 border-t border-card-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-code text-xs text-on-surface-variant" role="status">
        {summary}
      </p>
      {children ? <div className="flex items-center gap-2">{children}</div> : null}
    </div>
  );
}
