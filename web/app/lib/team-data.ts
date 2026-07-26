export type Person = {
  name: string;
  role: string;
  body: string;
  tags: string[];
  /**
   * `image: null` renders an initials monogram instead of a photo.
   * Use null rather than a placeholder/stock image when a real portrait
   * isn't available yet — reusing another member's photo or a generic
   * stock avatar is worse than the monogram.
   */
  image: string | null;
};

export type TeamCategory = "leadership" | "executive" | "engineer" | "UI/UXDesigner" | "IT Team" ;

export const TABS: { key: TeamCategory; label: string }[] = [
  { key: "leadership", label: "Leadership" },
  { key: "executive", label: "Executive" },
  { key: "engineer", label: "Engineer" },
  { key: "UI/UXDesigner", label: "UI/UX Designer" },
 {key: "IT Team", label: "IT Team" }
];

export const TEAM: Record<TeamCategory, Person[]> = {
  leadership: [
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
  ],
  executive: [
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
  ],
  engineer: [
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
  ],
  "UI/UXDesigner": [
    {
      name: "Priya Basnet",
      role: "Community Coordinator",
      body: "Keeping members connected and events running on schedule.",
      tags: ["#community", "#events"],
      image: null,
    },
  ],
    "IT Team": [
    {
      name: "Chessman",
      role: "IT Support Specialist",
      body: "Keeping members connected and events running on schedule.",
      tags: ["#community", "#events"],
      image: null,
    },
  ],
};
