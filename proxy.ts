// This deployment is only a public-homepage comparison. Do not open member,
// admin, scheduled-job or database endpoints in a comparison build.
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new NextResponse(null, { status: 405 });
  }
  if (path === "/api/member/session") return NextResponse.json({ authenticated: false, isAdmin: false });
  if (path.startsWith("/api/") || path.startsWith("/admin")) return new NextResponse(null, { status: 404 });
  if (path === "/" || path.startsWith("/preview/") || /^\/(images|fonts|icons|videos)\//.test(path) ||
      ["/favicon.ico", "/apple-touch-icon.png", "/icon.svg", "/manifest.json", "/robots.txt"].includes(path)) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }
  // Read-only samples link to the normal public destinations. Never forward
  // cookies, preview access parameters, or the router's prefetch query.
  const url = new URL("https://immanuelway.church/");
  url.pathname = path;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next/).*)"] };
