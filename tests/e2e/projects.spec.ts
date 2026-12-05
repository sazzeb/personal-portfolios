import { expect, test } from "@playwright/test";

test("AI stays first with a detail link while employer platforms are visible", async ({
  page,
}) => {
  await page.goto("/projects");
  const firstProject = page.locator("main article").first();
  await expect(firstProject.getByRole("heading", { level: 3 })).toHaveText(
    "AI (Machine Learning) Engineer Project",
  );
  await expect(firstProject.getByRole("link")).toHaveAttribute(
    "href",
    "/projects/ai-machine-learning",
  );
  for (const href of [
    "https://www.tdcj.texas.gov/",
    "https://enrolledagent.com/",
    "https://www.mtn.ng/",
    "https://nogicjqs.gov.ng/",
  ]) {
    await expect(page.locator(`main a[href="${href}"]`)).toBeVisible();
  }
});

test("AI collection lists nine projects with results, images, and source links", async ({
  page,
}) => {
  await page.goto("/projects/ai-machine-learning");
  const articles = page.locator("main article");
  await expect(articles).toHaveCount(9);
  for (const repo of ["Roamwise", "Query-Retrieval-and-Performance-Analys", "computer-vision-project"]) {
    await expect(articles.locator(`a[href="https://github.com/sazzeb/${repo}"]`)).toHaveCount(1);
  }
  for (const article of await articles.all()) {
    await expect(article.getByRole("heading", { level: 3 })).toBeAttached();
    await expect(
      article.getByRole("heading", { name: "Results & Outcomes" }),
    ).toBeAttached();
    await expect(
      article.locator('a[href^="https://github.com/sazzeb/"]'),
    ).toHaveCount(1);
    const image = article.locator("figure img");
    await image.evaluate((element: HTMLImageElement) => {
      element.loading = "eager";
    });
    await expect
      .poll(() =>
        image.evaluate((element: HTMLImageElement) => element.naturalWidth),
      )
      .toBeGreaterThan(0);
  }
});

test("employer project pages show CV roles, outcomes, platform links, and matching images", async ({
  page,
}) => {
  const cases = [
    {
      slug: "tdcj",
      role: "Correctional Officer IV",
      folder: "tdcj",
      href: "https://www.tdcj.texas.gov/",
      count: 2,
    },
    {
      slug: "zandatax",
      role: "Full Stack Engineer",
      folder: "enrolledagent",
      href: "https://enrolledagent.com/",
      count: 4,
    },
    {
      slug: "mtn",
      role: "Full Stack Developer / Live Support Engineer",
      folder: "mtn",
      href: "https://www.mtn.ng/",
      count: 5,
    },
    {
      slug: "nogicjqs",
      role: "Full Stack Developer",
      folder: "nogicjqs",
      href: "https://nogicjqs.gov.ng/",
      count: 5,
    },
  ];
  for (const item of cases) {
    await page.goto(`/projects/${item.slug}`);
    await expect(
      page.getByRole("heading", {
        name: "My Role & Contribution",
        exact: true,
      }),
    ).toBeVisible();
    await expect(page.locator("main")).toContainText(item.role);
    const achievements = page.getByRole("heading", { name: "Improvements & Achievements" });
    if (item.slug === "tdcj") {
      await expect(achievements).toHaveCount(0);
      await expect(page.locator("main")).toContainText("December 2024 – Present");
    } else {
      await expect(achievements).toBeVisible();
    }
    await expect(page.locator(`main a[href="${item.href}"]`)).toHaveCount(2);
    await expect(page.locator("main img")).toHaveCount(item.count);
    await expect(
      page.getByRole("heading", { name: "Platform Screenshots", exact: true }),
    ).toHaveCount(0);
    const banner = page.getByRole("region", {
      name: /screenshot slideshow$/,
    });
    await banner
      .getByRole("button", { name: "Next screenshot", exact: true })
      .click();
    await expect(
      banner.getByRole("button", { name: "Show screenshot 2", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await banner
      .getByRole("button", { name: "Previous screenshot", exact: true })
      .click();
    await expect(
      banner.getByRole("button", { name: "Show screenshot 1", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    const sources = await page
      .locator("main img")
      .evaluateAll((images) =>
        images.map((image) =>
          decodeURIComponent(image.getAttribute("src") ?? ""),
        ),
      );
    expect(
      sources.every((source) =>
        source.includes(`/images/project/${item.folder}/`),
      ),
    ).toBe(true);
    await expect(page.locator("main")).not.toContainText(
      item.slug === "tdcj" ? /Arcadis/ : /Texas Department of Criminal Justice|Arcadis/,
    );
  }
});

test("project evidence responds to rapid navigation, keyboard input, and playback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/projects/ai-machine-learning/computer-vision");
  const gallery = page.getByRole("region", { name: /result gallery$/ });
  const next = gallery.getByRole("button", { name: "Next result" });
  const previous = gallery.getByRole("button", { name: "Previous result" });
  const imageLink = gallery.getByRole("link");
  async function expectSlide(index: number) {
    await expect(gallery.getByText(`0${index} / 04`)).toBeVisible();
    await expect(imageLink).toHaveAttribute("href", `/images/project/ai-results/vision-${index}.png`);
    await expect(gallery.getByRole("img")).toHaveCount(1);
    await expect(gallery.getByRole("img")).toHaveAttribute("src", `/images/project/ai-results/vision-${index}.png`);
    await expect(gallery.getByRole("img")).toHaveCSS("opacity", "1");
  }

  await previous.click();
  await expectSlide(4);
  await next.dblclick({ delay: 30 });
  await expectSlide(2);
  await next.press("ArrowLeft");
  await expectSlide(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await next.press("ArrowRight");
  await expectSlide(2);
  await expect(gallery.getByRole("img")).toHaveCSS("animation-name", "none");

  await page.clock.install();
  await gallery.getByRole("button", { name: "Play result gallery" }).click();
  await page.clock.fastForward(6100);
  await expectSlide(3);
  await gallery.getByRole("button", { name: "Pause result gallery" }).click();
  await page.clock.fastForward(6100);
  await expectSlide(3);
});
