"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { EditIcon, GroupsIcon, TrashIcon } from "../../../components/icons";
import { TEAM, initials } from "../../../lib/site-data";
import {
  AdminIconAction,
  Badge,
  FilterChips,
  Panel,
  PanelEmpty,
  RowActions,
  SearchField,
  TableFooter,
  Toolbar,
} from "../ui";

/*
 * The roster, as cards rather than rows.
 *
 * A table would reduce each person to a line of text, and the thing most often
 * wrong with this collection is the portrait — two members once shared a
 * colleague's photo file, which put the wrong face beside a name on the public
 * site. Showing the image at a size where that is obvious is the panel's job.
 *
 * "Monogram" is a first-class filter for the same reason: a member without a
 * portrait renders as initials on /team, and that is a content gap someone
 * should be able to find deliberately rather than by scrolling.
 */

type PortraitFilter = "all" | "portrait" | "monogram";

export function TeamGrid() {
  const [query, setQuery] = useState("");
  const [portrait, setPortrait] = useState<PortraitFilter>("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return TEAM.filter((person) => {
      if (portrait === "portrait" && person.image === null) return false;
      if (portrait === "monogram" && person.image !== null) return false;
      if (!needle) return true;

      return [person.name, person.role, person.body, ...person.tags].some(
        (field) => field.toLowerCase().includes(needle),
      );
    });
  }, [query, portrait]);

  const chips = useMemo(
    () => [
      { id: "all" as const, label: "All", count: TEAM.length },
      {
        id: "portrait" as const,
        label: "With portrait",
        count: TEAM.filter((person) => person.image !== null).length,
      },
      {
        id: "monogram" as const,
        label: "Monogram",
        count: TEAM.filter((person) => person.image === null).length,
      },
    ],
    [],
  );

  return (
    <>
      <Toolbar>
        <SearchField
          label="Search the team"
          onChange={setQuery}
          placeholder="Search name, role or tag…"
          resultCount={filtered.length}
          value={query}
        />
        <FilterChips
          label="Filter by portrait"
          onChange={setPortrait}
          options={chips}
          value={portrait}
        />
      </Toolbar>

      <Panel flush>
        {filtered.length === 0 ? (
          <PanelEmpty
            body="Nobody on the roster matches that search. Clear the filters to see the whole team."
            icon={GroupsIcon}
            title="No matching members"
          />
        ) : (
          <>
            <ul className="grid grid-cols-1 gap-gutter p-6 sm:grid-cols-2 xl:grid-cols-3 md:px-8">
              {filtered.map((person) => (
                <li
                  key={person.name}
                  className="flex flex-col gap-4 rounded-lg border border-card-border bg-surface-container-lowest p-5 transition-colors hover:border-card-border-strong"
                >
                  <div className="flex items-start gap-4">
                    {person.image ? (
                      <Image
                        alt={`Portrait of ${person.name}`}
                        className="size-16 shrink-0 rounded-full object-cover"
                        height={128}
                        src={person.image}
                        width={128}
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary-fixed font-display text-headline-sm text-on-primary-fixed"
                      >
                        {initials(person.name)}
                      </span>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-display text-headline-sm text-ink-black">
                        {person.name}
                      </h3>
                      <p className="font-code text-xs text-outline">
                        {person.role}
                      </p>
                    </div>
                  </div>

                  <p className="grow text-body-md text-on-surface-variant">
                    {person.body}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {person.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                    {person.image === null ? (
                      <Badge dot tone="warm">
                        No portrait
                      </Badge>
                    ) : null}
                  </div>

                  <div className="border-t border-card-border pt-3">
                    <RowActions>
                      <AdminIconAction
                        actionText={`Edit the profile for ${person.name}? It is published on the public team page.`}
                        label={`Edit ${person.name}`}
                        title="Edit member"
                      >
                        <EditIcon className="size-5" />
                      </AdminIconAction>
                      <AdminIconAction
                        actionText={`Remove ${person.name} from the public team page?`}
                        label={`Remove ${person.name}`}
                        title="Remove member"
                        variant="danger"
                      >
                        <TrashIcon className="size-5" />
                      </AdminIconAction>
                    </RowActions>
                  </div>
                </li>
              ))}
            </ul>

            <TableFooter
              summary={`${filtered.length} of ${TEAM.length} ${
                TEAM.length === 1 ? "member" : "members"
              }`}
            />
          </>
        )}
      </Panel>
    </>
  );
}
