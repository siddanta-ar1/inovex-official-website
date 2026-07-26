import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "../../../components/fade-in";
import {
  CalendarIcon,
  GroupsIcon,
  RocketIcon,
  SendIcon,
} from "../../../components/icons";
import { EVENTS, TEAM, eventDateParts } from "../../../lib/site-data";
import {
  ACTIVITY_LOG,
  APPLICATIONS,
  MESSAGES,
  adminDate,
} from "../../../lib/admin-data";
import {
  Badge,
  ButtonLink,
  CellMeta,
  PageHeader,
  Panel,
  PanelMain,
  StatCard,
  StatGrid,
  Table,
  TableScroll,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  statusTone,
} from "../ui";

export const metadata: Metadata = {
  title: "Dashboard — Inovex Admin",
  description: "Platform activity at a glance.",
};

/*
 * Every figure below is derived from the same arrays the panels list, so the
 * dashboard cannot drift from them. The previous version hardcoded "2,405
 * active users" and "48 new applications" beside a users table with four rows —
 * the summary and the detail contradicted each other on one screen.
 */
const openApplications = APPLICATIONS.filter((application) =>
  ["Applied", "Screening", "Interviewing"].includes(application.stage),
);
const activeVentures = APPLICATIONS.filter(
  (application) => application.stage === "Active",
);
const unreadMessages = MESSAGES.filter((message) => message.status === "Unread");
const portraitsMissing = TEAM.filter((person) => person.image === null);

/* Compared against a date rather than a hardcoded flag, so an event stops
 * counting as upcoming on the day it passes instead of when someone remembers
 * to edit it. */
const today = new Date().toISOString().slice(0, 10);
const upcomingEvents = EVENTS.filter((event) => event.date >= today);
const nextEvent = upcomingEvents[0];

const recentApplications = [...APPLICATIONS]
  .sort((a, b) => b.submitted.localeCompare(a.submitted))
  .slice(0, 5);

export default function AdminDashboardPage() {
  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          actions={
            <>
              <ButtonLink href="/admin/applications">
                Review applications
              </ButtonLink>
              <ButtonLink href="/admin/content" variant="primary">
                Manage content
              </ButtonLink>
            </>
          }
          eyebrow="Overview"
          lead="Every figure here is counted from the records the panels manage, so this page and the tables it links to cannot disagree."
          title="Dashboard"
        />

        <StatGrid>
          <StatCard
            delta={`${activeVentures.length} active`}
            hint="Applied, screening or interviewing"
            href="/admin/applications"
            icon={RocketIcon}
            label="Open applications"
            value={openApplications.length}
          />
          <StatCard
            delta={`${MESSAGES.length} total`}
            hint="From the public contact form"
            href="/admin/messages"
            icon={SendIcon}
            label="Unread messages"
            value={unreadMessages.length}
          />
          <StatCard
            delta={`${EVENTS.length} published`}
            hint="Scheduled on or after today"
            href="/admin/events"
            icon={CalendarIcon}
            label="Upcoming events"
            value={upcomingEvents.length}
          />
          <StatCard
            delta={`${portraitsMissing.length} without a portrait`}
            hint="Listed on the public team page"
            href="/admin/team"
            icon={GroupsIcon}
            label="Team members"
            value={TEAM.length}
          />
        </StatGrid>

        <div className="grid grid-cols-1 gap-gutter xl:grid-cols-3">
          {/* ------------------------------------------------------------ */}
          {/* Recent applications                                           */}
          {/* ------------------------------------------------------------ */}
          <div className="xl:col-span-2">
            <Panel
              actions={
                <ButtonLink href="/admin/applications" size="sm">
                  View all
                </ButtonLink>
              }
              description="The five most recently submitted, newest first."
              flush
              title="Recent applications"
            >
              <TableScroll>
                <Table
                  caption="The five most recent incubator applications"
                  minWidth="min-w-[620px]"
                >
                  <Thead>
                    <Th>Startup</Th>
                    <Th>Founder</Th>
                    <Th>Industry</Th>
                    <Th>Submitted</Th>
                    <Th>Stage</Th>
                  </Thead>
                  <Tbody>
                    {recentApplications.map((application) => (
                      <Tr
                        key={application.id}
                        muted={
                          application.stage === "Alumni" ||
                          application.stage === "Declined"
                        }
                      >
                        <Td header>
                          {application.startup}
                          <CellMeta>{application.id}</CellMeta>
                        </Td>
                        <Td>{application.founder}</Td>
                        <Td>
                          <Badge>{application.industry}</Badge>
                        </Td>
                        <Td className="whitespace-nowrap font-code text-sm">
                          {adminDate(application.submitted)}
                        </Td>
                        <Td>
                          <Badge dot tone={statusTone(application.stage)}>
                            {application.stage}
                          </Badge>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableScroll>
            </Panel>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Activity and the next event                                   */}
          {/* ------------------------------------------------------------ */}
          <div className="flex flex-col gap-gutter">
            <Panel title="Activity">
              <ol className="flex flex-col gap-5">
                {ACTIVITY_LOG.map((entry, index) => (
                  <li
                    key={`${entry.actor}-${index}`}
                    className="border-l-2 border-card-border-strong pl-4"
                  >
                    <p className="text-body-md text-ink-black">{entry.action}</p>
                    <p className="mt-1 font-code text-xs text-outline">
                      {entry.target} &middot; {entry.actor} &middot; {entry.when}
                    </p>
                  </li>
                ))}
              </ol>
            </Panel>

            {/* The most time-sensitive record on the platform, visible without
             * opening a panel. */}
            {nextEvent ? (
              <Panel title="Next event">
                <div className="flex gap-4">
                  <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-md bg-primary-fixed text-on-primary-fixed">
                    <span className="font-code text-xs font-semibold uppercase">
                      {eventDateParts(nextEvent.date).month}
                    </span>
                    <span className="font-display text-headline-sm leading-none">
                      {eventDateParts(nextEvent.date).day}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-button font-bold text-ink-black">
                      {nextEvent.title}
                    </h3>
                    <p className="mt-1 font-code text-xs text-outline">
                      {nextEvent.mode}
                      {nextEvent.time ? ` · ${nextEvent.time}` : ""}
                    </p>
                    <Link
                      className="mt-3 inline-block font-display text-button text-primary hover:underline"
                      href="/admin/events"
                    >
                      Manage events
                    </Link>
                  </div>
                </div>
              </Panel>
            ) : null}
          </div>
        </div>
      </PanelMain>
    </FadeIn>
  );
}
