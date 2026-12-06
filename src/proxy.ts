import {
  NextResponse,
  type NextFetchEvent,
  type NextRequest,
} from "next/server";
import {
  recordTraffic,
  visitCookie,
  visitCookieOptions,
  visitId,
} from "@/lib/traffic";

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const response = NextResponse.next();
  const { pathname, searchParams } = request.nextUrl;
  const headers = request.headers;
  if (
    searchParams.has("_rsc") ||
    headers.get("accept")?.includes("text/x-component") ||
    /prefetch|prerender/i.test(
      [headers.get("purpose"), headers.get("sec-purpose")].join(" "),
    )
  )
    return response;

  const destination = headers.get("sec-fetch-dest");
  const isPage =
    request.method === "GET" &&
    !pathname.startsWith("/api/") &&
    (destination === "document" ||
      (!destination && !/\.[^/]+$/.test(pathname)));
  let visit = visitId(request);
  if (isPage && !visit) {
    visit = crypto.randomUUID();
    response.cookies.set(visitCookie, visit, visitCookieOptions);
  }
  event.waitUntil(
    recordTraffic(request, pathname, isPage ? "page" : "request", visit),
  );
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/|api/traffic(?:/|$)).*)",
      missing: [
        { type: "header", key: "rsc" },
        { type: "header", key: "next-router-prefetch" },
      ],
    },
  ],
};
