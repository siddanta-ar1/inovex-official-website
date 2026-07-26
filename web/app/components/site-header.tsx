"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { MenuIcon, CloseIcon } from "./icons";
import { NAV_TREE, type NavItem } from "../lib/site-data";

/*
 * The nav renders from NAV_TREE in site-data.ts. It used to keep its own
 * six-item array, which meant the header and the footer sitemap could — and
 * did — disagree about what the site contained.
 *
 * Local rather than in icons.tsx: this is a 12px affordance that only the
 * dropdown parents use, and it keeps the shared icon set free of it.
 */
function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      viewBox="0 0 24 24"
    >
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/*
 * Desktop dropdown. Deliberately CSS-driven: `group-hover` covers the mouse and
 * `group-focus-within` covers the keyboard, because a tabbed-to link inside the
 * panel keeps focus within the <li> and so keeps the panel open. Doing this with
 * useState needs mouseenter/mouseleave/focus/blur all kept in sync, and gets it
 * wrong the moment focus and hover disagree.
 *
 * The parent stays a real <a> to its hub page, so a touch tap — which has no
 * hover — still lands somewhere useful. Every child is a section of that page.
 */
function DesktopNavItem({
  item,
  isActive,
}: {
  item: NavItem;
  isActive: boolean;
}) {
  const linkClass = isActive
    ? "border-b-2 border-primary pb-1 font-display text-button text-primary"
    : "rounded-sm px-2 py-2 font-display text-button text-on-surface-variant transition-colors duration-200 hover:bg-surface-container hover:text-on-surface";

  if (!item.children) {
    return (
      <li>
        <Link
          aria-current={isActive ? "page" : undefined}
          className={linkClass}
          href={item.href}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li className="group relative">
      <Link
        aria-current={isActive ? "page" : undefined}
        className={`inline-flex items-center gap-1 ${linkClass}`}
        href={item.href}
      >
        {item.label}
        <ChevronDown className="size-3 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
      </Link>

      {/* pt-3 rather than a margin: the padding keeps the panel's hit area
        * touching the trigger, so the pointer can cross the visual gap without
        * passing over dead space and collapsing the menu. */}
      <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="w-64 rounded-xl border-2 border-ink-black bg-surface p-2 shadow-[4px_4px_0_0_var(--color-ink-black)]">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                className="block rounded-sm px-3 py-2 font-display text-button text-on-surface-variant transition-colors duration-200 hover:bg-surface-container hover:text-primary"
                href={child.href}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  /* Which mobile section is expanded. One at a time — the full tree is 7
   * parents and 21 children, which is far past a phone viewport. */
  const [openSection, setOpenSection] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /*
   * Derived from the URL rather than an `active` prop. Callers used to pass
   * the label by hand, and /events and /team both passed "Community" — so the
   * Community link was announced as aria-current="page" on pages that weren't
   * it. A route with no nav entry now correctly highlights nothing.
   */
  const activeHref = NAV_TREE.find(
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
    setOpenSection(null);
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
        {/* The tree is seven top-level items, so the inline nav now appears at
          * lg rather than md — at md it wrapped into the logo. */}
        <nav className="pointer-events-auto flex w-full max-w-6xl items-center justify-between rounded-full border-2 border-ink-black bg-surface/80 px-6 py-3 shadow-[4px_4px_0_0_var(--color-ink-black)] backdrop-blur-lg transition-all duration-300 md:px-8 md:py-4">
          <Link aria-label="Inovex — home" className="flex items-center gap-3" href="/">
            {/* Two files rather than a CSS filter: the mark is a hand-drawn
              * brushstroke and inverting it with `filter` muddies the edges.
              * Both are emitted and one is hidden, so the swap happens with
              * the theme and needs no JS. */}
            <Image
              alt=""
              className="h-11 w-auto dark:hidden"
              height={167}
              priority
              src="/inovex-mark.png"
              width={211}
            />
            <Image
              alt=""
              className="hidden h-11 w-auto dark:block"
              height={167}
              priority
              src="/inovex-mark-light.png"
              width={211}
            />
            <Image
              alt="Inovex"
              className="h-9 w-auto dark:hidden"
              height={93}
              priority
              src="/inovex-wordmark.png"
              width={383}
            />
            <Image
              alt="Inovex"
              className="hidden h-9 w-auto dark:block"
              height={93}
              priority
              src="/inovex-wordmark-light.png"
              width={383}
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_TREE.map((item) => (
              <DesktopNavItem
                isActive={item.href === activeHref}
                item={item}
                key={item.href}
              />
            ))}
          </ul>

          {/* The CTA is the first thing to go when space runs out: it duplicates
            * Initiatives > Community, which is in the nav proper. */}
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <Link
              href="/community"
              className="brutalist-shadow shimmer-btn hidden overflow-hidden rounded-full bg-primary px-5 py-3 font-display text-button text-on-primary xl:block"
            >
              Join Community
            </Link>
          </div>

          <ThemeToggle className="lg:hidden" />

          <button
            aria-controls="site-nav-panel"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="flex p-2 text-on-surface lg:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            ref={toggleRef}
            type="button"
          >
            {isMobileMenuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>

          {isMobileMenuOpen && (
            <div
              className="pointer-events-auto absolute left-4 right-4 top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-xl border-2 border-ink-black bg-surface p-6 shadow-[4px_4px_0_0_var(--color-ink-black)] lg:hidden"
              id="site-nav-panel"
              ref={panelRef}
            >
              <ul className="flex flex-col space-y-2">
                {NAV_TREE.map((item) => {
                  const isActive = item.href === activeHref;
                  const isOpen = openSection === item.href;

                  return (
                    <li key={item.href}>
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          aria-current={isActive ? "page" : undefined}
                          className={
                            isActive
                              ? "block grow border-l-4 border-primary pl-3 font-display text-button text-primary"
                              : "block grow rounded-sm px-3 py-2 font-display text-button text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                          }
                          href={item.href}
                        >
                          {item.label}
                        </Link>

                        {/* A separate control from the link: tapping the label
                          * should navigate to the hub page, not silently turn
                          * into a disclosure toggle. */}
                        {item.children ? (
                          <button
                            aria-controls={`nav-section-${item.href}`}
                            aria-expanded={isOpen}
                            aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label}`}
                            className="shrink-0 rounded-sm p-2 text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                            onClick={() => setOpenSection(isOpen ? null : item.href)}
                            type="button"
                          >
                            <ChevronDown
                              className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                            />
                          </button>
                        ) : null}
                      </div>

                      {item.children && isOpen ? (
                        <ul
                          className="mt-1 space-y-1 border-l-2 border-outline-variant pl-4"
                          id={`nav-section-${item.href}`}
                        >
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                className="block rounded-sm px-3 py-2 text-body-md text-on-surface-variant hover:bg-surface-container hover:text-primary"
                                href={child.href}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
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
