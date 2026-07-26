"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CONTACT_EMAIL } from "../lib/site-data";

/*
 * The site had three forms — /community, /research and /contact — that rendered
 * a Submit button wired to nothing. A visitor filled one in, pressed the
 * button, and the page did precisely nothing.
 *
 * There is no backend to POST to, so rather than fake one this composes a
 * mailto: from what was typed and hands it to the visitor's mail client. It
 * genuinely delivers, needs no server, no API key and no secret, and the
 * message arrives from the sender's own address so replying works.
 *
 * The trade-off is that it depends on a configured mail client, which not
 * everyone has. That is why the fallback notice below stays on screen with the
 * address in plain text after a submit — if nothing opened, the visitor can
 * still see where to write.
 */

/* mailto: is a URL, and browsers/mail clients start truncating it well before
 * the theoretical limit. Keep the assembled body under something every client
 * handles, and tell the visitor rather than silently losing the tail. */
const MAX_BODY = 1800;

type MailtoFormProps = {
  /** Subject line prefix, e.g. "Community application". */
  subject: string;
  className?: string;
  children: ReactNode;
};

/** Reads the visible <label> for a control so the email body uses the wording
 * the visitor actually saw, rather than the internal field name. */
function labelFor(form: HTMLFormElement, name: string): string {
  const field = form.elements.namedItem(name);
  const element =
    field instanceof RadioNodeList ? field.item(0) : (field as HTMLElement | null);
  const id = element instanceof HTMLElement ? element.id : "";
  if (id) {
    const label = form.querySelector(`label[for="${CSS.escape(id)}"]`);
    const text = label?.textContent?.trim();
    if (text) return text;
  }
  return name;
}

export function MailtoForm({ subject, className, children }: MailtoFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [truncated, setTruncated] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // Required-field validation has already passed at this point; the browser
    // blocks submit otherwise. Take over before the default GET navigation.
    event.preventDefault();
    const form = event.currentTarget;

    const seen = new Set<string>();
    const lines: string[] = [];

    for (const [name, value] of new FormData(form).entries()) {
      if (typeof value !== "string" || seen.has(name)) continue;
      seen.add(name);
      lines.push(`${labelFor(form, name)}:\n${value.trim() || "(not given)"}`);
    }

    let body = lines.join("\n\n");
    const overLong = body.length > MAX_BODY;
    if (overLong) body = `${body.slice(0, MAX_BODY)}\n\n[message truncated]`;

    setTruncated(overLong);
    setSubmitted(true);

    window.location.href =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className={className} noValidate={false} onSubmit={onSubmit}>
      {children}

      {submitted ? (
        <p
          aria-live="polite"
          className="border-l-4 border-primary bg-surface-container px-4 py-3 text-body-md text-on-surface-variant"
        >
          Your email app should have opened with this filled in — press send
          there to deliver it.{" "}
          {truncated ? "Your message was long, so it may have been shortened. " : null}
          If nothing happened, write to{" "}
          <a
            className="font-code text-primary hover:underline underline-offset-4"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>{" "}
          directly.
        </p>
      ) : null}
    </form>
  );
}
