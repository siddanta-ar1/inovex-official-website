import Image from "next/image";

const FOOTER_COLUMNS = [
  {
    heading: "Links",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Events & Sessions", href: "/events" },
      { label: "Team & Mentors", href: "/team" },
      { label: "Research Lab", href: "/research" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto w-full border-t-2 border-on-surface bg-on-background">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-gutter px-margin-mobile py-section-gap md:grid-cols-3 md:px-margin-desktop">
        <div className="space-y-4">
          <Image
            alt="Inovex — Learn, Innovate, Code, Hack"
            className="h-auto w-48"
            height={286}
            src="/inovex-lockup-light.png"
            width={383}
          />
          <p className="max-w-xs text-body-md text-surface-variant">
            Empowering the next generation of tech leaders.
          </p>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div className="space-y-4" key={column.heading}>
            <h2 className="font-display text-button uppercase tracking-wider text-surface-bright">
              {column.heading}
            </h2>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <a
                    className="block text-body-md text-surface-variant transition-colors duration-200 hover:text-primary-fixed"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-surface-variant/20 px-margin-mobile py-6 text-center md:px-margin-desktop">
        <p className="text-sm text-surface-variant/60">
          © {new Date().getFullYear()} Inovex Innovation Hub. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
