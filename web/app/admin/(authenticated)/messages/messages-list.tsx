"use client";

import { useMemo, useState } from "react";
import { SendIcon } from "../../../components/icons";
import { MESSAGES, adminDate, type Message } from "../../../lib/admin-data";
import { initials } from "../../../lib/site-data";
import {
  AdminAction,
  Badge,
  FilterChips,
  Panel,
  PanelEmpty,
  SearchField,
  TableFooter,
  Toolbar,
  statusTone,
} from "../ui";

/*
 * Contact-form submissions.
 *
 * A list rather than a table, because the useful part of a message is its body
 * — a row of narrow columns would truncate the one thing an operator reads.
 * Everything else still comes from the kit, so it sits on the same card, uses
 * the same status tones and carries the same toolbar as the tables beside it.
 */

type TopicFilter = Message["topic"] | "all" | "unread";

const TOPICS: Message["topic"][] = [
  "Services",
  "Incubator",
  "Community",
  "Careers",
  "Press",
];

export function MessagesList() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<TopicFilter>("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return MESSAGES.filter((message) => {
      if (topic === "unread" && message.status !== "Unread") return false;
      if (topic !== "all" && topic !== "unread" && message.topic !== topic) {
        return false;
      }
      if (!needle) return true;

      return [
        message.name,
        message.email,
        message.subject,
        message.preview,
      ].some((field) => field.toLowerCase().includes(needle));
    });
  }, [query, topic]);

  const chips = useMemo(
    () => [
      { id: "all" as const, label: "All", count: MESSAGES.length },
      {
        id: "unread" as const,
        label: "Unread",
        count: MESSAGES.filter((message) => message.status === "Unread").length,
      },
      ...TOPICS.map((value) => ({
        id: value,
        label: value,
        count: MESSAGES.filter((message) => message.topic === value).length,
      })),
    ],
    [],
  );

  return (
    <>
      <Toolbar>
        <SearchField
          label="Search messages"
          onChange={setQuery}
          placeholder="Search sender, subject or body…"
          resultCount={filtered.length}
          value={query}
        />
        <FilterChips
          label="Filter by topic"
          onChange={setTopic}
          options={chips}
          value={topic}
        />
      </Toolbar>

      <Panel flush>
        {filtered.length === 0 ? (
          <PanelEmpty
            body="No message matches that search. Clear the filters to see the whole inbox."
            icon={SendIcon}
            title="No matching messages"
          />
        ) : (
          <>
            <ul className="divide-y divide-card-border">
              {filtered.map((message) => (
                <li
                  key={message.id}
                  className="flex flex-col gap-4 p-6 transition-colors hover:bg-surface-container-low sm:flex-row"
                >
                  <span
                    aria-hidden
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-container-high font-code text-xs font-semibold text-on-surface"
                  >
                    {initials(message.name)}
                  </span>

                  <div className="min-w-0 grow">
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Unread is the state an operator scans for, so it leads
                        * the row rather than sitting at the end of it. */}
                      <Badge dot tone={statusTone(message.status)}>
                        {message.status}
                      </Badge>
                      <Badge>{message.topic}</Badge>
                      <span className="font-code text-xs text-outline">
                        {adminDate(message.received)}
                      </span>
                    </div>

                    <h3
                      className={`mt-2 font-display text-headline-sm text-ink-black ${
                        message.status === "Unread" ? "font-bold" : ""
                      }`}
                    >
                      {message.subject}
                    </h3>

                    <p className="mt-1 font-code text-xs text-outline">
                      {message.name} &middot; {message.email}
                    </p>

                    <p className="mt-2 max-w-2xl text-body-md text-on-surface-variant">
                      {message.preview}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-start gap-2">
                    <AdminAction
                      actionText={`Open a reply to ${message.name} about “${message.subject}”?`}
                      size="sm"
                      title="Reply"
                      variant="primary"
                    >
                      Reply
                    </AdminAction>
                    <AdminAction
                      actionText={`Archive “${message.subject}”? It will leave the inbox but stay searchable.`}
                      size="sm"
                      title="Archive message"
                    >
                      Archive
                    </AdminAction>
                  </div>
                </li>
              ))}
            </ul>

            <TableFooter
              summary={`${filtered.length} of ${MESSAGES.length} ${
                MESSAGES.length === 1 ? "message" : "messages"
              }`}
            />
          </>
        )}
      </Panel>
    </>
  );
}
