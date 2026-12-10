import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (!["GET", "HEAD"].includes(request.method)) return new Response(null, { status: 405 });
  if (path === "/") return NextResponse.redirect(new URL("/word", request.url));
  if (path === "/word" || path === "/api/word" || path.startsWith("/_next/") ||
      path.startsWith("/fonts/") || path.startsWith("/images/") || path.startsWith("/icons/") ||
      path === "/favicon.ico" || path === "/icon.svg") return NextResponse.next();
  return new Response(null, { status: 404 });
}
