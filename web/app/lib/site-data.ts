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

export type NavChild = { label: string; href: string };
export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

/*
 * The site's information architecture, in one place. The header dropdowns, the
 * mobile accordion and the footer sitemap all render from this — previously the
 * header kept its own six-item array and the footer an unrelated set of three
 * columns, so the two disagreed about what the site even contained.
 *
 * Children deep-link to sections rather than to routes of their own. Every
 * `#fragment` below has a matching `id` with `scroll-mt-*` on the hub page, so
 * the anchor clears the fixed header instead of landing under it. Adding a
 * child therefore means adding the section too — a link here with no anchor
 * there scrolls nowhere and looks broken.
 */
export const NAV_TREE: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Web Development", href: "/services#web-development" },
      { label: "Mobile Development", href: "/services#mobile-development" },
      { label: "Cloud & DevOps", href: "/services#cloud-devops" },
      { label: "Cybersecurity", href: "/services#cybersecurity" },
      { label: "AI Solutions", href: "/services#ai-solutions" },
      { label: "UI/UX Design", href: "/services#ui-ux-design" },
    ],
  },
 
  {
    label: "Initiatives",
    href: "/initiatives",
    children: [
      { label: "Learning Tracks", href: "/initiatives#learning-tracks" },
      { label: "Workshops", href: "/initiatives#workshops" },
      { label: "Hackathons", href: "/initiatives#hackathons" },
      { label: "Student Ambassador Program", href: "/initiatives#ambassadors" },
      /* Community keeps its own route: it predates this tree and is linked
       * from the header CTA, /team and elsewhere. Only its parent changed. */
      { label: "Community", href: "/community" },
    ],
  },
  {
    label: "Research",
    href: "/research",
    children: [
      { label: "Publications", href: "/research#publications" },
      { label: "Open Source", href: "/research#open-source" },
      { label: "Case Studies", href: "/research#case-studies" },
      { label: "AI Lab", href: "/research#ai-lab" },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "Client Projects", href: "/projects#client-projects" },
      { label: "Open Source", href: "/projects#open-source" },
      { label: "Portfolio", href: "/projects#portfolio" },
    ],
  },
  {
    label: "Career",
    href: "/career",
    children: [
      { label: "Jobs", href: "/career#jobs" },
      { label: "Internships", href: "/career#internships" },
      { label: "Life at Inovex", href: "/career#life" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  {label: "Team", href: "/team"},
  
];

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
/* Must NOT flip: the QubitsForChange artwork has a black tile baked in, so a
 * chip that turned white in dark mode would ring it in white — the exact
 * problem the dark chip exists to avoid. */
export const CHIP_DARK = "bg-band-ink border-band-ink";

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
  /** Anchor id on /services. Must match the NAV_TREE child fragment. */
  slug: string;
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
    slug: "web-development",
    title: "Web Development",
    body: "Marketing sites, dashboards and web platforms built on a modern stack — responsive, accessible and fast by default.",
    deliverables: ["Marketing & product sites", "Admin dashboards", "Web apps & portals"],
    icon: "code",
    span: "lg:col-span-8",
    featured: true,
  },
  {
    code: "SVC_02",
    slug: "mobile-development",
    title: "Mobile Development",
    body: "Cross-platform mobile applications from first wireframe through store submission.",
    deliverables: ["Android & iOS", "Store deployment"],
    icon: "chip",
    span: "lg:col-span-4",
  },
  {
    code: "SVC_03",
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    body: "Deployment pipelines, infrastructure-as-code and observability, so shipping stops being an event and becomes routine.",
    deliverables: ["CI/CD pipelines", "Container orchestration", "Monitoring & alerting"],
    icon: "server",
    span: "lg:col-span-6",
  },
  {
    code: "SVC_04",
    slug: "cybersecurity",
    title: "Cybersecurity",
    body: "Assessment and hardening for teams that need to know where they stand before someone else finds out for them.",
    deliverables: ["Security audits", "Penetration testing", "Incident response"],
    icon: "shield",
    span: "lg:col-span-6",
  },
  {
    code: "SVC_05",
    slug: "ai-solutions",
    title: "AI Solutions",
    body: "Applied machine learning that answers a real business question — scoped against your data rather than a demo dataset.",
    deliverables: ["Model development", "LLM integration", "Data pipelines"],
    icon: "psychology",
    span: "lg:col-span-6",
  },
  {
    code: "SVC_06",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    body: "Research, interface design and design systems — the part that decides whether any of the above gets used.",
    deliverables: ["User research", "Design systems", "Prototyping"],
    icon: "edit",
    span: "lg:col-span-6",
  },
];

/*
 * Offerings that predate the current navigation tree. They are real work we
 * take on, but they are not top-level nav entries, so they render as a
 * secondary row on /services rather than being deleted outright.
 */
export const ADDITIONAL_SERVICES: Service[] = [
  {
    code: "SVC_07",
    slug: "management-systems",
    title: "Custom Management Systems",
    body: "Bespoke back-office systems built to how an organisation actually works, rather than bent around off-the-shelf software.",
    deliverables: ["School management", "Inventory & stock", "Billing & invoicing", "Reporting"],
    icon: "database",
    span: "lg:col-span-6",
  },
  {
    code: "SVC_08",
    slug: "content-creation",
    title: "Content Creation",
    body: "Written, visual and social content that gives a technical organisation a voice people follow.",
    deliverables: ["Brand & social content", "Technical writing"],
    icon: "document",
    span: "lg:col-span-3",
  },
  {
    code: "SVC_09",
    slug: "video-editing",
    title: "Video Editing",
    body: "Post-production for launch films, event recaps, course material and social cutdowns.",
    deliverables: ["Promos & recaps", "Course material"],
    icon: "analytics",
    span: "lg:col-span-3",
  },
  {
    code: "SVC_10",
    slug: "something-else",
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

/*
 * ---------------------------------------------------------------------------
 * Sections introduced by the navigation tree.
 *
 * TODO(content): every entry below is scaffolding written to give each nav
 * child a real section to land on. Roles, dates, repo names and metrics are
 * placeholders and must be replaced with real records before launch — same
 * caveat as the figures at the top of this file.
 * ---------------------------------------------------------------------------
 */

export type TrackStep = { title: string; body: string };

export type LearningTrack = {
  code: string;
  /** Icon name resolved on the page, keeping this file free of JSX imports. */
  icon: string;
  title: string;
  body: string;
  steps: TrackStep[];
  cta: string;
  featured?: boolean;
};

/*
 * These roadmaps used to be the whole of /career, back when that route was
 * "Start Learning". The nav tree makes /career mean jobs and hiring, so the
 * curriculum moved here — under Initiatives > Learning Tracks, which is where
 * the tree puts it. The phase breakdowns are carried over verbatim.
 */
export const LEARNING_TRACKS: LearningTrack[] = [
  {
    code: "TRK-01",
    icon: "code",
    title: "Software Engineering",
    body: "Master modern software architecture, robust systems, and scalable development practices.",
    steps: [
      {
        title: "Foundations",
        body: "Data structures, algorithms, and core language proficiency (Python/Go).",
      },
      {
        title: "Advanced Systems",
        body: "Distributed systems, microservices, and high-performance computing labs.",
      },
      {
        title: "Project Build",
        body: "End-to-end capstone project with industry mentorship.",
      },
    ],
    cta: "Start Track",
  },
  {
    code: "TRK-02",
    icon: "shield",
    title: "Cybersecurity",
    body: "Defend critical infrastructure, understand threat vectors, and master cryptography.",
    steps: [
      {
        title: "Network Basics",
        body: "Protocols, packet analysis, and system administration fundamentals.",
      },
      {
        title: "Offensive/Defensive Labs",
        body: "Penetration testing environments, SOC simulations, and incident response.",
      },
      {
        title: "Red Team Capstone",
        body: "Live CTF engagement and final security audit report.",
      },
    ],
    cta: "Enroll Now",
    featured: true,
  },
  {
    code: "TRK-03",
    icon: "psychology",
    title: "AI & Machine Learning",
    body: "Train models, process massive datasets, and deploy intelligent applications.",
    steps: [
      {
        title: "Math & Data",
        body: "Linear algebra, statistics, and data wrangling with Pandas/NumPy.",
      },
      {
        title: "Model Architecture",
        body: "Deep learning frameworks, neural networks, and optimization techniques.",
      },
      {
        title: "Production Deployment",
        body: "Deploying ML models at scale, MLOps, and monitoring.",
      },
    ],
    cta: "Start Track",
  },
];

/*
 * Records a visitor could act on — apply to a role, click through to a repo,
 * cite a client metric — are gated on this flag rather than being shown because
 * they exist in the file. Everything below is currently scaffolding, so it is
 * all `verified: false` by omission and the sections render an empty state that
 * says so.
 *
 * Set `verified: true` on an entry once it is a real record. Do not flip a
 * whole array at once: the point is that nobody applies to a job that does not
 * exist, or follows a link to a repository that was never published.
 */
export type Verifiable = { verified?: boolean };

export function onlyVerified<T extends Verifiable>(items: T[]): T[] {
  return items.filter((item) => item.verified);
}

export type Workshop = {
  title: string;
  format: string;
  level: string;
  body: string;
};

export const WORKSHOPS: Workshop[] = [
  {
    title: "Ship Your First API",
    format: "Half day · Virtual",
    level: "Beginner",
    body: "Build, document and deploy a REST service end to end. You leave with it running on a public URL.",
  },
  {
    title: "Practical Threat Modelling",
    format: "Full day · In-person",
    level: "Intermediate",
    body: "Walk a real architecture diagram and find where it breaks, using the same checklist we run on client audits.",
  },
  {
    title: "Fine-Tuning Small Models",
    format: "Two evenings · Hybrid",
    level: "Advanced",
    body: "Adapt an open-weight model to a narrow task on a single GPU, and measure whether it actually beat the prompt.",
  },
];

export type Hackathon = {
  name: string;
  cadence: string;
  body: string;
  format: string;
};

export const HACKATHONS: Hackathon[] = [
  {
    name: "Inovex Annual Hackathon",
    cadence: "Every spring · 48 hours",
    format: "In-person",
    body: "Our flagship build weekend. Mixed teams of students and mentors ship something demonstrable against an open brief.",
  },
  {
    name: "Sprint Nights",
    cadence: "Monthly · One evening",
    format: "Hybrid",
    body: "A single-sitting build with a tight constraint. Low stakes, and the usual on-ramp for first-time participants.",
  },
  {
    name: "Partner Challenges",
    cadence: "Quarterly",
    format: "Varies",
    body: "Briefs set by partner organisations, judged by them, with the strongest teams routed into the placement pipeline.",
  },
];

export type AmbassadorBenefit = {
  title: string;
  body: string;
};

export const AMBASSADOR_BENEFITS: AmbassadorBenefit[] = [
  {
    title: "Run your own chapter",
    body: "Host sessions on your campus with our curriculum, budget and speakers behind you.",
  },
  {
    title: "Direct mentorship",
    body: "A named mentor from the core team, and a standing invitation to internal engineering reviews.",
  },
  {
    title: "First call on placements",
    body: "Ambassadors are the first cohort considered for paid internships and client project teams.",
  },
  {
    title: "Conference support",
    body: "Travel and ticket support when you are speaking or representing the hub.",
  },
];

export type Repo = Verifiable & {
  name: string;
  description: string;
  language: string;
  href: string;
};

/* TODO(content): confirm these repositories exist and are public before launch. */
export const OPEN_SOURCE_REPOS: Repo[] = [
  {
    name: "neuralnet-topology",
    description: "WebGL renderer for live neural network activation graphs.",
    language: "TypeScript",
    href: "https://github.com/inovex-ar1",
  },
  {
    name: "edge-fl-toolkit",
    description: "Federated learning primitives for constrained edge devices.",
    language: "Python",
    href: "https://github.com/inovex-ar1",
  },
  {
    name: "pqc-reference",
    description: "Reference implementations of post-quantum key exchange.",
    language: "Rust",
    href: "https://github.com/inovex-ar1",
  },
];

export type CaseStudy = Verifiable & {
  client: string;
  sector: string;
  challenge: string;
  outcome: string;
  metric: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    client: "Regional Education Board",
    sector: "Education",
    challenge: "Attendance and results were tracked across dozens of incompatible spreadsheets.",
    outcome: "A single management system replacing the spreadsheet sprawl, adopted across every school in the district.",
    metric: "40+ schools onboarded",
  },
  {
    client: "Logistics Operator",
    sector: "Supply chain",
    challenge: "Dispatch decisions were made from data that was already a day stale.",
    outcome: "A live routing dashboard fed by a rebuilt ingestion pipeline.",
    metric: "18% fewer empty runs",
  },
  {
    client: "Fintech Startup",
    sector: "Finance",
    challenge: "A pre-audit security review before their first enterprise contract.",
    outcome: "Full penetration test, prioritised remediation plan, and a re-test to confirm the fixes held.",
    metric: "Audit passed first attempt",
  },
];

export type Opening = Verifiable & {
  role: string;
  team: string;
  type: string;
  location: string;
};

/* TODO(content): these are illustrative. Replace with real openings, or hide
 * the section entirely when nothing is being advertised. */
export const JOB_OPENINGS: Opening[] = [
  { role: "Full-Stack Engineer", team: "Client Delivery", type: "Full-time", location: "Hybrid" },
  { role: "Security Analyst", team: "Cybersecurity", type: "Full-time", location: "On-site" },
  { role: "ML Engineer", team: "AI Lab", type: "Full-time", location: "Remote" },
  { role: "Product Designer", team: "Design", type: "Contract", location: "Remote" },
];

export const INTERNSHIPS: Opening[] = [
  { role: "Web Development Intern", team: "Client Delivery", type: "3 months", location: "Hybrid" },
  { role: "Research Intern", team: "AI Lab", type: "6 months", location: "On-site" },
  { role: "Design Intern", team: "Design", type: "3 months", location: "Remote" },
];

export type LifeValue = {
  title: string;
  body: string;
};

export const LIFE_AT_INOVEX: LifeValue[] = [
  {
    title: "You ship in your first month",
    body: "New joiners are on a live engagement immediately, paired with someone senior. Nobody spends a quarter shadowing.",
  },
  {
    title: "Teaching is part of the job",
    body: "Everyone delivering client work also teaches. It is the fastest way we know to find the gaps in your own understanding.",
  },
  {
    title: "Open source by default",
    body: "Anything not client-confidential goes public. Your work stays yours to point at after you leave.",
  },
  {
    title: "Deliberately mixed teams",
    body: "Students, interns and senior engineers sit on the same project teams rather than in separate tiers.",
  },
];

/*
 * Pre-addressed enquiries. The site was full of buttons — RSVP Now, Download,
 * Live Demo — rendered as <button type="button"> with no handler, so pressing
 * them did nothing at all. Each is now a link, and these build the address so
 * the subject line arrives filled in.
 */
export function enquiryMailto(subject: string): string {
  return `${CONTACT_MAILTO}?subject=${encodeURIComponent(subject)}`;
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

/*
 * ---------------------------------------------------------------------------
 * Records that the admin panel and a public page both render.
 *
 * TEAM and SHOWCASE_PROJECTS previously lived as private consts inside
 * app/team/page.tsx and app/projects/page.tsx. /admin/team and /admin/projects
 * list the same records, and a second copy would have let the admin panel show
 * a roster the public page had already changed. Same reasoning as
 * VENTURES_LAUNCHED above: one metric, one place.
 * ---------------------------------------------------------------------------
 */

export type TeamMember = {
  name: string;
  role: string;
  body: string;
  tags: string[];
  /**
   * Path under /public, or null to render an initials monogram instead.
   *
   * Two members previously reused a colleague's portrait file, which showed
   * the wrong person's face next to their name. Alok is null on purpose: the
   * file supplied for him was a generic grey silhouette avatar rather than a
   * photograph of him. The branded monogram is both more honest and better
   * looking than stock filler, so it stands until a real portrait exists.
   */
  image: string | null;
};

export const TEAM: TeamMember[] = [
  {
    name: "Aashutosh Devkota",
    role: "Founder & CEO",
    body: "Leading the vision and strategy for Inovex Innovation Hub.",
    tags: ["#vision", "#leadership"],
    image: "/team-aashutosh.jpg",
  },
  {
    name: "Siddanta Sodari",
    role: "Innovation Manager",
    body: "Core contributor and early stage architect.",
    tags: ["#core", "#architecture"],
    image: "/team-siddanta.jpg",
  },
  {
    name: "Dipesh Timilsina",
    role: "Execution Manager",
    body: "Driving the engineering and development ecosystem.",
    tags: ["#engineering", "#dev"],
    image: "/team-dipesh.jpg",
  },
  {
    name: "Bibhid Dawadi",
    role: "Outreach Manager",
    body: "Managing operations and community growth.",
    tags: ["#operations", "#community"],
    image: "/team-bibhid.jpg",
  },
  {
    name: "Alok Shrestha",
    role: "Tech Manager",
    body: "Spearheading tech initiatives and mentorship.",
    tags: ["#mentorship", "#tech"],
    image: null,
  },
  {
    name: "Neerajan Subedi",
    role: "Project Manager",
    body: "Building scalable infrastructure and systems.",
    tags: ["#infrastructure", "#systems"],
    image: "/team-neerajan.jpg",
  },
];

export type ShowcaseProject = {
  /** Matches a filter id on /projects. */
  category: "research" | "open-source" | "startups";
  tag: string;
  tagClass: string;
  title: string;
  body: string;
  tags: string[];
  image: string;
  cta: string;
  ctaClass: string;
  /** null when no detail route exists yet — the card renders without a link. */
  href: string | null;
};

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    category: "research",
    tag: "RESEARCH",
    tagClass: "bg-primary text-on-primary",
    title: "NeuralNet Topology Visualizer",
    body: "An interactive tool for visualizing complex neural network architectures in real-time, designed to assist AI researchers in debugging model topologies.",
    tags: ["#python", "#d3.js", "#tensorflow"],
    image: "/project-neuralnet.jpg",
    cta: "Repository",
    ctaClass:
      "card-edge bg-paper-white text-ink-black hover:bg-surface-container",
    href: "/projects/neuralnet-topology-visualizer",
  },
  {
    category: "startups",
    tag: "INCUBATOR",
    tagClass: "bg-ink-black text-paper-white",
    title: "EcoChain Metrics",
    body: "A blockchain-based supply chain transparency platform that allows consumers to verify the ecological footprint of everyday products.",
    tags: ["#solidity", "#react", "#web3"],
    image: "/project-ecochain.jpg",
    cta: "Live Demo",
    ctaClass: "bg-primary text-on-primary card-edge",
    /* No EcoChain detail route exists yet. This previously pointed at
     * /startups/datamesh-io — a different company's profile. Left without a
     * destination until the real page lands. */
    href: null,
  },
];
