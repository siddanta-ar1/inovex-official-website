import Image from "next/image";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { AnimatedCounter } from "./components/animated-counter";
import { HeroHeadline } from "./components/hero-headline";
import {
  ArrowRightIcon,
  ChipIcon,
  CodeIcon,
  EditIcon,
  PsychologyIcon,
  QuoteIcon,
  ServerIcon,
  ShieldIcon,
} from "./components/icons";
import {
  EVENTS,
  FUNDING_SECURED,
  IMPACT_STATS,
  NAV_TREE,
  PARTNERS,
  SERVICES,
  enquiryMailto,
  eventDateParts,
} from "./lib/site-data";

/*
 * Home page, rebuilt to the reference's section architecture:
 *
 *   hero -> logo row -> use-case grid -> stats band -> building blocks
 *        -> testimonials -> gallery -> closing CTA
 *
 * The structural moves borrowed from it are the ones that do real work: a
 * centred hero over a split one, social proof immediately below the fold, and
 * a self-contained CTA on every card so a conversion path repeats at each
 * section transition instead of concentrating in the hero.
 *
 * Every piece of content is Inovex's own and comes from site-data.ts. The
 * bulleted lists under each programme are that hub's real NAV_TREE children,
 * so a section added to the nav appears here without a second edit.
 */

const CONTAINER = "mx-auto w-full max-w-7xl px-margin-mobile md:px-margin-desktop";

/* One rule for the two button weights, so every CTA on the page matches. */
const CTA_PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 font-display text-button text-on-primary transition-colors duration-200 hover:bg-primary-container";
const CTA_SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-md border border-card-border-strong px-6 py-3.5 font-display text-button text-on-surface transition-colors duration-200 hover:bg-surface-container";

/* Section eyebrow — small, uppercase, wide-tracked. */
const EYEBROW =
  "font-display text-sm font-semibold uppercase tracking-[0.14em] text-primary";

function navChildren(href: string) {
  return NAV_TREE.find((item) => item.href === href)?.children ?? [];
}

/*
 * The 2x2 use-case grid. Four programmes, each with a preview image, its own
 * feature list and its own call to action.
 */
const PROGRAMMES = [
  {
    title: "Career Development",
    href: "/career",
    image: "/hero-hackathon.jpg",
    alt: "Young developers working together at an Inovex hackathon.",
    body: "Structured mentorship and skill-building programmes designed to turn passion into a professional tech career.",
  },
  {
    title: "Research",
    href: "/research",
    image: "/research-hero.jpg",
    alt: "Researchers at work in the Inovex lab.",
    body: "An open lab where students publish, contribute upstream and take on problems that do not have a textbook answer yet.",
  },
  {
    title: "Initiatives",
    href: "/initiatives",
    image: "/initiatives-hero.jpg",
    alt: "Participants at an Inovex workshop session.",
    body: "Learning tracks, workshops and hackathons that run all year and stay free to join.",
  },
  {
    title: "Services",
    href: "/services",
    image: "/community-lab.jpg",
    alt: "The Inovex team collaborating on client work.",
    body: "Client work delivered by the same people who run the programmes, which is what funds them.",
  },
];

const SERVICE_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  code: CodeIcon,
  chip: ChipIcon,
  server: ServerIcon,
  shield: ShieldIcon,
  psychology: PsychologyIcon,
  edit: EditIcon,
};

/* Attribution sits with the quote rather than in a separate data file — these
 * three are the only testimonials on the site. */
const TESTIMONIALS = [
  {
    quote:
      "Inovex provided the exact ecosystem I needed to scale my MVP. The mentorship was invaluable, and the community is unmatched.",
    name: "Sarah Jenkins",
    role: "Startup Founder",
    initials: "SJ",
  },
  {
    quote:
      "The research lab gave me access to quantum computing resources that completely transformed my thesis on neural networks.",
    name: "Michael Kim",
    role: "Research Student",
    initials: "MK",
  },
  {
    quote:
      "Mentoring at Inovex is incredibly rewarding. The level of talent and drive in these young developers is truly inspiring.",
    name: "Dr. Alex Rivera",
    role: "Industry Mentor",
    initials: "DR",
  },
];

/* The reference closes with a wall of real deployments. This is the same move
 * with Inovex's own project and event photography. */
const GALLERY = [
  { src: "/project-neuralnet.jpg", alt: "NeuralNet topology visualiser project." },
  { src: "/project-ecochain.jpg", alt: "EcoChain project interface." },
  { src: "/startup-datamesh.jpg", alt: "DataMesh.io, an Inovex-incubated startup." },
  { src: "/startup-securapp.jpg", alt: "SecurApp, an Inovex-incubated startup." },
  { src: "/events-hero.jpg", alt: "An Inovex community event in progress." },
  { src: "/neuralnet-detail-a.jpg", alt: "Detail from the NeuralNet project." },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="flex-grow w-full">
        {/* ── Hero ─────────────────────────────────────────────────────────
          * Centred column: headline, one supporting paragraph, two CTAs side
          * by side. Replaces the split hero, whose right half was a decorated
          * photo panel competing with the headline for first read. */}
        <section className={`${CONTAINER} py-16 text-center md:py-24`}>
          <HeroHeadline />
          <p className="mx-auto mt-6 max-w-2xl text-body-lg text-on-surface-variant">
            We bridge the gap between grassroots community initiatives and
            professional tech ecosystems. Learn, innovate, code, and hack your
            future with Inovex.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link className={CTA_PRIMARY} href="/career">
              Start Learning <ArrowRightIcon className="size-5" />
            </Link>
            {/* enquiryMailto rather than a bare CONTACT_MAILTO: it prefills
              * the subject, so an enquiry arrives already sorted. */}
            <Link className={CTA_SECONDARY} href={enquiryMailto("General enquiry")}>
              Talk to the team
            </Link>
          </div>
        </section>

        {/* ── Social proof ─────────────────────────────────────────────────
          * A static row directly below the fold. This was a scrolling marquee;
          * the reference states its proof once and lets the eye settle, which
          * also stops the logos being unreadable while in motion. */}
        <section className={`${CONTAINER} pb-16 md:pb-24`}>
          <h2 className="text-center font-display text-sm font-medium uppercase tracking-[0.14em] text-outline">
            Working with
          </h2>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
            {PARTNERS.map((partner) => (
              <li key={partner.name}>
                {partner.logo ? (
                  <Image
                    /* Greyscaled at rest so a wall of competing brand colours
                     * doesn't outshout the page's single accent. */
                    alt={partner.name}
                    className="h-10 w-auto opacity-60 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0"
                    height={partner.height ?? 64}
                    src={partner.logo}
                    width={partner.width ?? 160}
                  />
                ) : (
                  <span className="font-display text-headline-sm text-outline">
                    {partner.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* ── Use-case grid ────────────────────────────────────────────────
          * 2x2, equal weight. The previous bento grid ranked one card as
          * "the loud one" and sized the rest around it; four equal cards let a
          * visitor pick the one that describes them instead of being steered. */}
        <section className={`${CONTAINER} border-t border-card-border py-16 md:py-24`}>
          <div className="max-w-2xl">
            <p className={EYEBROW}>What we run</p>
            <h2 className="mt-3 font-display text-section-mobile text-ink-black md:text-section">
              Four programmes, one pipeline
            </h2>
            <p className="mt-4 text-body-lg text-on-surface-variant">
              From a first commit to a first round of funding.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-gutter md:grid-cols-2">
            {PROGRAMMES.map((programme) => (
              <article
                className="card-quiet flex flex-col overflow-hidden bg-paper-white"
                key={programme.href}
              >
                <div className="relative h-52 w-full shrink-0 overflow-hidden">
                  <Image
                    alt={programme.alt}
                    className="object-cover"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    src={programme.image}
                  />
                </div>

                <div className="flex flex-1 flex-col p-8">
                  <h3 className="font-display text-headline-md text-ink-black">
                    {programme.title}
                  </h3>
                  <p className="mt-3 text-body-md text-on-surface-variant">
                    {programme.body}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {navChildren(programme.href).map((child) => (
                      <li className="flex items-start gap-3" key={child.href}>
                        <span
                          aria-hidden
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <Link
                          className="text-body-md text-on-surface-variant transition-colors duration-200 hover:text-primary"
                          href={child.href}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {/* Every card carries its own CTA — the one pattern from the
                    * reference most worth keeping. */}
                  <Link
                    className="mt-8 inline-flex items-center gap-2 font-display text-button text-primary transition-colors duration-200 hover:text-primary-container"
                    href={programme.href}
                  >
                    Explore {programme.title}
                    <ArrowRightIcon className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Stats band ───────────────────────────────────────────────────
          * Oversized numerals on a tinted surface. A value step, not a
          * full-bleed dark slab — the reference separates with tone. */}
        <section className="w-full border-y border-card-border bg-surface-container-low py-16 md:py-24">
          <div className={CONTAINER}>
            <div className="max-w-2xl">
              <p className={EYEBROW}>By the numbers</p>
              <h2 className="mt-3 font-display text-section-mobile text-ink-black md:text-section">
                What the programmes have produced
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
              {IMPACT_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-[clamp(40px,7vw,64px)] font-bold leading-none tracking-tight text-ink-black">
                    <AnimatedCounter value={stat.value} />
                    <span className="text-primary">{stat.suffix}</span>
                  </div>
                  <div className="mt-3 text-body-md text-on-surface-variant">
                    {stat.label}
                  </div>
                </div>
              ))}
              <div>
                <div className="font-display text-[clamp(40px,7vw,64px)] font-bold leading-none tracking-tight text-ink-black">
                  {FUNDING_SECURED}
                </div>
                <div className="mt-3 text-body-md text-on-surface-variant">
                  Funding Secured
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Building blocks ──────────────────────────────────────────────
          * The reference's row of small icon+copy cards. Six services rather
          * than its five, because that is how many Inovex offers. */}
        <section className={`${CONTAINER} py-16 md:py-24`}>
          <div className="max-w-2xl">
            <p className={EYEBROW}>What we build</p>
            <h2 className="mt-3 font-display text-section-mobile text-ink-black md:text-section">
              Client work, end to end
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.icon] ?? CodeIcon;
              return (
                <article
                  className="card-quiet flex flex-col bg-paper-white p-8"
                  key={service.slug}
                >
                  <Icon className="size-8 text-primary" />
                  <h3 className="mt-5 font-display text-headline-sm text-ink-black">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-body-md text-on-surface-variant">
                    {service.body}
                  </p>
                  <Link
                    className="mt-6 inline-flex items-center gap-2 font-display text-button text-primary transition-colors duration-200 hover:text-primary-container"
                    href={`/services#${service.slug}`}
                  >
                    Learn more <ArrowRightIcon className="size-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── Testimonials ─────────────────────────────────────────────────
          * Avatar, short quote, attribution. Uniform cards — the previous set
          * alternated a dark card into the middle, which read as a ranking. */}
        <section className="w-full border-y border-card-border bg-surface-container-low py-16 md:py-24">
          <div className={CONTAINER}>
            <div className="max-w-2xl">
              <p className={EYEBROW}>In their words</p>
              <h2 className="mt-3 font-display text-section-mobile text-ink-black md:text-section">
                Voices from the community
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-gutter md:grid-cols-3">
              {TESTIMONIALS.map((testimonial) => (
                <figure
                  className="card-quiet relative flex flex-col bg-paper-white p-8"
                  key={testimonial.name}
                >
                  <QuoteIcon aria-hidden className="size-8 text-primary/25" />
                  <blockquote className="mt-4 flex-1 text-body-md text-ink-black">
                    {testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span
                      aria-hidden
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-on-primary"
                    >
                      {testimonial.initials}
                    </span>
                    <span>
                      <span className="block font-display text-button text-ink-black">
                        {testimonial.name}
                      </span>
                      <span className="block text-sm text-outline">
                        {testimonial.role}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ── Gallery ──────────────────────────────────────────────────────
          * Three-column wall of real work, straight from the reference. */}
        <section className={`${CONTAINER} py-16 md:py-24`}>
          <div className="max-w-2xl">
            <p className={EYEBROW}>Discover</p>
            <h2 className="mt-3 font-display text-section-mobile text-ink-black md:text-section">
              Built at Inovex
            </h2>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-gutter lg:grid-cols-3">
            {GALLERY.map((item) => (
              <li
                className="relative aspect-4/3 overflow-hidden rounded-lg border border-card-border"
                key={item.src}
              >
                <Image
                  alt={item.alt}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  src={item.src}
                />
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link className={CTA_SECONDARY} href="/projects">
              View all projects <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </section>

        {/* ── Upcoming sessions ────────────────────────────────────────────
          * The reference has no equivalent section, but this content is
          * Inovex's and was on the page before the restructure, so it keeps
          * its place rather than being lost to the new architecture. Still the
          * first three of EVENTS, as before — /events shows all of them. */}
        <section className={`${CONTAINER} border-t border-card-border py-16 md:py-24`}>
          <div className="max-w-2xl">
            <p className={EYEBROW}>What&rsquo;s on</p>
            <h2 className="mt-3 font-display text-section-mobile text-ink-black md:text-section">
              Upcoming sessions
            </h2>
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-gutter md:grid-cols-3">
            {EVENTS.slice(0, 3).map((event) => {
              const date = eventDateParts(event.date);
              return (
                <li
                  className="card-quiet flex flex-col bg-paper-white p-8"
                  key={event.title}
                >
                  <time
                    className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-primary"
                    dateTime={date.iso}
                  >
                    {date.label}
                  </time>
                  <h3 className="mt-4 font-display text-headline-sm text-ink-black">
                    {event.title}
                  </h3>
                  <p className="mt-3 flex-1 text-body-md text-on-surface-variant">
                    {event.body}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full border border-card-border px-3 py-1 text-sm text-on-surface-variant">
                      {event.mode}
                    </span>
                    {event.time ? (
                      <span className="rounded-full border border-card-border px-3 py-1 text-sm text-on-surface-variant">
                        {event.time}
                      </span>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-10">
            <Link className={CTA_SECONDARY} href="/events">
              See all events <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </section>

        {/* ── Closing CTA ──────────────────────────────────────────────────
          * The same paired CTAs as the nav and the hero, one last time. */}
        <section className="w-full border-t border-card-border bg-surface-container-low py-16 md:py-24">
          <div className={`${CONTAINER} text-center`}>
            <h2 className="mx-auto max-w-3xl font-display text-section-mobile text-ink-black md:text-section">
              Start where you are
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-body-lg text-on-surface-variant">
              Whether you are writing your first line of code or looking for a
              team to build with, there is a door here for you.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link className={CTA_PRIMARY} href="/community">
                Join the community <ArrowRightIcon className="size-5" />
              </Link>
              <Link className={CTA_SECONDARY} href="/contact">
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
