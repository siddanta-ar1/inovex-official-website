import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { FadeIn } from "../components/fade-in";
import { PageHeader } from "../components/page-header";

export const metadata: Metadata = {
  title: "Projects — Inovex",
  description:
    "A gallery of research tools, open-source work, and incubator startups built inside the Inovex hub.",
  openGraph: { title: "Projects — Inovex", description: "A gallery of research tools, open-source work, and incubator startups built inside the Inovex hub." },
};

const FILTERS = [
  { id: "all", label: "All Projects", checked: true },
  { id: "research", label: "Research", checked: false },
  { id: "open-source", label: "Open Source", checked: false },
  { id: "startups", label: "Incubator Startups", checked: false },
];

const PROJECTS = [
  {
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
          <div className="flex flex-col gap-gutter md:flex-row">
          <aside className="shrink-0 md:w-64">
            {/* Supporting control surface, not content — quiet tier keeps it
                from competing with the project cards it filters. */}
            <div className="card-quiet bg-paper-white p-6">
              <h2 className="mb-4 font-display text-headline-md text-ink-black">
                Filter Projects
              </h2>
              {/* Presentational only — filtering is not wired up. */}
              <div className="space-y-3">
                {FILTERS.map((filter) => (
                  <label
                    className="flex cursor-pointer items-center gap-3"
                    key={filter.id}
                  >
                    <input
                      className="size-4 accent-primary"
                      defaultChecked={filter.checked}
                      name="project-filter"
                      type="radio"
                    />
                    <span className="text-body-md text-on-surface-variant">
                      {filter.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <div className="grid grow grid-cols-1 gap-gutter lg:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                className="brutalist-border interactive-card group flex flex-col bg-paper-white"
                key={project.title}
              >
                <div className="relative aspect-video overflow-hidden border-b-2 border-ink-black">
                  <Image
                    alt={`Preview of ${project.title}.`}
                    className="size-full object-cover colorful-image transition-transform duration-500 group-hover:scale-105"
                    height={279}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    src={project.image}
                    width={512}
                  />
                  <span
                    className={`absolute left-0 top-0 px-3 py-1 font-code text-xs ${project.tagClass}`}
                  >
                    {project.tag}
                  </span>
                </div>

                <div className="flex grow flex-col p-6">
                  <h3 className="mb-3 font-display text-headline-md text-ink-black">
                    {project.title}
                  </h3>
                  <p className="mb-4 grow text-body-md text-on-surface-variant">
                    {project.body}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        className="bg-surface-container px-2 py-1 font-code text-xs text-on-surface"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.href ? (
                    <Link
                      className={`block rounded-sm px-6 py-3 text-center font-display text-button transition-colors ${project.ctaClass}`}
                      href={project.href}
                    >
                      {project.cta}
                    </Link>
                  ) : (
                    <button
                      className={`block w-full rounded-sm px-6 py-3 text-center font-display text-button transition-colors ${project.ctaClass}`}
                      type="button"
                    >
                      {project.cta}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
          </div>
          </div>
          </div>
        </FadeIn>
      </main>

      <SiteFooter />
    </>
  );
}
