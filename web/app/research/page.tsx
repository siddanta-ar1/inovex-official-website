import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { MailtoForm } from "../components/mailto-form";
import { PageHeader } from "../components/page-header";
import { SectionHeading } from "../components/section-heading";
import { EmptyState } from "../components/empty-state";
import {
  CASE_STUDIES,
  OPEN_SOURCE_REPOS,
  enquiryMailto,
  onlyVerified,
} from "../lib/site-data";

/* Unverified records are withheld rather than shown — see site-data.ts. */
const repos = onlyVerified(OPEN_SOURCE_REPOS);
const caseStudies = onlyVerified(CASE_STUDIES);
import {
  AnalyticsIcon,
  ArrowRightIcon,
  BiotechIcon,
  CalendarIcon,
  CodeIcon,
  DownloadIcon,
  ExternalLinkIcon,
  RocketIcon,
  ScienceIcon,
  SendIcon,
} from "../components/icons";

import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "Research & Startup Hub — Inovex",
  description:
    "Whitepapers, technical research, and the startups incubated within the Inovex ecosystem — bridging academic theory and market-ready innovation.",
  openGraph: { images: [ogImage("Research & Startup Hub", "R&D Lab")], title: "Research & Startup Hub — Inovex", description: "Whitepapers, technical research, and the startups incubated within the Inovex ecosystem — bridging academic theory and market-ready innovation." },
};

const PAPERS = [
  {
    tag: "WHITEPAPER",
    title: "Decentralized Machine Learning for Edge Devices",
    body: "An exploration into federated learning protocols enabling secure, distributed AI model training across low-power IoT networks.",
    meta: "Oct 2023",
    MetaIcon: CalendarIcon,
    cta: "Download",
    CtaIcon: DownloadIcon,
  },
  {
    tag: "PROJECT REPO",
    title: "Quantum-Resistant Cryptography Implementations",
    body: "Open-source libraries analyzing the efficiency of lattice-based cryptographic algorithms on legacy hardware.",
    meta: "Rust",
    MetaIcon: CodeIcon,
    cta: "View Repo",
    CtaIcon: ExternalLinkIcon,
  },
  {
    tag: "CASE STUDY",
    title: "Optimizing Cloud Resource Allocation via Predictive Analytics",
    body: "A study conducted with local startups detailing a 30% reduction in AWS costs using custom predictive scaling models.",
    meta: "Data Eng",
    MetaIcon: AnalyticsIcon,
    cta: "Read More",
    CtaIcon: ArrowRightIcon,
  },
];

const STARTUPS = [
  {
    name: "DataMesh.io",
    status: "Active",
    statusClass: "bg-accent-electric text-on-primary",
    body: "Building unified data infrastructure for enterprise AI deployments. Simplifying the pipeline from data lake to model training.",
    tags: ["#AI", "#Infrastructure"],
    image: "/startup-datamesh.jpg",
    alt: "Abstract network graph representing data flow and connectivity.",
  },
  {
    name: "SecurApp",
    status: "Alumni",
    statusClass: "border border-ink-black bg-surface-variant text-on-surface",
    body: "Automated vulnerability scanning and remediation tools for CI/CD pipelines. Acquired late 2023.",
    tags: ["#CyberSec", "#DevOps"],
    image: "/startup-securapp.jpg",
    alt: "Stylized padlock morphing into digital code blocks.",
  },
];

export default function ResearchPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow">
        <PageHeader
          actions={
            <>
              <a
                className="brutalist-border brutalist-shadow flex sm:inline-flex justify-center items-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary w-full sm:w-auto"
                href="#ai-lab"
              >
                Explore Lab <ScienceIcon className="size-5" />
              </a>
              <a
                className="brutalist-border flex sm:inline-flex justify-center items-center gap-2 rounded-sm bg-transparent px-8 py-4 font-display text-button text-ink-black transition-colors hover:bg-surface-container w-full sm:w-auto"
                href="#incubator"
              >
                View Startups <RocketIcon className="size-5" />
              </a>
            </>
          }
          eyebrow="#R&amp;D_LAB"
          lead="Explore our latest whitepapers, technical research, and the startups incubated within the Inovex ecosystem. We bridge the gap between academic theory and market-ready innovation."
          media={
            <div className="brutalist-border relative hidden h-full min-h-[400px] w-full items-center justify-center overflow-hidden bg-paper-white p-4 lg:flex">
              <Image
                alt="Technical illustration of a laboratory beaker transforming into a circuit board."
                className="absolute inset-0 size-full object-cover opacity-80"
                height={279}
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                src="/research-hero.jpg"
                width={512}
              />
              <BiotechIcon className="z-10 size-16 text-accent-electric" />
            </div>
          }
          title="Where Curiosity Meets Execution."
        />

        <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
        <section className="mb-section-gap-loose scroll-mt-24" id="publications">
          <SectionHeading
            eyebrow="01 / Papers"
            lead="Latest technical publications and ongoing projects."
            title="Publications"
          />
          {/* A "View All" link lived here pointing at #lab — the section it
            * sits inside, so it scrolled to itself. Every paper is already
            * on screen, so there is nothing to link to until an archive
            * route exists. */}

          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {PAPERS.map((paper) => (
              <article
                className="brutalist-border interactive-card flex h-full flex-col bg-paper-white p-8"
                key={paper.title}
              >
                <span className="mb-4 self-start bg-surface-container px-2 py-1 font-code text-label-code text-on-surface">
                  {paper.tag}
                </span>
                <h3 className="mb-4 grow font-display text-headline-md text-ink-black">
                  {paper.title}
                </h3>
                <p className="mb-6 text-body-md text-on-surface-variant">
                  {paper.body}
                </p>
                <div className="flex items-center justify-between border-t border-outline-variant pt-4">
                  <div className="flex items-center gap-2 text-outline">
                    <paper.MetaIcon className="size-4" />
                    <span className="font-code text-xs">{paper.meta}</span>
                  </div>
                  {/* No file or repo is published for these yet, so the CTA
                      asks for a copy rather than pretending to serve one. */}
                  <a
                    className="flex items-center gap-1 font-display text-sm text-primary hover:underline"
                    href={enquiryMailto(`Paper request: ${paper.title}`)}
                  >
                    Request a copy <paper.CtaIcon className="size-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-section-gap-loose scroll-mt-24" id="open-source">
          <SectionHeading
            eyebrow="02 / Public code"
            lead="Anything not client-confidential is published. These are the repositories that came out of the research above."
            title="Open Source"
          />

          {repos.length === 0 ? (
            <EmptyState
              action={{ label: "See our GitHub", href: "/contact" }}
              body="Repositories from the lab are published as they are cleared for release. Nothing is listed here until it is actually public."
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

        <section className="mb-section-gap-loose scroll-mt-24" id="case-studies">
          <SectionHeading
            eyebrow="03 / Applied work"
            lead="Engagements written up in full — the problem as it arrived, what we changed, and what it measurably did."
            title="Case Studies"
          />

          {caseStudies.length === 0 ? (
            <EmptyState
              action={{ label: "Discuss an engagement", href: "/contact" }}
              body="Client work is only written up here once the client has agreed to it being public, so this section stays empty until then."
              title="No published write-ups yet"
            />
          ) : (
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {caseStudies.map((study) => (
              <article
                className="card-quiet flex h-full flex-col rounded-sm bg-paper-white p-8"
                key={study.client}
              >
                <span className="mb-4 self-start bg-surface-container px-2 py-1 font-code text-label-code uppercase text-on-surface">
                  {study.sector}
                </span>
                <h3 className="mb-4 font-display text-headline-md text-ink-black">
                  {study.client}
                </h3>
                <p className="mb-3 text-body-md text-on-surface-variant">
                  <span className="font-code text-xs uppercase tracking-wider text-outline">
                    Challenge —{" "}
                  </span>
                  {study.challenge}
                </p>
                <p className="mb-6 grow text-body-md text-on-surface-variant">
                  <span className="font-code text-xs uppercase tracking-wider text-outline">
                    Outcome —{" "}
                  </span>
                  {study.outcome}
                </p>
                <p className="border-t border-outline-variant pt-4 font-display text-button text-primary">
                  {study.metric}
                </p>
              </article>
            ))}
          </div>
          )}
        </section>

        {/* AI Lab — the standing research group the publications come out of.
            Previously the whole page was labelled "Research Lab"; the nav now
            treats the lab as one branch alongside publications and case work. */}
        <section className="mb-section-gap-loose scroll-mt-24" id="ai-lab">
          <SectionHeading
            eyebrow="04 / The lab"
            lead="Our standing research group. Students work alongside mentors on problems that do not have a known answer yet."
            title="AI Lab"
          />

          <div className="brutalist-border grid grid-cols-1 gap-gutter bg-paper-white p-8 md:grid-cols-3 md:p-12">
            {[
              {
                Icon: ScienceIcon,
                title: "Federated & edge learning",
                body: "Training useful models on devices that cannot ship their data anywhere.",
              },
              {
                Icon: BiotechIcon,
                title: "Post-quantum cryptography",
                body: "Benchmarking lattice-based schemes on the hardware organisations actually run.",
              },
              {
                Icon: AnalyticsIcon,
                title: "Applied optimisation",
                body: "Predictive scaling and resource allocation, measured against real infrastructure bills.",
              },
            ].map((area) => (
              <div className="space-y-4" key={area.title}>
                <area.Icon aria-hidden className="size-10 text-primary" />
                <h3 className="font-display text-headline-md text-ink-black">
                  {area.title}
                </h3>
                <p className="text-body-md text-on-surface-variant">{area.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-section-gap-loose scroll-mt-24" id="incubator">
          <SectionHeading
            eyebrow="05 / Portfolio"
            lead="Portfolio companies building the next generation of tech."
            title="Startup Incubator"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {STARTUPS.map((startup) => (
              <div
                className="brutalist-border interactive-card group flex flex-col overflow-hidden bg-paper-white md:flex-row"
                key={startup.name}
              >
                <div className="relative min-h-[200px] border-b border-ink-black md:w-2/5 md:border-b-0 md:border-r">
                  <Image
                    alt={startup.alt}
                    className="absolute inset-0 size-full object-cover colorful-image"
                    height={279}
                    sizes="(min-width: 768px) 20vw, 100vw"
                    src={startup.image}
                    width={512}
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:w-3/5">
                  <div>
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl text-ink-black">
                        {startup.name}
                      </h3>
                      <span
                        className={`px-2 py-0.5 font-code text-[10px] uppercase tracking-wider ${startup.statusClass}`}
                      >
                        {startup.status}
                      </span>
                    </div>
                    <p className="mb-4 text-sm text-on-surface-variant">
                      {startup.body}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {startup.tags.map((tag) => (
                      <span
                        className="bg-surface-container px-2 py-1 font-code text-xs"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 items-start gap-16 md:grid-cols-2">
          <div className="card-hero relative bg-surface-warm p-8 md:p-10">
            <p className="brutalist-border absolute -left-4 -top-4 bg-accent-electric px-3 py-1 font-code text-label-code text-on-primary">
              MENTOR SPOTLIGHT
            </p>
            <div className="mb-6 mt-4 flex items-center gap-6">
              <div className="brutalist-border size-24 shrink-0 overflow-hidden rounded-full bg-surface-variant">
                <Image
                  alt="Portrait of Dr. Elena Rostova."
                  className="size-full object-cover"
                  height={256}
                  sizes="96px"
                  src="/mentor-rostova-sq.jpg"
                  width={256}
                />
              </div>
              <div>
                <h3 className="font-display text-xl text-ink-black">
                  Dr. Elena Rostova
                </h3>
                <p className="font-code text-sm text-accent-electric">
                  Ex-VP Engineering, TechNova
                </p>
              </div>
            </div>
            <blockquote className="mb-4 border-l-4 border-ink-black pl-4 text-body-md italic text-on-surface-variant">
              &ldquo;The raw technical talent within the Inovex community is
              astounding. My role isn&rsquo;t to teach them how to code, but to
              help them structure their brilliant ideas into scalable, viable
              businesses.&rdquo;
            </blockquote>
            <div className="flex flex-wrap gap-2">
              {["System Architecture", "Fundraising"].map((tag) => (
                <span
                  className="rounded-sm border border-outline px-2 py-1 font-code text-xs"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="card-quiet bg-surface-container-low p-8">
            <h3 className="mb-2 font-display text-headline-md text-ink-black">
              Apply to Incubator
            </h3>
            <p className="mb-8 text-sm text-on-surface-variant">
              We accept rolling applications for early-stage tech ventures.
            </p>
            {/* Composes a mailto from the fields — see mailto-form.tsx. */}
            <MailtoForm className="space-y-6" subject="Incubator application">
              <div>
                <label
                  className="mb-1 block font-code text-sm"
                  htmlFor="startup-name"
                >
                  Startup / Project Name
                </label>
                <input
                  className="input-line w-full py-2"
                  id="startup-name"
                  name="startup-name"
                  required
                  placeholder="e.g. NextGen Compute"
                  type="text"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-1 block font-code text-sm"
                    htmlFor="founder-name"
                  >
                    Founder Name
                  </label>
                  <input
                    className="input-line w-full py-2"
                    id="founder-name"
                    name="founder-name"
                    required
                    placeholder="Jane Doe"
                    type="text"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-code text-sm" htmlFor="email">
                    Email
                  </label>
                  <input
                    className="input-line w-full py-2"
                    id="email"
                    name="email"
                    required
                    placeholder="hello@example.com"
                    type="email"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-code text-sm" htmlFor="pitch">
                  One-Sentence Pitch
                </label>
                <textarea
                  className="input-line w-full resize-none py-2"
                  id="pitch"
                  name="pitch"
                  placeholder="What are you building?"
                  required
                  rows={2}
                />
              </div>
              <button
                className="brutalist-border brutalist-shadow mt-4 flex w-full items-center justify-center gap-2 bg-ink-black py-4 font-display text-button text-paper-white transition-colors hover:bg-on-background"
                type="submit"
              >
                Submit Application <SendIcon className="size-4" />
              </button>
            </MailtoForm>
          </div>
        </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
