import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminShell } from "./admin-shell";
import { ADMIN_COOKIE, verifySessionToken } from "../../lib/admin-session";

/*
 * Server component purely so this segment can opt out of static generation —
 * these pages sit behind the middleware session check and will render
 * per-admin data, so they should never be baked into the build output.
 * All the interactive chrome lives in <AdminShell>.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  /* Middleware has already rejected anything unauthenticated, so this is only
   * read to label the session — not to gate it. */
  const role =
    (await verifySessionToken((await cookies()).get(ADMIN_COOKIE)?.value)) ??
    "demo";

  return <AdminShell role={role}>{children}</AdminShell>;
}
