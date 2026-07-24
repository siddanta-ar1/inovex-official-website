import Image from "next/image";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import {
  ArrowOutwardIcon,
  ArrowRightIcon,
  ScienceIcon,
  TerminalIcon,
  WorkIcon,
} from "./components/icons";

const STARTUP_STATS = [
  { value: "12", label: "Ventures Launched" },
  { value: "$50k+", label: "Funding Secured" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="mx-auto w-full max-w-7xl grow px-margin-mobile pt-16 pb-section-gap md:px-margin-desktop">
        <section className="mb-section-gap grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-section-gap">
          <div className="relative z-10 space-y-8">
            <p className="brutalist-border inline-block bg-ink-black px-3 py-1 font-code text-label-code text-paper-white">
              #TECH_LEADERS_TOMORROW
            </p>

            <h1 className="font-display text-headline-lg-mobile text-ink-black md:text-display">
              Empowering{" "}
              <span className="relative inline-block text-primary">
                Youth
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 -z-10 h-2 w-full -skew-x-12 bg-primary/20"
                />
              </span>{" "}
              Through Technology
            </h1>

            <p className="max-w-lg text-body-lg text-on-surface-variant">
              We bridge the gap between grassroots community initiatives and
              professional tech ecosystems. Learn, innovate, code, and hack your
              future with Inovex.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                className="brutalist-shadow flex items-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary"
                type="button"
              >
                Start Learning <ArrowRightIcon className="size-5" />
              </button>
              <button
                className="brutalist-border flex items-center gap-2 rounded-sm bg-paper-white px-8 py-4 font-code text-label-code text-ink-black transition-colors duration-200 hover:bg-surface-container"
                type="button"
              >
                <TerminalIcon className="size-5" /> View Projects
              </button>
            </div>
          </div>

          <div className="brutalist-border brutalist-shadow relative h-[400px] w-full overflow-hidden bg-paper-white p-4 lg:h-[600px]">
            <div className="noise-bg pointer-events-none absolute inset-0 opacity-10" />
            <Image
              alt="Young developers clustered around a laptop at a hackathon, pointing at code."
              className="size-full rounded-sm object-cover grayscale transition-all duration-500 hover:grayscale-0"
              height={279}
              priority
              src="/hero-hackathon.jpg"
              width={512}
            />
            <div
              aria-hidden
              className="absolute right-8 top-8 size-16 rounded-full border-2 border-primary opacity-50"
            />
            <p
              aria-hidden
              className="absolute bottom-8 left-8 origin-left rotate-90 font-code text-xs text-ink-black opacity-50"
            >
              SYS.INIT(2026)
            </p>
          </div>
        </section>

        <section id="initiatives" className="scroll-mt-24">
          <div className="mb-12 flex items-center justify-between">
            <h2 className="font-display text-headline-lg text-ink-black">
              Core Initiatives
            </h2>
            <div aria-hidden className="hidden h-1 w-24 bg-ink-black md:block" />
          </div>

          <div className="grid grid-cols-1 gap-gutter md:grid-cols-12 md:auto-rows-[250px]">
            <article className="brutalist-border brutalist-shadow group relative flex flex-col justify-between overflow-hidden bg-paper-white p-8 md:col-span-8">
              <WorkIcon
                aria-hidden
                className="pointer-events-none absolute -right-10 top-1/2 size-56 -translate-y-1/2 -rotate-12 text-ink-black opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.12]"
              />
              <div>
                <span className="mb-4 inline-block rounded-sm bg-primary-container px-2 py-1 font-code text-xs text-on-primary-container">
                  PATHWAYS
                </span>
                <h3 className="mb-2 font-display text-headline-md text-ink-black">
                  Career Development
                </h3>
                <p className="max-w-md text-body-md text-on-surface-variant">
                  Structured mentorship and skill-building programs designed to
                  transition passion into professional tech careers.
                </p>
              </div>
              <div className="flex justify-end">
                <span className="flex size-10 items-center justify-center rounded-full border border-ink-black transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                  <ArrowOutwardIcon className="size-5" />
                </span>
              </div>
            </article>

            <article
              id="research"
              className="brutalist-border brutalist-shadow relative flex scroll-mt-24 flex-col justify-between bg-ink-black p-8 text-paper-white md:col-span-4"
            >
              <div>
                <span className="mb-4 inline-block rounded-sm bg-tertiary px-2 py-1 font-code text-xs text-on-tertiary">
                  LAB_01
                </span>
                <h3 className="mb-2 font-display text-headline-md text-paper-white">
                  Research
                </h3>
                <p className="text-body-md text-outline-variant">
                  Student-led deep dives into emerging technologies.
                </p>
              </div>
              <div className="flex items-end justify-between">
                <ScienceIcon className="size-9 text-primary-fixed-dim" />
                <a
                  className="font-code text-sm underline-offset-4 hover:underline"
                  href="#papers"
                >
                  Read Papers
                </a>
              </div>
            </article>

            <article
              id="community"
              className="brutalist-border brutalist-shadow relative flex scroll-mt-24 flex-col items-start justify-between gap-8 overflow-hidden bg-primary p-8 text-on-primary md:col-span-12 md:flex-row md:items-center"
            >
              <div className="noise-bg pointer-events-none absolute inset-0 opacity-20" />
              <div className="relative z-10 max-w-2xl">
                <span className="mb-4 inline-block rounded-sm bg-white/20 px-2 py-1 font-code text-xs">
                  INCUBATOR
                </span>
                <h3 className="mb-2 font-display text-headline-md">
                  Startup Ecosystem
                </h3>
                <p className="text-body-md text-primary-fixed-dim">
                  From ideation to MVP. We provide the resources, workspace, and
                  network to help young founders launch their first ventures.
                </p>
              </div>
              <div className="relative z-10 grid w-full grid-cols-2 gap-4 md:w-auto">
                {STARTUP_STATS.map((stat) => (
                  <div
                    className="border border-white/20 bg-white/10 p-4 text-center"
                    key={stat.label}
                  >
                    <div className="font-display text-headline-md">
                      {stat.value}
                    </div>
                    <div className="mt-1 font-code text-xs text-primary-fixed-dim">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
