"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon, CloseIcon } from "../../components/icons";
import { logout } from "../login/actions";
import type { SessionRole } from "../../lib/admin-session";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard Overview" },
  { href: "/admin/users", label: "User Management" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/content", label: "Content Management" },
  { href: "/admin/settings", label: "System Settings" },
];

export function AdminShell({
  children,
  role,
}: {
  children: React.ReactNode;
  role: SessionRole;
}) {
  const isDemo = role === "demo";
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="grid-pattern flex min-h-screen flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="flex items-center justify-between border-b border-card-border bg-paper-white p-4 md:hidden">
        <Link className="flex items-center gap-2" href="/">
          <Image alt="" className="h-6 w-auto" height={167} src="/inovex-mark.png" width={211} />
          <Image alt="Inovex" className="h-5 w-auto" height={93} src="/inovex-wordmark.png" width={383} />
          <span className="text-primary font-display text-headline-sm">admin</span>
        </Link>
        <button
          aria-controls="admin-nav"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation"
          className="brutalist-border bg-surface-container p-2 text-ink-black"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          type="button"
        >
          {mobileMenuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside
        className={`${
          mobileMenuOpen ? "flex" : "hidden"
        } w-full flex-col border-b border-card-border bg-paper-white md:flex md:w-80 md:border-b-0 md:border-r-2`}
        id="admin-nav"
      >
        <div className="hidden border-b border-card-border p-6 md:block">
          <Link className="flex items-center gap-3" href="/">
            <Image alt="" className="h-8 w-auto" height={167} src="/inovex-mark.png" width={211} />
            <Image alt="Inovex" className="h-6 w-auto" height={93} src="/inovex-wordmark.png" width={383} />
            <span className="text-primary font-display text-headline-md">admin</span>
          </Link>
        </div>

        <nav className="flex grow flex-col gap-2 p-6">
          {LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`brutalist-border px-4 py-3 font-code text-sm transition-colors ${
                  isActive
                    ? "bg-ink-black text-paper-white"
                    : "bg-transparent text-ink-black hover:bg-surface-container-low"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-col gap-3 border-t border-card-border p-6">
          <Link
            href="/"
            className="font-code text-sm text-outline hover:text-primary hover:underline"
          >
            &larr; Exit to Public Site
          </Link>
          <form action={logout}>
            <button
              className="font-code text-sm text-error hover:underline"
              type="submit"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex grow flex-col">
        <header className="hidden items-center justify-between border-b border-card-border bg-paper-white px-8 py-6 md:flex">
          <p className="font-display text-headline-md text-ink-black">
            {LINKS.find((l) => l.href === pathname)?.label ?? "Dashboard"}
          </p>
          <div className="flex items-center gap-4">
            {isDemo ? (
              <span className="brutalist-border bg-primary-fixed px-3 py-1 font-code text-xs font-bold uppercase tracking-wider text-on-primary-fixed">
                Demo session
              </span>
            ) : null}
            <div className="flex flex-col text-right">
              <span className="font-code text-sm font-bold text-ink-black">
                {isDemo ? "Demo Visitor" : "Admin User"}
              </span>
              <span className="font-code text-xs text-outline">
                {isDemo ? "demo@inovex.com" : "admin@inovex.com"}
              </span>
            </div>
            <div
              className={`brutalist-border size-10 shrink-0 ${
                isDemo ? "bg-primary-fixed-dim" : "bg-primary"
              }`}
            />
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
