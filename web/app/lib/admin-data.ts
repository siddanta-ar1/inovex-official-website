/*
 * Fixtures for the admin panels that have no public-site source.
 *
 * Events, projects, team, partners and openings all render from site-data.ts,
 * because a public page already publishes them — see TEAM and
 * SHOWCASE_PROJECTS there. The records below are the other half: accounts,
 * incubator applications and contact-form submissions never appear on the
 * public site, so there is nothing to read them from yet.
 *
 * TODO(backend): these are sample rows, not a data source. Every panel that
 * lists them is read-only — mutations route through <AdminAction>, which opens
 * a confirmation dialog and then does nothing — so nothing here is presented
 * as editable state. Replace with real queries when the admin API lands.
 */

export type AdminRole = "Owner" | "Admin" | "Moderator" | "Editor" | "Viewer";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: "Active" | "Invited" | "Suspended";
  lastActive: string;
};

export const ADMIN_USERS: AdminUser[] = [
  {
    id: "USR_001",
    name: "Aashutosh Devkota",
    email: "aashutosh@inovexhq.tech",
    role: "Owner",
    status: "Active",
    lastActive: "2026-07-26",
  },
  {
    id: "USR_002",
    name: "Siddanta Sodari",
    email: "siddanta@inovexhq.tech",
    role: "Admin",
    status: "Active",
    lastActive: "2026-07-26",
  },
  {
    id: "USR_003",
    name: "Dipesh Timilsina",
    email: "dipesh@inovexhq.tech",
    role: "Admin",
    status: "Active",
    lastActive: "2026-07-25",
  },
  {
    id: "USR_004",
    name: "Bibhid Dawadi",
    email: "bibhid@inovexhq.tech",
    role: "Moderator",
    status: "Active",
    lastActive: "2026-07-24",
  },
  {
    id: "USR_005",
    name: "Alok Shrestha",
    email: "alok@inovexhq.tech",
    role: "Editor",
    status: "Active",
    lastActive: "2026-07-22",
  },
  {
    id: "USR_006",
    name: "Neerajan Subedi",
    email: "neerajan@inovexhq.tech",
    role: "Editor",
    status: "Invited",
    lastActive: "—",
  },
  {
    id: "USR_007",
    name: "Elena Rostova",
    email: "elena@qubitsforchange.org",
    role: "Viewer",
    status: "Suspended",
    lastActive: "2026-05-11",
  },
];

/** Ordered strongest-access first, so the roles table reads as a hierarchy. */
export const ROLE_CAPABILITIES: {
  role: AdminRole;
  scope: string;
  canPublish: boolean;
  canManageUsers: boolean;
}[] = [
  { role: "Owner", scope: "Everything, including billing and destructive actions.", canPublish: true, canManageUsers: true },
  { role: "Admin", scope: "All content and community records. Cannot remove an Owner.", canPublish: true, canManageUsers: true },
  { role: "Moderator", scope: "Applications, messages and community records.", canPublish: true, canManageUsers: false },
  { role: "Editor", scope: "Draft and edit content. Publishing needs review.", canPublish: false, canManageUsers: false },
  { role: "Viewer", scope: "Read-only access to every panel.", canPublish: false, canManageUsers: false },
];

export type ApplicationStage =
  | "Applied"
  | "Screening"
  | "Interviewing"
  | "Active"
  | "Alumni"
  | "Declined";

export type IncubatorApplication = {
  id: string;
  startup: string;
  founder: string;
  email: string;
  industry: string;
  stage: ApplicationStage;
  submitted: string;
};

export const APPLICATIONS: IncubatorApplication[] = [
  { id: "APP_1041", startup: "Nexus Core", founder: "Elena Rostova", email: "elena@nexuscore.dev", industry: "AI", stage: "Active", submitted: "2026-02-14" },
  { id: "APP_1039", startup: "Vault Ledger", founder: "Marcus Chen", email: "marcus@vaultledger.io", industry: "Web3", stage: "Interviewing", submitted: "2026-06-02" },
  { id: "APP_1036", startup: "SynthNet", founder: "Sarah Jenkins", email: "sarah@synthnet.ai", industry: "Security", stage: "Screening", submitted: "2026-06-19" },
  { id: "APP_1033", startup: "Loamly", founder: "Priya Raman", email: "priya@loamly.farm", industry: "Climate", stage: "Applied", submitted: "2026-07-09" },
  { id: "APP_1030", startup: "Kettle", founder: "Tom Achebe", email: "tom@kettle.app", industry: "Fintech", stage: "Applied", submitted: "2026-07-21" },
  { id: "APP_0994", startup: "Oculus Vision", founder: "David Kim", email: "david@oculusvision.co", industry: "AI", stage: "Alumni", submitted: "2025-03-30" },
  { id: "APP_0987", startup: "Bellwether", founder: "Ana Duarte", email: "ana@bellwether.sh", industry: "Security", stage: "Declined", submitted: "2025-01-18" },
];

export type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  preview: string;
  received: string;
  topic: "Services" | "Incubator" | "Community" | "Careers" | "Press";
  status: "Unread" | "Open" | "Answered";
};

export const MESSAGES: Message[] = [
  {
    id: "MSG_318",
    name: "Rita Poudel",
    email: "rita.poudel@dreamitclub.np",
    subject: "Chapter partnership for the autumn cohort",
    preview:
      "We run a 200-member club at the Kathmandu campus and would like to host one of your ambassador sessions in October.",
    received: "2026-07-26",
    topic: "Community",
    status: "Unread",
  },
  {
    id: "MSG_317",
    name: "James Whitfield",
    email: "j.whitfield@regionaledu.gov",
    subject: "Follow-up on the schools management system",
    preview:
      "The board approved phase two. Can we get a scoping call in the first week of August to agree the rollout order?",
    received: "2026-07-25",
    topic: "Services",
    status: "Unread",
  },
  {
    id: "MSG_315",
    name: "Priya Raman",
    email: "priya@loamly.farm",
    subject: "Question about the incubator application",
    preview:
      "I submitted Loamly two weeks ago and wanted to check whether you need our financial projections at this stage.",
    received: "2026-07-23",
    topic: "Incubator",
    status: "Open",
  },
  {
    id: "MSG_312",
    name: "Sunita Karki",
    email: "sunita.karki@proton.me",
    subject: "ML Engineer role — portfolio",
    preview:
      "Applying for the AI Lab opening. Three years on recommendation systems, links to my published work attached.",
    received: "2026-07-21",
    topic: "Careers",
    status: "Answered",
  },
  {
    id: "MSG_308",
    name: "Daniel Osei",
    email: "d.osei@techweekly.africa",
    subject: "Interview request — grassroots innovation hubs",
    preview:
      "Writing a feature on student-led hubs across the region and would like 30 minutes with your founder.",
    received: "2026-07-18",
    topic: "Press",
    status: "Answered",
  },
];

export type ActivityEntry = {
  actor: string;
  action: string;
  target: string;
  when: string;
};

export const ACTIVITY_LOG: ActivityEntry[] = [
  { actor: "System", action: "Incubator application received", target: "Kettle", when: "12 minutes ago" },
  { actor: "Bibhid Dawadi", action: "Moved application to Interviewing", target: "Vault Ledger", when: "2 hours ago" },
  { actor: "Siddanta Sodari", action: "Published event", target: "Fall Innovation Showcase", when: "5 hours ago" },
  { actor: "System", action: "Nightly backup completed", target: "inovex-web", when: "9 hours ago" },
  { actor: "Dipesh Timilsina", action: "Updated role to Editor", target: "Alok Shrestha", when: "Yesterday" },
  { actor: "Aashutosh Devkota", action: "Invited a new editor", target: "Neerajan Subedi", when: "2 days ago" },
];

/** Formats an ISO date for table cells. Fixed table, so SSR and the client agree. */
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

export function adminDate(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const date = new Date(`${iso}T00:00:00Z`);
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}
