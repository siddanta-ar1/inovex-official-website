import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { ActionButton } from "../../../components/action-button";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  DocumentIcon,
  EditIcon,
  FilterIcon,
  FolderIcon,
  GroupsIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from "../../../components/icons";

export const metadata: Metadata = {
  title: "Content Management — Inovex Admin",
};

export default function AdminContentPage() {
  return (
    <FadeIn delay={0.1} className="flex-grow w-full">
      <main className="flex w-full flex-col gap-12 px-4 py-8 md:px-8" id="main">
      {/* Page Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-card-border pb-6">
        <div>
          <span className="font-code text-label-code text-primary mb-2 block uppercase tracking-wider">
            Lab Administration
          </span>
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-ink-black">
            Content Management
          </h1>
          <p className="text-body-lg text-on-surface-variant mt-2 max-w-2xl">
            Manage whitepapers, project repositories, and event schedules for the research lab.
          </p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <ActionButton 
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-ink-black text-paper-white font-display text-button px-6 py-3 rounded-sm brutalist-shadow hover:bg-on-surface-variant transition-all active:translate-y-1 active:shadow-none"
            title="Create New Content"
            actionText="Are you sure you want to create a new content entry?"
          >
            <PlusIcon className="size-5" />
            Create New
          </ActionButton>
        </div>
      </div>

      {/* Utility Bar: Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-paper-white p-4 border border-card-border rounded-sm brutalist-shadow">
        {/* Search Input */}
        <div className="relative w-full md:flex-1">
          <SearchIcon className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-outline" />
          <input
            className="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:border-ink-black focus:ring-0 pl-12 pr-4 py-3 text-body-md text-ink-black placeholder-on-surface-variant transition-colors rounded-none outline-none"
            placeholder="Search technical data, projects, or events..."
            type="text"
          />
        </div>
        {/* Filters */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <button className="flex-shrink-0 flex items-center gap-2 bg-surface-container-low border-2 border-outline-variant hover:border-ink-black px-4 py-2 rounded-full font-code text-label-code text-ink-black transition-colors">
            <FilterIcon className="size-[18px]" /> All Types
          </button>
          <button className="flex-shrink-0 bg-primary text-on-primary px-4 py-2 border-2 border-primary rounded-full font-code text-label-code transition-colors">
            Whitepapers
          </button>
          <button className="flex-shrink-0 bg-surface-container-low border-2 border-outline-variant hover:border-ink-black px-4 py-2 rounded-full font-code text-label-code text-ink-black transition-colors">
            Events
          </button>
          <button className="flex-shrink-0 bg-surface-container-low border-2 border-outline-variant hover:border-ink-black px-4 py-2 rounded-full font-code text-label-code text-ink-black transition-colors">
            Projects
          </button>
        </div>
      </div>

      {/* Content Grid (Bento Style Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Primary Content Area: Recent Whitepapers List */}
        <div className="md:col-span-8 flex flex-col gap-6">
          <h2 className="font-display text-headline-md flex items-center gap-2 text-ink-black">
            <DocumentIcon className="size-6" /> Recent Publications
          </h2>
          <div className="bg-paper-white border border-card-border rounded-sm overflow-hidden flex flex-col brutalist-shadow">
            {/* List Item 1 */}
            <div className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 border-b-2 border-outline-variant hover:bg-surface-container-lowest transition-colors relative">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-ink-black text-paper-white px-2 py-0.5 rounded-sm font-code text-[12px] uppercase">
                    Whitepaper
                  </span>
                  <span className="text-outline font-code text-[12px]">Published 2h ago</span>
                </div>
                <h3 className="font-display text-[20px] font-bold leading-tight mb-1 group-hover:text-primary transition-colors text-ink-black">
                  Quantum State Entanglement Protocols
                </h3>
                <p className="text-body-md text-on-surface-variant line-clamp-1">
                  Analysis of multi-node quantum network synchronization techniques.
                </p>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center gap-3 shrink-0">
                <ActionButton 
                  className="text-on-surface-variant hover:text-primary p-2 rounded-sm border-2 border-transparent hover:border-primary hover:bg-surface-container transition-colors" 
                  title="Edit Content"
                  actionText="Do you want to edit this content entry?"
                  aria-label="Edit “Quantum State Entanglement Protocols”"
                >
                  <EditIcon className="size-6" />
                </ActionButton>
                <ActionButton 
                  className="text-on-surface-variant hover:text-error p-2 rounded-sm border-2 border-transparent hover:border-error hover:bg-error-container transition-colors" 
                  title="Delete Content"
                  actionText="Are you sure you want to delete this content entry?"
                  aria-label="Delete “Quantum State Entanglement Protocols”"
                >
                  <TrashIcon className="size-6" />
                </ActionButton>
              </div>
            </div>
            {/* List Item 2 */}
            <div className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 border-b-2 border-outline-variant hover:bg-surface-container-lowest transition-colors relative">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-primary text-paper-white px-2 py-0.5 rounded-sm font-code text-[12px] uppercase">
                    Project Repo
                  </span>
                  <span className="text-outline font-code text-[12px]">Updated 1d ago</span>
                </div>
                <h3 className="font-display text-[20px] font-bold leading-tight mb-1 group-hover:text-primary transition-colors text-ink-black">
                  Neural Mesh V2 Core
                </h3>
                <p className="text-body-md text-on-surface-variant line-clamp-1">
                  Distributed training architecture for LLMs on edge devices.
                </p>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center gap-3 shrink-0">
                <button aria-label="Edit “Neural Mesh V2 Core”" className="text-on-surface-variant hover:text-primary p-2 rounded-sm border-2 border-transparent hover:border-primary hover:bg-surface-container transition-colors" type="button">
                  <EditIcon className="size-6" />
                </button>
                <button aria-label="Delete “Neural Mesh V2 Core”" className="text-on-surface-variant hover:text-error p-2 rounded-sm border-2 border-transparent hover:border-error hover:bg-error-container transition-colors" type="button">
                  <TrashIcon className="size-6" />
                </button>
              </div>
            </div>
            {/* List Item 3 */}
            <div className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 hover:bg-surface-container-lowest transition-colors relative">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-ink-black text-paper-white px-2 py-0.5 rounded-sm font-code text-[12px] uppercase">
                    Whitepaper
                  </span>
                  <span className="text-outline font-code text-[12px]">Draft</span>
                </div>
                <h3 className="font-display text-[20px] font-bold leading-tight mb-1 text-outline group-hover:text-primary transition-colors">
                  Ethical Guidelines for AI Automation
                </h3>
                <p className="text-body-md text-on-surface-variant line-clamp-1">
                  Internal review draft pending legal approval.
                </p>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center gap-3 shrink-0">
                <button aria-label="Edit “Ethical Guidelines for AI Automation”" className="text-on-surface-variant hover:text-primary p-2 rounded-sm border-2 border-transparent hover:border-primary hover:bg-surface-container transition-colors" type="button">
                  <EditIcon className="size-6" />
                </button>
                <button aria-label="Delete “Ethical Guidelines for AI Automation”" className="text-on-surface-variant hover:text-error p-2 rounded-sm border-2 border-transparent hover:border-error hover:bg-error-container transition-colors" type="button">
                  <TrashIcon className="size-6" />
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-4">
            <button className="font-display text-button text-primary hover:text-on-primary-fixed-variant flex items-center gap-2 transition-colors hover:underline">
              View All Publications <ArrowRightIcon className="size-6" />
            </button>
          </div>
        </div>

        {/* Secondary Content Area: Upcoming Events & Stats */}
        <div className="md:col-span-4 flex flex-col gap-8">
          {/* Events Widget */}
          <div className="bg-paper-white border border-card-border p-6 rounded-sm relative overflow-hidden brutalist-shadow">
            {/* Subtle background element */}
            <div className="absolute -right-10 -top-10 opacity-[0.03] pointer-events-none">
              <CalendarIcon className="size-[160px]" />
            </div>
            <div className="flex justify-between items-center mb-6 relative z-10">
              <h2 className="font-display text-[20px] text-ink-black font-bold flex items-center gap-2">
                <CalendarIcon className="size-6 text-primary" /> Events
              </h2>
              <ActionButton 
                className="text-primary hover:bg-surface-container p-1 rounded-sm border-2 border-transparent hover:border-primary transition-colors"
                title="Add Event"
                actionText="Create a new event?"
                aria-label="Add event"
              >
                <PlusIcon className="size-5" />
              </ActionButton>
            </div>
            <div className="flex flex-col gap-4 relative z-10">
              {/* Event Item */}
              <div className="flex gap-4 p-3 hover:bg-surface-container-lowest rounded-sm border-2 border-transparent hover:border-ink-black transition-all cursor-pointer">
                <div className="bg-surface-container text-center rounded-sm p-2 min-w-[60px] flex flex-col items-center justify-center border-2 border-transparent">
                  <span className="font-code text-error text-[12px] uppercase font-bold">Oct</span>
                  <span className="font-display text-[24px] font-bold text-ink-black">24</span>
                </div>
                <div>
                  <h4 className="font-display text-button text-ink-black font-bold leading-tight">AI Symposium 2024</h4>
                  <span className="text-[14px] text-on-surface-variant flex items-center gap-1 mt-1">
                    <ClockIcon className="size-3.5" /> 09:00 AM
                  </span>
                </div>
              </div>
              {/* Event Item */}
              <div className="flex gap-4 p-3 hover:bg-surface-container-lowest rounded-sm border-2 border-transparent hover:border-ink-black transition-all cursor-pointer">
                <div className="bg-surface-container text-center rounded-sm p-2 min-w-[60px] flex flex-col items-center justify-center border-2 border-transparent">
                  <span className="font-code text-error text-[12px] uppercase font-bold">Nov</span>
                  <span className="font-display text-[24px] font-bold text-ink-black">02</span>
                </div>
                <div>
                  <h4 className="font-display text-button text-ink-black font-bold leading-tight">Open Source Hackathon</h4>
                  <span className="text-[14px] text-on-surface-variant flex items-center gap-1 mt-1">
                    <ClockIcon className="size-3.5" /> 10:00 AM
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Widget */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-ink-black text-paper-white p-5 rounded-sm border border-card-border brutalist-shadow flex flex-col justify-between">
              <FolderIcon className="mb-4 size-6 text-primary-fixed" />
              <div>
                <div className="font-display text-[32px] font-bold leading-none mb-1">142</div>
                <div className="font-code text-[12px] text-outline-variant uppercase">Active Repos</div>
              </div>
            </div>
            <div className="bg-primary text-paper-white p-5 rounded-sm border border-card-border brutalist-shadow flex flex-col justify-between">
              <GroupsIcon className="mb-4 size-6 text-primary-fixed" />
              <div>
                <div className="font-display text-[32px] font-bold leading-none mb-1">89</div>
                <div className="font-code text-[12px] text-primary-fixed-dim uppercase">Contributors</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </main>
    </FadeIn>
  );
}
