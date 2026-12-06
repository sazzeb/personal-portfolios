import { after, NextResponse, type NextRequest } from "next/server";
import {
  recordTraffic,
  visitId,
  visitCookie,
  visitCookieOptions,
} from "@/lib/traffic";

export function POST(request: NextRequest) {
  if (request.headers.get("origin") !== request.nextUrl.origin)
    return new Response(null, { status: 403 });
  const raw = request.headers.get("x-visited-path") ?? "";
  let path: string;
  try {
    path = new URL(raw, request.nextUrl.origin).pathname;
  } catch {
    return new Response(null, { status: 400 });
  }
  if (
    !raw.startsWith("/") ||
    raw.startsWith("//") ||
    /[?#\\]/.test(raw) ||
    raw.length > 4096 ||
    /^\/(?:api|_next)(?:\/|$)/.test(path)
  )
    return new Response(null, { status: 400 });
  const existing = visitId(request);
  const visit = existing ?? crypto.randomUUID();
  after(() => recordTraffic(request, path, "page", visit));
  const response = new NextResponse(null, { status: 202 });
  if (!existing) response.cookies.set(visitCookie, visit, visitCookieOptions);
  return response;
}
