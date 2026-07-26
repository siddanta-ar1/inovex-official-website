import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { ArrowRightIcon, SchoolIcon, SendIcon, WorkIcon } from "../components/icons";
import { FadeIn } from "../components/fade-in";
import { PageHeader } from "../components/page-header";
import { SectionHeading } from "../components/section-heading";
import { EmptyState } from "../components/empty-state";
import {
  CONTACT_MAILTO,
  INTERNSHIPS,
  JOB_OPENINGS,
  LIFE_AT_INOVEX,
  onlyVerified,
  type Opening,
} from "../lib/site-data";

/* Nothing is verified yet, so both lists render their empty state. See the
 * `Verifiable` note in site-data.ts. */
const openJobs = onlyVerified(JOB_OPENINGS);
const openInternships = onlyVerified(INTERNSHIPS);

/*
 * This route used to be "Start Learning" and held the three curriculum tracks.
 * The navigation tree gives Career a different job — Jobs, Internships and Life
 * at Inovex — so the curriculum moved to /initiatives#learning-tracks, roadmaps
 * and all. Anyone landing here looking to learn is pointed there below.
 */
import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "Career — Inovex",
  description:
    "Open roles, internships, and what working at Inovex is actually like — engineering, security, AI and design.",
  openGraph: { images: [ogImage("Career", "Join us")], title: "Career — Inovex", description: "Open roles, internships, and what working at Inovex is actually like — engineering, security, AI and design." },
};

/* Jobs and internships differ only in framing, so the row renders once. */
function OpeningRow({ opening }: { opening: Opening }) {
  return (
    <li className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
      <div>
        <h3 className="font-display text-headline-md text-ink-black">
          {opening.role}
        </h3>
        <p className="font-code text-xs uppercase tracking-wider text-outline">
          {opening.team}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-outline-variant px-3 py-1 font-code text-[11px] uppercase tracking-wider text-on-surface-variant">
          {opening.type}
        </span>
        <span className="rounded-full border border-outline-variant px-3 py-1 font-code text-[11px] uppercase tracking-wider text-on-surface-variant">
          {opening.location}
        </span>
      </div>

      <a
        className="brutalist-border flex shrink-0 items-center justify-center gap-2 rounded-sm bg-transparent px-6 py-3 font-display text-button text-ink-black transition-colors hover:bg-surface-container"
        href={CONTACT_MAILTO}
      >
        Apply <ArrowRightIcon className="size-4" />
      </a>
    </li>
  );
}

export default function CareerPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow">
        <PageHeader
          actions={
            <a
              className="brutalist-border brutalist-shadow flex sm:inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary"
              href="#jobs"
            >
              See open roles <ArrowRightIcon className="size-4" />
            </a>
          }
          eyebrow="#JOIN_US"
          lead="We hire the people we train, and train the people we hire. Whether you are looking for your first internship or your next senior role, everything starts on a live project."
          title="Build Your Career Here."
          tone="ink"
        />

        <FadeIn delay={0.1}>
          <div className="grid-pattern">
            <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
              {/* Jobs */}
              <section className="mb-section-gap-loose scroll-mt-32" id="jobs">
                <SectionHeading
                  eyebrow="01 / Open roles"
                  lead="Permanent and contract positions across delivery, security, research and design."
                  title="Jobs"
                />

                {openJobs.length > 0 ? (
                  <>
                    <ul className="brutalist-border divide-y-2 divide-ink-black bg-paper-white">
                      {openJobs.map((opening) => (
                        <OpeningRow key={opening.role} opening={opening} />
                      ))}
                    </ul>

                    <p className="mt-6 text-body-md text-on-surface-variant">
                      Nothing matching?{" "}
                      <a
                        className="font-display text-primary hover:underline underline-offset-4"
                        href={CONTACT_MAILTO}
                      >
                        Send us a speculative application
                      </a>{" "}
                      — we keep them on file for the next cohort.
                    </p>
                  </>
                ) : (
                  <EmptyState
                    action={{ label: "Send a speculative application", href: "/contact" }}
                    body="We are not advertising any positions at the moment. We still read speculative applications, and they are the first thing we look at when a role opens."
                    title="No roles open right now"
                  />
                )}
              </section>

              {/* Internships */}
              <section className="mb-section-gap-loose scroll-mt-32" id="internships">
                <SectionHeading
                  eyebrow="02 / Early career"
                  lead="Paid, mentored, and on real client work from the first week. Interns ship to the same deadlines as everyone else."
                  title="Internships"
                />

                {openInternships.length > 0 ? (
                  <ul className="brutalist-border divide-y-2 divide-ink-black bg-paper-white">
                    {openInternships.map((opening) => (
                      <OpeningRow key={opening.role} opening={opening} />
                    ))}
                  </ul>
                ) : (
                  <EmptyState
                    action={{ label: "Register your interest", href: "/contact" }}
                    body="Intakes run alongside the learning tracks rather than continuously, so there is nothing to apply to today. Tell us what you want to work on and we will come back when the next intake opens."
                    title="Between intakes"
                  />
                )}

                {/* The old /career was the learning route; anyone arriving with
                    that expectation gets sent to where the curriculum went. */}
                <div className="card-quiet mt-8 flex flex-col items-start justify-between gap-6 rounded-sm bg-paper-white p-8 md:flex-row md:items-center">
                  <div className="flex items-start gap-4">
                    <SchoolIcon aria-hidden className="mt-1 size-8 shrink-0 text-primary" />
                    <div>
                      <h3 className="mb-1 font-display text-headline-md text-ink-black">
                        Not ready to apply yet?
                      </h3>
                      <p className="max-w-xl text-body-md text-on-surface-variant">
                        The learning tracks are the usual route in. Work through
                        one and the internship conversation gets much shorter.
                      </p>
                    </div>
                  </div>
                  <Link
                    className="brutalist-border flex w-full shrink-0 items-center justify-center gap-2 rounded-sm bg-transparent px-6 py-3 font-display text-button text-ink-black transition-colors hover:bg-surface-container md:w-auto"
                    href="/initiatives#learning-tracks"
                  >
                    View learning tracks <ArrowRightIcon className="size-4" />
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </FadeIn>

        {/* Life at Inovex — full-bleed band so the culture section reads as its
            own thing rather than a third list of rows. */}
        <section
          className="relative w-full scroll-mt-32 overflow-hidden bg-surface-warm-deep band-glow py-24 tech-grid md:py-32"
          id="life"
        >
          <div className="pointer-events-none absolute inset-0 opacity-20 noise-bg" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-margin-mobile md:px-margin-desktop">
            <SectionHeading
              eyebrow="03 / Culture"
              lead="What the job is actually like, rather than what a careers page usually says it is like."
              title="Life at Inovex"
              tone="inverse"
            />

            <div className="grid grid-cols-1 gap-gutter border-t border-tertiary-fixed/20 pt-16 md:grid-cols-2">
              {LIFE_AT_INOVEX.map((value) => (
                <div className="space-y-4" key={value.title}>
                  <WorkIcon aria-hidden className="size-10 text-tertiary-fixed" />
                  <h3 className="font-display text-headline-md text-on-dark">
                    {value.title}
                  </h3>
                  <p className="text-body-md text-on-dark-variant">{value.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="grid-pattern">
          <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
            <section className="card-hero flex flex-col items-start justify-between gap-6 rounded-sm bg-surface-warm p-8 md:flex-row md:items-center md:p-12">
              <div>
                <h2 className="mb-2 font-display text-headline-lg text-ink-black">
                  Think you would fit?
                </h2>
                <p className="max-w-xl text-body-md text-on-surface-variant">
                  Tell us what you want to work on. A CV helps, but what you have
                  built helps more.
                </p>
              </div>
              <Link
                className="brutalist-border flex w-full shrink-0 items-center justify-center gap-2 rounded-sm bg-ink-black px-8 py-4 font-display text-button text-paper-white transition-colors hover:bg-primary md:w-auto"
                href="/contact"
              >
                Get in touch <SendIcon className="size-4" />
              </Link>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
