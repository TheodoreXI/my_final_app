import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const shouldBypassClerk =
  !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || !process.env.CLERK_SECRET_KEY;

const isDoctorRoute = createRouteMatcher(["/doctor(.*)"]);
const isPatientRoute = createRouteMatcher(["/dashboard(.*)", "/bookings(.*)", "/prescriptions(.*)", "/medications(.*)", "/review(.*)", "/messages(.*)"]);
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

const middleware = shouldBypassClerk
  ? () => NextResponse.next()
  : clerkMiddleware((auth, req) => {
  if (isDoctorRoute(req)) {
    const { sessionClaims } = auth();
    if (!sessionClaims?.publicMetadata?.role || sessionClaims.publicMetadata.role !== "DOCTOR") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  if (isPatientRoute(req)) {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  if (isAdminRoute(req)) {
    const { sessionClaims } = auth();
    if (!sessionClaims?.publicMetadata?.role || sessionClaims.publicMetadata.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

      return NextResponse.next();
    });

export default middleware;

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
};
