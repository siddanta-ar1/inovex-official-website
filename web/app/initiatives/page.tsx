import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  GlobeIcon,
  PsychologyIcon,
  RocketIcon,
} from "../components/icons";

export const metadata: Metadata = {
  title: "Initiatives & Career Guidance — Inovex",
  description:
    "Specialized tracks that take you from learner to innovator: full-stack web development, cybersecurity, AI research, and startup incubation.",
  openGraph: { title: "Initiatives & Career Guidance — Inovex", description: "Specialized tracks that take you from learner to innovator: full-stack web development, cybersecurity, AI research, and startup incubation." },
};

export default function InitiativesPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow">
        <section className="mx-auto max-w-7xl px-margin-mobile py-16 md:px-margin-desktop md:py-24">
          <div className="grid grid-cols-1 items-center gap-gutter lg:grid-cols-2">
            <div>
              <p className="brutalist-border mb-6 inline-block bg-primary-fixed px-3 py-1 font-code text-label-code uppercase text-on-primary-fixed">
                #innovation_hub
              </p>
              <h1 className="mb-6 font-display text-headline-lg-mobile text-ink-black md:text-display">
                Empowering the Next Generation of Tech Leaders.
              </h1>
              <p className="mb-8 max-w-lg text-body-lg text-on-surface-variant">
                Explore our specialized tracks designed to transition you from
                learner to innovator. Dive deep into Web Development,
                Cybersecurity, AI Research, and more.
              </p>
              <a
                className="brutalist-border brutalist-shadow flex sm:inline-flex justify-center items-center gap-2 bg-primary px-8 py-4 font-display text-button text-on-primary w-full sm:w-auto"
                href="#tracks"
              >
                Explore Tracks <ArrowDownIcon className="size-4" />
              </a>
            </div>

            <div className="brutalist-border relative hidden h-[400px] w-full bg-paper-white p-4 lg:block">
              <Image
                alt="Illustration of students working with floating code brackets, gears, and a lightbulb in a workshop setting."
                className="size-full border border-ink-black object-cover colorful-image"
                height={279}
                priority
                sizes="(min-width: 1024px) 50vw, 1px"
                src="/initiatives-hero.jpg"
                width={512}
              />
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl scroll-mt-24 px-margin-mobile py-section-gap md:px-margin-desktop"
          id="tracks"
        >
          <div className="mb-12 flex items-end justify-between border-b-2 border-ink-black pb-4">
            <h2 className="font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">
              Core Tracks &amp; Programs
            </h2>
            <p className="hidden font-code text-label-code text-on-surface-variant md:block">
              {"// SELECT YOUR PATH"}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-12">
            <article className="brutalist-border brutalist-shadow group relative flex min-h-[320px] flex-col justify-between overflow-hidden bg-paper-white p-8 lg:col-span-8">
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
                <button
                  className="border-2 border-ink-black bg-transparent px-6 py-2 font-code text-label-code uppercase text-ink-black transition-colors hover:bg-ink-black hover:text-paper-white"
                  type="button"
                >
                  View Syllabus
                </button>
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

            <article className="brutalist-border brutalist-shadow flex min-h-[320px] flex-col justify-between bg-paper-white p-8 lg:col-span-4">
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
              <button
                className="group mt-8 flex w-full items-center gap-2 text-left font-display text-button text-primary hover:text-primary-container"
                type="button"
              >
                Learn More
                <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
              </button>
            </article>

            <article className="brutalist-border brutalist-shadow flex min-h-[320px] flex-col justify-between bg-linear-to-br from-paper-white to-surface-container p-8 lg:col-span-6">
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
                <button
                  className="font-display text-button text-ink-black underline decoration-2 underline-offset-4 transition-colors hover:text-primary"
                  type="button"
                >
                  Explore Projects
                </button>
                <PsychologyIcon className="size-9 text-primary" />
              </div>
            </article>

            <article className="brutalist-border brutalist-shadow flex min-h-[320px] flex-col justify-between bg-ink-black p-8 text-paper-white lg:col-span-6">
              <div>
                <span className="mb-4 inline-block border border-outline bg-surface-variant px-3 py-1 font-code text-label-code text-ink-black">
                  #incubation
                </span>
                <h3 className="mb-3 font-display text-headline-md">
                  Startup Incubation
                </h3>
                <p className="text-body-md text-surface-variant">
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
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
