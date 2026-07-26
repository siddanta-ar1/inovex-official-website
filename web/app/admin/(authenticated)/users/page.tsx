import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { GroupsIcon } from "../../../components/icons";
import { ActionButton } from "../../../components/action-button";

export const metadata: Metadata = {
  title: "Admin Users — Inovex",
};

const USERS = [
  { id: 1, name: "Alex Chen", role: "Moderator", email: "alex@inovex.com", status: "Active" },
  { id: 2, name: "Sarah Jenkins", role: "User", email: "sarah@inovex.com", status: "Active" },
  { id: 3, name: "Marcus Reed", role: "Admin", email: "marcus@inovex.com", status: "Active" },
  { id: 4, name: "Jane Doe", role: "User", email: "jane@inovex.com", status: "Suspended" },
];

export default function AdminUsersPage() {
  return (
    <FadeIn delay={0.1}>
      <main id="main" className="flex grow flex-col p-4 md:p-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 flex items-center gap-2 font-display text-headline-md text-ink-black">
              <GroupsIcon className="size-6 text-primary" /> User Management
            </h1>
            <p className="text-body-md text-on-surface-variant">
              Manage system access and roles across the platform.
            </p>
          </div>
          <ActionButton 
            className="brutalist-shadow bg-primary px-6 py-3 font-display text-button text-on-primary"
            title="Add User"
            actionText="Are you sure you want to add a new user?"
          >
            + Add User
          </ActionButton>
        </header>

        <section className="brutalist-border bg-paper-white p-6 md:p-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-code text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-card-border text-outline">
                  <th className="pb-4 font-normal uppercase tracking-wider">ID</th>
                  <th className="pb-4 font-normal uppercase tracking-wider">Name</th>
                  <th className="pb-4 font-normal uppercase tracking-wider">Email</th>
                  <th className="pb-4 font-normal uppercase tracking-wider">Role</th>
                  <th className="pb-4 font-normal uppercase tracking-wider">Status</th>
                  <th className="pb-4 font-normal uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {USERS.map((user) => (
                  <tr key={user.id} className="border-b border-outline-variant">
                    <td className="py-4 text-outline">{user.id}</td>
                    <td className="py-4 font-bold text-ink-black">{user.name}</td>
                    <td className="py-4">{user.email}</td>
                    <td className="py-4">
                      <span className="bg-surface-container px-2 py-1 text-xs text-on-surface">
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4">
                      <span
                        className={`px-2 py-1 text-xs ${
                          user.status === "Active"
                            ? "bg-primary text-on-primary"
                            : "bg-error text-error-container"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <ActionButton 
                        className="text-primary hover:underline font-code text-xs mr-4"
                        title="Edit User"
                        actionText="Are you sure you want to edit this user?"
                      >
                        Edit
                      </ActionButton>
                      <ActionButton 
                        className="text-error hover:underline font-code text-xs"
                        title="Delete User"
                        actionText="Are you sure you want to delete this user?"
                      >
                        Delete
                      </ActionButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </FadeIn>
  );
}
