import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "../../../components/fade-in";
import {
  CalendarIcon,
  CubeIcon,
  DocumentIcon,
  FolderIcon,
  GroupsIcon,
  HubIcon,
  RocketIcon,
  SchoolIcon,
  WorkIcon,
} from "../../../components/icons";
import {
  ADDITIONAL_SERVICES,
  CASE_STUDIES,
  EVENTS,
  HACKATHONS,
  INTERNSHIPS,
  JOB_OPENINGS,
  LEARNING_TRACKS,
  MICRO_DEGREES,
  OPEN_SOURCE_REPOS,
  PARTNERS,
  SERVICES,
  SHOWCASE_PROJECTS,
  TEAM,
  WORKSHOPS,
  onlyVerified,
} from "../../../lib/site-data";
import {
  Badge,
  ButtonLink,
  PageHeader,
  Panel,
  PanelMain,
  SectionTitle,
  Table,
  TableScroll,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "../ui";

export const metadata: Metadata = {
  title: "Content library — Inovex Admin",
  description: "Everything the public site publishes, and where to edit it.",
};

/*
 * The index over everything the site publishes.
 *
 * The panel this replaces was a bento of invented whitepapers — "Quantum State
 * Entanglement Protocols", "Neural Mesh V2 Core" — none of which appear
 * anywhere on the site. It managed content that did not exist while the real
 * collections had no panel at all.
 *
 * This is now two things: a router into the four collections that do have a
 * panel, and an honest inventory of the eleven that do not. Those are edited in
 * site-data.ts today, and saying so is more useful than a fake editor.
 */

type Collection = {
  label: string;
  count: number;
  where: string;
  note: string;
};

/** Collections with a dedicated panel. */
const MANAGED = [
  {
    href: "/admin/events",
    label: "Events",
    icon: CalendarIcon,
    count: EVENTS.length,
    note: "Workshops, town halls and showcases.",
    surfaces: "Home page, /events",
  },
  {
    href: "/admin/projects",
    label: "Projects",
    icon: CubeIcon,
    count:
      SHOWCASE_PROJECTS.length + OPEN_SOURCE_REPOS.length + CASE_STUDIES.length,
    note: "Showcase work, repositories and case studies.",
    surfaces: "/projects, /research",
  },
  {
    href: "/admin/team",
    label: "Team",
    icon: GroupsIcon,
    count: TEAM.length,
    note: "The roster and their portraits.",
    surfaces: "/team",
  },
  {
    href: "/admin/partners",
    label: "Partners",
    icon: HubIcon,
    count: PARTNERS.length,
    note: "Partner organisations and logo artwork.",
    surfaces: "Home page",
  },
];

/*
 * Collections without a panel yet. Listed rather than hidden: an operator
 * looking for "where do I change the services page?" should find an answer
 * here, even when the answer is "in the repository, for now".
 */
const UNMANAGED: Collection[] = [
  {
    label: "Services",
    count: SERVICES.length + ADDITIONAL_SERVICES.length,
    where: "/services",
    note: "Commercial offerings and deliverables.",
  },
  {
    label: "Learning tracks",
    count: LEARNING_TRACKS.length,
    where: "/initiatives",
    note: "Multi-phase curriculum roadmaps.",
  },
  {
    label: "Micro-degrees",
    count: MICRO_DEGREES.length,
    where: "/initiatives",
    note: "Durations still need confirming against the real schedule.",
  },
  {
    label: "Workshops",
    count: WORKSHOPS.length,
    where: "/community",
    note: "One-off sessions by format and level.",
  },
  {
    label: "Hackathons",
    count: HACKATHONS.length,
    where: "/community",
    note: "Recurring build events.",
  },
  {
    label: "Job openings",
    count: JOB_OPENINGS.length,
    where: "/career",
    note: "Illustrative. Replace or hide before launch.",
  },
  {
    label: "Internships",
    count: INTERNSHIPS.length,
    where: "/career",
    note: "Illustrative. Replace or hide before launch.",
  },
];

const unverifiedCount =
  OPEN_SOURCE_REPOS.length -
  onlyVerified(OPEN_SOURCE_REPOS).length +
  (CASE_STUDIES.length - onlyVerified(CASE_STUDIES).length);

export default function AdminContentPage() {
  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          actions={<ButtonLink href="/">View public site</ButtonLink>}
          eyebrow="Content"
          icon={FolderIcon}
          lead="Every collection the public site renders, what it feeds, and where it is edited."
          title="Library"
        />

        {/* ---------------------------------------------------------------- */}
        {/* Collections with a panel                                          */}
        {/* ---------------------------------------------------------------- */}
        <section className="flex flex-col gap-gutter">
          <SectionTitle icon={FolderIcon}>Managed here</SectionTitle>

          <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 xl:grid-cols-4">
            {MANAGED.map((collection) => {
              const Icon = collection.icon;

              return (
                <Link
                  key={collection.href}
                  className="card-quiet flex flex-col bg-paper-white p-6 transition-colors hover:border-card-border-strong"
                  href={collection.href}
                >
                  <span className="icon-tile mb-4 bg-primary-fixed text-on-primary-fixed">
                    <Icon className="size-5" />
                  </span>

                  <h3 className="font-display text-headline-sm text-ink-black">
                    {collection.label}
                  </h3>
                  <p className="mt-1 font-display text-headline-lg text-ink-black">
                    {collection.count}
                  </p>
                  <p className="mt-2 grow text-body-md text-on-surface-variant">
                    {collection.note}
                  </p>
                  <p className="mt-4 font-code text-xs text-outline">
                    Feeds {collection.surfaces}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Everything else                                                   */}
        {/* ---------------------------------------------------------------- */}
        <Panel
          description="No panel yet — these are edited in app/lib/site-data.ts and ship with a deploy."
          flush
          title="Edited in the repository"
        >
          <TableScroll>
            <Table
              caption="Collections without an admin panel"
              minWidth="min-w-[640px]"
            >
              <Thead>
                <Th>Collection</Th>
                <Th>Records</Th>
                <Th>Appears on</Th>
                <Th>Note</Th>
              </Thead>
              <Tbody>
                {UNMANAGED.map((collection) => (
                  <Tr key={collection.label}>
                    <Td header>{collection.label}</Td>
                    <Td>
                      <Badge>{collection.count}</Badge>
                    </Td>
                    <Td>
                      <Link
                        className="font-code text-sm text-primary hover:underline"
                        href={collection.where}
                      >
                        {collection.where}
                      </Link>
                    </Td>
                    <Td>{collection.note}</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableScroll>
        </Panel>

        {/* ---------------------------------------------------------------- */}
        {/* Things worth acting on                                            */}
        {/* ---------------------------------------------------------------- */}
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
          <Panel icon={DocumentIcon} title="Content needing attention">
            <ul className="flex flex-col gap-4">
              <li className="flex items-start justify-between gap-4">
                <span className="text-body-md text-on-surface-variant">
                  Repositories and case studies held back from the public site
                  by the verified gate.
                </span>
                <Badge tone={unverifiedCount > 0 ? "warm" : "primary"}>
                  {unverifiedCount}
                </Badge>
              </li>
              <li className="flex items-start justify-between gap-4">
                <span className="text-body-md text-on-surface-variant">
                  Team members rendering as an initials monogram because no
                  portrait has been supplied.
                </span>
                <Badge
                  tone={
                    TEAM.filter((person) => person.image === null).length > 0
                      ? "warm"
                      : "primary"
                  }
                >
                  {TEAM.filter((person) => person.image === null).length}
                </Badge>
              </li>
              <li className="flex items-start justify-between gap-4">
                <span className="text-body-md text-on-surface-variant">
                  Openings marked illustrative in site-data.ts, which should be
                  replaced or hidden before launch.
                </span>
                <Badge tone="warm">
                  {JOB_OPENINGS.length + INTERNSHIPS.length}
                </Badge>
              </li>
            </ul>
          </Panel>

          <Panel icon={SchoolIcon} title="Jump to a panel">
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/admin/events">
                <CalendarIcon className="size-5" /> Events
              </ButtonLink>
              <ButtonLink href="/admin/projects">
                <CubeIcon className="size-5" /> Projects
              </ButtonLink>
              <ButtonLink href="/admin/team">
                <GroupsIcon className="size-5" /> Team
              </ButtonLink>
              <ButtonLink href="/admin/partners">
                <HubIcon className="size-5" /> Partners
              </ButtonLink>
              <ButtonLink href="/admin/applications">
                <RocketIcon className="size-5" /> Applications
              </ButtonLink>
              <ButtonLink href="/admin/settings">
                <WorkIcon className="size-5" /> Settings
              </ButtonLink>
            </div>
          </Panel>
        </div>
      </PanelMain>
    </FadeIn>
  );
}
