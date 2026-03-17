/**
 * Next.js middleware for auth protection.
 * Uses Clerk for authentication.
 *
 * Protected routes:
 * - /b2b/* — requires authenticated user with anwalt/kanzlei role
 * - /api/chat — requires authenticated user
 *
 * Public routes:
 * - / — landing page
 * - /b2c — consumer pages (rate-limited)
 * - /auth/* — sign in/up
 */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // TODO: Replace with Clerk middleware when Clerk is configured
  // import { clerkMiddleware } from "@clerk/nextjs/server";
  // export default clerkMiddleware();

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
