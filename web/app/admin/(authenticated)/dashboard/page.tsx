import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import {
  GroupsIcon,
  AnalyticsIcon,
  WorkIcon,
  TerminalIcon,
} from "../../../components/icons";


export const metadata: Metadata = {
  title: "Admin Dashboard — Inovex",
  description: "Inovex internal admin dashboard.",
};

const STATS = [
  { label: "Active Users", value: "2,405", change: "+12%", Icon: GroupsIcon },
  { label: "New Applications", value: "48", change: "+4%", Icon: WorkIcon },
  { label: "Server Status", value: "99.9%", change: "Optimal", Icon: AnalyticsIcon },
  { label: "System Alerts", value: "3", change: "-2", Icon: TerminalIcon },
];

const RECENT_ACTIVITY = [
  { action: "New startup application received", time: "10 mins ago", project: "EcoChain" },
  { action: "User role updated to Moderator", time: "2 hours ago", project: "Alex Chen" },
  { action: "System backup completed", time: "5 hours ago", project: "System" },
  { action: "New event created: Fall Showcase", time: "1 day ago", project: "Community" },
];

export default function AdminDashboardPage() {
  return (
    <FadeIn delay={0.1}>
      <main id="main" className="flex grow flex-col p-4 md:p-8">
        <header className="mb-8">
          <h1 className="mb-2 font-display text-headline-md text-ink-black">
            Dashboard Overview
          </h1>
          <p className="text-body-md text-on-surface-variant">
            Platform activity at a glance.
          </p>
        </header>

        <div className="mb-8 grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="brutalist-border brutalist-shadow flex flex-col bg-paper-white p-6">
              <div className="mb-4 flex items-center justify-between">
                <stat.Icon className="size-6 text-primary" />
                <span className="bg-surface-container px-2 py-1 font-code text-xs text-on-surface">
                  {stat.change}
                </span>
              </div>
              <h3 className="font-code text-xs uppercase tracking-wider text-outline">
                {stat.label}
              </h3>
              <p className="mt-1 font-display text-headline-lg text-ink-black">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
          <div className="lg:col-span-2">
            <section className="brutalist-border bg-paper-white p-6 md:p-8">
              <h2 className="mb-6 font-display text-headline-md text-ink-black">
                Recent Applications
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-code text-sm min-w-[500px]">
                  <thead>
                    <tr className="border-b-2 border-ink-black text-outline">
                      <th className="pb-4 font-normal uppercase tracking-wider">Project</th>
                      <th className="pb-4 font-normal uppercase tracking-wider">Applicant</th>
                      <th className="pb-4 font-normal uppercase tracking-wider">Date</th>
                      <th className="pb-4 font-normal uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-outline-variant">
                      <td className="py-4 font-bold text-ink-black">NextGen Compute</td>
                      <td className="py-4">Jane Doe</td>
                      <td className="py-4">Oct 24, 2023</td>
                      <td className="py-4"><span className="bg-accent-electric px-2 py-1 text-xs text-on-primary">Pending</span></td>
                    </tr>
                    <tr className="border-b border-outline-variant">
                      <td className="py-4 font-bold text-ink-black">SecureFlow</td>
                      <td className="py-4">Marcus Reed</td>
                      <td className="py-4">Oct 22, 2023</td>
                      <td className="py-4"><span className="bg-primary px-2 py-1 text-xs text-on-primary">Approved</span></td>
                    </tr>
                    <tr>
                      <td className="py-4 font-bold text-ink-black">Quantum Edge</td>
                      <td className="py-4">Sarah Jenkins</td>
                      <td className="py-4">Oct 20, 2023</td>
                      <td className="py-4"><span className="bg-ink-black px-2 py-1 text-xs text-paper-white">Reviewed</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <div>
            <section className="brutalist-border bg-paper-white p-6 md:p-8">
              <h2 className="mb-6 font-display text-headline-md text-ink-black">
                Activity Log
              </h2>
              <ul className="space-y-6">
                {RECENT_ACTIVITY.map((activity, index) => (
                  <li key={index} className="flex flex-col gap-1 border-l-2 border-ink-black pl-4">
                    <p className="font-code text-sm text-ink-black">{activity.action}</p>
                    <div className="flex items-center gap-2 font-code text-[10px] text-outline">
                      <span>{activity.project}</span>
                      <span>&bull;</span>
                      <span>{activity.time}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </FadeIn>
  );
}
