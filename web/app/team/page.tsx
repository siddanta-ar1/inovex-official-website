import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { RocketIcon } from "../components/icons";
import { PageHeader } from "../components/page-header";
import { initials } from "../lib/site-data";

import { ogImage } from "../lib/og-image";

export const metadata: Metadata = {
  title: "Team & Mentors — Inovex",
  description:
    "The minds behind Inovex: researchers, mentors, and community builders driving the hub forward.",
  openGraph: { images: [ogImage("Team & Mentors", "People")], title: "Team & Mentors — Inovex", description: "The minds behind Inovex: researchers, mentors, and community builders driving the hub forward." },
};

/*
 * `image: null` renders an initials monogram instead. Two members previously
 * reused a colleague's portrait file, which showed the wrong person's face
 * next to their name.
 *
 * Alok is null on purpose: the file supplied for him was a generic grey
 * silhouette avatar rather than a photograph of him. The branded monogram is
 * both more honest and better looking than stock filler, so it stands until a
 * real portrait exists.
 */
const PEOPLE: {
  name: string;
  role: string;
  body: string;
  tags: string[];
  image: string | null;
}[] = [
  {
    name: "Aashutosh Devkota",
    role: "Founder & CEO",
    body: "Leading the vision and strategy for Inovex Innovation Hub.",
    tags: ["#vision", "#leadership"],
    image: "/team-aashutosh.jpg",
  },
  {
    name: "Siddanta Sodari",
    role: "Innovation Manager",
    body: "Core contributor and early stage architect.",
    tags: ["#core", "#architecture"],
    image: "/team-siddanta.jpg",
  },
  {
    name: "Dipesh Timilsina",
    role: "Execution Manager",
    body: "Driving the engineering and development ecosystem.",
    tags: ["#engineering", "#dev"],
    image: "/team-dipesh.jpg",
  },
  {
    name: "Bibhid Dawadi",
    role: "Outreach Manager",
    body: "Managing operations and community growth.",
    tags: ["#operations", "#community"],
    image: "/team-bibhid.jpg",
  },
  {
    name: "Alok Shrestha",
    role: "Tech Manager",
    body: "Spearheading tech initiatives and mentorship.",
    tags: ["#mentorship", "#tech"],
    image: null,
  },
  {
    name: "Neerajan Subedi",
    role: "Project Manager",
    body: "Building scalable infrastructure and systems.",
    tags: ["#infrastructure", "#systems"],
    image: "/team-neerajan.jpg",
  },
];

export default function TeamPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grow">
        <PageHeader
          eyebrow="#THE_TEAM"
          lead="The minds behind Inovex. A network of dedicated researchers, seasoned mentors, and passionate community builders."
          title="Meet the Innovators"
          tone="ink"
        />

        <div className="grid-pattern">
        <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
          <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
            {PEOPLE.map((person) => (
              <article
                className="brutalist-border interactive-card group flex flex-col bg-paper-white"
                key={person.name}
              >
                <div className="relative aspect-square overflow-hidden border-b-2 border-ink-black">
                  {person.image ? (
                    <Image
                      alt={`Portrait of ${person.name}.`}
                      className="size-full object-cover colorful-image"
                      height={512}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      src={person.image}
                      width={512}
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="flex size-full items-center justify-center bg-ink-black font-display text-[64px] font-bold text-paper-white"
                    >
                      {initials(person.name)}
                    </div>
                  )}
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

          {/* The page's single call to action, and the only element on it at
              hero tier — it should not weigh the same as a bio card. */}
          <div className="card-hero mt-section-gap-tight flex flex-col items-start justify-between gap-6 bg-surface-warm-deep p-8 md:p-12 text-on-dark md:flex-row md:items-center">
            <div>
              <h2 className="mb-2 font-display text-headline-md">
                Become a Mentor
              </h2>
              <p className="text-body-md text-on-dark-variant">
                Share your expertise with the next generation of researchers.
              </p>
            </div>
            <Link
              className="flex shrink-0 w-full md:w-auto justify-center md:inline-flex items-center gap-2 rounded-sm border border-outline-variant bg-primary px-6 py-3 font-display text-button text-paper-white transition-colors hover:bg-surface-tint"
              href="/community"
            >
              Apply <RocketIcon className="size-4" />
            </Link>
          </div>
        </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
