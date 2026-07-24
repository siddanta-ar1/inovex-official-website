"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  SESSION_COOKIE_OPTIONS,
  createSessionToken,
  safeEqual,
} from "../../lib/admin-session";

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

export async function login(formData: FormData) {
  const submitted = formData.get("password");
  const expected = process.env.ADMIN_PASSWORD;
  const destination = safeNextPath(formData.get("next"));

  // Fail closed: an unset password locks the area instead of opening it.
  const ok =
    typeof submitted === "string" &&
    typeof expected === "string" &&
    expected.length > 0 &&
    safeEqual(submitted, expected);

  if (!ok) {
    redirect("/admin/login?error=1");
  }

  (await cookies()).set(
    ADMIN_COOKIE,
    await createSessionToken(),
    SESSION_COOKIE_OPTIONS,
  );

  redirect(destination);
}

export async function logout() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin/login");
}
