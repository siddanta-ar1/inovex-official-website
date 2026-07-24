import type { Metadata } from "next";
import { AdminShell } from "./admin-shell";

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

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
