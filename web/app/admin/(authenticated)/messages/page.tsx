import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { SendIcon } from "../../../components/icons";
import { CONTACT_EMAIL } from "../../../lib/site-data";
import { MESSAGES } from "../../../lib/admin-data";
import {
  ButtonLink,
  PageHeader,
  PanelMain,
  StatCard,
  StatGrid,
} from "../ui";
import { MessagesList } from "./messages-list";

export const metadata: Metadata = {
  title: "Messages — Inovex Admin",
  description: "Submissions from the public contact form.",
};

const unread = MESSAGES.filter((message) => message.status === "Unread");
const open = MESSAGES.filter((message) => message.status === "Open");
const answered = MESSAGES.filter((message) => message.status === "Answered");

export default function AdminMessagesPage() {
  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          actions={
            /* A link, not an action: this one genuinely works, because the
             * public site already routes enquiries through mailto. */
            <ButtonLink href={`mailto:${CONTACT_EMAIL}`} variant="secondary">
              Open {CONTACT_EMAIL}
            </ButtonLink>
          }
          eyebrow="Community"
          icon={SendIcon}
          lead="Everything submitted through the contact form on the public site, newest first."
          title="Messages"
        />

        <StatGrid columns={3}>
          <StatCard
            hint="Nobody has opened these yet"
            label="Unread"
            value={unread.length}
          />
          <StatCard
            hint="Read, awaiting a reply"
            label="Open"
            value={open.length}
          />
          <StatCard
            hint="Closed out"
            label="Answered"
            value={answered.length}
          />
        </StatGrid>

        <MessagesList />
      </PanelMain>
    </FadeIn>
  );
}
