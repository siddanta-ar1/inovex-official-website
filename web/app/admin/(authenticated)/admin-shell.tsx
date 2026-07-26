"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "../../components/icons";
import { ThemeToggle } from "../../components/theme-toggle";
import { logout } from "../login/actions";
import type { SessionRole } from "../../lib/admin-session";
import { ADMIN_NAV, findNavEntry } from "./nav";
import { Badge } from "./ui/chrome";
import { buttonClass } from "./ui/styles";

/*
 * The frame every panel renders inside: sidebar, topbar, mobile drawer.
 *
 * Three things changed from the previous version.
 *
 * 1. The nav is grouped and reads from nav.tsx, which the topbar also uses to
 *    title the current page. Both used to walk their own copy of the list, so
 *    renaming a panel in one left the other stale.
 * 2. There is a theme toggle. The admin sat outside the site's theme system
 *    entirely, so an operator who had chosen dark got a full-brightness panel.
 * 3. The mobile drawer is an overlay with a scrim and an Escape handler. It
 *    used to be an inline block that pushed the whole page down, so opening the
 *    menu on a phone scrolled the content out of view.
 */

export function AdminShell({
  children,
  role,
}: {
  children: React.ReactNode;
  role: SessionRole;
}) {
  const isDemo = role === "demo";
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const current = findNavEntry(pathname);

  /* Route changes close the drawer — otherwise tapping a link on a phone
   * navigates behind an overlay that is still covering the new page.
   * Adjusted during render rather than in an effect, matching SiteHeader:
   * it is React's documented pattern for resetting state on a changed input,
   * and avoids the extra commit an effect would cost. */
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-page md:flex-row">
      {/* ---------------------------------------------------------------- */}
      {/* Mobile bar                                                        */}
      {/* ---------------------------------------------------------------- */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-card-border bg-paper-white px-4 py-3 md:hidden">
        <Link className="flex min-w-0 items-center gap-2" href="/admin/dashboard">
          <Image
            alt=""
            className="h-6 w-auto shrink-0"
            height={167}
            src="/inovex-mark.png"
            width={211}
          />
          <span className="truncate font-display text-headline-sm text-ink-black">
            {current?.item.label ?? "Admin"}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle className="size-10 min-h-10 min-w-10" />
          <button
            aria-controls="admin-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="flex size-10 items-center justify-center rounded-sm border border-card-border-strong bg-paper-white text-ink-black transition-colors hover:bg-surface-container"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? (
              <CloseIcon className="size-5" />
            ) : (
              <MenuIcon className="size-5" />
            )}
          </button>
        </div>
      </header>

      {/* Scrim. An overlay rather than an inline block, so the panel behind it
       * keeps its scroll position while the drawer is open. */}
      {menuOpen ? (
        <div
          aria-hidden
          className="fixed inset-0 z-30 bg-band-ink/60 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      {/* ---------------------------------------------------------------- */}
      {/* Sidebar                                                           */}
      {/* ---------------------------------------------------------------- */}
      <aside
        className={`${
          menuOpen ? "flex" : "hidden"
        } fixed inset-y-0 left-0 z-40 w-[min(20rem,85vw)] flex-col overflow-y-auto border-r border-card-border bg-paper-white md:sticky md:top-0 md:z-auto md:flex md:h-screen md:w-72 md:shrink-0`}
        id="admin-nav"
      >
        <div className="flex items-center justify-between gap-2 border-b border-card-border px-6 py-5">
          <Link className="flex min-w-0 items-center gap-2" href="/admin/dashboard">
            <Image
              alt=""
              className="h-7 w-auto shrink-0"
              height={167}
              src="/inovex-mark.png"
              width={211}
            />
            <Image
              alt="Inovex"
              className="h-5 w-auto shrink-0"
              height={93}
              src="/inovex-wordmark.png"
              width={383}
            />
            <span className="font-code text-xs uppercase tracking-widest text-primary">
              admin
            </span>
          </Link>

          <button
            aria-label="Close navigation"
            className="flex size-9 shrink-0 items-center justify-center rounded-sm text-on-surface-variant transition-colors hover:bg-surface-container hover:text-ink-black md:hidden"
            onClick={() => setMenuOpen(false)}
            type="button"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <nav aria-label="Admin sections" className="flex grow flex-col gap-6 p-4">
          {ADMIN_NAV.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-2 font-code text-[11px] uppercase tracking-widest text-outline">
                {group.label}
              </p>

              <ul className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const isActive = current?.item.href === item.href;
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        aria-current={isActive ? "page" : undefined}
                        className={`group flex items-center gap-3 rounded-sm px-3 py-2.5 font-body text-body-md transition-colors ${
                          isActive
                            ? /* A `*-fixed` pair: identical on a light sidebar
                               * and a dark one, so the active row never
                               * inverts out from under the theme. */
                              "bg-primary-fixed font-semibold text-on-primary-fixed"
                            : "text-on-surface-variant hover:bg-surface-container hover:text-ink-black"
                        }`}
                        href={item.href}
                        title={item.hint}
                      >
                        <Icon
                          className={`size-5 shrink-0 ${
                            isActive
                              ? "text-on-primary-fixed"
                              : "text-outline group-hover:text-primary"
                          }`}
                        />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-3 border-t border-card-border p-4">
          <Link
            className="rounded-sm px-3 py-2 font-code text-sm text-on-surface-variant transition-colors hover:bg-surface-container hover:text-ink-black"
            href="/"
          >
            &larr; Exit to public site
          </Link>
          <form action={logout}>
            <button
              className={buttonClass({
                variant: "danger",
                size: "sm",
                className: "w-full",
              })}
              type="submit"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* ---------------------------------------------------------------- */}
      {/* Content column                                                    */}
      {/* ---------------------------------------------------------------- */}
      <div className="flex min-w-0 grow flex-col">
        <header className="sticky top-0 z-20 hidden items-center justify-between gap-6 border-b border-card-border bg-paper-white px-8 py-4 md:flex">
          <div className="min-w-0">
            <p className="font-code text-[11px] uppercase tracking-widest text-outline">
              {current?.group.label ?? "Admin"}
            </p>
            <p className="truncate font-display text-headline-sm text-ink-black">
              {current?.item.label ?? "Dashboard"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            {isDemo ? (
              <Badge tone="warm" dot>
                Demo session — changes are not saved
              </Badge>
            ) : null}

            <ThemeToggle className="size-10 min-h-10 min-w-10" />

            <div className="flex items-center gap-3 border-l border-card-border pl-4">
              <div className="flex flex-col text-right">
                <span className="font-code text-sm font-semibold text-ink-black">
                  {isDemo ? "Demo Visitor" : "Admin User"}
                </span>
                <span className="font-code text-xs text-outline">
                  {isDemo ? "demo@inovex.com" : "admin@inovexhq.tech"}
                </span>
              </div>
              <div
                aria-hidden
                className={`flex size-10 shrink-0 items-center justify-center rounded-full font-code text-sm font-semibold ${
                  isDemo
                    ? "bg-primary-fixed text-on-primary-fixed"
                    : "bg-primary text-on-primary"
                }`}
              >
                {isDemo ? "DV" : "AU"}
              </div>
            </div>
          </div>
        </header>

        {/* The demo notice repeats on mobile, where the topbar that carries it
         * is hidden and the badge would otherwise never be seen. */}
        {isDemo ? (
          <p className="border-b border-card-border bg-primary-fixed px-4 py-2 text-center font-code text-xs text-on-primary-fixed md:hidden">
            Demo session — changes are not saved
          </p>
        ) : null}

        {children}
      </div>
    </div>
  );
}
