import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { ActionButton } from "../../../components/action-button";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreVerticalIcon,
  PlusIcon,
  SchoolIcon,
  SearchIcon,
} from "../../../components/icons";

export const metadata: Metadata = {
  title: "Incubator Management — Inovex Admin",
};

export default function AdminApplicationsPage() {
  return (
    <FadeIn delay={0.1} className="flex-grow w-full">
      <main className="w-full px-4 py-8 md:px-8" id="main">
      {/* Header Section */}
      <header className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="font-code text-label-code text-primary mb-2 block uppercase tracking-wider">
              Workspace / Admin
            </span>
            <h1 className="font-display text-headline-lg text-ink-black">
              Incubator Management
            </h1>
          </div>
          <div className="flex w-full gap-4 md:w-auto">
            <div className="brutalist-shadow min-w-0 flex-1 border border-card-border bg-surface-container-lowest p-4 md:min-w-[140px] md:flex-none">
              <div className="font-code text-label-code text-on-surface-variant mb-1">
                Total Apps
              </div>
              <div className="font-display text-headline-md text-ink-black">
                1,248
              </div>
            </div>
            <div className="brutalist-shadow min-w-0 flex-1 border border-card-border bg-surface-container-lowest p-4 md:min-w-[140px] md:flex-none">
              <div className="font-code text-label-code text-on-surface-variant mb-1">
                Active
              </div>
              <div className="font-display text-headline-md text-primary">
                34
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Action Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-surface-container p-4 border border-card-border gap-4 brutalist-shadow">
          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Search */}
            <div className="relative flex-grow md:w-64">
              <SearchIcon className="absolute left-0 top-1/2 ml-2 size-5 -translate-y-1/2 text-on-surface-variant" />
              <input
                className="w-full bg-transparent border-0 border-b border-card-border focus:border-primary focus:bg-paper-white focus:ring-0 py-2 pl-10 pr-4 font-code text-label-code text-ink-black placeholder:text-on-surface-variant transition-colors outline-none"
                placeholder="Search startups..."
                type="text"
              />
            </div>
            {/* Industry Filters */}
            <div className="hidden md:flex gap-2 border-l-2 border-ink-black pl-4">
              <button className="bg-ink-black text-on-primary font-code text-label-code px-3 py-1 border border-card-border hover:bg-surface-container hover:text-ink-black transition-colors">
                All
              </button>
              <button className="bg-surface text-ink-black font-code text-label-code px-3 py-1 border border-card-border hover:bg-surface-container transition-colors">
                AI
              </button>
              <button className="bg-surface text-ink-black font-code text-label-code px-3 py-1 border border-card-border hover:bg-surface-container transition-colors">
                Security
              </button>
              <button className="bg-surface text-ink-black font-code text-label-code px-3 py-1 border border-card-border hover:bg-surface-container transition-colors">
                Web3
              </button>
            </div>
          </div>
          <div>
            <ActionButton 
              className="bg-surface text-ink-black font-display text-button px-4 py-2 border border-card-border brutalist-shadow flex items-center gap-2 transition-transform active:translate-y-1 active:shadow-none"
              title="New Entry"
              actionText="Are you sure you want to create a new entry?"
            >
              <PlusIcon className="size-[18px]" />
              New Entry
            </ActionButton>
          </div>
        </div>
      </header>

      {/* Data Table */}
      <div className="border border-card-border bg-paper-white overflow-hidden brutalist-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container border-b border-card-border">
                <th className="font-code text-label-code text-ink-black p-4 uppercase tracking-wider">
                  Startup Name
                </th>
                <th className="font-code text-label-code text-ink-black p-4 uppercase tracking-wider">
                  Founder
                </th>
                <th className="font-code text-label-code text-ink-black p-4 uppercase tracking-wider">
                  Industry
                </th>
                <th className="font-code text-label-code text-ink-black p-4 uppercase tracking-wider">
                  Status
                </th>
                <th className="font-code text-label-code text-ink-black p-4 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="text-body-md text-ink-black divide-y-2 divide-outline-variant">
              {/* Row 1: Active */}
              <tr className="hover:bg-surface-container-low transition-colors group">
                <td className="p-4 font-display text-button font-bold">Nexus Core</td>
                <td className="p-4">Elena Rostova</td>
                <td className="p-4">
                  <span className="bg-surface-dim px-2 py-1 border border-card-border font-code text-[12px]">
                    AI
                  </span>
                </td>
                <td className="p-4">
                  <div className="inline-flex items-center gap-2 bg-primary-fixed text-on-primary-fixed-variant px-3 py-1 border-2 border-primary font-code text-[12px] rounded-full">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Active
                  </div>
                </td>
                <td className="p-4 text-right">
                  <ActionButton 
                    aria-label="Manage Nexus Core"
                    className="text-on-surface-variant hover:text-ink-black p-1 border-2 border-transparent hover:border-ink-black transition-all rounded-sm"
                    title="Manage Application"
                    actionText="Do you want to manage this application?"
                  >
                    <MoreVerticalIcon className="size-6" />
                  </ActionButton>
                </td>
              </tr>
              {/* Row 2: Interviewing */}
              <tr className="hover:bg-surface-container-low transition-colors group">
                <td className="p-4 font-display text-button font-bold">Vault Ledger</td>
                <td className="p-4">Marcus Chen</td>
                <td className="p-4">
                  <span className="bg-surface-dim px-2 py-1 border border-card-border font-code text-[12px]">
                    Web3
                  </span>
                </td>
                <td className="p-4">
                  <div className="inline-flex items-center gap-2 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 border-2 border-tertiary font-code text-[12px] rounded-full">
                    <span className="w-2 h-2 rounded-full bg-tertiary"></span>
                    Interviewing
                  </div>
                </td>
                <td className="p-4 text-right">
                  <button aria-label="Manage Vault Ledger" className="text-on-surface-variant hover:text-ink-black p-1 border-2 border-transparent hover:border-ink-black transition-all rounded-sm" type="button">
                    <MoreVerticalIcon className="size-6" />
                  </button>
                </td>
              </tr>
              {/* Row 3: Applied */}
              <tr className="hover:bg-surface-container-low transition-colors group">
                <td className="p-4 font-display text-button font-bold">SynthNet</td>
                <td className="p-4">Sarah Jenkins</td>
                <td className="p-4">
                  <span className="bg-surface-dim px-2 py-1 border border-card-border font-code text-[12px]">
                    Security
                  </span>
                </td>
                <td className="p-4">
                  <div className="inline-flex items-center gap-2 bg-surface-container-highest text-ink-black px-3 py-1 border border-card-border font-code text-[12px] rounded-full">
                    <span className="w-2 h-2 rounded-full bg-ink-black"></span>
                    Applied
                  </div>
                </td>
                <td className="p-4 text-right">
                  <button aria-label="Manage SynthNet" className="text-on-surface-variant hover:text-ink-black p-1 border-2 border-transparent hover:border-ink-black transition-all rounded-sm" type="button">
                    <MoreVerticalIcon className="size-6" />
                  </button>
                </td>
              </tr>
              {/* Row 4: Alumni */}
              <tr className="hover:bg-surface-container-low transition-colors group opacity-70">
                <td className="p-4 font-display text-button font-bold">Oculus Vision</td>
                <td className="p-4">David Kim</td>
                <td className="p-4">
                  <span className="bg-surface-dim px-2 py-1 border border-card-border font-code text-[12px]">
                    AI
                  </span>
                </td>
                <td className="p-4">
                  <div className="inline-flex items-center gap-2 bg-transparent text-outline px-3 py-1 border-2 border-outline border-dashed font-code text-[12px] rounded-full">
                    <SchoolIcon className="size-3.5" />
                    Alumni
                  </div>
                </td>
                <td className="p-4 text-right">
                  <button aria-label="Manage Oculus Vision" className="text-on-surface-variant hover:text-ink-black p-1 border-2 border-transparent hover:border-ink-black transition-all rounded-sm" type="button">
                    <MoreVerticalIcon className="size-6" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* Pagination Footer */}
        <div className="bg-surface border-t border-card-border p-4 flex justify-between items-center">
          <span className="font-code text-label-code text-on-surface-variant">
            Showing 1-4 of 1,248
          </span>
          <div className="flex gap-2">
            <button aria-label="Previous page" className="p-2 border border-card-border text-ink-black transition-colors hover:bg-surface-container disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent" disabled type="button">
              <ChevronLeftIcon className="size-6" />
            </button>
            <button aria-label="Next page" className="p-2 border border-card-border text-ink-black transition-colors hover:bg-surface-container" type="button">
              <ChevronRightIcon className="size-6" />
            </button>
          </div>
        </div>
      </div>
      </main>
    </FadeIn>
  );
}
