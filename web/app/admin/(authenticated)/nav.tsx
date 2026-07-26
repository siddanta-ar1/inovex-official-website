import {
  AnalyticsIcon,
  CalendarIcon,
  CubeIcon,
  FolderIcon,
  GroupsIcon,
  HubIcon,
  RocketIcon,
  SendIcon,
  ShieldIcon,
  TerminalIcon,
} from "../../components/icons";

/*
 * The admin navigation, in one place.
 *
 * Both the sidebar and the topbar read from it — the topbar previously
 * duplicated the link list to look up the current page's title, so renaming a
 * panel meant editing two arrays and forgetting the second one left the
 * heading stale.
 *
 * Grouped rather than flat. A flat list of ten items gives an operator no way
 * to build a mental model of the system, and the five that existed before were
 * already three unrelated jobs — publishing, reviewing people, and configuring
 * the install — presented as one undifferentiated column.
 */

export type AdminNavItem = {
  href: string;
  label: string;
  /** Sidebar-only one-liner. The panel's own <PageHeader> carries the full lead. */
  hint: string;
  icon: (props: { className?: string }) => React.ReactNode;
};

export type AdminNavGroup = {
  label: string;
  items: AdminNavItem[];
};

export const ADMIN_NAV: AdminNavGroup[] = [
  {
    label: "Overview",
    items: [
      {
        href: "/admin/dashboard",
        label: "Dashboard",
        hint: "Platform activity at a glance",
        icon: AnalyticsIcon,
      },
    ],
  },
  {
    label: "Content",
    items: [
      {
        href: "/admin/content",
        label: "Library",
        hint: "Everything the public site publishes",
        icon: FolderIcon,
      },
      {
        href: "/admin/events",
        label: "Events",
        hint: "Workshops, town halls and showcases",
        icon: CalendarIcon,
      },
      {
        href: "/admin/projects",
        label: "Projects",
        hint: "Showcase work, repositories, case studies",
        icon: CubeIcon,
      },
      {
        href: "/admin/team",
        label: "Team",
        hint: "The roster on /team",
        icon: GroupsIcon,
      },
      {
        href: "/admin/partners",
        label: "Partners",
        hint: "Logos and partner records",
        icon: HubIcon,
      },
    ],
  },
  {
    label: "Community",
    items: [
      {
        href: "/admin/applications",
        label: "Applications",
        hint: "The incubator pipeline",
        icon: RocketIcon,
      },
      {
        href: "/admin/messages",
        label: "Messages",
        hint: "Contact form submissions",
        icon: SendIcon,
      },
      {
        href: "/admin/users",
        label: "Users",
        hint: "Accounts and role assignments",
        icon: ShieldIcon,
      },
    ],
  },
  {
    label: "System",
    items: [
      {
        href: "/admin/settings",
        label: "Settings",
        hint: "Site configuration and maintenance",
        icon: TerminalIcon,
      },
    ],
  },
];

/** Flat view, for lookups that do not care about grouping. */
export const ADMIN_NAV_ITEMS: AdminNavItem[] = ADMIN_NAV.flatMap(
  (group) => group.items,
);

/**
 * Resolves a pathname to its nav entry and the group it sits in.
 *
 * Matches on the segment prefix rather than equality so a future detail route
 * (/admin/events/fall-showcase) still highlights Events and still gives the
 * topbar a title, instead of falling back to "Admin".
 */
export function findNavEntry(pathname: string): {
  group: AdminNavGroup;
  item: AdminNavItem;
} | null {
  for (const group of ADMIN_NAV) {
    for (const item of group.items) {
      if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
        return { group, item };
      }
    }
  }
  return null;
}
