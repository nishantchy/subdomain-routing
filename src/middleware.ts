import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  const pathname = request.nextUrl.pathname;

  // Handle crime subdomain
  if (hostname.includes("crime.ankamala.local")) {
    if (pathname === "/crime" || pathname.startsWith("/crime/")) {
      const url = request.nextUrl.clone();
      url.pathname = pathname.replace("/crime", "");
      if (url.pathname === "") url.pathname = "/";
      return NextResponse.redirect(url);
    }
    const url = request.nextUrl.clone();
    url.pathname = `/crime${pathname}`;
    return NextResponse.rewrite(url);
  }

  // Handle finance subdomain
  if (hostname.includes("finance.ankamala.local")) {
    if (pathname === "/finance" || pathname.startsWith("/finance/")) {
      const url = request.nextUrl.clone();
      url.pathname = pathname.replace("/finance", "");
      if (url.pathname === "") url.pathname = "/";
      return NextResponse.redirect(url);
    }
    const url = request.nextUrl.clone();
    url.pathname = `/finance${pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
