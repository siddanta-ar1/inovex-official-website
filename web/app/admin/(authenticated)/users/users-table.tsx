"use client";

import { useMemo, useState } from "react";
import { EditIcon, ShieldIcon, TrashIcon } from "../../../components/icons";
import {
  ADMIN_USERS,
  adminDate,
  type AdminRole,
} from "../../../lib/admin-data";
import { initials } from "../../../lib/site-data";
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
  statusTone,
} from "../ui";

/*
 * Accounts and role assignments.
 *
 * The old version rendered its status pill as `bg-error text-error-container` —
 * a dark red background carrying a pale red foreground meant for the opposite
 * pairing. Statuses now go through the kit's shared vocabulary, so "Suspended"
 * is the same danger tone here as anywhere else and the pairing is one that
 * globals.css has actually measured.
 */

type RoleFilter = AdminRole | "all";

const ROLES: AdminRole[] = ["Owner", "Admin", "Moderator", "Editor", "Viewer"];

/** Owner and Admin are privileged, so they read as filled rather than neutral. */
function roleTone(role: AdminRole) {
  if (role === "Owner") return "ink" as const;
  if (role === "Admin") return "info" as const;
  return "neutral" as const;
}

export function UsersTable() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState<RoleFilter>("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return ADMIN_USERS.filter((user) => {
      if (role !== "all" && user.role !== role) return false;
      if (!needle) return true;
      return [user.name, user.email, user.id].some((field) =>
        field.toLowerCase().includes(needle),
      );
    });
  }, [query, role]);

  const chips = useMemo(
    () => [
      { id: "all" as const, label: "All", count: ADMIN_USERS.length },
      ...ROLES.map((value) => ({
        id: value,
        label: value,
        count: ADMIN_USERS.filter((user) => user.role === value).length,
      })),
    ],
    [],
  );

  return (
    <>
      <Toolbar>
        <SearchField
          label="Search users"
          onChange={setQuery}
          placeholder="Search name or email…"
          resultCount={filtered.length}
          value={query}
        />
        <FilterChips
          label="Filter by role"
          onChange={setRole}
          options={chips}
          value={role}
        />
      </Toolbar>

      <Panel flush>
        {filtered.length === 0 ? (
          <PanelEmpty
            body="No account matches that search. Clear the filters to see everyone with access."
            icon={ShieldIcon}
            title="No matching accounts"
          />
        ) : (
          <>
            <TableScroll>
              <Table caption="Admin accounts and roles" minWidth="min-w-[820px]">
                <Thead>
                  <Th>Name</Th>
                  <Th>Role</Th>
                  <Th>Status</Th>
                  <Th>Last active</Th>
                  <Th align="right">Actions</Th>
                </Thead>
                <Tbody>
                  {filtered.map((user) => (
                    <Tr key={user.id} muted={user.status === "Suspended"}>
                      <Td header>
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden
                            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-container-high font-code text-xs font-semibold text-on-surface"
                          >
                            {initials(user.name)}
                          </span>
                          <span className="min-w-0">
                            {user.name}
                            <CellMeta>{user.email}</CellMeta>
                          </span>
                        </span>
                      </Td>
                      <Td>
                        <Badge tone={roleTone(user.role)}>{user.role}</Badge>
                      </Td>
                      <Td>
                        <Badge dot tone={statusTone(user.status)}>
                          {user.status}
                        </Badge>
                      </Td>
                      <Td className="whitespace-nowrap font-code text-sm">
                        {adminDate(user.lastActive)}
                      </Td>
                      <Td align="right">
                        <RowActions>
                          <AdminIconAction
                            actionText={`Change the role or access level for ${user.name}?`}
                            label={`Edit ${user.name}`}
                            title="Edit user"
                          >
                            <EditIcon className="size-5" />
                          </AdminIconAction>
                          <AdminIconAction
                            actionText={`Revoke all access for ${user.name}? They will be signed out immediately.`}
                            label={`Remove ${user.name}`}
                            title="Remove user"
                            variant="danger"
                          >
                            <TrashIcon className="size-5" />
                          </AdminIconAction>
                        </RowActions>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableScroll>

            <TableFooter
              summary={`${filtered.length} of ${ADMIN_USERS.length} ${
                ADMIN_USERS.length === 1 ? "account" : "accounts"
              }`}
            />
          </>
        )}
      </Panel>
    </>
  );
}
