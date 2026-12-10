import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { loadBusinessConfig } from "@/configs";

const PLATFORM_DOMAIN = process.env.PLATFORM_DOMAIN || "localhost:3000";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const pathname = request.nextUrl.pathname;

  // Skip API routes, static files, and next internals
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/admin") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // Extract subdomain from host
  const parts = host.split(".");
  let subdomain: string | null = null;

  if (parts.length > 2) {
    // e.g., katlies.bookingsite.co.bw -> subdomain = katlies
    subdomain = parts[0];
  }

  if (!subdomain) {
    // No subdomain detected - redirect to platform root or show 404
    return NextResponse.next();
  }

  // Load business config
  const config = loadBusinessConfig(subdomain);

  if (!config) {
    return new NextResponse("Business not found", { status: 404 });
  }

  // Add business context headers for downstream routes
  const response = NextResponse.next();
  response.headers.set("x-business-subdomain", subdomain);
  response.headers.set("x-business-name", config.name);
  response.headers.set("x-business-config", JSON.stringify(config));

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
