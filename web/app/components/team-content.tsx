"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RocketIcon } from "./icons";
import { initials } from "../lib/site-data";
import { TABS, TEAM, type TeamCategory } from "../lib/team-data";

export function TeamContent() {
  const [activeTab, setActiveTab] = useState<TeamCategory>("leadership");
  const currentMembers = TEAM[activeTab] ?? [];
  const totalMembers = Object.values(TEAM).reduce(
    (sum, group) => sum + group.length,
    0,
  );

  return (
    <div className="grid-pattern">
      <div className="mx-auto w-full max-w-7xl px-margin-mobile py-4 md:px-margin-desktop">
        {/* Tab switcher */}
        <div className="mb-gutter flex flex-wrap justify-center gap-2 brutalist-border bg-paper-white p-2 md:mx-auto md:w-fit">
          {TABS.map(({ key, label }) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                aria-pressed={isActive}
                className={`rounded-sm px-4 py-2 font-code text-xs uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "bg-ink-black text-paper-white"
                    : "text-on-surface-variant hover:text-ink-black"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Member grid */}
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          {currentMembers.length === 0 ? (
            <p className="col-span-full py-16 text-center font-code text-body-md text-on-surface-variant">
              No one&rsquo;s listed under{" "}
              {TABS.find((t) => t.key === activeTab)?.label} yet.
            </p>
          ) : (
            currentMembers.map((person) => (
              <article
                className="brutalist-border interactive-card group flex flex-col bg-paper-white"
                key={person.name}
              >
                <div className="relative aspect-square overflow-hidden border-b border-card-border">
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
            ))
          )}
        </div>

        {/* Stats */}
        

        {/* The page's single call to action — it should not weigh the
            same as a bio card, so it gets the hero-tier treatment. */}
        <div className="card-hero mt-section-gap-tight flex flex-col items-start justify-between gap-6 bg-surface-warm-deep p-8 text-on-dark md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="mb-2 font-display text-headline-md">
              Become a Mentor
            </h2>
            <p className="text-body-md text-on-dark-variant">
              Share your expertise with the next generation of researchers.
            </p>
          </div>
          <Link
            className="flex w-full shrink-0 items-center justify-center gap-2 rounded-sm border border-outline-variant bg-primary px-6 py-3 font-display text-button text-paper-white transition-colors hover:bg-surface-tint md:inline-flex md:w-auto"
            href="/community"
          >
            Apply <RocketIcon className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="brutalist-border bg-paper-white px-6 py-12 text-center">
      <h3 className="font-display text-headline-md text-ink-black">
        {value}
      </h3>
      <p className="mt-3 font-code text-xs uppercase tracking-[0.2em] text-primary-fixed">
        {label}
      </p>
    </div>
  );
}
