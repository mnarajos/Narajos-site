import assert from "node:assert/strict";
import { chromium, firefox, webkit } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const engineName = process.argv[2] || "chromium";
const engine = { chromium, firefox, webkit }[engineName];
assert(engine, `Unsupported browser: ${engineName}`);
const { server, base } = await servePublic();
const course = base + "/alevel/";
let browser;

async function catchup(page) {
  await page.getByRole("link", { name: "Review key ideas", exact: true }).click();
  await page.getByRole('link',{name:/^(Explore the practical|Required practical \d+)$/}).first().waitFor();
}
async function back(page) {
  await page.goBack();
  await page.locator("#rp-activity:not([aria-busy]) h2").first().waitFor();
}

try {
  browser = await engine.launch({ headless: true, executablePath: engineName === "chromium" ? process.env.RP11_CHROMIUM_EXECUTABLE : undefined });
  const errors = [];
  for (const [width, height] of [[390, 844], [1280, 900]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    page.on("pageerror", error => errors.push(error.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
    try {
      await page.goto(course + "#practical-11");
      const first = page.locator("#rp-activity .rp-question").first();
      const second = page.locator("#rp-activity .rp-question").nth(1);
      const firstAnswer = first.getByRole("textbox"), secondAnswer = second.getByRole("textbox");
      await firstAnswer.fill("4");
      await first.getByRole("button", { name: "Check answer" }).click();
      assert.equal(await first.getByRole("status").getAttribute("data-outcome"), "retry");
      const retry = await first.getByRole("status").innerText();
      await page.clock.install();
      await first.getByRole("button", { name: "Hint", exact: true }).click();
      assert.equal(await first.getByRole("button", { name: "Help", exact: true }).count(), 0);
      await firstAnswer.fill("4.5");
      await secondAnswer.fill("13.75");
      await catchup(page);
      await page.clock.fastForward(10000);
      await back(page);
      assert.equal(new URL(page.url()).hash, "#practical-11");
      assert.equal(await firstAnswer.inputValue(), "4.5");
      assert.equal(await secondAnswer.inputValue(), "13.75");
      assert.equal(await secondAnswer.evaluate(el => document.activeElement === el), true);
      assert.equal(await first.getByRole("status").innerText(), retry);
      assert(await first.locator(".rp-hint").isVisible());
      assert(await first.getByRole("button", { name: "Help", exact: true }).isVisible());
      await firstAnswer.fill("5");
      await first.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.equal(await first.getByRole("status").getAttribute("data-outcome"), "supported");
      const feedback = await first.getByRole("status").innerText();
      await catchup(page);
      await page.getByRole('link',{name:/^(Explore the practical|Required practical \d+)$/}).first().click();
      await first.getByRole("status").waitFor();
      assert.equal(await first.getByRole("status").innerText(), feedback);
      assert.equal(await first.getByRole("status").getAttribute("data-outcome"), "supported");
      assert.equal(await first.locator("[data-feedback-animate]").count(), 0);
      assert.equal(await secondAnswer.inputValue(), "13.75");
      assert.match(await page.locator("main").innerText(), /Refreshing or going elsewhere can clear them/);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));

      // The existing direct practice URL also returns to the same question.
      await page.goto(course + "#practical-11-practice");
      await secondAnswer.fill("14");
      await catchup(page);
      await back(page);
      assert.equal(new URL(page.url()).hash, "#practical-11-practice");
      assert.equal(await secondAnswer.inputValue(), "14");
      assert.equal(await secondAnswer.evaluate(el => document.activeElement === el), true);
    } finally { await page.close(); }
  }

  // The return must work even when neither browser storage API is available.
  const blocked = await browser.newPage();
  blocked.on("pageerror", error => errors.push(error.message));
  try {
    await blocked.addInitScript(() => {
      for (const key of ["localStorage", "sessionStorage"]) Object.defineProperty(window, key, { configurable: true, get() { throw new Error("Storage blocked"); } });
    });
    await blocked.goto(course + "#practical-11");
    const answer = blocked.locator("#rp-activity input[type=text]").first();
    await answer.fill("4");
    await catchup(blocked);
    await back(blocked);
    assert.equal(await answer.inputValue(), "4");
    assert.match(await blocked.locator("main").innerText(), /Refreshing or going elsewhere can clear them/);
  } finally { await blocked.close(); }

  // Existing course and standalone-simulation keys are not changed by the return.
  const saved = await browser.newPage();
  saved.on("pageerror", error => errors.push(error.message));
  try {
    await saved.goto(course + "#practical-11");
    const keys = ["kst-rp7-v2", "kst-rp9-v3", "kst-rp11-v3", "keystone-aqa-alevel-biology-v1", "narajos-human-catchup-v1"];
    await saved.evaluate(keys => keys.forEach((key, i) => localStorage.setItem(key, JSON.stringify({ existing: i }))), keys);
    await saved.locator("#rp-activity input[type=text]").first().fill("4");
    await catchup(saved);
    await back(saved);
    assert.deepEqual(await saved.evaluate(keys => keys.map(key => JSON.parse(localStorage.getItem(key))), keys), keys.map((_, i) => ({ existing: i })));
  } finally { await saved.close(); }

  // A real RP11 simulation draft survives the practical/Catch up journey.
  const simulation = await browser.newPage();
  simulation.on("pageerror", error => errors.push(error.message));
  try {
    await simulation.goto(base + "/alevel/glucose-calibration/");
    await simulation.locator("#activities summary").click();
    await simulation.getByRole("link", { name: "Rehearse the handbook method" }).click();
    await simulation.locator('#tasks [data-act="adv"]').click();
    await simulation.locator("#in-c2").fill("0.8");
    await simulation.waitForFunction(() => JSON.parse(localStorage.getItem("kst-rp11-v3") || "{}").st?.txt?.["c2:0"] === "0.8");
    await simulation.getByRole("link", { name: /Back to required practical 11/ }).click();
    await simulation.locator("#rp-activity input[type=text]").first().fill("4");
    await catchup(simulation);
    await back(simulation);
    assert.equal(await simulation.locator("#rp-activity input[type=text]").first().inputValue(), "4");
    const [reopened] = await Promise.all([
      simulation.waitForEvent("popup"),
      simulation.getByRole("link", { name: "Open simulation", exact: true }).click()
    ]);
    await reopened.getByRole("link", { name: "Resume method practice" }).click();
    await reopened.locator("#in-c2").waitFor();
    assert.equal(await reopened.locator("#in-c2").inputValue(), "0.8");
    assert.equal(await simulation.locator("#rp-activity input[type=text]").first().inputValue(), "4");
    await reopened.close();
  } finally { await simulation.close(); }

  assert.deepEqual(errors, []);
  console.log(`${engineName}: RP11 Catch up return, context, blocked storage and existing progress passed.`);
} finally { await browser?.close(); server.close(); }
