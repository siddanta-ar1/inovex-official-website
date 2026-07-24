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
  if (!secret || secret.length < MIN_SECRET_LENGTH) return null;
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

export async function createSessionToken(): Promise<string> {
  const secret = getSecret();
  if (!secret) {
    throw new Error(
      "ADMIN_SESSION_SECRET is unset or shorter than 16 characters.",
    );
  }
  const expiresAt = String(Date.now() + SESSION_TTL_MS);
  return `${expiresAt}.${await sign(expiresAt, secret)}`;
}

export async function verifySessionToken(
  token: string | undefined,
): Promise<boolean> {
  if (!token) return false;
  const secret = getSecret();
  if (!secret) return false;

  const separator = token.indexOf(".");
  if (separator < 1) return false;

  const expiresAt = token.slice(0, separator);
  const signature = token.slice(separator + 1);

  const expiry = Number(expiresAt);
  if (!Number.isFinite(expiry) || expiry <= Date.now()) return false;

  return safeEqual(signature, await sign(expiresAt, secret));
}

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/admin",
  maxAge: SESSION_TTL_MS / 1000,
} as const;
