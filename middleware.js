import { NextResponse } from "next/server";

export function middleware(request) {
  const login = request.cookies.get("login")?.value;

  if (!login && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};