import { NextResponse, NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request) {
  console.log("Midlleware executed");
  const authToken = request.cookies.get("tokenName")?.value;

  console.log(request.nextUrl.pathnam);

  const restrictedPaths =
    request.nextUrl.pathname === "/signin" ||
    request.nextUrl.pathname === "/signUp";

    console.log(restrictedPaths);

    if(restrictedPaths) {
        if(authToken) {
            console.log("Inside redirector")
            return NextResponse.redirect(new URL("/", request.url));
        }
    } else {
        if(!authToken) {
            return NextResponse.redirect(new URL("/signin", request.url));
        }
    }
  //   return NextResponse.redirect(new URL("/home", request.url));
}

export const config = {
  matcher: ["/profile", "/signin"],
};
