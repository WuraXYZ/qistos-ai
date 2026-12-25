import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware({
  signInUrl: "/sign-in",
});

export const config = {
  matcher: [
    "/sign-in/:path*",
    "/sign-up/:path*",
    "/workspace/:path*",
    "/api/workspace/:path*",
  ],
};
