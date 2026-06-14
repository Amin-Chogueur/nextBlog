// app/api/auth/logout/route.ts

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const response = NextResponse.redirect(new URL("/", req.url));

  response.cookies.set("nextBlogtoken", "", {
    expires: new Date(0),
    path: "/",
  });

  return response;
}
