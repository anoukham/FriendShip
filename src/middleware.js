import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

/**
 * Protected Routes Configuration
 * Add paths that require authentication here
 */
const protectedPaths = [
    "/profile",
    "/favorite",
    "/request",
    "/settings",
    "/dashboard",
];

/**
 * Auth Routes - redirect to home if already logged in
 */
const authPaths = ["/login", "/register", "/forgot-password"];

/**
 * Middleware to protect routes
 * - Protected paths: redirect to /login if not authenticated
 * - Auth paths: redirect to / if already authenticated
 */
export async function middleware(request) {
    const { pathname } = request.nextUrl;

    // Get token from NextAuth (v5 uses AUTH_SECRET)
    const token = await getToken({
        req: request,
        secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
    });

    // Check if user is authenticated
    const isAuthenticated = !!token;

    // Check if current path is protected
    const isProtectedPath = protectedPaths.some(
        (path) => pathname.startsWith(path)
    );

    // Check if current path is an auth path
    const isAuthPath = authPaths.some((path) => pathname.startsWith(path));

    // Redirect unauthenticated users from protected paths to login
    if (isProtectedPath && !isAuthenticated) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Redirect authenticated users from auth paths to home
    if (isAuthPath && isAuthenticated) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
}

/**
 * Matcher configuration
 * Apply middleware only to specific paths
 */
export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files (images, etc.)
         */
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|_next).*)",
    ],
};
