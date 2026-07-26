import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { PageHeader } from "../components/page-header";
import { SectionHeading } from "../components/section-heading";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  CodeIcon,
  GlobeIcon,
  GroupsIcon,
  PsychologyIcon,
  RocketIcon,
  SchoolIcon,
  ShieldIcon,
  TerminalIcon,
} from "../components/icons";
import {
  AMBASSADOR_BENEFITS,
  HACKATHONS,
  LEARNING_TRACKS,
  WORKSHOPS,
} from "../lib/site-data";

/* Track data carries an icon name so site-data.ts stays free of JSX imports. */
const TRACK_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  code: CodeIcon,
  shield: ShieldIcon,
  psychology: PsychologyIcon,
};

import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "Initiatives — Inovex",
  description:
    "Learning tracks, workshops, hackathons and the Student Ambassador Program — the programmes that take you from learner to innovator.",
  openGraph: { images: [ogImage("Initiatives", "Programmes")], title: "Initiatives — Inovex", description: "Learning tracks, workshops, hackathons and the Student Ambassador Program — the programmes that take you from learner to innovator." },
};

export default function InitiativesPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow">
        <PageHeader
          actions={
            <a
              className="brutalist-border brutalist-shadow flex sm:inline-flex justify-center items-center gap-2 bg-primary px-8 py-4 font-display text-button text-on-primary w-full sm:w-auto"
              href="#learning-tracks"
            >
              Explore Tracks <ArrowDownIcon className="size-4" />
            </a>
          }
          eyebrow="#innovation_hub"
          lead="Explore our specialized tracks designed to transition you from learner to innovator. Dive deep into Web Development, Cybersecurity, AI Research, and more."
          media={
            <div className="brutalist-border relative hidden h-[400px] w-full bg-paper-white p-4 lg:block">
              <Image
                alt="Illustration of students working with floating code brackets, gears, and a lightbulb in a workshop setting."
                className="size-full border border-ink-black object-cover colorful-image"
                height={279}
                priority
                sizes="(min-width: 1024px) 40vw, 1px"
                src="/initiatives-hero.jpg"
                width={512}
              />
            </div>
          }
          title="Empowering the Next Generation of Tech Leaders."
        />

        <section
          className="mx-auto max-w-7xl scroll-mt-24 px-margin-mobile py-section-gap md:px-margin-desktop"
          id="learning-tracks"
        >
          <SectionHeading
            eyebrow="// Select your path"
            lead="Four tracks, each with its own syllabus, mentors and output."
            title="Core Tracks & Programs"
          />

          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-12">
            <article className="card-hero group relative flex min-h-[320px] flex-col justify-between overflow-hidden bg-surface-warm p-8 md:p-10 lg:col-span-8">
              <GlobeIcon
                aria-hidden
                className="pointer-events-none absolute right-8 top-8 size-32 text-ink-black opacity-10 transition-opacity group-hover:opacity-20"
              />
              <div>
                <span className="mb-4 inline-block border border-outline-variant bg-surface-container px-3 py-1 font-code text-label-code text-on-surface">
                  #engineering
                </span>
                <h3 className="mb-3 font-display text-headline-md text-ink-black">
                  Full-Stack Web Development
                </h3>
                <p className="max-w-md text-body-md text-on-surface-variant">
                  Master modern web architecture from front-end frameworks to
                  backend databases. Build real-world applications in our
                  intensive hands-on labs.
                </p>
              </div>
              <div className="z-10 mt-8 flex items-center justify-between">
                <a
                  className="border border-card-border bg-transparent px-6 py-2 font-code text-label-code uppercase text-ink-black transition-colors hover:bg-ink-black hover:text-paper-white"
                  href="#learning-tracks"
                >
                  View Syllabus
                </a>
                <div className="flex gap-2">
                  {["React", "Node.js"].map((tag) => (
                    <span
                      className="bg-primary px-2 py-1 font-code text-xs text-paper-white"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <article className="brutalist-border interactive-card flex min-h-[320px] flex-col justify-between bg-paper-white p-8 lg:col-span-4">
              <div>
                <span className="mb-4 inline-block border border-error bg-error-container px-3 py-1 font-code text-label-code text-on-error-container">
                  #security
                </span>
                <h3 className="mb-3 font-display text-headline-md text-ink-black">
                  Cybersecurity &amp; Ethics
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  Learn ethical hacking, network defense, and cryptography.
                  Protect the next generation of digital infrastructure.
                </p>
              </div>
              <a
                className="group mt-8 flex w-full items-center gap-2 text-left font-display text-button text-primary hover:text-primary-container"
                href="/contact"
              >
                Learn More
                <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
            </article>

            <article className="brutalist-border interactive-card flex min-h-[320px] flex-col justify-between bg-linear-to-br from-paper-white to-surface-container p-8 lg:col-span-6">
              <div>
                <span className="mb-4 inline-block border border-outline-variant bg-secondary-container px-3 py-1 font-code text-label-code text-on-secondary-container">
                  #research_lab
                </span>
                <h3 className="mb-3 font-display text-headline-md text-ink-black">
                  AI &amp; Machine Learning
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  Dive into neural networks, natural language processing, and
                  data science. Contribute to ongoing research projects.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <a
                  className="font-display text-button text-ink-black underline decoration-2 underline-offset-4 transition-colors hover:text-primary"
                  href="/projects"
                >
                  Explore Projects
                </a>
                <PsychologyIcon className="size-9 text-primary" />
              </div>
            </article>

            <article className="brutalist-border interactive-card flex min-h-[320px] flex-col justify-between bg-surface-warm-deep p-8 text-on-dark lg:col-span-6">
              <div>
                <span className="mb-4 inline-block border border-outline bg-surface-variant px-3 py-1 font-code text-label-code text-ink-black">
                  #incubation
                </span>
                <h3 className="mb-3 font-display text-headline-md">
                  Startup Incubation
                </h3>
                <p className="text-body-md text-on-dark-variant">
                  Turn your tech project into a viable product. Get mentorship,
                  resources, and pitch practice to launch your startup.
                </p>
              </div>
              <a
                className="mt-8 inline-flex w-fit items-center gap-2 border border-outline-variant bg-primary px-6 py-3 font-display text-button text-paper-white transition-colors hover:bg-surface-tint"
                href="/research#incubator"
              >
                Apply Now <RocketIcon className="size-4" />
              </a>
            </article>
          </div>

          {/* Phase breakdowns, carried over from the old /career page when that
              route became about hiring. Same subjects as the cards above, at
              the level of detail someone deciding to enrol actually needs. */}
          <div className="mt-section-gap">
            <SectionHeading
              eyebrow="// How a track runs"
              lead="Each track moves through three phases. You finish with something built, reviewed and shippable."
              title="Track Roadmaps"
            />

            <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
              {LEARNING_TRACKS.map((track) => {
                const Icon = TRACK_ICONS[track.icon] ?? CodeIcon;
                return (
                  /* The featured track carries the hero tier; the other two sit
                     at the standard tier so the recommended route is visibly the
                     recommended route rather than one of three identical boxes. */
                  <article
                    className={`flex flex-col p-8 ${
                      track.featured
                        ? "card-hero bg-surface-warm"
                        : "brutalist-border interactive-card bg-paper-white"
                    }`}
                    key={track.code}
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <span
                        className={`px-2 py-1 font-code text-xs ${
                          track.featured
                            ? "bg-primary text-on-primary"
                            : "bg-ink-black text-paper-white"
                        }`}
                      >
                        {track.code}
                      </span>
                      <Icon className="size-6 text-on-surface-variant" />
                    </div>

                    <h3 className="mb-3 font-display text-headline-md text-ink-black">
                      {track.title}
                    </h3>
                    <p className="mb-8 text-body-md text-on-surface-variant">
                      {track.body}
                    </p>

                    <ol className="mb-8 grow space-y-6">
                      {track.steps.map((step, index) => (
                        <li className="flex gap-4" key={step.title}>
                          <span
                            aria-hidden
                            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-card-border font-code text-xs text-ink-black"
                          >
                            {index + 1}
                          </span>
                          <div>
                            <h4 className="font-display text-button text-ink-black">
                              {step.title}
                            </h4>
                            <p className="mt-1 text-sm text-on-surface-variant">
                              {step.body}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>

                    <a
                      className={`flex w-full items-center justify-center gap-2 rounded-sm px-6 py-3 font-display text-button transition-colors ${
                        track.featured
                          ? "brutalist-shadow bg-primary text-on-primary"
                          : "brutalist-border bg-transparent text-ink-black hover:bg-surface-container"
                      }`}
                      href="/contact"
                    >
                      {track.cta} <ArrowRightIcon className="size-4" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Workshops */}
        <section
          className="scroll-mt-24 border-y border-card-border bg-surface-warm"
          id="workshops"
        >
          <div className="mx-auto max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
            <SectionHeading
              eyebrow="// Single sessions"
              lead="Short, standalone and open to anyone. No track enrolment required — turn up, build the thing, leave with it working."
              title="Workshops"
            />

            <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
              {WORKSHOPS.map((workshop) => (
                <article
                  className="brutalist-border interactive-card flex flex-col bg-paper-white p-8"
                  key={workshop.title}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <SchoolIcon aria-hidden className="size-8 text-primary" />
                    <span className="border border-outline-variant px-2 py-1 font-code text-xs uppercase tracking-wider text-on-surface-variant">
                      {workshop.level}
                    </span>
                  </div>
                  <h3 className="mb-2 font-display text-headline-md text-ink-black">
                    {workshop.title}
                  </h3>
                  <p className="mb-4 font-code text-xs uppercase tracking-wider text-outline">
                    {workshop.format}
                  </p>
                  <p className="grow text-body-md text-on-surface-variant">
                    {workshop.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Hackathons — full-bleed dark band so the build events read as their
            own thing rather than a third card grid. */}
        <section
          className="relative w-full scroll-mt-24 overflow-hidden bg-surface-warm-deep band-glow py-24 tech-grid md:py-32"
          id="hackathons"
        >
          <div className="pointer-events-none absolute inset-0 opacity-20 noise-bg" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-margin-mobile md:px-margin-desktop">
            <SectionHeading
              eyebrow="// Build events"
              lead="Fixed deadline, open brief, mixed teams. The fastest route from knowing something to having shipped it."
              title="Hackathons"
              tone="inverse"
            />

            <div className="grid grid-cols-1 gap-gutter border-t border-tertiary-fixed/20 pt-16 md:grid-cols-3">
              {HACKATHONS.map((hackathon) => (
                <article className="space-y-4" key={hackathon.name}>
                  <TerminalIcon aria-hidden className="size-10 text-tertiary-fixed" />
                  <h3 className="font-display text-headline-md text-on-dark">
                    {hackathon.name}
                  </h3>
                  <p className="font-code text-xs uppercase tracking-wider text-tertiary-fixed">
                    {hackathon.cadence} · {hackathon.format}
                  </p>
                  <p className="text-body-md text-on-dark-variant">{hackathon.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Student Ambassador Program */}
        <section
          className="mx-auto max-w-7xl scroll-mt-24 px-margin-mobile py-section-gap md:px-margin-desktop"
          id="ambassadors"
        >
          <SectionHeading
            eyebrow="// Represent the hub"
            lead="Run Inovex on your own campus. Ambassadors get the curriculum, the budget and the mentorship — and are first in line for everything that follows."
            title="Student Ambassador Program"
          />

          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
            {AMBASSADOR_BENEFITS.map((benefit) => (
              <article
                className="card-quiet flex flex-col rounded-sm bg-paper-white p-8"
                key={benefit.title}
              >
                <GroupsIcon aria-hidden className="mb-6 size-8 text-primary" />
                <h3 className="mb-3 font-display text-headline-md text-ink-black">
                  {benefit.title}
                </h3>
                <p className="grow text-body-md text-on-surface-variant">
                  {benefit.body}
                </p>
              </article>
            ))}
          </div>

          <div className="card-hero mt-16 flex flex-col items-start justify-between gap-6 rounded-sm bg-surface-warm p-8 md:flex-row md:items-center md:p-12">
            <div>
              <h3 className="mb-2 font-display text-headline-lg text-ink-black">
                Want to run a chapter?
              </h3>
              <p className="max-w-xl text-body-md text-on-surface-variant">
                Applications open each semester. Tell us about your campus and
                what you would run first.
              </p>
            </div>
            <a
              className="brutalist-border flex w-full shrink-0 items-center justify-center gap-2 rounded-sm bg-ink-black px-8 py-4 font-display text-button text-paper-white transition-colors hover:bg-primary md:w-auto"
              href="/contact"
            >
              Apply to the programme <ArrowRightIcon className="size-4" />
            </a>
          </div>
        </section>

        {/* Community lives at its own route; this is the entry point to it from
            the Initiatives branch of the nav. */}
        <section className="border-t border-card-border bg-surface-container">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-margin-mobile py-16 md:flex-row md:items-center md:px-margin-desktop">
            <div>
              <h2 className="mb-2 font-display text-headline-lg text-ink-black">
                Community
              </h2>
              <p className="max-w-xl text-body-md text-on-surface-variant">
                Everything above runs on the same community — the forum, the
                meetups and the people who answer at 2am.
              </p>
            </div>
            <a
              className="brutalist-border brutalist-shadow flex w-full shrink-0 items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary md:w-auto"
              href="/community"
            >
              Join the community <ArrowRightIcon className="size-4" />
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
