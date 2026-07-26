import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "../../components/icons";
import { FadeIn } from "../../components/fade-in";
import { login, loginAsDemo, autoLogin } from "./actions";
import { DEMO_EMAIL, DEMO_PASSWORD, isDemoEnabled } from "../../lib/demo-access";

export const metadata: Metadata = {
  title: "Admin Login — Inovex",
  description: "Secure login portal for Inovex administrators.",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;
  const demo = isDemoEnabled();
  const dev = process.env.NODE_ENV === "development";

  return (
    <main id="main" className="grid-pattern flex min-h-screen items-center justify-center p-4">
      <FadeIn delay={0.1}>
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <Link className="flex items-center justify-center gap-3" href="/">
              <Image alt="" className="h-10 w-auto" height={167} src="/inovex-mark.png" width={211} />
              <Image alt="Inovex" className="h-8 w-auto" height={93} src="/inovex-wordmark.png" width={383} />
            </Link>
          </div>

          <div className="card-edge card-raise relative bg-paper-white p-8">
            <p className="card-edge absolute -left-4 -top-4 bg-accent-electric px-3 py-1 font-code text-label-code text-on-primary">
              ADMIN PORTAL
            </p>

            <h1 className="mb-2 mt-2 font-display text-headline-lg text-ink-black">
              System Login
            </h1>
            <p className="mb-8 text-body-md text-on-surface-variant">
              Enter your credentials to access the internal dashboard.
            </p>

            {error ? (
              <p
                className="card-edge mb-6 bg-error-container px-4 py-3 font-code text-sm text-on-error-container"
                role="alert"
              >
                Incorrect email or password.
              </p>
            ) : null}

            {demo ? (
              <div className="card-edge mb-6 bg-primary-fixed px-4 py-4">
                <p className="font-code text-sm font-semibold text-on-primary-fixed">
                  DEMO ACCESS
                </p>
                <p className="mt-1 text-sm text-on-primary-fixed-variant">
                  Walk through the admin panel with sample data. Nothing you do
                  changes anything.
                </p>

                {/* Its own form: this posts straight to `loginAsDemo` and mints
                  * the session server-side, so the walkthrough needs no typing
                  * and no credential round-trip. The fields below stay
                  * pre-filled for anyone who would rather see the normal flow,
                  * and remain the only route in for a real administrator. */}
                <form action={loginAsDemo} className="mt-4">
                  <input name="next" type="hidden" value={next ?? ""} />
                  <button
                    className="card-raise flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 font-display text-button text-on-primary transition-transform active:translate-y-px"
                    type="submit"
                  >
                    Enter demo panel <ArrowRightIcon className="size-4" />
                  </button>
                </form>
              </div>
            ) : null}

            {dev ? (
              <form action={autoLogin} className="mb-6">
                <input name="next" type="hidden" value={next ?? ""} />
                <button
                  className="card-raise flex w-full items-center justify-center gap-2 rounded-sm bg-accent-electric px-6 py-3 font-display text-button text-on-primary transition-transform active:translate-y-px"
                  type="submit"
                >
                  Auto Login (Dev) <ArrowRightIcon className="size-4" />
                </button>
              </form>
            ) : null}

            <form action={login} className="space-y-6">
              <input name="next" type="hidden" value={next ?? ""} />
              <div>
                <label
                  className="mb-1 block font-code text-sm text-secondary"
                  htmlFor="email"
                >
                  Administrator Email
                </label>
                <input
                  autoComplete="username"
                  className="input-line w-full py-2"
                  defaultValue={demo ? DEMO_EMAIL : undefined}
                  id="email"
                  name="email"
                  placeholder="admin@inovex.com"
                  required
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
                  autoComplete="current-password"
                  className="input-line w-full py-2"
                  /* Public by design — this is DEMO_PASSWORD, never
                   * ADMIN_PASSWORD, which is not readable from this page. */
                  defaultValue={demo ? (DEMO_PASSWORD ?? undefined) : undefined}
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  required
                  type="password"
                />
              </div>

              <div className="pt-4">
                <button
                  className="card-raise flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 font-display text-button text-on-primary transition-transform active:translate-y-1 active:shadow-none"
                  type="submit"
                >
                  Authenticate <ArrowRightIcon className="size-5" />
                </button>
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
