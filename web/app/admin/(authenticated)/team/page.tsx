import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { GroupsIcon } from "../../../components/icons";
import { TEAM } from "../../../lib/site-data";
import {
  AdminAction,
  ButtonLink,
  PageHeader,
  Panel,
  PanelMain,
  StatCard,
  StatGrid,
} from "../ui";
import { TeamGrid } from "./team-grid";

export const metadata: Metadata = {
  title: "Team — Inovex Admin",
  description: "The roster published on the public team page.",
};

const missingPortraits = TEAM.filter((person) => person.image === null);

export default function AdminTeamPage() {
  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          actions={
            <>
              <ButtonLink href="/team">View public page</ButtonLink>
              <AdminAction
                actionText="Add a member to the public team page?"
                title="Add member"
                variant="primary"
              >
                Add member
              </AdminAction>
            </>
          }
          eyebrow="Content"
          icon={GroupsIcon}
          lead="The people listed on the public team page. A member with no portrait renders as an initials monogram rather than a placeholder photo."
          title="Team"
        />

        <StatGrid columns={2}>
          <StatCard label="Members" value={TEAM.length} />
          <StatCard
            hint="Rendered as an initials monogram"
            label="Awaiting a portrait"
            value={missingPortraits.length}
          />
        </StatGrid>

        {/* Surfaced as a standing note, not a dismissible toast: it is a
          * content decision the panel should keep restating, because the
          * obvious "fix" is the wrong one. */}
        {missingPortraits.length > 0 ? (
          <Panel title="Portraits outstanding">
            <p className="text-body-md text-on-surface-variant">
              {missingPortraits.map((person) => person.name).join(", ")}{" "}
              {missingPortraits.length === 1 ? "has" : "have"} no portrait on
              file and currently render as a monogram.
            </p>
            <p className="mt-3 text-body-md text-on-surface-variant">
              These need real photographs supplied by the people themselves.
              Stock or generated portraits are not an acceptable substitute —
              the monogram is deliberately the fallback, because it is honest
              about the gap rather than filling it with someone else&rsquo;s face.
            </p>
          </Panel>
        ) : null}

        <TeamGrid />
      </PanelMain>
    </FadeIn>
  );
}
