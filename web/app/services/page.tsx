import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { FadeIn } from "../components/fade-in";
import { PageHeader } from "../components/page-header";
import { SectionHeading } from "../components/section-heading";
import {
  AnalyticsIcon,
  ArrowRightIcon,
  ChipIcon,
  CodeIcon,
  DatabaseIcon,
  DocumentIcon,
  EditIcon,
  GroupsIcon,
  HubIcon,
  PsychologyIcon,
  SchoolIcon,
  SendIcon,
  ServerIcon,
  ShieldIcon,
} from "../components/icons";
import {
  ADDITIONAL_SERVICES,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  MICRO_DEGREES,
  SERVICES,
  type Service,
} from "../lib/site-data";

import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "Services — Inovex",
  description:
    "Web and mobile development, cloud and DevOps, cybersecurity, AI solutions and UI/UX design — plus student training programmes and micro degrees from Inovex.",
  openGraph: { images: [ogImage("Services", "What we build")],
    title: "Services — Inovex",
    description:
      "Web and mobile development, cloud and DevOps, cybersecurity, AI solutions and UI/UX design — plus student training programmes and micro degrees from Inovex.",
  },
};

/*
 * Icon tints, one hue per service, as in the client reference. Light tints
 * are far too pale to carry a glyph on a dark page, so each flips to a
 * translucent wash of its own hue with a light glyph.
 */
const ICON_TINT: Record<string, string> = {
  code: "bg-blue-50 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300",
  chip: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
  server: "bg-violet-50 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300",
  shield: "bg-amber-50 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
  psychology: "bg-teal-50 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300",
  edit: "bg-pink-50 text-pink-700 dark:bg-pink-400/15 dark:text-pink-300",
  database: "bg-sky-50 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300",
  document: "bg-indigo-50 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300",
  analytics: "bg-rose-50 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
  hub: "bg-slate-100 text-slate-700 dark:bg-slate-400/15 dark:text-slate-300",
};

/* Data carries an icon name so site-data.ts stays free of JSX imports. */
const SERVICE_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  code: CodeIcon,
  chip: ChipIcon,
  database: DatabaseIcon,
  document: DocumentIcon,
  analytics: AnalyticsIcon,
  hub: HubIcon,
  server: ServerIcon,
  shield: ShieldIcon,
  psychology: PsychologyIcon,
  edit: EditIcon,
};

/*
 * Both service rows render the same card, so it lives here rather than being
 * written twice. `scroll-mt-32` clears the fixed header — without it a
 * /services#cybersecurity landing puts the heading underneath the nav pill.
 */
function ServiceCard({ service }: { service: Service }) {
  const Icon = SERVICE_ICONS[service.icon] ?? HubIcon;

  return (
    <article
      className={`group relative flex min-h-[280px] scroll-mt-32 flex-col justify-between overflow-hidden rounded-sm p-8 ${service.span} ${
        service.featured
          ? "card-hero bg-surface-warm md:p-10"
          : "brutalist-border interactive-card bg-paper-white"
      }`}
      id={service.slug}
    >
      <div className="relative z-10">
        <div className="mb-5 flex items-center gap-3">
          <span
            className={`icon-tile ${ICON_TINT[service.icon] ?? ICON_TINT.hub}`}
          >
            <Icon aria-hidden className="size-6" />
          </span>
          <span className="font-code text-xs text-outline">{service.code}</span>
        </div>
        <h3
          className={`mb-3 font-display text-ink-black ${
            service.featured ? "text-headline-lg" : "text-headline-md"
          }`}
        >
          {service.title}
        </h3>
        <p className="max-w-xl text-body-md text-on-surface-variant">
          {service.body}
        </p>
      </div>

      {service.deliverables.length > 0 ? (
        <ul className="relative z-10 mt-8 flex flex-wrap gap-2">
          {service.deliverables.map((item) => (
            <li
              className="rounded-full border border-outline-variant px-3 py-1 font-code text-[11px] uppercase tracking-wider text-on-surface-variant"
              key={item}
            >
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <a
          className="relative z-10 mt-8 inline-flex w-fit items-center gap-2 font-display text-button text-primary hover:underline underline-offset-4"
          href={CONTACT_MAILTO}
        >
          Tell us what you need
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      )}
    </article>
  );
}

export default function ServicesPage() {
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
              Start a project <SendIcon className="size-4" />
            </a>
          }
          eyebrow="#WHAT_WE_BUILD"
          lead="Inovex is a hub and a working studio. We take on client engagements, and the fees fund the training programmes that bring the next cohort through."
          title="Services & Micro Degrees"
          tone="ink"
        />

        <FadeIn delay={0.1}>
          <div className="grid-pattern">
            <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
              {/* Client services */}
              <section className="mb-section-gap-loose">
                <SectionHeading
                  eyebrow="01 / For clients"
                  lead="Scoped, built and handed over by the same people who teach here."
                  title="What We Build"
                />

                <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-12">
                  {SERVICES.map((service) => (
                    <ServiceCard key={service.code} service={service} />
                  ))}
                </div>
              </section>

              {/* Kept out of the bento above so the six nav-level services read
                  as the offering, and these as extensions of it. */}
              <section className="mb-section-gap-loose">
                <SectionHeading
                  eyebrow="02 / Also available"
                  lead="Engagements that do not fit the six above. Same teams, same process."
                  title="Beyond the Core Six"
                />

                <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-12">
                  {ADDITIONAL_SERVICES.map((service) => (
                    <ServiceCard key={service.code} service={service} />
                  ))}
                </div>
              </section>
            </div>
          </div>
        </FadeIn>

        {/* Training — the reason the client work exists. Full-bleed so it reads
            as a distinct half of the offering rather than a seventh service. */}
        <section className="relative w-full overflow-hidden bg-surface-warm-deep band-glow py-24 tech-grid md:py-32">
          <div className="pointer-events-none absolute inset-0 opacity-20 noise-bg" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-margin-mobile md:px-margin-desktop">
            <SectionHeading
              eyebrow="03 / For students"
              lead="Client work funds the training. Students are mobilised into real engagements rather than practice exercises, and leave with something shipped."
              title="Training & Mobilisation"
              tone="inverse"
            />

            <div className="grid grid-cols-1 gap-gutter border-t border-tertiary-fixed/20 pt-16 md:grid-cols-3">
              {[
                {
                  Icon: SchoolIcon,
                  title: "Structured Training",
                  body: "Cohort-based programmes taught by the people delivering client work, so the curriculum tracks what the market is actually asking for.",
                },
                {
                  Icon: GroupsIcon,
                  title: "Student Mobilisation",
                  body: "Trained students join real project teams under mentorship — paid, credited, and shipping to a live deadline.",
                },
                {
                  Icon: HubIcon,
                  title: "Placement Pipeline",
                  body: "The strongest contributors move into our own engagements or into partner organisations across the network.",
                },
              ].map((item) => (
                <div className="space-y-4" key={item.title}>
                  <item.Icon aria-hidden className="size-10 text-tertiary-fixed" />
                  <h3 className="font-display text-headline-md text-on-dark">
                    {item.title}
                  </h3>
                  <p className="text-body-md text-on-dark-variant">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="grid-pattern">
          <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
            {/* Micro degrees */}
            <section className="mb-section-gap">
              <SectionHeading
                eyebrow="04 / Credentials"
                lead="Short, focused programmes that end in something demonstrable — a shipped project and a certificate, not just attendance."
                title="Micro Degrees"
              />

              <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
                {MICRO_DEGREES.map((degree) => (
                  <article
                    className="card-quiet flex flex-col rounded-sm bg-paper-white p-8"
                    key={degree.code}
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <span className="bg-primary-fixed px-2 py-1 font-code text-xs text-on-primary-fixed-variant">
                        {degree.code}
                      </span>
                      <span className="font-code text-xs uppercase tracking-wider text-outline">
                        {degree.duration}
                      </span>
                    </div>
                    <h3 className="mb-3 font-display text-headline-md text-ink-black">
                      {degree.title}
                    </h3>
                    <p className="mb-6 grow text-body-md text-on-surface-variant">
                      {degree.body}
                    </p>
                    <ul className="space-y-2 border-t border-outline-variant pt-4">
                      {degree.outcomes.map((outcome) => (
                        <li
                          className="flex items-center gap-2 font-code text-xs text-on-surface-variant"
                          key={outcome}
                        >
                          <span aria-hidden className="text-primary">
                            &rarr;
                          </span>
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Closing CTA */}
            <section className="card-hero flex flex-col items-start justify-between gap-6 rounded-sm bg-surface-warm p-8 md:flex-row md:items-center md:p-12">
              <div>
                <h2 className="mb-2 font-display text-headline-lg text-ink-black">
                  Have a project in mind?
                </h2>
                <p className="max-w-xl text-body-md text-on-surface-variant">
                  Tell us the problem and we will come back with a scope. Or ask
                  about the next training cohort — both start at the same address.
                </p>
              </div>
              <Link
                className="brutalist-border flex w-full shrink-0 items-center justify-center gap-2 rounded-sm bg-ink-black px-8 py-4 font-display text-button text-paper-white transition-colors hover:bg-primary md:w-auto"
                href={CONTACT_MAILTO}
              >
                {CONTACT_EMAIL} <SendIcon className="size-4" />
              </Link>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
