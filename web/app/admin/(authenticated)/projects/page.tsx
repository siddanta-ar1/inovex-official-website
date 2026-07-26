import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { CubeIcon } from "../../../components/icons";
import {
  CASE_STUDIES,
  OPEN_SOURCE_REPOS,
  SHOWCASE_PROJECTS,
  onlyVerified,
} from "../../../lib/site-data";
import {
  AdminAction,
  ButtonLink,
  PageHeader,
  PanelMain,
  StatCard,
  StatGrid,
} from "../ui";
import { ProjectsTable } from "./projects-table";

export const metadata: Metadata = {
  title: "Projects — Inovex Admin",
  description: "Showcase work, open-source repositories and client case studies.",
};

const total =
  SHOWCASE_PROJECTS.length + OPEN_SOURCE_REPOS.length + CASE_STUDIES.length;

/* The same gate the public pages apply. Counting it here is what makes the
 * "unpublished" figure below trustworthy rather than a second opinion. */
const publiclyVisible =
  SHOWCASE_PROJECTS.length +
  onlyVerified(OPEN_SOURCE_REPOS).length +
  onlyVerified(CASE_STUDIES).length;

export default function AdminProjectsPage() {
  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          actions={
            <>
              <ButtonLink href="/projects">View public page</ButtonLink>
              <AdminAction
                actionText="Add a project, repository or case study?"
                title="New project"
                variant="primary"
              >
                New project
              </AdminAction>
            </>
          }
          eyebrow="Content"
          icon={CubeIcon}
          lead="Showcase work, open-source repositories and client case studies. Repositories and case studies stay hidden from visitors until they are verified."
          title="Projects"
        />

        <StatGrid columns={3}>
          <StatCard label="Records" value={total} />
          <StatCard
            hint="Passing the verified gate"
            label="Live on the site"
            value={publiclyVisible}
          />
          <StatCard
            hint="Written, but not yet verified"
            label="Unpublished"
            value={total - publiclyVisible}
          />
        </StatGrid>

        <ProjectsTable />
      </PanelMain>
    </FadeIn>
  );
}
