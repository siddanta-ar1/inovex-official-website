import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import {
  ExternalLinkIcon,
  GroupsIcon,
  ScienceIcon,
  TerminalIcon,
} from "../../components/icons";
import { FadeIn } from "../../components/fade-in";

export const metadata: Metadata = {
  title: "NeuralNet Topology Visualizer — Inovex",
  description:
    "Interactive WebGL visualization tool for mapping neural network architectures and sparse activation pathways in real time.",
  openGraph: { title: "NeuralNet Topology Visualizer — Inovex", description: "Interactive WebGL visualization tool for mapping neural network architectures and sparse activation pathways in real time." },
};

const STATS = [
  { label: "Contributors", value: "14" },
  { label: "Last Sync", value: "2h ago" },
  { label: "License", value: "MIT" },
  { label: "Version", value: "v2.1.4" },
];

const TECHNOLOGIES = [
  "#webgl",
  "#pytorch",
  "#python",
  "#visualization",
  "#threejs",
];

const TEAM = [
  { name: "Alex Chen", role: "Lead Researcher" },
  { name: "Sarah Jenkins", role: "Graphics Engineer" },
];

const PUBLICATIONS = [
  {
    title: "“Visualizing Sparse Activations in ResNet Architectures”",
    venue: "IEEE Vis 2023",
  },
  {
    title: "“Real-time Force-Directed Graph Layouts on GPUs”",
    venue: "SIGGRAPH Asia",
  },
];

const SNIPPET = `import naviz
from naviz.renderers import WebGLRenderer

# Initialize the topology mapper
mapper = naviz.TopologyMapper(
    model_path="./models/resnet50.pt",
    activation_threshold=0.15
)

# Configure the renderer
renderer = WebGLRenderer(
    theme="high_contrast",
    interactive=True,
    port=8080
)

# Start visualization server
mapper.attach(renderer)
renderer.start()`;

export default function NeuralNetProjectPage() {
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
                research
              </Link>
              {" / "}
              <span className="text-ink-black">neural-viz</span>
            </p>
          </nav>

          <header className="mb-12 border-b border-card-border pb-8">
            <div className="mb-4 flex flex-wrap items-center gap-4">
              <h1 className="font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">
                NeuralNet Topology Visualizer
              </h1>
              <span className="bg-accent-electric px-2 py-1 font-code text-xs uppercase tracking-wider text-on-primary">
                Active
              </span>
            </div>
            <p className="max-w-3xl text-body-lg text-on-surface-variant">
              Interactive WebGL-based visualization tool for mapping complex
              neural network architectures in real-time, focusing on sparse
              activation pathways.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {STATS.map((stat) => (
                <div
                  className="brutalist-border bg-paper-white p-4"
                  key={stat.label}
                >
                  <dt className="font-code text-xs text-outline">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-headline-md text-ink-black">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </header>

          <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
            <div className="space-y-gutter lg:col-span-2">
              <section className="brutalist-border bg-paper-white p-8">
                <h2 className="mb-4 flex items-center gap-2 font-display text-headline-md text-ink-black">
                  <ScienceIcon className="size-6 text-primary" /> Abstract
                </h2>
                <p className="text-body-md text-on-surface-variant">
                  Understanding the internal state of deep neural networks
                  remains a significant challenge in AI interpretability. The
                  NeuralNet Topology Visualizer provides a novel approach by
                  rendering network architectures as dynamic, interactive 3D
                  graphs using WebGL. Unlike static layer diagrams, our tool
                  visualizes real-time activation data, allowing researchers to
                  trace decision pathways and identify sparse activations across
                  complex topologies.
                </p>
              </section>

              <section className="brutalist-border overflow-hidden bg-ink-black">
                <div className="flex items-center gap-2 border-b border-outline px-4 py-2">
                  <TerminalIcon className="size-4 text-primary-fixed-dim" />
                  <span className="font-code text-xs text-surface-variant">
                    init.py
                  </span>
                </div>
                <pre className="overflow-x-auto p-6">
                  <code className="font-code text-xs leading-relaxed text-paper-white">
                    {SNIPPET}
                  </code>
                </pre>
              </section>

              <section className="brutalist-border bg-paper-white p-8">
                <h2 className="mb-4 font-display text-headline-md text-ink-black">
                  Methodology
                </h2>
                <p className="text-body-md text-on-surface-variant">
                  The architecture relies on a bipartite system: a lightweight
                  Python agent that hooks into PyTorch/TensorFlow execution
                  graphs to capture activation tensors, and a high-performance
                  Node.js backend that serializes this data for the WebGL
                  frontend.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Image
                    alt="Visualization of a neural network topology graph."
                    className="brutalist-border w-full object-cover colorful-image"
                    height={1600}
                    sizes="(min-width: 640px) 33vw, 100vw"
                    src="/neuralnet-detail-a.jpg"
                    width={1600}
                  />
                  <Image
                    alt="Detail view of sparse activation pathways."
                    className="brutalist-border w-full object-cover colorful-image"
                    height={894}
                    sizes="(min-width: 640px) 33vw, 100vw"
                    src="/neuralnet-detail-b.jpg"
                    width={1600}
                  />
                </div>
              </section>
            </div>

            <aside className="space-y-gutter">
              <section className="brutalist-border bg-paper-white p-6">
                <h2 className="mb-4 font-display text-headline-md text-ink-black">
                  Technologies
                </h2>
                <div className="flex flex-wrap gap-2">
                  {TECHNOLOGIES.map((tech) => (
                    <span
                      className="bg-surface-container px-2 py-1 font-code text-xs text-on-surface"
                      key={tech}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              <section className="brutalist-border bg-paper-white p-6">
                <h2 className="mb-4 flex items-center gap-2 font-display text-headline-md text-ink-black">
                  <GroupsIcon className="size-5 text-primary" /> Core Team
                </h2>
                <ul className="space-y-3">
                  {TEAM.map((member) => (
                    <li key={member.name}>
                      <p className="font-display text-button text-ink-black">
                        {member.name}
                      </p>
                      <p className="font-code text-xs text-outline">
                        {member.role}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="brutalist-border bg-paper-white p-6">
                <h2 className="mb-4 font-display text-headline-md text-ink-black">
                  Related Publications
                </h2>
                <ul className="space-y-4">
                  {PUBLICATIONS.map((pub) => (
                    <li key={pub.title}>
                      <p className="text-body-md italic text-on-surface-variant">
                        {pub.title}
                      </p>
                      <p className="mt-1 font-code text-xs text-outline">
                        {pub.venue}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Was href="#repository" — no such element, so it jumped to the
                * top of the page. Inert until the real repo URL is wired in. */}
              <a href="https://github.com/inovex-ar1" rel="noopener noreferrer" target="_blank"
                className="brutalist-border brutalist-shadow flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 font-display text-button text-on-primary"
              >
                Repository <ExternalLinkIcon className="size-4" />
              </a>
            </aside>
          </div>
          </div>
        </FadeIn>
      </main>

      <SiteFooter />
    </>
  );
}
