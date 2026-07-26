import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { FadeIn } from "../components/fade-in";
import { MailtoForm } from "../components/mailto-form";
import { PageHeader } from "../components/page-header";
import { SectionHeading } from "../components/section-heading";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  RocketIcon,
  SchoolIcon,
  SendIcon,
  WorkIcon,
} from "../components/icons";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/site-data";

import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "Contact — Inovex",
  description:
    "Start a project, ask about the next training cohort, or apply to join the team. One address for all of it.",
  openGraph: { images: [ogImage("Contact", "Get in touch")], title: "Contact — Inovex", description: "Start a project, ask about the next training cohort, or apply to join the team. One address for all of it." },
};

/* Routing hints rather than separate inboxes: everything reaches the same
 * address, but naming the reasons saves people guessing whether they are in the
 * right place. */
const REASONS = [
  {
    Icon: RocketIcon,
    title: "Start a project",
    body: "Tell us the problem and roughly when you need it solved. We come back with a scope, not a brochure.",
    href: "/services",
    cta: "See services",
  },
  {
    Icon: SchoolIcon,
    title: "Join a programme",
    body: "Ask about the next cohort, a workshop, or running an ambassador chapter on your campus.",
    href: "/initiatives",
    cta: "See initiatives",
  },
  {
    Icon: WorkIcon,
    title: "Work with us",
    body: "Applications for open roles and internships, or a speculative one if nothing currently fits.",
    href: "/career",
    cta: "See openings",
  },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/inovex-ar1" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61592215359202" },
  { label: "Instagram", href: "https://www.instagram.com/inovexofficial/" },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow">
        <PageHeader
          actions={
            <a
              className="brutalist-border brutalist-shadow flex sm:inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary"
              href={CONTACT_MAILTO}
            >
              {CONTACT_EMAIL} <SendIcon className="size-4" />
            </a>
          }
          eyebrow="#GET_IN_TOUCH"
          lead="Client work, training, partnerships and hiring all reach the same inbox. Say which one you are and we will route it."
          title="Talk to Inovex."
          tone="ink"
        />

        <FadeIn delay={0.1}>
          <div className="grid-pattern">
            <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
              <section className="mb-section-gap-loose">
                <SectionHeading
                  eyebrow="01 / What brings you here"
                  lead="Not required — but it gets you a faster and more useful reply."
                  title="Why Are You Writing?"
                />

                <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
                  {REASONS.map((reason) => (
                    <article
                      className="brutalist-border interactive-card flex flex-col bg-paper-white p-8"
                      key={reason.title}
                    >
                      <reason.Icon aria-hidden className="mb-6 size-10 text-primary" />
                      <h3 className="mb-3 font-display text-headline-md text-ink-black">
                        {reason.title}
                      </h3>
                      <p className="mb-8 grow text-body-md text-on-surface-variant">
                        {reason.body}
                      </p>
                      <Link
                        className="group inline-flex w-fit items-center gap-2 font-display text-button text-primary hover:underline underline-offset-4"
                        href={reason.href}
                      >
                        {reason.cta}
                        <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </article>
                  ))}
                </div>
              </section>

              <section className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <SectionHeading
                    eyebrow="02 / Send a message"
                    lead="Or write to us directly at the address above — it reaches the same place."
                    title="Message Us"
                  />

                  {/* Composes a mailto from the fields — see mailto-form.tsx
                    * for why there is no POST behind this. */}
                  <MailtoForm
                    className="brutalist-border space-y-6 bg-paper-white p-8"
                    subject="Website enquiry"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          className="mb-2 block font-code text-label-code uppercase tracking-wider text-on-surface-variant"
                          htmlFor="contact-name"
                        >
                          Your name
                        </label>
                        <input
                          className="w-full border border-card-border bg-surface px-4 py-3 text-body-md text-on-surface focus:border-primary focus:outline-none"
                          id="contact-name"
                          name="name"
                          required
                          type="text"
                        />
                      </div>
                      <div>
                        <label
                          className="mb-2 block font-code text-label-code uppercase tracking-wider text-on-surface-variant"
                          htmlFor="contact-email"
                        >
                          Email
                        </label>
                        <input
                          className="w-full border border-card-border bg-surface px-4 py-3 text-body-md text-on-surface focus:border-primary focus:outline-none"
                          id="contact-email"
                          name="email"
                          required
                          type="email"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        className="mb-2 block font-code text-label-code uppercase tracking-wider text-on-surface-variant"
                        htmlFor="contact-subject"
                      >
                        Subject
                      </label>
                      <select
                        className="w-full border border-card-border bg-surface px-4 py-3 text-body-md text-on-surface focus:border-primary focus:outline-none"
                        defaultValue="project"
                        id="contact-subject"
                        name="subject"
                      >
                        <option value="project">Start a project</option>
                        <option value="programme">Join a programme</option>
                        <option value="career">Jobs & internships</option>
                        <option value="partnership">Partnership</option>
                        <option value="other">Something else</option>
                      </select>
                    </div>

                    <div>
                      <label
                        className="mb-2 block font-code text-label-code uppercase tracking-wider text-on-surface-variant"
                        htmlFor="contact-message"
                      >
                        Message
                      </label>
                      <textarea
                        className="w-full border border-card-border bg-surface px-4 py-3 text-body-md text-on-surface focus:border-primary focus:outline-none"
                        id="contact-message"
                        name="message"
                        required
                        rows={6}
                      />
                    </div>

                    <button
                      className="brutalist-border brutalist-shadow flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary md:w-auto"
                      type="submit"
                    >
                      Send message <SendIcon className="size-4" />
                    </button>
                  </MailtoForm>
                </div>

                <aside className="space-y-gutter lg:col-span-5">
                  <div className="card-hero rounded-sm bg-surface-warm p-8">
                    <h2 className="mb-4 font-display text-headline-md text-ink-black">
                      Email
                    </h2>
                    <a
                      className="break-all font-code text-body-lg text-primary hover:underline underline-offset-4"
                      href={CONTACT_MAILTO}
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <p className="mt-4 text-body-md text-on-surface-variant">
                      The fastest route. We read everything that arrives here.
                    </p>
                  </div>

                  <div className="brutalist-border bg-paper-white p-8">
                    <h2 className="mb-4 font-display text-headline-md text-ink-black">
                      Elsewhere
                    </h2>
                    <ul className="space-y-3">
                      {SOCIALS.map((social) => (
                        <li key={social.href}>
                          <a
                            className="inline-flex items-center gap-2 text-body-md text-on-surface-variant transition-colors hover:text-primary"
                            href={social.href}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {social.label}
                            <ExternalLinkIcon className="size-3" />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="brutalist-border bg-paper-white p-8">
                    <h2 className="mb-4 font-display text-headline-md text-ink-black">
                      Community
                    </h2>
                    <p className="mb-6 text-body-md text-on-surface-variant">
                      Questions about the programmes are often answered fastest
                      by the people already in them.
                    </p>
                    <Link
                      className="group inline-flex items-center gap-2 font-display text-button text-primary hover:underline underline-offset-4"
                      href="/community"
                    >
                      Join the community
                      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </aside>
              </section>
            </div>
          </div>
        </FadeIn>
      </main>

      <SiteFooter />
    </>
  );
}
