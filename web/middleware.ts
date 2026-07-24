import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "./app/lib/admin-session";

/*
 * Gate for everything under /admin except the login screen itself. Without
 * this the admin pages were plain static routes — anyone who typed
 * /admin/dashboard got the full UI.
 */
export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const isLogin = pathname === "/admin/login";
  // Either role opens the gate; the distinction only matters once something
  // in here actually mutates state.
  const hasSession =
    (await verifySessionToken(request.cookies.get(ADMIN_COOKIE)?.value)) !==
    null;

  if (isLogin) {
    // Already signed in — skip the form.
    if (hasSession) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
    return NextResponse.next();
  }

  if (!hasSession) {
    const loginUrl = new URL("/admin/login", request.url);
    // Preserve where they were headed so login can bounce them back.
    loginUrl.searchParams.set("next", `${pathname}${search}`);
    const response = NextResponse.redirect(loginUrl);
    // Clear a stale/expired cookie so the browser stops resending it.
    response.cookies.delete(ADMIN_COOKIE);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
