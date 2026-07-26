"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, CloseIcon } from "./icons";

/* Mirrors the six-item nav introduced in the later Stitch screens.
 * Services sits first: it is the only commercial entry point, and the one a
 * prospective client needs to find without hunting. */
const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Initiatives", href: "/initiatives" },
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Career", href: "/career" },
  { label: "Community", href: "/community" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /*
   * Derived from the URL rather than an `active` prop. Callers used to pass
   * the label by hand, and /events and /team both passed "Community" — so the
   * Community link was announced as aria-current="page" on pages that weren't
   * it. A route with no nav entry now correctly highlights nothing.
   */
  const activeHref = NAV_LINKS.find(
    (link) => pathname === link.href || pathname.startsWith(`${link.href}/`),
  )?.href;

  /*
   * Dismiss the panel whenever the route changes — including via browser back,
   * which no link handler would catch. Adjusting during render rather than in
   * an effect is React's documented pattern for resetting state on a changed
   * input, and avoids the extra commit an effect would cost.
   */
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsMobileMenuOpen(false);
  }

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        !panelRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      ) {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    // The panel overlays the page; don't let the page scroll behind it.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav className="pointer-events-auto flex w-full max-w-6xl items-center justify-between rounded-full border-2 border-ink-black bg-surface/80 px-6 py-3 shadow-[4px_4px_0_0_var(--color-ink-black)] backdrop-blur-lg transition-all duration-300 md:px-8 md:py-4">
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
              const isActive = link.href === activeHref;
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

          <Link
            href="/community"
            className="brutalist-shadow shimmer-btn hidden overflow-hidden rounded-full bg-primary px-6 py-3 font-display text-button text-on-primary md:flex"
          >
            Join Community
          </Link>

          <button
            aria-controls="site-nav-panel"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="flex p-2 text-on-surface md:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            ref={toggleRef}
            type="button"
          >
            {isMobileMenuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>

          {isMobileMenuOpen && (
            <div
              className="pointer-events-auto absolute left-4 right-4 top-24 rounded-xl border-2 border-ink-black bg-surface p-6 shadow-[4px_4px_0_0_var(--color-ink-black)] md:hidden"
              id="site-nav-panel"
              ref={panelRef}
            >
              <ul className="flex flex-col space-y-4">
                {NAV_LINKS.map((link) => {
                  const isActive = link.href === activeHref;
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
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/community"
                    className="brutalist-shadow shimmer-btn mt-4 block w-full overflow-hidden rounded-sm bg-primary px-6 py-3 text-center font-display text-button text-on-primary"
                  >
                    Join Community
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </nav>
      </header>

      {/* Reserves the space the fixed header floats over. Lives here rather than
        * as padding on <body> so routes without a SiteHeader — every /admin
        * page — don't inherit a gap for a header they never render. */}
      <div aria-hidden className="h-24 shrink-0 md:h-32" />
    </>
  );
}
