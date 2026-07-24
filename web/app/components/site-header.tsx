import Image from "next/image";
import Link from "next/link";
import { MenuIcon } from "./icons";

const NAV_LINKS = [
  { label: "Initiatives", href: "/initiatives" },
  { label: "Research", href: "/research" },
  { label: "Community", href: "/#community" },
  { label: "About Us", href: "/#about" },
];

/** `active` marks the current section so the nav mirrors the design's underline. */
export function SiteHeader({ active }: { active?: string }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b-2 border-on-surface bg-surface">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-margin-mobile md:px-margin-desktop">
        <Link className="flex items-center gap-4" href="/">
          <Image
            alt=""
            className="size-10 rounded-sm object-cover"
            height={240}
            priority
            src="/inovex-mark.png"
            width={240}
          />
          <span className="font-display text-headline-md text-on-surface">
            Inovex
          </span>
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
