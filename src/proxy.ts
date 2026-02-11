import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // 1. Exclude static folders & API
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname.includes("favicon.ico")
  ) {
    return NextResponse.next();
  }

  // 2. Extract Slug (First segment)
  const segments = pathname.split("/").filter(Boolean);
  const rawSlug = segments[0];
  const slug = rawSlug?.toLowerCase();
  const viewMode = searchParams.get("view") || "standalone";

  // Force lowercase redirect for institutions
  if (rawSlug && rawSlug !== slug) {
    const url = request.nextUrl.clone();
    url.pathname = `/${slug}${segments.length > 1 ? "/" + segments.slice(1).join("/") : ""}`;
    return NextResponse.redirect(url);
  }

  // 3. Multitenancy Logic
  const isMultitenancyEnabled = process.env.MULTITENANCY_ENABLED === "true";
  const defaultSlug = process.env.DEFAULT_INSTITUTION_SLUG || "baznas";

  // If root "/", redirect to default institution
  if (pathname === "/") {
    return NextResponse.redirect(new URL(`/${defaultSlug}`, request.url));
  }

  // 4. Inject Headers for Server Components
  const response = NextResponse.next();
  if (slug) {
    response.headers.set("x-tenant-slug", slug);
  }
  response.headers.set("x-view-mode", viewMode);

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
