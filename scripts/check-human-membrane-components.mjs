import assert from "node:assert/strict";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";

// Override the executable for environments that supply system Chromium.
const { server, base } = await servePublic();
const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
const url = base + "/human-biology/membrane-components-revise.html";
const key = "narajos-human-catchup-v1";
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const oldWork = { "f170/1.1.4.surface": { independent: { draft: "Existing learner response" } }, "f171/example": { guided: { selected: 1 } } };
  await page.addInitScript(({ key, oldWork }) => {
    if (!sessionStorage.getItem("surface-test-seeded")) {
      localStorage.setItem(key, JSON.stringify(oldWork));
      sessionStorage.setItem("surface-test-seeded", "1");
    }
  }, { key, oldWork });
  await page.clock.install();
  await page.goto(base + "/human-biology/#catchup/f170/1.1.4.surface");
  await page.getByRole("heading", { name: "How a membrane's components work together" }).waitFor();
  await page.getByRole("link", { name: /revise/i }).first().click();
  await page.getByRole("heading", { name: /follow a signal/i }).waitFor();
  assert.equal(await page.getByText(/the second answer fits/i).count(), 0, "do not reveal the answer before an attempt");
  const first = page.getByRole("radio").first();
  await first.check();
  await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
  assert.match(await page.locator("[data-result]").innerText(), /without entering the cell/i);
  await page.getByRole("button", { name: "Hint", exact: true }).press("Enter");
  assert.match(await page.locator("#activity").innerText(), /distinguish binding/i);
  await page.locator("[data-reteach] summary").press("Enter");
  const returnButton = page.getByRole("button", { name: "Return to question" });
  await returnButton.focus();
  await page.clock.fastForward(10000);
  assert(await page.locator("[data-reteach]").evaluate(el => el.open), "delayed Help must not close Reteach");
  assert(await returnButton.evaluate(el => document.activeElement === el), "delayed Help must not steal focus");
  await returnButton.press("Enter");
  assert(await first.isChecked(), "Reteach preserves response");
  await page.getByRole("button", { name: /Help \(reveals/ }).press("Enter");
  assert.match(await page.locator("#activity").innerText(), /receptor can receive a signal/i);
  await page.reload();
  assert(await first.isChecked(), "reload restores response");
  assert.match(await page.locator("#activity").innerText(), /receptor can receive a signal/i);
  await page.getByRole("radio").nth(1).check();
  await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
  assert.match(await page.locator("[data-result]").innerText(), /changed receptor binding site/i);
  await page.getByRole("link", { name: "Continue", exact: true }).press("Enter");
  await page.getByRole("heading", { name: /cholesterol measurements/i }).waitFor();
  const written = page.getByRole("textbox");
  await written.fill("Leakage decreases and lipid movement decreases.");
  await page.reload();
  assert.equal(await written.inputValue(), "Leakage decreases and lipid movement decreases.");
  await page.getByRole("button", { name: "Review answer" }).press("Enter");
  assert.match(await page.locator("#activity").innerText(), /self-review.*not been automatically marked/i);
  await page.getByRole("link", { name: "Continue", exact: true }).press("Enter");
  await page.getByRole("heading", { name: /infer membrane sidedness/i }).waitFor();
  await page.getByRole("link", { name: "← Back", exact: true }).press("Enter");
  await page.getByRole("heading", { name: /cholesterol measurements/i }).waitFor();
  assert.equal(await written.inputValue(), "Leakage decreases and lipid movement decreases.");
  assert.match(await page.locator("#activity").innerText(), /self-review/i);
  await page.getByRole("link", { name: "Continue", exact: true }).press("Enter");
  await page.getByRole("radio").nth(1).check();
  await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
  assert.match(await page.locator("[data-result]").innerText(), /cytoplasmic-facing/i);
  await page.getByRole("link", { name: "Continue", exact: true }).press("Enter");
  await page.getByRole("heading", { name: /apply the idea to vesicles/i }).waitFor();
  await page.getByRole("radio").nth(1).check();
  await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
  assert.match(await page.locator("[data-result]").innerText(), /exocytosis/i);
  assert.deepEqual(await page.evaluate(key => JSON.parse(localStorage.getItem(key)), key), oldWork, "existing saved lessons remain intact");
  assert.deepEqual(errors, []);
  await page.close();

  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    await capture.goto(url + "#q1");
    await capture.getByRole("heading", { name: /follow a signal/i }).waitFor();
    assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} question overflows`);
    await capture.addScriptTag({ content: axe.source });
    const violations = await capture.evaluate(async () => (await axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } })).violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })));
    assert.deepEqual(violations, [], `${name} accessibility`);
    await capture.screenshot({ path: `/tmp/narajos-membrane-components-${name}.png`, fullPage: true });
    await capture.goto(url + "#q2");
    assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} written question overflows`);
    const tableRegion = capture.getByRole("region", { name: "Scrollable membrane measurements table", exact: true });
    if (await tableRegion.evaluate(el => el.scrollWidth > el.clientWidth + 1)) {
      assert.equal(await tableRegion.getAttribute("tabindex"), "0", "scrolling table is keyboard reachable");
      await tableRegion.focus();
      await capture.keyboard.press("ArrowRight");
      await capture.waitForFunction(el => el.scrollLeft > 0, await tableRegion.elementHandle());
    }
    await capture.screenshot({ path: `/tmp/narajos-membrane-components-${name}-written.png`, fullPage: true });
    await capture.close();
  }
  console.log("Membrane-components Revise: routes, support, feedback, saved work, Back, keyboard, viewport and axe checks passed.");
} finally {
  await browser.close();
  server.close();
}
