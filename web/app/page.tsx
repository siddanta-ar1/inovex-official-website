import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { AnimatedCounter } from "./components/animated-counter";
import { InfiniteMarquee } from "./components/infinite-marquee";
import { InteractiveCard } from "./components/interactive-card";
import { HeroHeadline } from "./components/hero-headline";
import { SectionHeading } from "./components/section-heading";
import {
  ArrowOutwardIcon,
  ArrowRightIcon,
  ChipIcon,
  ClockIcon,
  CodeIcon,
  CubeIcon,
  DatabaseIcon,
  DownloadIcon,
  LocationIcon,
  QuoteIcon,
  ScienceIcon,
  ServerIcon,
  TerminalIcon,
  WorkIcon,
} from "./components/icons";
import {
  CHIP_LIGHT,
  EVENTS,
  FUNDING_SECURED,
  IMPACT_STATS,
  PARTNERS,
  SERVICES,
  VENTURES_LAUNCHED,
  enquiryMailto,
  eventDateParts,
} from "./lib/site-data";

/* Written out rather than interpolated so the class names stay greppable. */
const STAGGER = ["anim-delay-100", "anim-delay-200", "anim-delay-300"];

/*
 * `main` is full-width now so a section can carry edge-to-edge colour; the
 * measure lives here instead and each contained section opts into it. Every
 * section used to sit inside one `max-w-7xl` wrapper, which meant the page had
 * the same silhouette from header to footer no matter what the content was.
 */
const CONTAINER = "mx-auto w-full max-w-7xl px-margin-mobile md:px-margin-desktop";

export default function Home() {
  return (
    <>
      <SiteHeader />

      {/* Hero. The WebGL shader backdrop that used to sit behind this was
        * removed with the rest of the kinetic layer; the section is a plain
        * surface now and the content carries it. */}
      <section className="relative w-full overflow-hidden min-h-[80vh] flex items-center mb-section-gap">
        <div className="flex-grow w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-16 relative z-10">
          <div className="grid grid-cols-1 items-center gap-gutter lg:grid-cols-2 lg:gap-16">
            <div className="space-y-8 relative z-10">
              <div className="inline-block bg-ink-black text-paper-white font-code text-label-code px-3 py-1 card-edge fade-in-up">
                #TECH_LEADERS_TOMORROW
              </div>
              <HeroHeadline />
              {/* The translucent blurred panel here existed only to keep this
                * copy legible over the WebGL hero canvas. With the canvas gone
                * it was a tinted box floating on a plain surface, so the text
                * now sits directly on the section. */}
              <p className="text-body-lg text-on-surface-variant max-w-lg fade-in-up anim-delay-200">
                We bridge the gap between grassroots community initiatives and professional tech ecosystems. Learn, innovate, code, and hack your future with Inovex.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4 fade-in-up anim-delay-300 w-full sm:w-auto">
                <Link
                  href="/career"
                  className="bg-primary text-on-primary font-display text-button px-8 py-4 card-raise rounded-sm flex items-center justify-center gap-2 shimmer-btn group w-full sm:w-auto"
                >
                  Start Learning <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/projects"
                  className="bg-paper-white text-ink-black font-code text-label-code px-8 py-4 card-edge card-raise rounded-sm hover:bg-surface-container transition-colors duration-200 flex items-center justify-center gap-2 shimmer-btn w-full sm:w-auto"
                >
                  <TerminalIcon className="size-5" /> View Projects
                </Link>
              </div>
            </div>
            <div className="relative h-[240px] sm:h-[320px] md:h-[400px] lg:h-[600px] w-full card-edge bg-paper-white overflow-hidden p-4 fade-in-up anim-delay-400 interactive-card">
              <div className="absolute inset-0 opacity-10 pointer-events-none noise-bg"></div>
              <div className="relative size-full overflow-hidden rounded-sm">
                <Image
                  alt="A dynamic photograph in a modern light-mode style showing a diverse group of young adults engaged in a hackathon setting."
                  className="object-cover colorful-image hover:scale-105"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  src="/hero-hackathon.jpg"
                />
              </div>
              {/*
                Decorative elements. Both need pointer-events-none, like the
                noise overlay above: they stack on top of the photograph, so
                without it the pointer hits them instead of the image and the
                image's own hover:scale-105 drops out underneath them. The ring
                hit-tests as a 64x64 square — rounded-full only changes what is
                painted — so the region where the hover broke did not even line
                up with the circle a visitor could see.
              */}
              <div aria-hidden className="pointer-events-none absolute top-8 right-8 w-16 h-16 border-2 border-primary rounded-full opacity-50 animate-pulse"></div>
              <div aria-hidden className="pointer-events-none absolute bottom-8 left-8 text-ink-black font-code text-xs opacity-50 rotate-90 origin-left">
                SYS.INIT(2026)
              </div>
            </div>
          </div>
        </div>
      </section>

      <main id="main" className="flex-grow w-full pb-section-gap">
        {/* Core Initiatives (Bento Grid) */}
        <section className={`${CONTAINER} mb-section-gap-tight`}>
          <SectionHeading
            className="fade-in-up"
            eyebrow="01 / What we run"
            lead="Three programmes, one pipeline — from first commit to first round of funding."
            title="Core Initiatives"
          />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {/* Career — the loud one. Only card on the page at hero tier. */}
            <div className="md:col-span-8 min-h-[300px] md:min-h-[420px] bg-paper-white p-8 md:p-12 relative group overflow-hidden flex flex-col justify-between card-hero fade-in-up anim-delay-100 rounded-sm">
              <div className="absolute -right-12 -top-12 opacity-5 group-hover:opacity-10 transition-opacity duration-300 group-hover:rotate-12 group-hover:scale-110">
                <WorkIcon className="size-[200px]" />
              </div>
              <div className="relative z-10">
                <span className="bg-primary-container text-on-primary-container font-code text-xs px-2 py-1 rounded-sm mb-4 inline-block">PATHWAYS</span>
                <h3 className="font-display text-headline-lg text-ink-black mb-3">Career Development</h3>
                <p className="text-body-lg text-on-surface-variant max-w-md">Structured mentorship and skill-building programs designed to transition passion into professional tech careers.</p>
              </div>
              <div className="flex justify-end relative z-10">
                <Link aria-label="Explore Career Development" href="/career" className="w-12 h-12 rounded-full border border-card-border flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary transition-colors duration-300">
                  <ArrowOutwardIcon className="size-6" />
                </Link>
              </div>
            </div>
            {/* Research */}
            <div className="md:col-span-4 min-h-[300px] md:min-h-[420px] bg-ink-black text-paper-white card-edge p-8 relative group flex flex-col justify-between interactive-card fade-in-up anim-delay-200 rounded-sm">
              <div>
                <span className="bg-tertiary text-on-tertiary font-code text-xs px-2 py-1 rounded-sm mb-4 inline-block">LAB_01</span>
                <h3 className="font-display text-headline-md text-paper-white mb-2">Research</h3>
                <p className="text-body-md text-outline-variant">Student-led deep dives into emerging technologies.</p>
              </div>
              <div className="flex justify-between items-end">
                <ScienceIcon className="size-9 text-primary-fixed-dim transition-transform group-hover:scale-110" />
                <Link className="font-code text-sm hover:text-tertiary-fixed transition-colors hover:underline underline-offset-4" href="/research">Read Papers</Link>
              </div>
            </div>
            {/* Startups */}
            <div className="md:col-span-12 min-h-[250px] md:min-h-[300px] bg-primary text-on-primary card-edge p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-8 interactive-card fade-in-up anim-delay-300 rounded-sm">
              <div className="absolute inset-0 noise-bg opacity-20 pointer-events-none group-hover:opacity-30 transition-opacity"></div>
              <div className="relative z-10 max-w-2xl">
                <span className="bg-on-primary/15 text-on-primary font-code text-xs px-2 py-1 rounded-sm mb-4 inline-block">INCUBATOR</span>
                <h3 className="font-display text-headline-md mb-2">Startup Ecosystem</h3>
                <p className="text-body-md text-on-primary/85">From ideation to MVP. We provide the resources, workspace, and network to help young founders launch their first ventures.</p>
              </div>
              <div className="relative z-10 w-full md:w-auto grid grid-cols-2 gap-4">
                <div className="bg-on-primary/10 p-4 border border-on-primary/25 text-center hover:bg-on-primary/20 transition-colors">
                  <div className="font-display text-headline-md font-bold">
                    {VENTURES_LAUNCHED.value}
                    {VENTURES_LAUNCHED.suffix}
                  </div>
                  <div className="font-code text-xs mt-1 text-on-primary/85">Ventures Launched</div>
                </div>
                <div className="bg-on-primary/10 p-4 border border-on-primary/25 text-center hover:bg-on-primary/20 transition-colors">
                  <div className="font-display text-headline-md font-bold">{FUNDING_SECURED}</div>
                  <div className="font-code text-xs mt-1 text-on-primary/85">Funding Secured</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*
          Services teaser. The homepage said nothing about the commercial side
          of the hub, so a visitor with a budget had no route in. Three-up
          summary only — the detail lives on /services.
        */}
        <section className={`${CONTAINER} mb-section-gap`}>
          <SectionHeading
            action={{ label: "All services", href: "/services" }}
            className="fade-in-up"
            eyebrow="02 / What we build"
            lead="We take on client work, and it funds the training that brings the next cohort through."
            title="Services"
          />
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {SERVICES.slice(0, 3).map((service, index) => (
              <Link
                className={`group flex flex-col rounded-sm bg-paper-white p-8 card-edge interactive-card fade-in-up ${STAGGER[index] ?? ""}`}
                href="/services"
                key={service.code}
              >
                <span className="mb-4 self-start bg-ink-black px-2 py-1 font-code text-xs text-paper-white">
                  {service.code}
                </span>
                <h3 className="mb-3 font-display text-headline-md text-ink-black">
                  {service.title}
                </h3>
                <p className="grow text-body-md text-on-surface-variant">
                  {service.body}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-display text-button text-primary">
                  Learn more
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Research Highlights — asymmetric 7/5 so the pair isn't two equal boxes. */}
        <section className={`${CONTAINER} mb-section-gap-loose`}>
          <SectionHeading
            action={{ label: "All papers", href: "/research" }}
            className="fade-in-up"
            eyebrow="03 / From the lab"
            title="Research Highlights"
          />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <InteractiveCard className="md:col-span-7 bg-ink-black text-paper-white card-edge p-8 md:p-12 group fade-in-up anim-delay-100 rounded-sm">
              <div className="flex justify-between items-start mb-12 relative z-10">
                <span className="bg-primary-fixed text-on-primary-fixed-variant font-code text-[10px] tracking-wider px-3 py-1 rounded-sm">WHITE_PAPER</span>
                <span className="font-code text-xs text-outline-variant">2024.03.15</span>
              </div>
              <h3 className="font-display text-headline-lg leading-tight text-paper-white mb-6 relative z-10">Quantum Neural Networks: A Hybrid Approach</h3>
              <div className="flex gap-2 mb-16 relative z-10">
                <span className="border border-outline-variant/30 text-outline-variant font-code text-[10px] px-3 py-1 rounded-full uppercase">Quantum</span>
                <span className="border border-outline-variant/30 text-outline-variant font-code text-[10px] px-3 py-1 rounded-full uppercase">AI</span>
              </div>
              <div className="flex justify-between items-end relative z-10">
                <div className="text-sm font-code text-outline-variant">
                  <QuoteIcon className="mr-1 inline size-4 align-middle" /> 42 Citations
                </div>
                <a aria-label="Request a copy of “Quantum Neural Networks: A Hybrid Approach”" className="size-11 min-h-11 min-w-11 rounded-lg border border-paper-white flex items-center justify-center hover:bg-paper-white hover:text-ink-black transition-colors duration-300" href={enquiryMailto("Paper request: Quantum Neural Networks: A Hybrid Approach")}>
                  <DownloadIcon className="size-[18px]" />
                </a>
              </div>
            </InteractiveCard>
            <InteractiveCard className="md:col-span-5 bg-surface-warm text-ink-black card-edge p-8 group fade-in-up anim-delay-200 rounded-sm">
              <div className="flex justify-between items-start mb-12 relative z-10">
                <span className="bg-tertiary text-on-tertiary font-code text-[10px] tracking-wider px-3 py-1 rounded-sm">FRAMEWORK</span>
                <span className="font-code text-xs text-outline">2024.02.28</span>
              </div>
              <h3 className="font-display text-headline-md leading-tight text-ink-black mb-6 relative z-10">Ethical AI Frameworks in Edge Computing</h3>
              <div className="flex gap-2 mb-16 relative z-10">
                <span className="border border-ink-black/20 text-on-surface-variant font-code text-[10px] px-3 py-1 rounded-full uppercase">Ethics</span>
                <span className="border border-ink-black/20 text-on-surface-variant font-code text-[10px] px-3 py-1 rounded-full uppercase">Edge</span>
              </div>
              <div className="flex justify-between items-end relative z-10">
                <div className="text-sm font-code text-on-surface-variant">
                  <QuoteIcon className="mr-1 inline size-4 align-middle" /> 89 Citations
                </div>
                <a aria-label="Request a copy of “Ethical AI Frameworks in Edge Computing”" className="size-11 min-h-11 min-w-11 rounded-lg border border-ink-black flex items-center justify-center hover:bg-ink-black hover:text-paper-white transition-colors duration-300" href={enquiryMailto("Paper request: Ethical AI Frameworks in Edge Computing")}>
                  <DownloadIcon className="size-[18px]" />
                </a>
              </div>
            </InteractiveCard>
          </div>
        </section>

        {/*
          Global Impact — the page's one edge-to-edge moment. Was a contained
          navy box that looked like every other card; as a full-bleed dark band
          with warm figures it becomes the visual anchor the page was missing.
        */}
        <section className="mb-section-gap-loose w-full bg-surface-warm-deep text-on-dark relative overflow-hidden band-glow py-24 md:py-32 tech-grid">
          <div className="absolute inset-0 opacity-20 pointer-events-none noise-bg"></div>
          <div className={`${CONTAINER} relative z-10`}>
            <SectionHeading
              className="fade-in-up"
              eyebrow="04 / By the numbers"
              title="Global Impact"
              tone="inverse"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-tertiary-fixed/20 pt-16">
              {IMPACT_STATS.map((stat) => (
                <div className="space-y-4" key={stat.label}>
                  <div className="font-display text-[clamp(46px,11vw,80px)] leading-none font-bold text-on-dark tracking-tighter">
                    <AnimatedCounter value={stat.value} />
                    <span className="text-tertiary-fixed">{stat.suffix}</span>
                  </div>
                  <div className="font-code text-sm text-tertiary-fixed tracking-widest uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className={`${CONTAINER} mb-section-gap-tight`}>
          <SectionHeading
            action={{ label: "View all events", href: "/events" }}
            className="fade-in-up"
            eyebrow="05 / What's next"
            title="Upcoming Events"
          />
          <div className="space-y-4">
            {/* First three from the shared list, so this can't drift from /events. */}
            {EVENTS.slice(0, 3).map((event, index) => {
              const date = eventDateParts(event.date);
              return (
                <div
                  className={`bg-paper-white card-quiet p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 fade-in-up rounded-sm ${STAGGER[index] ?? ""}`}
                  key={event.date}
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <time
                      className="bg-ink-black text-paper-white p-3 sm:p-4 text-center min-w-[68px] sm:min-w-[80px] shrink-0 rounded-sm block"
                      dateTime={date.iso}
                    >
                      <span className="font-code text-xs block">{date.month}</span>
                      <span className="font-display text-headline-md font-bold block">
                        {date.day}
                      </span>
                    </time>
                    <div>
                      <h3 className="font-display text-headline-md text-ink-black">
                        {event.title}
                      </h3>
                      <p className="text-body-md text-on-surface-variant mt-1 flex flex-wrap items-center gap-2">
                        {event.time ? (
                          <>
                            <ClockIcon className="size-4" /> {event.time}
                          </>
                        ) : null}
                        <LocationIcon className="ml-2 size-4" /> {event.mode}
                      </p>
                    </div>
                  </div>
                  <a
                    className="bg-primary text-on-primary font-display text-button px-6 py-2 card-edge card-raise w-full md:w-auto rounded-sm shimmer-btn inline-block text-center"
                    href={enquiryMailto(`${event.cta}: ${event.title}`)}
                  >
                    {event.cta}
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        {/* Partner Showcase — second full-bleed band, warm and light against the dark one. */}
        <section className="mb-section-gap w-full bg-surface-warm border-y border-card-border py-16 fade-in-up">
          <div className="text-center mb-8">
            <h3 className="font-code text-sm text-tertiary uppercase tracking-widest">Supported By Industry Leaders</h3>
          </div>
          {/*
            Grayscale at rest, colour on hover — the usual partner-row
            treatment, and here it also evens out five logos that arrived with
            five different background whites.
          */}
          <div className="w-full overflow-hidden opacity-80 grayscale transition-all duration-700 hover:opacity-100 hover:grayscale-0">
            <InfiniteMarquee speed={25}>
              {PARTNERS.map((partner) =>
                partner.logo ? (
                  /* Fixed chip height, `object-contain` inside: the supplied
                     art is a mix of 1:1 squares and one 4:1 banner, so
                     constraining width instead would render BOSC tiny. */
                  <div
                    className={`mx-6 flex h-24 w-44 shrink-0 items-center justify-center rounded-sm border-2 p-4 ${partner.chipClass ?? CHIP_LIGHT}`}
                    key={partner.name}
                  >
                    <Image
                      alt={`${partner.name} logo`}
                      className="max-h-full w-auto object-contain"
                      height={partner.height ?? 512}
                      sizes="176px"
                      src={partner.logo}
                      width={partner.width ?? 512}
                    />
                  </div>
                ) : (
                  <div
                    className="mx-6 flex h-24 shrink-0 items-center px-2 font-display text-4xl font-bold tracking-tighter text-ink-black/80 md:text-5xl"
                    key={partner.name}
                  >
                    {partner.name}
                  </div>
                ),
              )}
            </InfiniteMarquee>
          </div>
        </section>

        {/* Voices — narrow editorial measure, quiet cards. A deliberate lull. */}
        <section className="mb-section-gap mx-auto w-full max-w-5xl px-margin-mobile md:px-margin-desktop fade-in-up anim-delay-100">
          <SectionHeading eyebrow="06 / In their words" title="Voices of Innovation" />
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {/* Testimonial 1 */}
            <div className="bg-paper-white card-quiet p-8 relative group rounded-sm">
              <QuoteIcon className="absolute right-6 top-6 size-12 text-primary/20" />
              <p className="text-body-md text-ink-black mb-8 relative z-10">&quot;Inovex provided the exact ecosystem I needed to scale my MVP. The mentorship was invaluable, and the community is unmatched.&quot;</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-ink-black text-paper-white rounded-full flex items-center justify-center font-display font-bold">SJ</div>
                <div>
                  <h4 className="font-display text-button text-ink-black">Sarah Jenkins</h4>
                  <p className="font-code text-xs text-outline">Startup Founder</p>
                </div>
              </div>
            </div>
            {/* Testimonial 2 */}
            <div className="bg-ink-black text-paper-white card-quiet-inverse p-8 relative group rounded-sm">
              <QuoteIcon className="absolute right-6 top-6 size-12 text-paper-white/10" />
              <p className="text-body-md text-paper-white mb-8 relative z-10">&quot;The research lab gave me access to quantum computing resources that completely transformed my thesis on neural networks.&quot;</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-tertiary text-on-tertiary rounded-full flex items-center justify-center font-display font-bold">MK</div>
                <div>
                  <h4 className="font-display text-button text-paper-white">Michael Kim</h4>
                  <p className="font-code text-xs text-outline-variant">Research Student</p>
                </div>
              </div>
            </div>
            {/* Testimonial 3 */}
            <div className="bg-paper-white card-quiet p-8 relative group rounded-sm">
              <QuoteIcon className="absolute right-6 top-6 size-12 text-primary/20" />
              <p className="text-body-md text-ink-black mb-8 relative z-10">&quot;Mentoring at Inovex is incredibly rewarding. The level of talent and drive in these young developers is truly inspiring.&quot;</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-ink-black text-paper-white rounded-full flex items-center justify-center font-display font-bold">DR</div>
                <div>
                  <h4 className="font-display text-button text-ink-black">Dr. Alex Rivera</h4>
                  <p className="font-code text-xs text-outline">Industry Mentor</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack & Resources */}
        <section className={`${CONTAINER} fade-in-up anim-delay-200`}>
          <div className="blueprint-grid card-edge relative flex min-h-[300px] flex-col justify-center overflow-hidden rounded-sm bg-surface-blueprint p-6 shadow-[var(--shadow-3)] md:p-12">
            <div className="relative z-10 w-full">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
                <h2 className="font-display text-headline-lg font-bold text-ink-black">Tech Stack &amp; Resources</h2>
                <span className="font-code text-[11px] text-ink-black bg-paper-white px-3 py-1 border border-card-border uppercase tracking-widest">SYS.ENV.ACTIVE</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 border-l border-t border-ink-black bg-paper-white w-full">
                {/* Stack Item 1 */}
                <div className="bg-paper-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-warm transition-colors aspect-[4/3]">
                  <CodeIcon className="mb-3 size-9 text-ink-black" />
                  <h4 className="font-code text-[14px] font-semibold text-ink-black">Python</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">CORE</p>
                </div>
                {/* Stack Item 2 */}
                <div className="bg-paper-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-warm transition-colors aspect-[4/3]">
                  <ChipIcon className="mb-3 size-9 text-ink-black" />
                  <h4 className="font-code text-[14px] font-semibold text-ink-black">PyTorch</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">ML/AI</p>
                </div>
                {/* Stack Item 3 */}
                <div className="bg-paper-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-warm transition-colors aspect-[4/3]">
                  <CubeIcon className="mb-3 size-9 text-ink-black" />
                  <h4 className="font-code text-[14px] font-semibold text-ink-black">WebGL</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">GRAPHICS</p>
                </div>
                {/* Stack Item 4 */}
                <div className="bg-paper-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-warm transition-colors aspect-[4/3]">
                  <ServerIcon className="mb-3 size-9 text-ink-black" />
                  <h4 className="font-code text-[14px] font-semibold text-ink-black">Docker</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">DEVOPS</p>
                </div>
                {/* Stack Item 5 */}
                <div className="bg-paper-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-warm transition-colors aspect-[4/3]">
                  <DatabaseIcon className="mb-3 size-9 text-ink-black" />
                  <h4 className="font-code text-[14px] font-semibold text-ink-black">PostgreSQL</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">DATA</p>
                </div>
                {/* Stack Item 6 */}
                <div className="bg-paper-white border-r border-b border-ink-black p-6 md:p-8 text-center flex flex-col items-center justify-center hover:bg-surface-warm transition-colors aspect-[4/3]">
                  <TerminalIcon className="mb-3 size-9 text-ink-black" />
                  <h4 className="font-code text-[14px] font-semibold text-ink-black">Rust</h4>
                  <p className="font-code text-[9px] text-outline mt-1 uppercase tracking-wider">SYSTEMS</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
