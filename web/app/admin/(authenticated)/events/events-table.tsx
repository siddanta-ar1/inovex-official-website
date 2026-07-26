"use client";

import { useMemo, useState } from "react";
import { CalendarIcon, EditIcon, TrashIcon } from "../../../components/icons";
import { EVENTS, eventDateParts } from "../../../lib/site-data";
import {
  AdminIconAction,
  Badge,
  CellMeta,
  FilterChips,
  Panel,
  PanelEmpty,
  RowActions,
  SearchField,
  Table,
  TableFooter,
  TableScroll,
  Tbody,
  Td,
  Th,
  Thead,
  Toolbar,
  Tr,
} from "../ui";

/*
 * Events, read straight from EVENTS in site-data.ts — the same array /events
 * and the home page render. Editing a record here is meant to change what
 * visitors see, so listing a separate copy would have been the one thing this
 * panel must not do.
 *
 * Past and upcoming are derived from the date rather than stored, matching how
 * eventDateParts is already used on the public pages.
 */

type TimeFilter = "all" | "upcoming" | "past";

/* Computed once at module scope: the boundary only needs to be the day the
 * page renders, and recomputing it per keystroke inside the filter would let
 * it drift mid-session. */
const TODAY = new Date().toISOString().slice(0, 10);

export function EventsTable() {
  const [query, setQuery] = useState("");
  const [when, setWhen] = useState<TimeFilter>("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return EVENTS.filter((event) => {
      const isUpcoming = event.date >= TODAY;
      if (when === "upcoming" && !isUpcoming) return false;
      if (when === "past" && isUpcoming) return false;
      if (!needle) return true;

      return [
        event.title,
        event.body,
        event.tag,
        event.mode,
        ...event.speakers.map((speaker) => speaker.name),
      ].some((field) => field.toLowerCase().includes(needle));
    });
  }, [query, when]);

  const chips = useMemo(
    () => [
      { id: "all" as const, label: "All", count: EVENTS.length },
      {
        id: "upcoming" as const,
        label: "Upcoming",
        count: EVENTS.filter((event) => event.date >= TODAY).length,
      },
      {
        id: "past" as const,
        label: "Past",
        count: EVENTS.filter((event) => event.date < TODAY).length,
      },
    ],
    [],
  );

  return (
    <>
      <Toolbar>
        <SearchField
          label="Search events"
          onChange={setQuery}
          placeholder="Search title, speaker or tag…"
          resultCount={filtered.length}
          value={query}
        />
        <FilterChips
          label="Filter by date"
          onChange={setWhen}
          options={chips}
          value={when}
        />
      </Toolbar>

      <Panel flush>
        {filtered.length === 0 ? (
          <PanelEmpty
            body="No event matches that search. Clear the filters to see the full schedule."
            icon={CalendarIcon}
            title="No matching events"
          />
        ) : (
          <>
            <TableScroll>
              <Table caption="Published events" minWidth="min-w-[900px]">
                <Thead>
                  <Th>Date</Th>
                  <Th>Event</Th>
                  <Th>Mode</Th>
                  <Th>Speakers</Th>
                  <Th>Status</Th>
                  <Th align="right">Actions</Th>
                </Thead>
                <Tbody>
                  {filtered.map((event) => {
                    const parts = eventDateParts(event.date);
                    const isUpcoming = event.date >= TODAY;

                    return (
                      <Tr key={event.date + event.title} muted={!isUpcoming}>
                        <Td>
                          <span className="flex size-12 shrink-0 flex-col items-center justify-center rounded-md bg-surface-container-high">
                            <span className="font-code text-[10px] font-semibold uppercase text-on-surface-variant">
                              {parts.month}
                            </span>
                            <span className="font-display text-button font-bold leading-none text-ink-black">
                              {parts.day}
                            </span>
                          </span>
                        </Td>

                        <Td header className="max-w-md">
                          {event.title}
                          <CellMeta>
                            {event.tag}
                            {event.time ? ` · ${event.time}` : ""}
                          </CellMeta>
                        </Td>

                        <Td>
                          <Badge tone="info">{event.mode}</Badge>
                        </Td>

                        <Td>
                          {event.speakers.length === 0 ? (
                            <span className="font-code text-xs text-outline">
                              None listed
                            </span>
                          ) : (
                            event.speakers.map((speaker) => (
                              <span key={speaker.name} className="block">
                                {speaker.name}
                                <CellMeta>{speaker.role}</CellMeta>
                              </span>
                            ))
                          )}
                        </Td>

                        <Td>
                          <Badge dot tone={isUpcoming ? "primary" : "muted"}>
                            {isUpcoming ? "Scheduled" : "Past"}
                          </Badge>
                        </Td>

                        <Td align="right">
                          <RowActions>
                            <AdminIconAction
                              actionText={`Edit “${event.title}”? It is published on the public events page.`}
                              label={`Edit ${event.title}`}
                              title="Edit event"
                            >
                              <EditIcon className="size-5" />
                            </AdminIconAction>
                            <AdminIconAction
                              actionText={`Remove “${event.title}” from the public site? Anyone holding the link will get a 404.`}
                              label={`Delete ${event.title}`}
                              title="Delete event"
                              variant="danger"
                            >
                              <TrashIcon className="size-5" />
                            </AdminIconAction>
                          </RowActions>
                        </Td>
                      </Tr>
                    );
                  })}
                </Tbody>
              </Table>
            </TableScroll>

            <TableFooter
              summary={`${filtered.length} of ${EVENTS.length} ${
                EVENTS.length === 1 ? "event" : "events"
              }`}
            />
          </>
        )}
      </Panel>
    </>
  );
}
