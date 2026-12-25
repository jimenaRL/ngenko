import { NextResponse, type NextRequest } from "next/server";
import {
  isLocale,
  localeCookie,
  preferredLocale,
} from "@/lib/locales";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLocale(pathname.split("/")[1])) return NextResponse.next();

  const savedLocale = request.cookies.get(localeCookie)?.value;
  const locale = isLocale(savedLocale)
    ? savedLocale
    : preferredLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  matcher: ["/((?!_next/|api/|favicon\\.ico$|robots\\.txt$|sitemap\\.xml$).*)"],
};
