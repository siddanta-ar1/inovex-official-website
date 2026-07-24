/*
 * Public walkthrough credential for /admin.
 *
 * This value is DELIBERATELY rendered into the login page's HTML so anyone can
 * click straight through and look around the admin UI. Treat it as public.
 *
 * It is deliberately NOT the real ADMIN_PASSWORD — that one never reaches the
 * client, and remains the private way in. Sessions minted from this credential
 * carry role "demo" rather than "admin".
 *
 * Unset DEMO_PASSWORD (or clear it in Vercel) and the prefill disappears, the
 * demo credential stops being accepted, and /admin is private again — no code
 * change required.
 *
 * Read this from server components and server actions only. The var has no
 * NEXT_PUBLIC_ prefix, so in a client bundle it would silently read as null
 * and the demo would appear broken rather than leak anything.
 */
export const DEMO_PASSWORD = process.env.DEMO_PASSWORD ?? null;

export const DEMO_EMAIL = "demo@inovex.com";

export const isDemoEnabled = () =>
  typeof DEMO_PASSWORD === "string" && DEMO_PASSWORD.length > 0;
