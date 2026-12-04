import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true });
  const paths = ["/ks3/cells/", "/ks3/particles/", "/ks3/adaptation/", "/ks3/lesson/?topic=fair-tests"];
  for (const [index, path] of paths.entries()) {
    const page = await browser.newPage({ viewport: { width: index % 2 ? 390 : 1280, height: 844 }, hasTouch: true });
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
    await page.goto(base + path, { waitUntil: "domcontentloaded" });
    const question = page.locator("[data-catchup-check]").first();
    const wrong = question.locator("button[data-feedback]:not([data-correct])").first();
    const correct = question.locator("button[data-feedback][data-correct]").first();
    const check = question.getByRole("button", { name: "Check", exact: true });
    const status = question.locator(".ks3-feedback");
    const stateAttribute = await wrong.getAttribute("role") === "radio" ? "aria-checked" : "aria-pressed";
    const wrongExplanation = await wrong.getAttribute("data-feedback");
    const correctExplanation = await correct.getAttribute("data-feedback");

    // Keyboard selection and a check are separate actions.
    await wrong.focus();
    await page.keyboard.press("Space");
    assert.equal(await wrong.getAttribute(stateAttribute), "true", path);
    assert.equal((await status.innerText()).trim(), "", `${path}: selection checked the answer`);
    await check.press("Enter");
    assert((await status.innerText()).includes(wrongExplanation), `${path}: missing specific incorrect feedback`);
    assert.equal(await wrong.getAttribute(stateAttribute), "true", `${path}: retry lost the response`);
    assert.equal(await status.locator('[data-learning-feedback="correct"]').count(), 0);

    // Selecting a new response must not check it; checking it gives the same
    // shared praise and scientific explanation as a first-attempt success.
    await correct.tap();
    assert.equal(await correct.getAttribute(stateAttribute), "true");
    assert.equal(await wrong.getAttribute(stateAttribute), "false");
    assert.equal(await status.locator('[data-learning-feedback="correct"]').count(), 0);
    await check.tap();
    const praise = status.locator('[data-learning-feedback="correct"]');
    assert.equal(await praise.count(), 1, `${path}: missing shared praise after retry`);
    assert((await status.innerText()).includes(correctExplanation), `${path}: missing scientific explanation`);
    assert.doesNotMatch(await status.innerText(), /corrected|after (?:a |another )?try|with support/i);
    const originalMarker = await praise.elementHandle();
    await check.tap();
    if (!await originalMarker.evaluate(element => element.isConnected)) {
      assert.equal(await praise.getAttribute("data-feedback-animate"), null, `${path}: repeated checking replayed the celebration`);
    }
    await originalMarker.dispose();
    assert((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 3, `${path}: horizontal overflow`);
    await page.close();
  }
  console.log("KS3 checks passed: explicit checking, feedback, retry, shared praise, keyboard and touch.");
} finally {
  await browser?.close();
  await new Promise(done => server.close(done));
}
