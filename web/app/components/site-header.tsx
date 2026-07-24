import Image from "next/image";
import Link from "next/link";
import { MenuIcon } from "./icons";

/* Mirrors the six-item nav introduced in the later Stitch screens. */
const NAV_LINKS = [
  { label: "Initiatives", href: "/initiatives" },
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Career", href: "/career" },
  { label: "Community", href: "/community" },
];

/** `active` marks the current section so the nav mirrors the design's underline. */
export function SiteHeader({ active }: { active?: string }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b-2 border-on-surface bg-surface">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-margin-mobile md:px-margin-desktop">
        <Link aria-label="Inovex — home" className="flex items-center gap-3" href="/">
          <Image
            alt=""
            className="h-11 w-auto"
            height={167}
            priority
            src="/inovex-mark.png"
            width={211}
          />
          <Image
            alt="Inovex"
            className="h-9 w-auto"
            height={93}
            priority
            src="/inovex-wordmark.png"
            width={383}
          />
        </Link>

        <ul className="hidden items-center gap-gutter md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = link.label === active;
            return (
              <li key={link.href}>
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "border-b-2 border-primary pb-1 font-display text-button text-primary"
                      : "rounded-sm px-3 py-2 font-display text-button text-on-surface-variant transition-colors duration-200 hover:bg-surface-container hover:text-on-surface"
                  }
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          className="brutalist-shadow hidden rounded-sm bg-primary px-6 py-3 font-display text-button text-on-primary md:flex"
          type="button"
        >
          Join Community
        </button>

        <button
          aria-label="Open menu"
          className="flex p-2 text-on-surface md:hidden"
          type="button"
        >
          <MenuIcon className="size-6" />
        </button>
      </div>
    </nav>
  );
}
