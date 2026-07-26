import Link from "next/link";
import { ArrowRightIcon } from "./icons";

/*
 * Shown where a section has no verified records yet — see `onlyVerified` in
 * site-data.ts. The alternative was leaving scaffolding on screen, which meant
 * a visitor could apply to a job that does not exist or follow a link to a
 * repository that was never published.
 *
 * It deliberately reads as a real state rather than an error: "nothing open
 * right now, here is what to do instead" is useful, and stays useful once the
 * records are real and the section only empties between postings.
 */
export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="brutalist-border bg-paper-white p-8 md:p-12">
      <h3 className="mb-2 font-display text-headline-md text-ink-black">
        {title}
      </h3>
      <p className="max-w-xl text-body-md text-on-surface-variant">{body}</p>

      {action ? (
        <Link
          className="group mt-6 inline-flex items-center gap-2 font-display text-button text-primary hover:underline underline-offset-4"
          href={action.href}
        >
          {action.label}
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      ) : null}
    </div>
  );
}
