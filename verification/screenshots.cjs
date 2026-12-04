const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("./browser-tools/node_modules/playwright");

const output = path.join(__dirname, "screenshots");
fs.mkdirSync(output, { recursive: true });
const results = { screenshots: [], checks: [], pageErrors: [], blockedWrites: [], failures: [] };
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function revealPage(page) {
  await page.evaluate(() => Promise.race([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, 5000)),
  ]));
  for (let position = 0, step = 0; step < 80; step++, position += 550) {
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    if (position > height) break;
    await page.evaluate((y) => window.scrollTo(0, y), position);
    await pause(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.mouse.move(0, 0);
  await pause(1000);
}

async function measure(page, name, width) {
  const layout = await page.evaluate(() => {
    const style = (el) => el ? getComputedStyle(el) : null;
    const card = style(document.querySelector(".theme-card"));
    const section = style(document.querySelector("section.py-section"));
    return {
      viewport: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      font: style(document.querySelector("main"))?.fontFamily,
      footer: style(document.querySelector("footer"))?.backgroundColor,
      card: card && {
        background: card.backgroundColor, radius: card.borderRadius,
        border: card.borderColor, borderWidth: card.borderTopWidth, shadow: card.boxShadow,
      },
      sectionPadding: section?.paddingTop,
    };
  });
  results.checks.push({ name, width, layout });
  assert.ok(layout.scrollWidth <= layout.viewport, `${name} overflows horizontally at ${width}px`);
  assert.match(layout.font, /Lexend/i, `${name} does not render Lexend`);
  assert.equal(layout.footer, "rgb(26, 45, 98)");
  if (layout.card) {
    assert.equal(layout.card.background, "rgb(255, 255, 255)");
    assert.equal(layout.card.radius, "10px");
    assert.equal(layout.card.border, "rgb(238, 242, 246)");
    assert.equal(layout.card.borderWidth, "1px");
    assert.ok(layout.card.shadow.endsWith("rgba(26, 45, 98, 0.07) 0px 10px 30px -5px"));
  }
  if (layout.sectionPadding) assert.equal(layout.sectionPadding, width < 768 ? "56px" : "80px");
}

async function main() {
  const browser = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    for (const [size, viewport] of [
      ["desktop", { width: 1440, height: 900 }],
      ["mobile", { width: 375, height: 812 }],
    ]) {
      const context = await browser.newContext({ viewport, reducedMotion: "reduce", deviceScaleFactor: 1 });
      await context.route("**/*", async (route) => {
        const request = route.request();
        if (!["GET", "HEAD", "OPTIONS"].includes(request.method())) {
          results.blockedWrites.push({ method: request.method(), url: request.url() });
          return route.abort("blockedbyclient");
        }
        return route.continue();
      });
      const page = await context.newPage();
      page.on("pageerror", (error) => results.pageErrors.push({ size, message: error.message }));
      for (const [name, route] of [["home", "/"], ["courses", "/courses"], ["about", "/about"], ["contact", "/contact"]]) {
        try {
          await page.goto(`http://127.0.0.1:3100${route}`, { waitUntil: "domcontentloaded", timeout: 90000 });
          await page.locator("main").waitFor();
          await revealPage(page);
          const filename = `${name}-${size}-${viewport.width}.png`;
          await page.screenshot({ path: path.join(output, filename), fullPage: true });
          results.screenshots.push(filename);
          console.log(`Captured ${filename}`);
          await measure(page, name, viewport.width);
          if (name === "home") {
            const button = page.locator(".btn-primary:visible").first();
            assert.equal(await button.evaluate((el) => getComputedStyle(el).backgroundColor), "rgb(30, 101, 219)");
            assert.equal(await button.evaluate((el) => getComputedStyle(el).borderRadius), "9999px");
            await button.hover();
            await pause(30);
            assert.equal(await button.evaluate((el) => getComputedStyle(el).backgroundColor), "rgb(26, 45, 98)");
            await page.keyboard.press("Tab");
            await button.focus();
            assert.equal(await button.evaluate((el) => getComputedStyle(el).outlineWidth), "3px");
            results.checks.push({ name: "primary button / hover / keyboard focus", size, passed: true });
            const secondary = page.locator(".btn-secondary:visible").first();
            assert.equal(await secondary.evaluate((el) => getComputedStyle(el).backgroundColor), "rgb(255, 255, 255)");
            assert.equal(await secondary.evaluate((el) => getComputedStyle(el).color), "rgb(30, 101, 219)");
            await secondary.hover();
            await pause(30);
            assert.equal(await secondary.evaluate((el) => getComputedStyle(el).color), "rgb(255, 255, 255)");
            const footerLink = page.locator(".site-footer a").first();
            await footerLink.hover();
            await pause(30);
            assert.equal(await footerLink.evaluate((el) => getComputedStyle(el).color), "rgb(254, 201, 97)");
            const duration = await page.locator(".animate-admission-badge-pulse").evaluate((el) => parseFloat(getComputedStyle(el).animationDuration));
            assert.ok(duration <= 0.001, "Reduced-motion CSS must stop the admission badge pulse");
            results.checks.push({ name: "secondary contrast / footer gold hover / reduced motion", size, passed: true });
          }
        } catch (error) {
          results.failures.push({ name, size, message: error.message });
        }
      }
      try {
        await page.goto("http://127.0.0.1:3100/", { waitUntil: "domcontentloaded", timeout: 90000 });
        const trigger = page.locator("#admission-open-btn");
        await trigger.click();
        const dialog = page.getByRole("dialog", { name: "Course Enrollment" });
        await dialog.waitFor();
        await pause(700);
        await page.mouse.move(0, 0);
        assert.equal(await dialog.evaluate((el) => el.contains(document.activeElement)), true);
        const controls = dialog.locator('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])');
        await controls.first().focus();
        await page.keyboard.press("Shift+Tab");
        assert.equal(await controls.last().evaluate((el) => el === document.activeElement), true);
        await page.keyboard.press("Tab");
        assert.equal(await controls.first().evaluate((el) => el === document.activeElement), true);
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "detached" });
        assert.equal(await trigger.evaluate((el) => el === document.activeElement), true);
        await trigger.click();
        await dialog.waitFor();
        await pause(700);
        const bounds = await dialog.boundingBox();
        assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= viewport.width);
        assert.ok(bounds.y >= 0 && bounds.y + bounds.height <= viewport.height + 1);
        const filename = `admission-modal-${size}-${viewport.width}.png`;
        await page.mouse.move(0, 0);
        await page.screenshot({ path: path.join(output, filename) });
        results.screenshots.push(filename);
        console.log(`Captured ${filename}`);
        results.checks.push({ name: "modal focus trap, Escape, focus return and viewport fit", size, passed: true });
        results.checks.push({
          name: "modal course lookup (read only)", size,
          optionCount: await dialog.locator("select").first().locator("option").count(),
        });
      } catch (error) {
        results.failures.push({ name: "admission-modal", size, message: error.message });
      }
      await context.close();
    }
  } finally {
    await browser.close();
    fs.writeFileSync(path.join(__dirname, "browser-results.json"), JSON.stringify(results, null, 2));
  }
  console.log(JSON.stringify(results, null, 2));
  assert.equal(results.failures.length, 0, "Browser checks failed; see browser-results.json");
  assert.equal(results.screenshots.length, 10, "Expected all ten requested screenshots");
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
