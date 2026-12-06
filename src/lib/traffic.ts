import type { NextRequest } from "next/server";

export const visitCookie = "portfolio_visit";
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const countries = new Intl.DisplayNames(["en"], { type: "region" });

export function visitId(request: NextRequest) {
  const value = request.cookies.get(visitCookie)?.value;
  return value && uuid.test(value) ? value : null;
}

export const visitCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
} as const;

function location(headers: Headers) {
  // Only use geo fields supplied by the hosting platform, not browser input.
  if (process.env.VERCEL !== "1") return {};
  const geo = (name: string) =>
    headers.get("x-vercel-ip-" + name)?.trim() || null;
  function coordinate(name: string, limit: number) {
    const raw = geo(name);
    if (raw === null) return null;
    const value = Number(raw);
    return Number.isFinite(value) && Math.abs(value) <= limit
      ? Number(value.toFixed(2))
      : null;
  }
  const code = geo("country");
  let city = geo("city");
  if (city) {
    try {
      city = decodeURIComponent(city);
    } catch {
      city = null;
    }
  }
  return {
    country: code && /^[A-Z]{2}$/.test(code) ? countries.of(code) : null,
    region: geo("country-region"),
    city,
    latitude: coordinate("latitude", 90),
    longitude: coordinate("longitude", 180),
  };
}

export async function recordTraffic(
  request: NextRequest,
  path: string,
  kind: "page" | "request",
  session: string | null,
) {
  try {
    const origin = process.env.CONTACT_SERVER_URL;
    const key = process.env.CONTACT_API_KEY;
    if (!origin || !key) throw new Error("Traffic storage not configured");
    const endpoint = new URL("/api/traffic", origin);
    if (process.env.NODE_ENV === "production" && endpoint.protocol !== "https:")
      throw new Error("Invalid backend scheme");
    const body = JSON.stringify({
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      visit_id: session,
      path: path.slice(0, 1024),
      kind,
      method: kind === "page" ? "GET" : request.method,
      ...location(request.headers),
    });
    // An ambiguous timeout can follow a successful insert. Reuse the event ID on retry.
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          cache: "no-store",
          redirect: "error",
          headers: {
            "Content-Type": "application/json",
            "X-Contact-API-Key": key,
          },
          body,
          signal: AbortSignal.timeout(6000),
        });
        if (response.ok) return;
        if (response.status < 500) break;
      } catch {
        // Retry transient network failures without blocking navigation.
      }
    }
  } catch {
    // Analytics must never prevent the site from serving a page.
  }
  console.error("Traffic event could not be persisted");
}
