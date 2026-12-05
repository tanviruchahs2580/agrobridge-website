import { NextResponse } from "next/server";

/** Root entry: send visitors to their preferred language (Bangla default). */
export function GET(request: Request) {
  const acceptLanguage = (request.headers.get("accept-language") ?? "").toLowerCase();
  const locale = acceptLanguage.startsWith("en") ? "en" : "bn";
  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}
