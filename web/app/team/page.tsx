import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { RocketIcon } from "../components/icons";

export const metadata: Metadata = {
  title: "Team & Mentors — Inovex",
  description:
    "The minds behind Inovex: researchers, mentors, and community builders driving the hub forward.",
};

const PEOPLE = [
  {
    name: "Dr. Elena Rostova",
    role: "Research Lead",
    body: "Quantum Computing & Cryptography Specialist.",
    tags: ["#quantum", "#crypto"],
    image: "/team-1.jpg",
  },
  {
    name: "Marcus Vance",
    role: "Tech Mentor",
    body: "Former CTO, advising on scalable AI architectures.",
    tags: ["#ai-scaling", "#sys-arch"],
    image: "/team-2.jpg",
  },
  {
    name: "Julian Kim",
    role: "Core Dev",
    body: "Full-stack engineer building community tools.",
    tags: ["#react", "#node"],
    image: "/team-3.jpg",
  },
  {
    name: "Sarah Jenkins",
    role: "Industry Mentor",
    body: "Data Ethics and Machine Learning fairness advocate.",
    tags: ["#ml-ethics", "#data"],
    image: "/team-4.jpg",
  },
];

export default function TeamPage() {
  return (
    <>
      <SiteHeader active="Community" />

      <main className="grid-pattern grow">
        <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
          <header className="mb-12 border-b-2 border-ink-black pb-4">
            <h1 className="mb-4 font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">
              Meet the Innovators
            </h1>
            <p className="max-w-3xl text-body-lg text-on-surface-variant">
              The minds behind Inovex. A network of dedicated researchers,
              seasoned mentors, and passionate community builders.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
            {PEOPLE.map((person) => (
              <article
                className="brutalist-border brutalist-shadow group flex flex-col bg-paper-white"
                key={person.name}
              >
                <div className="relative aspect-square overflow-hidden border-b-2 border-ink-black">
                  <Image
                    alt={`Portrait of ${person.name}.`}
                    className="size-full object-cover grayscale transition-all duration-300 group-hover:grayscale-0"
                    height={512}
                    src={person.image}
                    width={412}
                  />
                </div>
                <div className="flex grow flex-col p-6">
                  <span className="mb-3 self-start bg-primary-fixed px-2 py-1 font-code text-xs text-on-primary-fixed">
                    {person.role}
                  </span>
                  <h2 className="mb-2 font-display text-headline-md text-ink-black">
                    {person.name}
                  </h2>
                  <p className="mb-4 grow text-body-md text-on-surface-variant">
                    {person.body}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {person.tags.map((tag) => (
                      <span
                        className="bg-surface-container px-2 py-1 font-code text-xs text-on-surface"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="brutalist-border brutalist-shadow mt-gutter flex flex-col items-start justify-between gap-6 bg-ink-black p-8 text-paper-white md:flex-row md:items-center">
            <div>
              <h2 className="mb-2 font-display text-headline-md">
                Become a Mentor
              </h2>
              <p className="text-body-md text-surface-variant">
                Share your expertise with the next generation of researchers.
              </p>
            </div>
            <Link
              className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-outline-variant bg-primary px-6 py-3 font-display text-button text-paper-white transition-colors hover:bg-surface-tint"
              href="/community"
            >
              Apply <RocketIcon className="size-4" />
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
