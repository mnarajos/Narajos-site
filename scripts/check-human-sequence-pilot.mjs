import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// F170 1.1.1 alternates input and questions on one page. Sets show one
// question at a time and never lengthen the page.
export async function checkHumanSequencePilot(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(`${base}/human-biology/#catchup/f170/1.1.1`);
    await page.locator(".hb-sequence").waitFor();
    assert.equal(await page.locator("details.hb-prerequisite, [data-hb-stage]").count(), 0, "no staged layout or disclosure for prior knowledge");
    assert.equal(await page.getByText(/Question \d+ of \d+/).count(), 0, "no question counters");
    assert.equal(await page.getByRole("button", { name: "Review the key ideas" }).count(), 0);
    assert.equal(await page.locator("summary", { hasText: "Review the key ideas" }).count(), 0, "the recap disclosure is gone");
    const headings = await page.locator(".hb-sequence h2").allInnerTexts();
    assert.deepEqual(headings.slice(0, 3), ["Check your prior understanding", "Red blood cells", "White blood cells"]);
    // Each question has the shared four controls.
    const first = page.locator('[data-hb-seq-card]').first();
    for (const name of ["Check", "Hint"]) assert.equal(await first.getByRole("button", { name, exact: true }).count(), 1, name);
    assert.equal(await first.locator("summary", { hasText: "Reteach" }).count(), 1);
    // Wrong answer then right answer.
    await first.getByLabel(/The thin centre shortens/).check();
    await first.getByRole("button", { name: "Check", exact: true }).click();
    assert.equal(await first.locator('[data-learning-feedback="correct"]').count(), 1);
    // A set shows one question at a time.
    const set = page.locator("[data-hb-seq-set]").first();
    assert.equal(await set.locator("[data-hb-seq-card]:not([hidden])").count(), 1);
    const trace = page.locator("[data-hb-seq-set]").filter({ hasText: "Trace oxygen into a red cell" });
    const before = await page.evaluate(() => document.documentElement.scrollHeight);
    assert.equal(await trace.locator("[data-hb-seq-card]:not([hidden])").count(), 1);
    const card = trace.locator("[data-hb-seq-card]").first();
    await card.getByRole("button", { name: "Hint", exact: true }).click();
    assert.equal(await card.locator(".hb-hints li").count(), 1);
    await card.getByLabel("It shortens the distance oxygen diffuses.").check();
    await card.getByRole("button", { name: "Check", exact: true }).click();
    await card.getByRole("button", { name: "Next question" }).click();
    assert.equal(await trace.locator("[data-hb-seq-card]:not([hidden])").count(), 1);
    assert.ok(Math.abs((await page.evaluate(() => document.documentElement.scrollHeight)) - before) < 400, "advancing swaps the frame instead of growing the page");
    // Progress is kept after reload.
    await page.reload();
    await page.locator(".hb-sequence").waitFor();
    assert.equal(await page.locator('[data-hb-seq-card]').first().locator('[data-learning-feedback="correct"]').count(), 1);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
}
