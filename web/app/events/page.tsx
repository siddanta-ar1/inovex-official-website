import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { ClockIcon } from "../components/icons";
import { FadeIn } from "../components/fade-in";

export const metadata: Metadata = {
  title: "Events & Sessions — Inovex",
  description:
    "Upcoming workshops, townhalls, and showcase events from the Inovex community.",
};

type Speaker = { name: string; role: string; image: string };

const EVENTS: {
  tag: string;
  tagClass: string;
  day: string;
  month: string;
  mode: string;
  modeClass: string;
  time?: string;
  title: string;
  body: string;
  speakers: Speaker[];
  cta: string;
}[] = [
  {
    tag: "#workshop",
    tagClass: "bg-primary text-on-primary",
    day: "15",
    month: "OCT",
    mode: "Virtual",
    modeClass: "bg-primary-fixed text-on-primary-fixed",
    time: "14:00 – 16:30 EST",
    title: "Introduction to Quantum Machine Learning Algorithms",
    body: "Dive deep into the intersection of quantum computing and machine learning. We will explore basic variational quantum circuits and their applications in data classification.",
    speakers: [
      {
        name: "Dr. Sarah Jenkins",
        role: "Lead Researcher, Q-Labs",
        image: "/events-hero.jpg",
      },
    ],
    cta: "RSVP Now",
  },
  {
    tag: "#townhall",
    tagClass: "bg-ink-black text-paper-white",
    day: "22",
    month: "OCT",
    mode: "In-person",
    modeClass: "bg-tertiary-fixed text-on-tertiary-fixed",
    title: "Q4 Community Roadmap & Strategy",
    body: "Join the core team as we outline the strategic initiatives for the upcoming quarter. Open floor for community feedback and project proposals.",
    speakers: [],
    cta: "RSVP Now",
  },
  {
    tag: "#showcase",
    tagClass: "bg-accent-electric text-white",
    day: "05",
    month: "NOV",
    mode: "Hybrid",
    modeClass: "bg-secondary-container text-on-secondary-container",
    title: "Fall Innovation Showcase",
    body: "A curated exhibition of the top grassroots projects developed within the hub over the last 6 months. Networking and demo stations available.",
    speakers: [],
    cta: "More Info",
  },
];

export default function EventsPage() {
  return (
    <>
      <SiteHeader active="Community" />

      <main className="grid-pattern grow">
        <FadeIn delay={0.1}>
          <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
          <header className="mb-12">
            <h1 className="mb-4 font-display text-headline-lg-mobile text-ink-black md:text-headline-lg">
              Events &amp; Sessions
            </h1>
            <p className="max-w-3xl text-body-lg text-on-surface-variant">
              Upcoming workshops, townhalls, and showcase events. Join the
              conversation and build the future with us.
            </p>
          </header>

          <div className="flex flex-col gap-gutter">
            {EVENTS.map((event) => (
              <article
                className="brutalist-border relative bg-paper-white p-8 md:p-12"
                key={event.title}
              >
                <p
                  className={`brutalist-border absolute -left-0.5 -top-0.5 px-4 py-1 font-code text-label-code ${event.tagClass}`}
                >
                  {event.tag}
                </p>

                <div className="mt-6 flex flex-col gap-8 md:flex-row">
                  <div className="brutalist-border flex size-32 shrink-0 flex-col items-center justify-center bg-surface-container-low p-6">
                    <span className="font-display text-[48px] font-bold leading-none text-ink-black">
                      {event.day}
                    </span>
                    <span className="mt-1 font-code text-label-code font-bold uppercase text-on-surface-variant">
                      {event.month}
                    </span>
                  </div>

                  <div className="grow">
                    <div className="mb-3 flex flex-wrap items-center gap-4">
                      <span
                        className={`rounded-sm border border-ink-black px-2 py-0.5 font-code text-xs ${event.modeClass}`}
                      >
                        {event.mode}
                      </span>
                      {event.time ? (
                        <span className="flex items-center gap-1 font-code text-label-code text-outline">
                          <ClockIcon className="size-4" />
                          {event.time}
                        </span>
                      ) : null}
                    </div>

                    <h2 className="mb-4 font-display text-headline-md text-on-surface">
                      {event.title}
                    </h2>
                    <p className="mb-6 max-w-2xl text-body-md text-on-surface-variant">
                      {event.body}
                    </p>

                    {event.speakers.map((speaker) => (
                      <div className="flex items-center gap-3" key={speaker.name}>
                        <Image
                          alt=""
                          className="brutalist-border size-10 rounded-full object-cover colorful-image"
                          height={512}
                          src={speaker.image}
                          width={512}
                        />
                        <div>
                          <p className="font-code text-xs font-bold text-ink-black">
                            {speaker.name}
                          </p>
                          <p className="font-code text-[10px] text-outline">
                            {speaker.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex shrink-0 flex-col justify-end">
                    <button
                      className="brutalist-shadow whitespace-nowrap rounded-sm bg-primary px-6 py-3 font-display text-button text-on-primary"
                      type="button"
                    >
                      {event.cta}
                    </button>
                  </div>
                </div>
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
