import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_MAILTO, NAV_TREE } from "../lib/site-data";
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

/*
 * The footer is the site's only full sitemap: the header shows one level of
 * children behind a hover, this shows all of them at once.
 *
 * The link columns are derived from NAV_TREE rather than restated, so a nav
 * child added there appears here without a second edit. Only the two columns
 * below are hand-written, because neither belongs in the main nav.
 */
const EXTRA_COLUMNS: FooterColumn[] = [
  {
    /* /events and /team predate the current tree and are not in it. The routes
     * are live and linked from elsewhere, so dropping them from the nav without
     * a home here would have orphaned two real pages. */
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Team & Mentors", href: "/team" },
      { label: "Events & Sessions", href: "/events" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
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

/* Only the branches with children become columns; About and Contact are flat
 * entries and are listed under Company instead. */
const NAV_COLUMNS: FooterColumn[] = NAV_TREE.filter(
  (item) => item.children && item.children.length > 0,
).map((item) => ({
  heading: item.label,
  links: [
    { label: `${item.label} overview`, href: item.href },
    ...item.children!.map((child) => ({ label: child.label, href: child.href })),
  ],
}));

const FOOTER_COLUMNS = [...NAV_COLUMNS, ...EXTRA_COLUMNS];

export function SiteFooter() {
  return (
    <footer className="mt-auto w-full border-t-2 border-ink-black bg-footer">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-gutter px-margin-mobile py-section-gap lg:grid-cols-12 md:px-margin-desktop">
        <div className="space-y-4 lg:col-span-3">
          <Image
            alt="Inovex — Learn, Innovate, Code, Hack"
            className="h-auto w-48"
            height={286}
            src="/inovex-lockup-light.png"
            width={383}
          />
          <p className="max-w-xs text-body-md text-on-footer-variant">
            Empowering the next generation of tech leaders.
          </p>
          <a
            className="inline-block font-code text-body-md text-on-footer-variant transition-colors duration-200 hover:text-primary-fixed"
            href={CONTACT_MAILTO}
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        {/* Seven columns wrap to two rows rather than being squeezed onto one. */}
        <nav
          aria-label="Sitemap"
          className="grid grid-cols-2 gap-gutter sm:grid-cols-3 lg:col-span-9 lg:grid-cols-4"
        >
          {FOOTER_COLUMNS.map((column) => (
            <div className="space-y-4" key={column.heading}>
              <h2 className="font-display text-button uppercase tracking-wider text-on-footer">
                {column.heading}
              </h2>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      className="block text-body-md text-on-footer-variant transition-colors duration-200 hover:text-primary-fixed"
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
        </nav>
      </div>

      <div className="border-t border-on-footer-variant/20 px-margin-mobile py-6 text-center md:px-margin-desktop">
        <p className="text-sm text-on-footer-variant/70">
          &copy; {new Date().getFullYear()} Inovex. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
