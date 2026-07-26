import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { FadeIn } from "../components/fade-in";
import { PageHeader } from "../components/page-header";
import { SectionHeading } from "../components/section-heading";
import {
  ArrowRightIcon,
  GroupsIcon,
  RocketIcon,
  SchoolIcon,
} from "../components/icons";
import { IMPACT_STATS } from "../lib/site-data";

import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "About — Inovex",
  description:
    "Who Inovex is: a working studio and a training hub, where client engagements fund the programmes that bring the next cohort through.",
  openGraph: { images: [ogImage("About Inovex", "Who we are")], title: "About — Inovex", description: "Who Inovex is: a working studio and a training hub, where client engagements fund the programmes that bring the next cohort through." },
};

/* The three halves of the organisation, each pointing at the branch of the nav
 * that covers it. Kept here rather than in site-data.ts: it is page copy, not
 * shared data, and nothing else renders it. */
const PILLARS = [
  {
    Icon: RocketIcon,
    title: "A working studio",
    body: "We take on client engagements — web and mobile builds, cloud, security audits and applied AI. Real deadlines, real budgets, real consequences.",
    href: "/services",
    cta: "See what we build",
  },
  {
    Icon: SchoolIcon,
    title: "A training hub",
    body: "Fees from that work fund the tracks, workshops and hackathons. Students are mobilised onto live projects rather than practice exercises.",
    href: "/initiatives",
    cta: "See the programmes",
  },
  {
    Icon: GroupsIcon,
    title: "A research lab",
    body: "The questions that come out of client work become publications, open-source repositories and, occasionally, incubated startups.",
    href: "/research",
    cta: "See the research",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow">
        <PageHeader
          eyebrow="#WHO_WE_ARE"
          lead="Inovex is a technology studio and a training hub running as one organisation. The client work pays for the teaching, and the teaching supplies the people who do the client work."
          title="Learn. Innovate. Code. Hack."
          tone="warm"
        />

        <FadeIn delay={0.1}>
          <div className="grid-pattern">
            <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
              <section className="mb-section-gap-loose">
                <SectionHeading
                  eyebrow="01 / Why we exist"
                  lead="Most technical training ends at a certificate and a portfolio of exercises nobody asked for."
                  title="The Loop"
                />

                <div className="brutalist-border bg-paper-white p-8 md:p-12">
                  <p className="max-w-3xl text-body-lg text-on-surface-variant">
                    We built Inovex around a single loop: take on real client
                    work, staff it with people we are training, and let the
                    revenue fund the next cohort. A student&apos;s first serious
                    project is something a client is waiting for, reviewed by
                    someone senior, shipped to a date that matters.
                  </p>
                  <p className="mt-6 max-w-3xl text-body-lg text-on-surface-variant">
                    That loop is also why the research and the open source
                    exist. Problems surface on client engagements, get studied
                    properly in the lab, and go back out as published work.
                  </p>
                </div>
              </section>

              <section className="mb-section-gap-loose">
                <SectionHeading
                  eyebrow="02 / What we are"
                  lead="Three halves of the same organisation. None of them works without the other two."
                  title="How It Fits Together"
                />

                <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
                  {PILLARS.map((pillar) => (
                    <article
                      className="brutalist-border interactive-card flex flex-col bg-paper-white p-8"
                      key={pillar.title}
                    >
                      <pillar.Icon aria-hidden className="mb-6 size-10 text-primary" />
                      <h3 className="mb-3 font-display text-headline-md text-ink-black">
                        {pillar.title}
                      </h3>
                      <p className="mb-8 grow text-body-md text-on-surface-variant">
                        {pillar.body}
                      </p>
                      <Link
                        className="group inline-flex w-fit items-center gap-2 font-display text-button text-primary hover:underline underline-offset-4"
                        href={pillar.href}
                      >
                        {pillar.cta}
                        <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </FadeIn>

        {/* Impact figures. Same IMPACT_STATS the home page reads, so the two
            cannot drift apart. */}
        <section className="relative w-full overflow-hidden bg-surface-warm-deep py-24 tech-grid md:py-32">
          <div className="pointer-events-none absolute inset-0 opacity-20 noise-bg" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-margin-mobile md:px-margin-desktop">
            <SectionHeading
              eyebrow="03 / So far"
              lead="TODO(content): these figures are carried over from the original markup and still need confirming against real records."
              title="Where We Are"
              tone="inverse"
            />

            <dl className="grid grid-cols-1 gap-gutter border-t border-tertiary-fixed/20 pt-16 md:grid-cols-3">
              {IMPACT_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-display text-paper-white">
                      {stat.value}
                      {stat.suffix}
                    </span>
                    <span className="mt-2 block font-code text-label-code uppercase tracking-widest text-tertiary-fixed">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="grid-pattern">
          <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
            <section className="grid grid-cols-1 gap-gutter md:grid-cols-2">
              <div className="card-hero flex flex-col justify-between gap-6 rounded-sm bg-surface-warm p-8 md:p-12">
                <div>
                  <h2 className="mb-2 font-display text-headline-lg text-ink-black">
                    The people
                  </h2>
                  <p className="text-body-md text-on-surface-variant">
                    Mentors, engineers and researchers — the ones who both
                    deliver the work and teach it.
                  </p>
                </div>
                <Link
                  className="brutalist-border flex w-fit items-center gap-2 rounded-sm bg-ink-black px-8 py-4 font-display text-button text-paper-white transition-colors hover:bg-primary"
                  href="/team"
                >
                  Meet the team <ArrowRightIcon className="size-4" />
                </Link>
              </div>

              <div className="brutalist-border flex flex-col justify-between gap-6 bg-paper-white p-8 md:p-12">
                <div>
                  <h2 className="mb-2 font-display text-headline-lg text-ink-black">
                    Work with us
                  </h2>
                  <p className="text-body-md text-on-surface-variant">
                    As a client, a student, a partner or a hire — they all start
                    at the same address.
                  </p>
                </div>
                <Link
                  className="brutalist-border brutalist-shadow flex w-fit items-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary"
                  href="/contact"
                >
                  Get in touch <ArrowRightIcon className="size-4" />
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
