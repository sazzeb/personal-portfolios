import { expect, test } from "@playwright/test";
import { createEmailDraft } from "../../src/lib/contact";

test("all navigation destinations resolve, including invalid slugs", async ({
  request,
  page,
}) => {
  const routes = [
    "/",
    "/about",
    "/cv",
    "/services",
    "/services/web-design",
    "/services/ui-ux-design",
    "/services/web-research",
    "/services/marketing",
    "/projects",
    "/projects?layout=grid",
    "/projects?layout=cards",
    "/projects/zandatax",
    "/projects/tdcj",
    "/projects/mtn",
    "/projects/nogicjqs",
    "/contact",
    "/privacy",
    "/terms",
  ];
  for (const route of routes) {
    const response = await request.get(route);
    expect(response.status(), route).toBe(200);
  }
  const missingPage = await page.goto("/projects/does-not-exist");
  // Next.js preserves HTTP 200 when not-found renders after streaming starts.
  expect([200, 404]).toContain(missingPage?.status());
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Page not found",
  );
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
    "content",
    "noindex",
  );
});

test("CV opens the actual PDF with selectable text and no download controls", async ({
  page,
  request,
}) => {
  const documentResponse = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/cv") &&
      response.request().method() === "POST",
  );
  await page.goto("/cv");
  const viewer = page.getByRole("article", { name: "Eko Samuel’s CV" });
  const pdf = await documentResponse;
  expect(pdf.headers()["content-type"]).toBe("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await expect(viewer.getByText("Page 1 of 5")).toBeVisible();
  await expect(viewer.locator(".textLayer span").first()).toBeAttached();
  await expect(viewer.locator("canvas").first()).toBeVisible();
  const pdfPage = viewer.locator(".pdfViewer .page").first();
  const pageWidth = () =>
    pdfPage.evaluate((element) => element.getBoundingClientRect().width);
  const originalWidth = await pageWidth();
  await viewer.getByRole("button", { name: "Zoom in" }).click();
  await expect.poll(pageWidth).toBeGreaterThan(originalWidth);
  await viewer.getByRole("button", { name: "Zoom out" }).click();
  await expect.poll(pageWidth).toBeCloseTo(originalWidth, 0);
  await viewer.getByRole("button", { name: "Enter full screen" }).click();
  await expect(viewer).toHaveAttribute("data-expanded", "true");
  await viewer.getByRole("button", { name: "Exit full screen" }).click();
  await expect(viewer).toHaveAttribute("data-expanded", "false");
  await viewer.getByRole("button", { name: "Next page" }).click();
  await expect(viewer.getByText("Page 2 of 5")).toBeVisible();
  await viewer.getByRole("button", { name: "Previous page" }).click();
  await expect(viewer.getByText("Page 1 of 5")).toBeVisible();
  await expect(
    viewer.locator("a[download], iframe, embed, object"),
  ).toHaveCount(0);
  await expect(
    viewer.getByRole("button", { name: /download|print|save/i }),
  ).toHaveCount(0);
  expect((await request.get("/api/cv")).status()).toBe(405);
  await page.emulateMedia({ media: "print" });
  await expect(viewer).toBeHidden();
});

test("email drafts preserve the user's message and encode query delimiters", () => {
  const formData = new FormData();
  formData.set("name", "Alex & Sam");
  formData.set("email", "alex@example.com");
  formData.set("subject", "Design & development?");
  formData.set("message", "Hello!\nCan we discuss a project? & next steps");
  const draft = new URL(createEmailDraft(formData));
  expect(draft.protocol).toBe("mailto:");
  expect(draft.searchParams.get("subject")).toBe("Design & development?");
  expect(draft.searchParams.get("body")).toContain("Alex & Sam");
  expect(draft.searchParams.get("body")).toContain(
    "Hello!\nCan we discuss a project? & next steps",
  );
});
