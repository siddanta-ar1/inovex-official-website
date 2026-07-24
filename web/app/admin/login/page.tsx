import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "../../components/icons";
import { FadeIn } from "../../components/fade-in";

export const metadata: Metadata = {
  title: "Admin Login — Inovex",
  description: "Secure login portal for Inovex administrators.",
};

export default function AdminLoginPage() {
  return (
    <main className="grid-pattern flex min-h-screen items-center justify-center p-4">
      <FadeIn delay={0.1}>
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <Link className="flex items-center justify-center gap-3" href="/">
              <Image alt="" className="h-10 w-auto" height={167} src="/inovex-mark.png" width={211} />
              <Image alt="Inovex" className="h-8 w-auto" height={93} src="/inovex-wordmark.png" width={383} />
            </Link>
          </div>

          <div className="brutalist-border brutalist-shadow bg-paper-white p-8">
            <p className="brutalist-border absolute -left-4 -top-4 bg-accent-electric px-3 py-1 font-code text-label-code text-white">
              ADMIN PORTAL
            </p>

            <h1 className="mb-2 mt-2 font-display text-headline-lg text-ink-black">
              System Login
            </h1>
            <p className="mb-8 text-body-md text-on-surface-variant">
              Enter your credentials to access the internal dashboard.
            </p>

            <form className="space-y-6">
              <div>
                <label
                  className="mb-1 block font-code text-sm text-secondary"
                  htmlFor="email"
                >
                  Administrator Email
                </label>
                <input
                  className="input-line w-full py-2"
                  id="email"
                  name="email"
                  placeholder="admin@inovex.com"
                  type="email"
                />
              </div>

              <div>
                <label
                  className="mb-1 block font-code text-sm text-secondary"
                  htmlFor="password"
                >
                  Password
                </label>
                <input
                  className="input-line w-full py-2"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  type="password"
                />
              </div>

              <div className="pt-4">
                <Link href="/admin/dashboard" className="block">
                  <button
                    className="brutalist-shadow flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary transition-transform active:translate-y-1 active:shadow-none"
                    type="button"
                  >
                    Authenticate <ArrowRightIcon className="size-5" />
                  </button>
                </Link>
              </div>
            </form>
          </div>
          
          <div className="mt-8 text-center">
            <Link className="font-code text-xs text-outline hover:text-primary hover:underline" href="/">
              &larr; Return to main site
            </Link>
          </div>
        </div>
      </FadeIn>
    </main>
  );
}
