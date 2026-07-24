import type { Metadata } from "next";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import {
  ArrowRightIcon,
  CodeIcon,
  PsychologyIcon,
  ShieldIcon,
} from "../components/icons";
import { FadeIn } from "../components/fade-in";

export const metadata: Metadata = {
  title: "Start Learning — Inovex",
  description:
    "Structured career tracks from foundations to professional placement: software engineering, cybersecurity, and machine learning.",
  openGraph: { title: "Start Learning — Inovex", description: "Structured career tracks from foundations to professional placement: software engineering, cybersecurity, and machine learning." },
};

const TRACKS = [
  {
    code: "TRK-01",
    Icon: CodeIcon,
    title: "Software Engineering",
    body: "Master modern software architecture, robust systems, and scalable development practices.",
    steps: [
      {
        title: "Foundations",
        body: "Data structures, algorithms, and core language proficiency (Python/Go).",
      },
      {
        title: "Advanced Systems",
        body: "Distributed systems, microservices, and high-performance computing labs.",
      },
      {
        title: "Project Build",
        body: "End-to-end capstone project with industry mentorship.",
      },
    ],
    cta: "Start Track",
    featured: false,
  },
  {
    code: "TRK-02",
    Icon: ShieldIcon,
    title: "Cybersecurity",
    body: "Defend critical infrastructure, understand threat vectors, and master cryptography.",
    steps: [
      {
        title: "Network Basics",
        body: "Protocols, packet analysis, and system administration fundamentals.",
      },
      {
        title: "Offensive/Defensive Labs",
        body: "Penetration testing environments, SOC simulations, and incident response.",
      },
      {
        title: "Red Team Capstone",
        body: "Live CTF engagement and final security audit report.",
      },
    ],
    cta: "Enroll Now",
    featured: true,
  },
  {
    code: "TRK-03",
    Icon: PsychologyIcon,
    title: "AI & Machine Learning",
    body: "Train models, process massive datasets, and deploy intelligent applications.",
    steps: [
      {
        title: "Math & Data",
        body: "Linear algebra, statistics, and data wrangling with Pandas/NumPy.",
      },
      {
        title: "Model Architecture",
        body: "Deep learning frameworks, neural networks, and optimization techniques.",
      },
      {
        title: "Production Deployment",
        body: "Deploying ML models at scale, MLOps, and monitoring.",
      },
    ],
    cta: "Start Track",
    featured: false,
  },
];

export default function CareerPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grid-pattern grow">
        <FadeIn delay={0.1}>
          <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
          <header className="mb-16">
            <p className="brutalist-border mb-6 inline-block bg-ink-black px-3 py-1 font-code text-label-code uppercase tracking-widest text-paper-white">
              #CURRICULUM_MAP
            </p>
            <h1 className="mb-4 max-w-3xl font-display text-headline-lg-mobile text-ink-black md:text-display">
              Start Learning. Build the Future.
            </h1>
            <p className="max-w-2xl text-body-lg text-on-surface-variant">
              Choose your track and follow a structured roadmap from foundations
              to professional placement. Our curriculum is designed for technical
              excellence and real-world application.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
            {TRACKS.map((track) => (
              <article
                className="brutalist-border brutalist-shadow flex flex-col bg-paper-white p-8"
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
                  <track.Icon className="size-6 text-on-surface-variant" />
                </div>

                <h2 className="mb-3 font-display text-headline-md text-ink-black">
                  {track.title}
                </h2>
                <p className="mb-8 text-body-md text-on-surface-variant">
                  {track.body}
                </p>

                <ol className="mb-8 grow space-y-6">
                  {track.steps.map((step, index) => (
                    <li className="flex gap-4" key={step.title}>
                      <span
                        aria-hidden
                        className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-ink-black font-code text-xs text-ink-black"
                      >
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-button text-ink-black">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-on-surface-variant">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <button
                  className={`flex w-full items-center justify-center gap-2 rounded-sm px-6 py-3 font-display text-button transition-colors ${
                    track.featured
                      ? "brutalist-shadow bg-primary text-on-primary"
                      : "brutalist-border bg-transparent text-ink-black hover:bg-surface-container"
                  }`}
                  type="button"
                >
                  {track.cta} <ArrowRightIcon className="size-4" />
                </button>
              </article>
            ))}
          </div>
          </div>
        </FadeIn>
      </main>

      <SiteFooter />
    </>
  );
}
