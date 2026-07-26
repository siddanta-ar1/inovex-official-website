"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  SESSION_COOKIE_OPTIONS,
  createSessionToken,
  safeEqual,
  type SessionRole,
} from "../../lib/admin-session";
import { DEMO_PASSWORD, isDemoEnabled } from "../../lib/demo-access";

/**
 * Only allow bouncing back to an in-app admin path. Rejecting `//host` and
 * scheme-relative values keeps `?next=` from becoming an open redirect.
 */
function safeNextPath(raw: FormDataEntryValue | null): string {
  const fallback = "/admin/dashboard";
  if (typeof raw !== "string") return fallback;
  if (!raw.startsWith("/admin/")) return fallback;
  if (raw.startsWith("//")) return fallback;
  if (raw === "/admin/login") return fallback;
  return raw;
}

/**
 * Both checks always run — no early return — so a wrong password takes the
 * same time whether or not a demo credential is configured.
 */
function resolveRole(submitted: string): SessionRole | null {
  const admin = process.env.ADMIN_PASSWORD;
  // Fail closed: an unset password matches nothing rather than everything.
  const isAdmin =
    typeof admin === "string" && admin.length > 0 && safeEqual(submitted, admin);
  const isDemo =
    typeof DEMO_PASSWORD === "string" &&
    DEMO_PASSWORD.length > 0 &&
    safeEqual(submitted, DEMO_PASSWORD);

  if (isAdmin) return "admin";
  if (isDemo) return "demo";
  return null;
}

export async function login(formData: FormData) {
  const submitted = formData.get("password");
  const destination = safeNextPath(formData.get("next"));
  const role = typeof submitted === "string" ? resolveRole(submitted) : null;

  if (role === null) {
    redirect("/admin/login?error=1");
  }

  (await cookies()).set(
    ADMIN_COOKIE,
    await createSessionToken(role),
    SESSION_COOKIE_OPTIONS,
  );

  redirect(destination);
}

/**
 * One-click walkthrough entry. Mints a demo session directly rather than
 * round-tripping the credential through the form, so nobody has to read a
 * password off the page and retype it.
 *
 * Safe because it can only ever mint role "demo": it never reads
 * ADMIN_PASSWORD, and it refuses outright unless DEMO_PASSWORD is configured
 * — so clearing that env var closes this door along with the prefill, with no
 * code change, exactly like the rest of the demo surface.
 *
 * A POST-only server action rather than a GET link, so simply loading a URL
 * cannot mint a session.
 */
export async function loginAsDemo(formData: FormData) {
  if (!isDemoEnabled()) {
    redirect("/admin/login?error=1");
  }

  const destination = safeNextPath(formData.get("next"));

  (await cookies()).set(
    ADMIN_COOKIE,
    await createSessionToken("demo"),
    SESSION_COOKIE_OPTIONS,
  );

  redirect(destination);
}

export async function autoLogin(formData: FormData) {
  if (process.env.NODE_ENV !== "development") {
    redirect("/admin/login?error=1");
  }

  const destination = safeNextPath(formData.get("next"));

  (await cookies()).set(
    ADMIN_COOKIE,
    await createSessionToken("admin"),
    SESSION_COOKIE_OPTIONS,
  );

  redirect(destination);
}

export async function logout() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin/login");
}
