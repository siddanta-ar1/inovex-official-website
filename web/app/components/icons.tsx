/*
 * Inline replacements for the Material Symbols used in the Stitch export,
 * so the page makes no external font request. Stroke terminals are left
 * square/round to echo the logo's brush-stroke ends.
 */
type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowOutwardIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function TerminalIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m4 17 6-5-6-5M12 19h8" />
    </svg>
  );
}

export function ScienceIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M9 3h6M10 3v6.5L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9.5V3M7.5 14h9" />
    </svg>
  );
}

export function WorkIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect height="13" rx="1" width="20" x="2" y="7" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function ArrowDownIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

export function GlobeIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z" />
    </svg>
  );
}

export function PsychologyIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M13 21v-2.5a2 2 0 0 1 .8-1.6l1.6-1.2a6.5 6.5 0 1 0-9.9-6.9L3.3 12a.8.8 0 0 0 .6 1.2H6v2.3A2.5 2.5 0 0 0 8.5 18H10" />
      <path d="M12 8.5a1.8 1.8 0 1 0-1.8 1.8h1.8v1.8" />
    </svg>
  );
}

export function RocketIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M13.5 3.5c3 1 6 4 7 7-2.5 4-6 6.5-9.5 8L8 15.5 4.5 13c1.5-3.5 4-7 9-9.5Z" />
      <circle cx="14.5" cy="9.5" r="1.8" />
      <path d="M6.5 15.5 3 21l5.5-3.5" />
    </svg>
  );
}

export function BiotechIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 3v6a6 6 0 0 0 12 0V3M6 6h12M9 21h6M12 15v6" />
    </svg>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect height="16" rx="1.5" width="18" x="3" y="5" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function CodeIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </svg>
  );
}

export function AnalyticsIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M3 21h18M7 21v-7M12 21V6M17 21v-11" />
    </svg>
  );
}

export function DownloadIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3v11M8 10l4 4 4-4M4 19h16" />
    </svg>
  );
}

export function ExternalLinkIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function RobotIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect height="11" rx="2" width="16" x="4" y="8" />
      <path d="M12 4v4M9 13h.01M15 13h.01M9 17h6M2 12v3M22 12v3" />
    </svg>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3l7 3v6c0 4.5-3 7.9-7 9-4-1.1-7-4.5-7-9V6l7-3Z" />
    </svg>
  );
}

export function ChipIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect height="12" rx="1.5" width="12" x="6" y="6" />
      <path d="M10 2v4M14 2v4M10 18v4M14 18v4M2 10h4M2 14h4M18 10h4M18 14h4" />
    </svg>
  );
}

export function HubIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="4" r="2" />
      <circle cx="4" cy="18" r="2" />
      <circle cx="20" cy="18" r="2" />
      <path d="M12 9V6M9.7 13.6 5.6 16.3M14.3 13.6l4.1 2.7" />
    </svg>
  );
}

export function GroupsIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M3 19a6 6 0 0 1 12 0M16 14a5 5 0 0 1 5 5" />
    </svg>
  );
}

export function LocationIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function SendIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M21 3 3 10.5l7 3 3 7L21 3Z" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
