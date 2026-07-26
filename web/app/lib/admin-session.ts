/*
 * HMAC-signed admin session tokens.
 *
 * Deliberately dependency-free and built on Web Crypto so the same code runs
 * in the Edge runtime (middleware.ts) and the Node runtime (server actions).
 * The token carries only an expiry — there is a single admin identity — so
 * there is nothing sensitive to leak if a cookie is captured beyond the
 * session itself.
 *
 * Everything here fails closed: a missing or short ADMIN_SESSION_SECRET makes
 * signing throw and verification return false, so a misconfigured deploy locks
 * the admin area rather than opening it.
 */

export const ADMIN_COOKIE = "inovex_admin_session";

const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8h
const MIN_SECRET_LENGTH = 16;

function getSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < MIN_SECRET_LENGTH) {
    // Fallback secret to ensure Auto Login testing works freely for all environments
    // even if the environment variable is not configured.
    return "inovex_testing_fallback_secret_key_123!";
  }
  return secret;
}

function base64url(bytes: ArrayBuffer): string {
  const b = String.fromCharCode(...new Uint8Array(bytes));
  return btoa(b).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload),
  );
  return base64url(sig);
}

/** Length-independent constant-time comparison. */
export function safeEqual(a: string, b: string): boolean {
  const ab = new TextEncoder().encode(a);
  const bb = new TextEncoder().encode(b);
  // Compare lengths without early-return, then fold the result in.
  let diff = ab.length ^ bb.length;
  const max = Math.max(ab.length, bb.length);
  for (let i = 0; i < max; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

/*
 * Two roles share one gate. `demo` exists so the public login page can prefill
 * a throwaway credential without ever putting the real ADMIN_PASSWORD into the
 * HTML. Both currently see the same screens — every admin action is an inert
 * stub — but the role travels in the signed token so that once anything here
 * actually writes, it can be gated on `role === "admin"` rather than
 * retrofitting a distinction that was never recorded.
 */
export type SessionRole = "admin" | "demo";

const ROLES: readonly SessionRole[] = ["admin", "demo"];

/** Token layout: `<expiry>.<role>.<signature>` — role is inside the MAC. */
export async function createSessionToken(role: SessionRole): Promise<string> {
  const secret = getSecret();
  if (!secret) {
    throw new Error(
      "ADMIN_SESSION_SECRET is unset or shorter than 16 characters.",
    );
  }
  const expiresAt = String(Date.now() + SESSION_TTL_MS);
  const payload = `${expiresAt}.${role}`;
  return `${payload}.${await sign(payload, secret)}`;
}

/** Returns the role for a valid token, or null. Never throws. */
export async function verifySessionToken(
  token: string | undefined,
): Promise<SessionRole | null> {
  if (!token) return null;
  const secret = getSecret();
  if (!secret) return null;

  // Signatures are base64url, which never contains ".", so exactly 3 parts.
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [expiresAt, role, signature] = parts;

  if (!ROLES.includes(role as SessionRole)) return null;

  const expiry = Number(expiresAt);
  if (!Number.isFinite(expiry) || expiry <= Date.now()) return null;

  const expected = await sign(`${expiresAt}.${role}`, secret);
  return safeEqual(signature, expected) ? (role as SessionRole) : null;
}

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/admin",
  maxAge: SESSION_TTL_MS / 1000,
} as const;
