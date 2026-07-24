import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import {
  AnalyticsIcon,
  ExternalLinkIcon,
  RocketIcon,
  TerminalIcon,
} from "../../components/icons";
import { FadeIn } from "../../components/fade-in";

export const metadata: Metadata = {
  title: "DataMesh.io — Inovex Startup Profile",
  description:
    "DataMesh is building decentralized infrastructure so independent researchers can access, process, and collaborate on massive datasets.",
  openGraph: { title: "DataMesh.io — Inovex Startup Profile", description: "DataMesh is building decentralized infrastructure so independent researchers can access, process, and collaborate on massive datasets." },
};

const METRICS = [
  { label: "Active Nodes", value: "1,204", Icon: AnalyticsIcon },
  { label: "Uptime", value: "99.9%", note: "Last 30 days", Icon: RocketIcon },
];

const MILESTONES = [
  {
    tag: "v0.9.4 Beta",
    Icon: TerminalIcon,
    title: "CLI Tooling Released",
    body: "Command-line interface for researchers to query data lakes directly from their local environments with minimal latency.",
  },
  {
    tag: "Seed Round",
    Icon: RocketIcon,
    title: "Secured $1.2M Pre-Seed",
    body: "Led by Inovex Ventures with participation from OpenData Angels to scale infrastructure.",
  },
];

export default function DataMeshProfilePage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grid-pattern grow">
        <FadeIn delay={0.1}>
          <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
          <nav aria-label="Breadcrumb" className="mb-6">
            <p className="font-code text-label-code text-on-surface-variant">
              <Link className="hover:text-primary" href="/">
                inovex
              </Link>
              {" / "}
              <Link className="hover:text-primary" href="/research">
                incubator
              </Link>
              {" / "}
              <span className="text-ink-black">datamesh-io</span>
            </p>
          </nav>

          <section className="mb-gutter grid grid-cols-1 gap-gutter lg:grid-cols-2">
            <div className="flex flex-col justify-center">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <h1 className="font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">
                  DataMesh.io
                </h1>
                <span className="bg-accent-electric px-2 py-1 font-code text-xs uppercase tracking-wider text-white">
                  Active
                </span>
              </div>
              <p className="mb-6 max-w-xl text-body-lg text-on-surface-variant">
                Democratizing massive datasets for grassroots research. DataMesh
                is building a decentralized infrastructure allowing independent
                researchers to access, process, and collaborate on large-scale
                data.
              </p>
              <div className="mb-6 flex flex-wrap gap-2">
                {["#DataScience", "#AI"].map((tag) => (
                  <span
                    className="bg-surface-container px-2 py-1 font-code text-xs text-on-surface"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {/* Was href="#dashboard" — no such element, so it jumped to the
                * top of the page. Inert until the real dashboard URL exists. */}
              <button
                className="brutalist-border brutalist-shadow inline-flex w-fit items-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary"
                type="button"
              >
                Live Dashboard <ExternalLinkIcon className="size-4" />
              </button>
            </div>

            <div className="brutalist-border relative min-h-[280px] overflow-hidden bg-paper-white p-4">
              <Image
                alt="Abstract visualization of a distributed data network."
                className="size-full object-cover colorful-image"
                height={279}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                src="/datamesh-hero.jpg"
                width={512}
              />
            </div>
          </section>

          <section className="mb-gutter">
            <h2 className="mb-8 border-b-2 border-ink-black pb-4 font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">
              MVP Status &amp; Metrics
            </h2>

            <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
              {METRICS.map((metric) => (
                <div
                  className="brutalist-border brutalist-shadow flex items-center justify-between bg-paper-white p-8"
                  key={metric.label}
                >
                  <div>
                    <p className="font-code text-xs uppercase tracking-wider text-outline">
                      {metric.label}
                    </p>
                    <p className="mt-2 font-display text-headline-lg text-ink-black">
                      {metric.value}
                    </p>
                    {metric.note ? (
                      <p className="mt-1 font-code text-xs text-outline">
                        {metric.note}
                      </p>
                    ) : null}
                  </div>
                  <metric.Icon className="size-10 text-primary" />
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-gutter md:grid-cols-2">
            {MILESTONES.map((milestone) => (
              <article
                className="brutalist-border brutalist-shadow bg-paper-white p-8"
                key={milestone.title}
              >
                <div className="mb-4 flex items-center gap-3">
                  <milestone.Icon className="size-5 text-primary" />
                  <span className="bg-ink-black px-2 py-1 font-code text-xs text-paper-white">
                    {milestone.tag}
                  </span>
                </div>
                <h3 className="mb-3 font-display text-headline-md text-ink-black">
                  {milestone.title}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {milestone.body}
                </p>
              </article>
            ))}
          </section>
          </div>
        </FadeIn>
      </main>

      <SiteFooter />
    </>
  );
}
