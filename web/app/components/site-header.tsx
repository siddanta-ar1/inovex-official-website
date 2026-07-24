"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MenuIcon, CloseIcon } from "./icons";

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto flex w-full max-w-6xl items-center justify-between rounded-full border-2 border-ink-black bg-surface/80 backdrop-blur-lg px-6 md:px-8 py-3 md:py-4 shadow-[4px_4px_0_0_#0a0a0b] transition-all duration-300">
        <Link aria-label="Inovex — home" className="flex items-center gap-3" href="/" onClick={() => setIsMobileMenuOpen(false)}>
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

        <Link href="/community"
          className="brutalist-shadow hidden rounded-full bg-primary px-6 py-3 font-display text-button text-on-primary md:flex shimmer-btn overflow-hidden"
        >
          Join Community
        </Link>

        <button
          aria-label="Toggle menu"
          className="flex p-2 text-on-surface md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          type="button"
        >
          {isMobileMenuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>


      {isMobileMenuOpen && (
        <div className="absolute top-24 left-4 right-4 rounded-xl border-2 border-ink-black bg-surface p-6 shadow-[4px_4px_0_0_#0a0a0b] md:hidden pointer-events-auto">
          <ul className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => {
              const isActive = link.label === active;
              return (
                <li key={link.href}>
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "block border-l-4 border-primary pl-3 font-display text-button text-primary"
                        : "block rounded-sm px-3 py-2 font-display text-button text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                    }
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/community"
                className="brutalist-shadow mt-4 block text-center w-full rounded-sm bg-primary px-6 py-3 font-display text-button text-on-primary shimmer-btn overflow-hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Join Community
              </Link>
            </li>
          </ul>
        </div>
      )}
      </nav>
    </header>
  );
}
