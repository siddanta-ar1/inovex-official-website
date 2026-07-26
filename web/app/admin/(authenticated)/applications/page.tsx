import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { RocketIcon } from "../../../components/icons";
import { APPLICATIONS } from "../../../lib/admin-data";
import {
  AdminAction,
  PageHeader,
  PanelMain,
  StatCard,
  StatGrid,
} from "../ui";
import { ApplicationsTable } from "./applications-table";

export const metadata: Metadata = {
  title: "Applications — Inovex Admin",
  description: "The incubator application pipeline.",
};

/* The table itself is a client component so its search and filters actually
 * work; this stays a server component so the route can still export metadata. */

const inPipeline = APPLICATIONS.filter((application) =>
  ["Applied", "Screening", "Interviewing"].includes(application.stage),
);
const active = APPLICATIONS.filter(
  (application) => application.stage === "Active",
);
const alumni = APPLICATIONS.filter(
  (application) => application.stage === "Alumni",
);

export default function AdminApplicationsPage() {
  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          actions={
            <AdminAction
              actionText="Add an incubator application by hand, for a venture that applied outside the public form?"
              title="New application"
              variant="primary"
            >
              New application
            </AdminAction>
          }
          eyebrow="Community"
          icon={RocketIcon}
          lead="Every venture that has applied to the incubator, from first contact through to alumni."
          title="Applications"
        />

        <StatGrid columns={4}>
          <StatCard label="Total received" value={APPLICATIONS.length} />
          <StatCard
            hint="Applied, screening or interviewing"
            label="In pipeline"
            value={inPipeline.length}
          />
          <StatCard
            hint="Currently in the programme"
            label="Active ventures"
            value={active.length}
          />
          <StatCard
            hint="Completed the programme"
            label="Alumni"
            value={alumni.length}
          />
        </StatGrid>

        <ApplicationsTable />
      </PanelMain>
    </FadeIn>
  );
}
