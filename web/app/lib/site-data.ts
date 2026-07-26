/*
 * Single source for figures and events that appear in more than one place.
 *
 * These used to be duplicated inline: the home page claimed "12 Ventures
 * Launched" a few hundred pixels above "25+ Startups Launched", and its
 * "Upcoming Events" list shared no entries with /events. Anything rendered
 * twice belongs here so the two copies cannot drift apart again.
 *
 * TODO(content): every number and date below is carried over from the original
 * markup and still needs confirming against real records before launch.
 */

/**
 * The one public address for the hub. Anything that prints or links an email
 * reads from here so the footer and the legal pages can't drift apart.
 */
export const CONTACT_EMAIL = "contact@inovexhq.tech";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

export type ImpactStat = {
  value: number;
  suffix: string;
  label: string;
};

/** Headline figures for the home page "Global Impact" band. */
export const IMPACT_STATS: ImpactStat[] = [
  { value: 500, suffix: "+", label: "Innovators Trained" },
  { value: 25, suffix: "+", label: "Startups Launched" },
  { value: 100, suffix: "+", label: "Research Papers" },
];

/*
 * The incubator callout used to show its own "12 Ventures Launched", which
 * contradicted the 25+ above. Both describe the same metric, so both now read
 * from one place.
 */
export const VENTURES_LAUNCHED = IMPACT_STATS[1];
export const FUNDING_SECURED = "$50k+";

export type Partner = {
  name: string;
  /** Path under /public. Omit when no logo has been supplied yet. */
  logo?: string;
  /** Intrinsic size of the file, for next/image. */
  width?: number;
  height?: number;
  /**
   * Chip background and border. Defaults to white; set it when the artwork
   * has a dark background baked in, so the chip matches the logo instead of
   * framing it in a contrasting ring.
   */
  chipClass?: string;
};

/*
 * Partner row on the home page. Every partner now has real artwork, but
 * `logo` stays optional so the next one added can render as a wordmark
 * rather than forcing a placeholder file.
 *
 * Only BOSC and CodeForChange ship with transparency. The rest have their
 * background baked in at five different values — MistriVai #f4f4f4, CCT
 * white, KrixNova near-white, Sagea a solid blue tile and QubitsForChange a
 * near-black one — so they are rendered inside a chip rather than dropped
 * straight onto the warm band, where they would read as mismatched
 * rectangles rather than logos.
 */
export const CHIP_LIGHT = "bg-white border-ink-black/80";
export const CHIP_DARK = "bg-ink-black border-ink-black";

export const PARTNERS: Partner[] = [
  { name: "MistriVai", logo: "/partner-mistrivai.jpg", width: 512, height: 512 },
  { name: "KrixNova", logo: "/partner-krixnova.jpg", width: 512, height: 512 },
  { name: "BOSC", logo: "/partner-bosc.png", width: 512, height: 121 },
  { name: "CCT IT club", logo: "/partner-cct.jpg", width: 512, height: 512 },
  { name: "Sagea AI", logo: "/partner-sagea.jpg", width: 200, height: 200 },
  {
    name: "QubitsForChange",
    logo: "/partner-qfc.jpg",
    width: 200,
    height: 200,
    /* Light mark on a #060606 tile — a white chip would ring it in white. */
    chipClass: CHIP_DARK,
  },
  { name: "CodeForChange", logo: "/partner-cfc.png", width: 512, height: 260 },
  { name: "Dream IT club", logo: "/partner-dream.jpg", width: 512, height: 512 },
];

export type Service = {
  /** Short code shown in the card's mono badge. */
  code: string;
  title: string;
  body: string;
  /** What a client actually receives. Keeps the cards concrete. */
  deliverables: string[];
  /** Icon name resolved against SERVICE_ICONS on the page. */
  icon: string;
  /** Grid span on the services bento. */
  span: string;
  featured?: boolean;
};

/*
 * Commercial services. Inovex runs as a hub *and* takes client work, and the
 * site previously said nothing about the second half — there was no page a
 * prospective client could be sent to.
 *
 * "Xyz Management Systems" in the brief was a placeholder for bespoke
 * back-office builds, so it is written out as Custom Management Systems with
 * the common cases named.
 */
export const SERVICES: Service[] = [
  {
    code: "SVC_01",
    title: "Web Development",
    body: "Marketing sites, dashboards and web platforms built on a modern stack — responsive, accessible and fast by default.",
    deliverables: ["Marketing & product sites", "Admin dashboards", "Web apps & portals"],
    icon: "code",
    span: "lg:col-span-8",
    featured: true,
  },
  {
    code: "SVC_02",
    title: "App Development",
    body: "Cross-platform mobile applications from first wireframe through store submission.",
    deliverables: ["Android & iOS", "Store deployment"],
    icon: "chip",
    span: "lg:col-span-4",
  },
  {
    code: "SVC_03",
    title: "Custom Management Systems",
    body: "Bespoke back-office systems built to how an organisation actually works, rather than bent around off-the-shelf software.",
    deliverables: ["School management", "Inventory & stock", "Billing & invoicing", "Reporting"],
    icon: "database",
    span: "lg:col-span-6",
  },
  {
    code: "SVC_04",
    title: "Content Creation",
    body: "Written, visual and social content that gives a technical organisation a voice people follow.",
    deliverables: ["Brand & social content", "Technical writing"],
    icon: "document",
    span: "lg:col-span-3",
  },
  {
    code: "SVC_05",
    title: "Video Editing",
    body: "Post-production for launch films, event recaps, course material and social cutdowns.",
    deliverables: ["Promos & recaps", "Course material"],
    icon: "analytics",
    span: "lg:col-span-3",
  },
  {
    code: "SVC_06",
    title: "Something else?",
    body: "The list above is where most engagements start, not where our capability stops. Bring the problem and we will scope it.",
    deliverables: [],
    icon: "hub",
    span: "lg:col-span-12",
  },
];

export type MicroDegree = {
  code: string;
  title: string;
  body: string;
  duration: string;
  outcomes: string[];
};

/*
 * TODO(content): durations are indicative and need confirming against the
 * real programme schedule before launch, like the figures above.
 */
export const MICRO_DEGREES: MicroDegree[] = [
  {
    code: "MD_01",
    title: "Full-Stack Web",
    body: "From HTML fundamentals to deploying a database-backed application you built yourself.",
    duration: "12 weeks",
    outcomes: ["Portfolio project", "Deployment experience", "Certificate"],
  },
  {
    code: "MD_02",
    title: "Mobile Development",
    body: "Build and ship a cross-platform application, ending with a real store submission.",
    duration: "10 weeks",
    outcomes: ["Published app", "Store workflow", "Certificate"],
  },
  {
    code: "MD_03",
    title: "Content & Video",
    body: "Production skills for teams that need to tell their own story — shooting, editing and publishing.",
    duration: "8 weeks",
    outcomes: ["Showreel", "Publishing workflow", "Certificate"],
  },
];

export type EventSpeaker = {
  name: string;
  role: string;
};

export type SiteEvent = {
  /** ISO date — the single authority for what gets displayed. */
  date: string;
  tag: string;
  tagClass: string;
  mode: string;
  modeClass: string;
  time?: string;
  title: string;
  body: string;
  speakers: EventSpeaker[];
  cta: string;
};

/*
 * Ordered soonest-first. The home page shows the first three; /events shows
 * all of them, so the two lists can no longer disagree.
 */
export const EVENTS: SiteEvent[] = [
  {
    date: "2026-10-15",
    tag: "#workshop",
    tagClass: "bg-primary text-on-primary",
    mode: "Virtual",
    modeClass: "bg-primary-fixed text-on-primary-fixed",
    time: "14:00 – 16:30 EST",
    title: "Introduction to Quantum Machine Learning Algorithms",
    body: "Dive deep into the intersection of quantum computing and machine learning. We will explore basic variational quantum circuits and their applications in data classification.",
    speakers: [{ name: "Dr. Sarah Jenkins", role: "Lead Researcher, Q-Labs" }],
    cta: "RSVP Now",
  },
  {
    date: "2026-10-22",
    tag: "#townhall",
    tagClass: "bg-ink-black text-paper-white",
    mode: "In-person",
    modeClass: "bg-tertiary-fixed text-on-tertiary-fixed",
    title: "Q4 Community Roadmap & Strategy",
    body: "Join the core team as we outline the strategic initiatives for the upcoming quarter. Open floor for community feedback and project proposals.",
    speakers: [],
    cta: "RSVP Now",
  },
  {
    date: "2026-11-05",
    tag: "#showcase",
    tagClass: "bg-accent-electric text-white",
    mode: "Hybrid",
    modeClass: "bg-secondary-container text-on-secondary-container",
    title: "Fall Innovation Showcase",
    body: "A curated exhibition of the top grassroots projects developed within the hub over the last 6 months. Networking and demo stations available.",
    speakers: [],
    cta: "More Info",
  },
];

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
] as const;

/**
 * Splits an ISO date into the day/month pair the event cards display, plus a
 * machine-readable value for <time dateTime>. Parsed as UTC and formatted from
 * a fixed table so the server and client can't disagree about the day.
 */
export function eventDateParts(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`);
  return {
    iso,
    day: String(date.getUTCDate()).padStart(2, "0"),
    month: MONTHS[date.getUTCMonth()],
    label: `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`,
  };
}

/** Initials for avatar fallbacks, e.g. "Dr. Sarah Jenkins" -> "SJ". */
export function initials(name: string): string {
  return name
    .replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
