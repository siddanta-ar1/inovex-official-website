import type { Metadata } from "next";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { ClockIcon } from "../components/icons";
import { FadeIn } from "../components/fade-in";
import { EVENTS, eventDateParts, initials } from "../lib/site-data";

export const metadata: Metadata = {
  title: "Events & Sessions — Inovex",
  description:
    "Upcoming workshops, townhalls, and showcase events from the Inovex community.",
  openGraph: { title: "Events & Sessions — Inovex", description: "Upcoming workshops, townhalls, and showcase events from the Inovex community." },
};

export default function EventsPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="grid-pattern grow">
        <FadeIn delay={0.1}>
          <div className="mx-auto w-full max-w-7xl px-margin-mobile py-section-gap md:px-margin-desktop">
          <header className="mb-12">
            <h1 className="mb-4 font-display text-headline-lg-mobile md:text-display text-ink-black">
              Events &amp; Sessions
            </h1>
            <p className="max-w-3xl text-body-lg text-on-surface-variant">
              Upcoming workshops, townhalls, and showcase events. Join the
              conversation and build the future with us.
            </p>
          </header>

          <div className="flex flex-col gap-gutter">
            {EVENTS.map((event) => {
              const date = eventDateParts(event.date);
              return (
              <article
                className="brutalist-border relative bg-paper-white p-8 md:p-12"
                key={event.date}
              >
                <p
                  className={`brutalist-border absolute -left-0.5 -top-0.5 px-4 py-1 font-code text-label-code ${event.tagClass}`}
                >
                  {event.tag}
                </p>

                <div className="mt-6 flex flex-col gap-8 md:flex-row">
                  <time
                    className="brutalist-border flex size-32 shrink-0 flex-col items-center justify-center bg-surface-container-low p-6"
                    dateTime={date.iso}
                  >
                    <span className="font-display text-[48px] font-bold leading-none text-ink-black">
                      {date.day}
                    </span>
                    <span className="mt-1 font-code text-label-code font-bold uppercase text-on-surface-variant">
                      {date.month}
                    </span>
                  </time>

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
                        <span
                          aria-hidden
                          className="brutalist-border flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-black font-display text-xs font-bold text-paper-white"
                        >
                          {initials(speaker.name)}
                        </span>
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
              );
            })}
          </div>
          </div>
        </FadeIn>
      </main>

      <SiteFooter />
    </>
  );
}
