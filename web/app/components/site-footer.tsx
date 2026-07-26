import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/site-data";
import { ExternalLinkIcon } from "./icons";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterColumn = {
  heading: string;
  links: FooterLink[];
};

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Links",
    links: [
      { label: "Contact Us", href: CONTACT_MAILTO },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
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
  {
    heading: "Social",
    links: [
      { label: "GitHub", href: "https://github.com/inovex-ar1", external: true },
      { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61592215359202", external: true },
      { label: "Instagram", href: "https://www.instagram.com/inovexofficial/", external: true },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto w-full border-t-2 border-on-surface bg-on-background">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-gutter px-margin-mobile py-section-gap md:grid-cols-4 md:px-margin-desktop">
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
          <a
            className="inline-block font-code text-body-md text-surface-variant transition-colors duration-200 hover:text-primary-fixed"
            href={CONTACT_MAILTO}
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div className="space-y-4" key={column.heading}>
            <h2 className="font-display text-button uppercase tracking-wider text-surface-bright">
              {column.heading}
            </h2>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    className="block text-body-md text-surface-variant transition-colors duration-200 hover:text-primary-fixed"
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                    {/* Announce the new tab; the visual cue is the icon. */}
                    {link.external ? (
                      <>
                        <ExternalLinkIcon className="ml-1 inline size-3 align-baseline" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-surface-variant/20 px-margin-mobile py-6 text-center md:px-margin-desktop">
        <p className="text-sm text-surface-variant/60">
          &copy; {new Date().getFullYear()} Inovex. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
