import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  "/",
  "/about",
  "/work",
  "/work/venturepilot",
  "/products",
  "/tools",
  "/contributions",
  "/experience",
  "/education",
  "/leadership",
  "/recognition",
  "/community",
  "/journal",
  "/gallery",
  "/contact",
  "/resume",
  "/privacy",
];

test.describe("routes render with one h1 and a main landmark", () => {
  for (const route of ROUTES) {
    test(`${route}`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);
    });
  }
});

test("homepage shows full name, required CTAs and RayneOps link", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Abubakar Usman Damilare");
  await expect(page.getByRole("link", { name: "Explore My Work" })).toBeVisible();
  await expect(page.getByRole("link", { name: "About Me" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Get in Touch" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /RayneOps/ }).first()).toHaveAttribute("href", /rayneops/);
});

test("unknown routes return HTTP 404 with a noindex page", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("This page does not exist")).toBeVisible();
});

test("project search and filter narrow the list", async ({ page }) => {
  await page.goto("/work");
  const search = page.getByLabel("Search projects");
  await search.fill("solid edge");
  await expect(page.getByText(/1 of \d+ projects shown/)).toBeVisible();
  await search.fill("");
  await page.getByRole("button", { name: "Robotics" }).click();
  await expect(page.getByRole("button", { name: "Robotics" })).toHaveAttribute("aria-pressed", "true");
});

/** Real visitors take a few seconds to fill the form; the server rejects implausibly fast submissions. */
async function waitForHydratedForm(page: import("@playwright/test").Page) {
  await page.waitForLoadState("networkidle");
  await page.waitForFunction(() => performance.now() > 3500);
}

test("contact form reports that delivery is not configured, not that it was sent", async ({ page }) => {
  await page.goto("/contact");
  await waitForHydratedForm(page);
  await page.getByLabel("Name *").fill("Ada Lovelace");
  await page.getByLabel("Email *").fill("ada@example.com");
  await page.getByLabel("Subject *").fill("Robotics chat");
  await page.getByLabel("Message *").fill("Hello, I would like to talk about a robotics collaboration.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toContainText("not connected to an email service");
  await expect(page.getByRole("status")).not.toContainText("has been sent");
});

test("contact form shows field errors for empty submission", async ({ page }) => {
  await page.goto("/contact");
  await waitForHydratedForm(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
});

test("superseded routes redirect permanently to their new pages", async ({ request }) => {
  const r = await request.get("/projects", { maxRedirects: 0 });
  expect(r.status()).toBe(308);
  expect(r.headers()["location"]).toBe("/work");
});

test("robots.txt references the sitemap and sitemap lists the core pages", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap:");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const body = await sitemap.text();
  expect(body).toContain("/work/venturepilot");
  expect(body).not.toContain("/api/");
});

test("structured data includes Person with the full name", async ({ page }) => {
  await page.goto("/");
  const json = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(json).toContain('"@type":"Person"');
  expect(json).toContain("Abubakar Usman Damilare");
});

test("axe finds no serious or critical WCAG 2 A/AA violations on key pages", async ({ page }) => {
  for (const route of ["/", "/projects", "/experience", "/contact"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(blocking, `${route}: ${blocking.map((v) => v.id).join(", ")}`).toEqual([]);
  }
});

test("no route has horizontal page overflow at this viewport", async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `${route} overflows by ${overflow}px`).toBeLessThanOrEqual(0);
  }
});
