import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { CalendarIcon } from "../../../components/icons";
import { EVENTS } from "../../../lib/site-data";
import {
  AdminAction,
  ButtonLink,
  PageHeader,
  PanelMain,
  StatCard,
  StatGrid,
} from "../ui";
import { EventsTable } from "./events-table";

export const metadata: Metadata = {
  title: "Events — Inovex Admin",
  description: "Workshops, town halls and showcases published on the site.",
};

const today = new Date().toISOString().slice(0, 10);
const upcoming = EVENTS.filter((event) => event.date >= today);
const withSpeakers = EVENTS.filter((event) => event.speakers.length > 0);

export default function AdminEventsPage() {
  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          actions={
            <>
              {/* Every content panel offers this: the fastest way to check a
                * change is to look at the page it publishes to. */}
              <ButtonLink href="/events">View public page</ButtonLink>
              <AdminAction
                actionText="Create a new event? It will be visible on the public events page once published."
                title="New event"
                variant="primary"
              >
                New event
              </AdminAction>
            </>
          }
          eyebrow="Content"
          icon={CalendarIcon}
          lead="These are the records behind the public events page and the home page listing — both read from this one schedule."
          title="Events"
        />

        <StatGrid columns={3}>
          <StatCard label="Published" value={EVENTS.length} />
          <StatCard
            hint="Scheduled on or after today"
            label="Upcoming"
            value={upcoming.length}
          />
          <StatCard
            hint="The rest show the hub as host"
            label="With named speakers"
            value={withSpeakers.length}
          />
        </StatGrid>

        <EventsTable />
      </PanelMain>
    </FadeIn>
  );
}
