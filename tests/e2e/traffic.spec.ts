import { expect, test } from "@playwright/test";
import { NextRequest } from "next/server";
import { recordTraffic } from "../../src/lib/traffic";

test("traffic forwarding uses platform-only geo and retries with the same event ID", async () => {
  const previous = {
    CONTACT_SERVER_URL: process.env.CONTACT_SERVER_URL,
    CONTACT_API_KEY: process.env.CONTACT_API_KEY,
    VERCEL: process.env.VERCEL,
  };
  const originalFetch = globalThis.fetch;
  const events: Record<string, unknown>[] = [];
  try {
    process.env.CONTACT_SERVER_URL = "https://backend.example.test";
    process.env.CONTACT_API_KEY = "test-only";
    process.env.VERCEL = "1";
    globalThis.fetch = async (_input, init) => {
      events.push(JSON.parse(String(init?.body)));
      return new Response(null, { status: events.length === 1 ? 503 : 200 });
    };
    const request = new NextRequest(
      "https://portfolio.example/cv?secret=ignored",
      {
        headers: {
          "x-vercel-ip-country": "US",
          "x-vercel-ip-country-region": "TX",
          "x-vercel-ip-city": "Fort%20Worth",
          "x-vercel-ip-latitude": "32.7543",
          "x-vercel-ip-longitude": "-97.3301",
        },
      },
    );
    await recordTraffic(request, request.nextUrl.pathname, "page", null);
    expect(events[0]).toEqual(events[1]);
    expect(events[0]).toMatchObject({
      path: "/cv",
      country: "United States",
      region: "TX",
      city: "Fort Worth",
      latitude: 32.75,
      longitude: -97.33,
    });
    delete process.env.VERCEL;
    await recordTraffic(request, request.nextUrl.pathname, "page", null);
    expect(events[2]).not.toHaveProperty("latitude");
    expect(events[2]).not.toHaveProperty("country");
  } finally {
    globalThis.fetch = originalFetch;
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});
