import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "no-preference",
});
const page = await context.newPage();
const errors = [];
const results = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
async function test(name, fn) {
  try {
    await fn();
    results.push({ name, passed: true });
    console.log("PASS " + name);
  } catch (e) {
    errors.push(name + ": " + e.message);
    results.push({ name, passed: false, error: e.message });
    console.log("FAIL " + name + ": " + e.message);
  }
}
try {
  await test("The homepage introduces the director and links to his full biography", async () => {
    await page.goto(base, { waitUntil: "networkidle" });
    await expect(page.locator(".director-intro img")).toHaveAttribute("src", /umar-farooq/);
    await expect(page.locator("#our-work h2")).toBeInViewport();
    const sections = await page.locator("main > section").evaluateAll(items => items.map(el => el.id));
    assert(sections.indexOf("services") < sections.indexOf("find-support"));
    assert(sections.indexOf("find-support") < sections.indexOf("director"));
    await page.locator(".director-intro").scrollIntoViewIfNeeded();
    await expect(page.locator(".director-intro h2")).toBeInViewport();
    await page.locator(".director-intro a").click();
    await page.waitForURL("**/about#director");
    await expect(page.locator(".profile-heading h2")).toHaveText("Meet our director");
    await expect(page.locator(".profile")).toContainText("over 13 years");
    await expect(page.locator(".profile")).toContainText("Integrated Care Boards");
  });
  await test("Service directory links stay in the reading flow and support keyboard navigation", async () => {
    await page.goto(base, { waitUntil: "networkidle" });
    await page.locator(".film-link").click();
    const links = page.locator(".service-directory a");
    await expect(links).toHaveCount(8);
    await expect(page.locator(".service-directory svg, [data-practice]")).toHaveCount(0);
    const styles = await links.first().evaluate(link => ({
      rule: getComputedStyle(link.parentElement).borderTopWidth,
      type: getComputedStyle(link).fontFamily,
      title: getComputedStyle(document.querySelector("#services h2")).fontFamily,
      paragraph: getComputedStyle(link.querySelector("p")).fontFamily,
      brand: getComputedStyle(document.querySelector(".brand-wordmark")).fontFamily,
    }));
    assert.equal(styles.rule, "0px");
    assert.notEqual(styles.type, styles.brand);
    assert.notEqual(styles.title, styles.type);
    assert.equal(styles.paragraph, styles.type);
    await links.nth(6).focus();
    await expect(links.nth(6)).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("h1")).toHaveText("Independent Mental Capacity Assessments");
    await expect(page.locator("main [role=img], .eyebrow, .section-label, .practice-artwork")).toHaveCount(0);
  });
  await test("Text-led actions use the reading typeface, retain focus and never fade on hover", async () => {
    await page.goto(base, { waitUntil: "networkidle" });
    assert.equal(
      await page.locator(".lucide-arrow-up-right,.button-mark").count(),
      0,
    );
    const cta = page.locator(".hero-action");
    await cta.hover();
    assert.equal(await cta.evaluate((e) => getComputedStyle(e).opacity), "1");
    const fonts = await cta.evaluate((e) => [
      getComputedStyle(e).fontFamily,
      getComputedStyle(document.body).fontFamily,
    ]);
    assert.equal(fonts[0], fonts[1]);
    await page.keyboard.press("Tab");
    await cta.focus();
    assert.equal(
      await cta.evaluate((e) => getComputedStyle(e).outlineStyle),
      "solid",
    );
    assert(
      await cta.evaluate(
        (e) => parseFloat(getComputedStyle(e).outlineWidth) >= 3,
      ),
    );
  });
  await test("The complete service index remains usable on small screens and without JavaScript", async () => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(base + "/services", { waitUntil: "networkidle" });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await expect(page.locator(".service-directory a")).toHaveCount(8);
    await page.locator(".service-directory a").last().click();
    await page.waitForURL("**/services/lasting-power-of-attorney");
    const plain = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    });
    const fallback = await plain.newPage();
    await fallback.goto(base + "/services", { waitUntil: "networkidle" });
    await expect(fallback.locator(".service-directory a")).toHaveCount(8);
    await fallback.locator(".service-directory a").first().click();
    await fallback.waitForURL("**/services/care-provider-consultancy");
    await plain.close();
  });
  await test("The revised pages make no third-party font, media or tracking requests", async () => {
    const clean = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
    });
    const p = await clean.newPage();
    const external = [];
    p.on("request", (req) => {
      const u = new URL(req.url());
      if (u.protocol.startsWith("http") && u.origin !== new URL(base).origin)
        external.push(req.url());
    });
    await p.goto(base, { waitUntil: "networkidle" });
    await p.locator("#services").scrollIntoViewIfNeeded();
    await p.locator(".service-directory a").nth(3).click();
    await p.waitForLoadState("networkidle");
    assert.deepEqual(external, []);
    await clean.close();
  });
  await test("Mobile loads one responsive poster, local fonts and the smaller film; motion adapts after resizing", async () => {
    const mobile = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: "no-preference",
    });
    const p = await mobile.newPage();
    const requests = [];
    p.on("request", (request) => requests.push(new URL(request.url())));
    await p.goto(base, { waitUntil: "networkidle" });
    await expect(
      p.getByRole("button", { name: "Pause film", exact: true }),
    ).toBeVisible();
    const films = requests.filter((u) => u.pathname.endsWith(".mp4"));
    assert(films.length > 0);
    assert(films.every((u) => u.pathname === "/video/holding-hands-mobile.mp4"));
    assert.equal(
      requests.filter((u) => u.pathname === "/images/holding-hands-poster.jpg")
        .length,
      0,
    );
    assert.equal(
      requests.filter(
        (u) =>
          u.pathname === "/_next/image" &&
          u.searchParams.get("url") === "/images/holding-hands-poster.jpg",
      ).length,
      1,
    );
    assert.equal(
      new Set(
        requests
          .filter((u) => u.pathname.endsWith(".woff2"))
          .map((u) => u.pathname),
      ).size,
      3,
    );
    await p.setViewportSize({ width: 1440, height: 1000 });
    await expect(p.locator(".care-journey")).toHaveCount(0);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await expect
      .poll(() => p.locator("video").evaluate((el) => el.paused))
      .toBe(true);
    await mobile.close();
  });
  await test("Film depth reverses with scroll, while reduced motion keeps the image still", async () => {
    await page.goto(base, { waitUntil: "networkidle" });
    const offset = () => page.locator(".cinema-poster").evaluate(el =>
      new DOMMatrixReadOnly(getComputedStyle(el).transform).m42);
    const scrollTo = top => page.evaluate(y => window.scrollTo({top: y, behavior: "instant"}), top);
    await scrollTo(0);
    await expect.poll(offset).toBe(0);
    await scrollTo(320);
    await expect.poll(offset).toBeGreaterThan(40);
    await scrollTo(100);
    await expect.poll(offset).toBeLessThan(30);
    await expect.poll(offset).toBeGreaterThan(0);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".cinema-poster")).toHaveCSS("transform", "none");
    await expect(page.locator(".portrait img")).toHaveCSS("transform", "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
  });
  await test("The mobile photograph opens to both edges without horizontal scrolling", async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    const frame = page.locator(".consultancy-photo");
    const masks = () => frame.evaluate(el => ["::before", "::after"].map(side =>
      new DOMMatrixReadOnly(getComputedStyle(el, side).transform).m11));
    await expect.poll(masks).toEqual([1, 1]);
    await frame.evaluate(el => el.scrollIntoView({ behavior: "instant", block: "center" }));
    await expect.poll(masks).toEqual([0, 0]);
    // The 5.5vw gutter can leave a fractional CSS pixel after grid rounding.
    const edges = await frame.evaluate(el => {
      const {left, right} = el.getBoundingClientRect();
      return [Math.round(left), Math.round(right), document.documentElement.scrollWidth];
    });
    assert.deepEqual(edges, [0, 390, 390]);
  });
  await test("The portrait stays alongside the biography only on tall, wide screens with motion", async () => {
    await page.goto(base + "/about#director", {waitUntil: "networkidle"});
    const heading = page.locator(".profile-heading");
    await expect(heading).toHaveCSS("position", "static");
    await page.setViewportSize({width: 1440, height: 900});
    await expect(heading).toHaveCSS("position", "sticky");
    await page.locator(".profile").evaluate(el =>
      window.scrollTo({top: el.offsetTop + 240, behavior: "instant"}));
    await expect(heading).toBeInViewport({ratio: 1});
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(heading).toHaveCSS("position", "static");
    await expect(page.locator(".portrait img")).toHaveCSS("transform", "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({width: 1280, height: 600});
    await expect(heading).toHaveCSS("position", "static");
  });
} finally {
  await fs.mkdir("test-results", { recursive: true });
  await fs.writeFile(
    "test-results/design-report.json",
    JSON.stringify({ results, errors }, null, 2),
  );
  await browser.close();
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else console.log(`All ${results.length} design checks passed.`);
