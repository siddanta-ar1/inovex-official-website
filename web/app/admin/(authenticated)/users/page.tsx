import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { ShieldIcon } from "../../../components/icons";
import { ADMIN_USERS, ROLE_CAPABILITIES } from "../../../lib/admin-data";
import {
  AdminAction,
  Badge,
  PageHeader,
  Panel,
  PanelMain,
  Table,
  TableScroll,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "../ui";
import { UsersTable } from "./users-table";

export const metadata: Metadata = {
  title: "Users — Inovex Admin",
  description: "Accounts and role assignments.",
};

const active = ADMIN_USERS.filter((user) => user.status === "Active");

export default function AdminUsersPage() {
  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          actions={
            <AdminAction
              actionText="Send an invitation email granting access to the admin panel?"
              title="Invite user"
              variant="primary"
            >
              Invite user
            </AdminAction>
          }
          eyebrow="Community"
          icon={ShieldIcon}
          lead={`${active.length} of ${ADMIN_USERS.length} accounts are active. Roles decide which panels an account can open and what it can change.`}
          title="Users"
        />

        <UsersTable />

        {/* ---------------------------------------------------------------- */}
        {/* What the roles actually mean                                      */}
        {/* ---------------------------------------------------------------- */}
        {/*
          * Documented in the panel rather than in a wiki nobody opens. Assigning
          * a role is the one action here with a real blast radius, and the
          * table above shows only its name.
          */}
        <Panel
          description="Ordered by access. Assigning a role grants everything below it."
          flush
          title="What each role can do"
        >
          <TableScroll>
            <Table caption="Role capabilities" minWidth="min-w-[680px]">
              <Thead>
                <Th>Role</Th>
                <Th>Scope</Th>
                <Th>Publish</Th>
                <Th>Manage users</Th>
              </Thead>
              <Tbody>
                {ROLE_CAPABILITIES.map((entry) => (
                  <Tr key={entry.role}>
                    <Td header>{entry.role}</Td>
                    <Td>{entry.scope}</Td>
                    <Td>
                      <Badge tone={entry.canPublish ? "primary" : "muted"}>
                        {entry.canPublish ? "Yes" : "No"}
                      </Badge>
                    </Td>
                    <Td>
                      <Badge tone={entry.canManageUsers ? "primary" : "muted"}>
                        {entry.canManageUsers ? "Yes" : "No"}
                      </Badge>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableScroll>
        </Panel>
      </PanelMain>
    </FadeIn>
  );
}
