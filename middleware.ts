import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const protectedRoute = request.nextUrl.pathname.startsWith("/dashboard");
  if (protectedRoute && !request.cookies.get("finance_session")) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*"] };
