"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { enquiryMailto } from "../lib/site-data";

/*
 * The filter beside this gallery used to be four radio buttons with nothing
 * behind them: selecting "Open Source" left all the projects on screen. Filtering
 * is the whole point of a filter, so it now actually filters — which needs
 * client state, hence this component rather than doing it in the page.
 *
 * The category lives on the data rather than being inferred from the display
 * tag, so renaming a badge cannot quietly break which bucket a project sits in.
 */

export type GalleryProject = {
  category: string;
  tag: string;
  tagClass: string;
  title: string;
  body: string;
  tags: string[];
  image: string;
  cta: string;
  ctaClass: string;
  /** Null when no destination exists yet — the CTA becomes an enquiry. */
  href: string | null;
};

export type GalleryFilter = { id: string; label: string };

export function ProjectGallery({
  projects,
  filters,
}: {
  projects: GalleryProject[];
  filters: GalleryFilter[];
}) {
  const [active, setActive] = useState("all");
  /* Radios in a group need a shared name that is unique on the page. */
  const groupName = useId();

  const shown =
    active === "all"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <div className="flex flex-col gap-gutter md:flex-row">
      <aside className="shrink-0 md:w-64">
        {/* Supporting control surface, not content — quiet tier keeps it
            from competing with the project cards it filters. */}
        <div className="card-quiet bg-paper-white p-6">
          <h2 className="mb-4 font-display text-headline-md text-ink-black">
            Filter Projects
          </h2>
          <div className="space-y-3">
            {filters.map((filter) => {
              const count =
                filter.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === filter.id).length;

              return (
                <label
                  className="flex cursor-pointer items-center gap-3"
                  key={filter.id}
                >
                  <input
                    checked={active === filter.id}
                    className="size-4 accent-primary"
                    name={groupName}
                    onChange={() => setActive(filter.id)}
                    type="radio"
                    value={filter.id}
                  />
                  <span className="text-body-md text-on-surface-variant">
                    {filter.label}
                  </span>
                  {/* Showing the count stops a filter that leads to an empty
                      list from looking like it failed. */}
                  <span className="ml-auto font-code text-xs text-outline">
                    {count}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </aside>

      <div className="grow">
        {shown.length === 0 ? (
          <div className="brutalist-border bg-paper-white p-8 md:p-12">
            <h3 className="mb-2 font-display text-headline-md text-ink-black">
              Nothing here yet
            </h3>
            <p className="text-body-md text-on-surface-variant">
              No projects in this category have been published. Try another
              filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
            {shown.map((project) => (
              <article
                className="brutalist-border interactive-card group flex flex-col bg-paper-white"
                key={project.title}
              >
                <div className="relative aspect-video overflow-hidden border-b border-card-border">
                  <Image
                    alt={`Preview of ${project.title}.`}
                    className="size-full object-cover colorful-image transition-transform duration-500 group-hover:scale-105"
                    height={1308}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    src={project.image}
                    width={2400}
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
                    /* No destination exists for this one yet. It used to be a
                       dead button element; an enquiry at least goes somewhere. */
                    <a
                      className={`block w-full rounded-sm px-6 py-3 text-center font-display text-button transition-colors ${project.ctaClass}`}
                      href={enquiryMailto(`Project enquiry: ${project.title}`)}
                    >
                      Ask about this project
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
