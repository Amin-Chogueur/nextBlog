// proxy.ts

import { NextRequest, NextResponse } from "next/server";

const publicRoute = ["/login", "/register", "/"];
const priveRoute = ["/posts/new"];

export function proxy(req: NextRequest) {
  const token = req.cookies.get("nextBlogtoken")?.value;
  const currentUrl = req.nextUrl.pathname;
  const isProtected = priveRoute.includes(currentUrl);
  const isPublic = publicRoute.includes(currentUrl);
  if (!token && isProtected) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  if (token && isPublic) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  //   try {
  //     jwt.verify(token, process.env.JWT_SECRET!);

  //     return NextResponse.next();
  //   } catch {
  //     return NextResponse.redirect(new URL("/login", req.url));
  //   }
}

export const config = {
  matcher: ["/posts/new", "/login", "/register"],
};
