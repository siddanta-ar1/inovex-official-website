import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { FadeIn } from "../components/fade-in";
import { PageHeader } from "../components/page-header";
import { SectionHeading } from "../components/section-heading";
import { ArrowRightIcon, CodeIcon, ExternalLinkIcon } from "../components/icons";
import { EmptyState } from "../components/empty-state";
import { ProjectGallery } from "../components/project-gallery";
import { CASE_STUDIES, OPEN_SOURCE_REPOS, onlyVerified } from "../lib/site-data";

/* Same gate as /research — these render from one source in site-data.ts. */
const clientProjects = onlyVerified(CASE_STUDIES);
const repos = onlyVerified(OPEN_SOURCE_REPOS);

import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "Projects — Inovex",
  description:
    "A gallery of research tools, open-source work, and incubator startups built inside the Inovex hub.",
  openGraph: { images: [ogImage("Projects", "Build log")], title: "Projects — Inovex", description: "A gallery of research tools, open-source work, and incubator startups built inside the Inovex hub." },
};

const FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "research", label: "Research" },
  { id: "open-source", label: "Open Source" },
  { id: "startups", label: "Incubator Startups" },
];

const PROJECTS = [
  {
    category: "research",
    tag: "RESEARCH",
    tagClass: "bg-primary text-on-primary",
    title: "NeuralNet Topology Visualizer",
    body: "An interactive tool for visualizing complex neural network architectures in real-time, designed to assist AI researchers in debugging model topologies.",
    tags: ["#python", "#d3.js", "#tensorflow"],
    image: "/project-neuralnet.jpg",
    cta: "Repository",
    ctaClass:
      "brutalist-border bg-paper-white text-ink-black hover:bg-surface-container",
    href: "/projects/neuralnet-topology-visualizer",
  },
  {
    category: "startups",
    tag: "INCUBATOR",
    tagClass: "bg-ink-black text-paper-white",
    title: "EcoChain Metrics",
    body: "A blockchain-based supply chain transparency platform that allows consumers to verify the ecological footprint of everyday products.",
    tags: ["#solidity", "#react", "#web3"],
    image: "/project-ecochain.jpg",
    cta: "Live Demo",
    ctaClass: "bg-primary text-on-primary brutalist-border",
    /* No EcoChain detail route exists yet. This previously pointed at
     * /startups/datamesh-io — a different company's profile. Left without a
     * destination until the real page lands. */
    href: null,
  },
];

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow">
        <PageHeader
          eyebrow="#BUILD_LOG"
          lead="Research tools, open-source work, and incubator startups built inside the Inovex hub."
          title="Projects"
          tone="warm"
        />

        <FadeIn delay={0.1}>
          <div className="grid-pattern">
          <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
          {/* Commercial delivery. The full write-ups live on /research; this is
              the index of them, so the two cannot drift apart. */}
          <section className="mb-section-gap-loose scroll-mt-32" id="client-projects">
            <SectionHeading
              eyebrow="01 / Commissioned"
              lead="Engagements delivered for external clients, by the same teams that teach here."
              title="Client Projects"
            />

            {clientProjects.length === 0 ? (
              <EmptyState
                action={{ label: "Discuss an engagement", href: "/contact" }}
                body="Commissioned work appears here once the client has agreed to it being named. Ask us directly about relevant experience in the meantime."
                title="No public client work yet"
              />
            ) : (
            <>
            <ul className="brutalist-border divide-y-2 divide-ink-black bg-paper-white">
              {clientProjects.map((study) => (
                <li
                  className="flex flex-col gap-2 p-6 md:flex-row md:items-center md:justify-between md:gap-6"
                  key={study.client}
                >
                  <div>
                    <h3 className="font-display text-headline-md text-ink-black">
                      {study.client}
                    </h3>
                    <p className="font-code text-xs uppercase tracking-wider text-outline">
                      {study.sector}
                    </p>
                  </div>
                  <p className="grow text-body-md text-on-surface-variant md:max-w-md">
                    {study.outcome}
                  </p>
                  <span className="shrink-0 font-display text-button text-primary">
                    {study.metric}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              className="group mt-6 inline-flex items-center gap-2 font-display text-button text-primary hover:underline underline-offset-4"
              href="/research#case-studies"
            >
              Read the full case studies
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            </>
            )}
          </section>

          {/* Same OPEN_SOURCE_REPOS as /research#open-source — one source in
              site-data.ts rendered in two contexts, rather than two lists that
              would eventually disagree. */}
          <section className="mb-section-gap-loose scroll-mt-32" id="open-source">
            <SectionHeading
              eyebrow="02 / Public code"
              lead="Published under an open licence and free to fork."
              title="Open Source"
            />

            {repos.length === 0 ? (
              <EmptyState
                action={{ label: "See our GitHub", href: "/contact" }}
                body="Repositories are listed here once they are actually published under an open licence."
                title="Nothing published yet"
              />
            ) : (
            <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
              {repos.map((repo) => (
                <a
                  className="brutalist-border interactive-card group flex h-full flex-col bg-paper-white p-8"
                  href={repo.href}
                  key={repo.name}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <CodeIcon aria-hidden className="mb-6 size-8 text-primary" />
                  <h3 className="mb-3 font-code text-headline-md text-ink-black">
                    {repo.name}
                  </h3>
                  <p className="mb-6 grow text-body-md text-on-surface-variant">
                    {repo.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-outline-variant pt-4">
                    <span className="font-code text-xs uppercase tracking-wider text-outline">
                      {repo.language}
                    </span>
                    <span className="flex items-center gap-1 font-display text-sm text-primary group-hover:underline">
                      View repo
                      <ExternalLinkIcon className="size-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
            )}
          </section>

          <section className="scroll-mt-32" id="portfolio">
          <SectionHeading
            eyebrow="03 / Everything"
            lead="Research tools, incubator startups and internal builds — the full gallery."
            title="Portfolio"
          />

          <ProjectGallery filters={FILTERS} projects={PROJECTS} />
          </section>
          </div>
          </div>
        </FadeIn>
      </main>

      <SiteFooter />
    </>
  );
}
