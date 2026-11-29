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
  const learnRoutes = page.getByRole("navigation", { name: "Learning routes" });
  await learnRoutes.locator("summary").focus();
  await page.keyboard.press("Enter");
  assert(await learnRoutes.getByRole("link", { name: "Graft recognition" }).isVisible(), "Learn Challenge opens by keyboard");
  assert(await learnRoutes.getByRole("link", { name: "Vesicle directions" }).isVisible(), "Learn offers both real Challenge activities");
  for (const control of await learnRoutes.locator("a, summary").all()) {
    const box = await control.boundingBox();
    assert(box && box.width >= 44 && box.height >= 44, "Learn route control has a usable phone touch target");
  }
  await page.getByRole("link", { name: /revise/i }).first().click();
  await page.getByRole("heading", { name: /follow a signal/i }).waitFor();
  assert.equal(await page.getByText(/the second answer fits/i).count(), 0, "do not reveal the answer before an attempt");
  const teaching = page.locator("[data-reteach]");
  assert.equal(await teaching.locator("summary").innerText(), "Learn: revisit this idea", "targeted teaching is quietly available before an attempt");
  assert.equal(await teaching.evaluate(el => el.open), false, "teaching does not open before an attempt");
  const first = page.getByRole("radio").first();
  await first.check();
  await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
  assert.match(await page.locator("[data-result]").innerText(), /without entering the cell/i);
  assert.equal(await teaching.locator("summary").innerText(), "Reteach", "an incorrect answer offers targeted Reteach");
  await teaching.locator("summary").press("Enter");
  await page.getByRole("button", { name: "Return to question" }).press("Enter");
  assert(await first.isChecked(), "returning from Reteach preserves the response");
  assert.match(await page.locator("[data-result]").innerText(), /without entering the cell/i, "returning preserves feedback");
  await page.getByRole("button", { name: "Hint", exact: true }).press("Enter");
  assert.match(await page.locator("#activity").innerText(), /consider the binding site/i);
  const word = page.getByRole("button", { name: "binding site", exact: true });
  assert.equal(await word.getAttribute("aria-expanded"), "false");
  await word.press("Enter");
  assert.equal(await word.getAttribute("aria-expanded"), "true");
  assert(await page.getByText("A region of a molecule where another molecule can attach.").isVisible(), "Hint definition opens by keyboard");
  await word.press("Enter");
  assert.equal(await word.getAttribute("aria-expanded"), "false");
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
  assert(await page.locator("[data-help-text]").evaluate(el => document.activeElement === el), "opened explanation receives focus");
  assert.equal(await teaching.locator("summary").innerText(), "Reteach", "Help offers targeted Reteach");
  await teaching.locator("summary").press("Enter");
  await page.getByRole("button", { name: "Return to question" }).press("Enter");
  assert(await first.isChecked(), "returning after Help preserves the response");
  assert.equal(await page.getByRole("button", { name: /Help \(reveals/ }).count(), 0, "opened Help does not offer a redundant reveal button");
  await page.reload();
  assert(await first.isChecked(), "reload restores response");
  assert.match(await page.locator("#activity").innerText(), /receptor can receive a signal/i);
  assert.equal(await teaching.locator("summary").innerText(), "Reteach", "Help-related Reteach is restored on reload");
  assert.equal(await page.getByRole("button", { name: /Help \(reveals/ }).count(), 0, "restored Help remains open without a redundant reveal button");
  await page.getByRole("radio").nth(1).check();
  assert.equal(await teaching.locator("summary").innerText(), "Reteach", "Reteach remains offered while an incorrect response is being revised");
  await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
  assert.match(await page.locator("[data-result]").innerText(), /changed receptor binding site/i);
  assert.equal(await teaching.locator("summary").innerText(), "Learn: revisit this idea", "successful feedback leaves a quiet teaching route");
  assert.equal(await page.locator("[data-reteach]").count(), 1, "success does not duplicate the teaching action");
  assert.doesNotMatch(await page.locator("[data-result]").innerText(), /reteach/i, "successful feedback focuses on the science");
  assert(await page.getByRole("link", { name: "Continue", exact: true }).evaluate(el => el.classList.contains("primary")), "Continue is prominent after success");
  await page.reload();
  assert.equal(await teaching.locator("summary").innerText(), "Learn: revisit this idea", "success restores the quiet teaching route after reload");
  assert.match(await page.locator("[data-result]").innerText(), /changed receptor binding site/i, "success feedback is restored after reload");
  await page.getByRole("link", { name: "Continue", exact: true }).press("Enter");
  await page.getByRole("heading", { name: /cholesterol measurements/i }).waitFor();
  await page.getByRole("link", { name: "← Back", exact: true }).press("Enter");
  assert.equal(await teaching.locator("summary").innerText(), "Learn: revisit this idea", "Back restores the success state");
  assert(await page.getByRole("radio").nth(1).isChecked(), "Back restores the successful response");
  assert.match(await page.locator("[data-result]").innerText(), /changed receptor binding site/i, "Back restores feedback");
  await page.getByRole("link", { name: "Continue", exact: true }).press("Enter");
  await page.getByRole("heading", { name: /cholesterol measurements/i }).waitFor();
  const written = page.getByRole("textbox");
  await written.fill("Leakage decreases and lipid movement decreases.");
  await page.locator("[data-reteach] summary").press("Enter");
  await page.getByRole("button", { name: "Return to question" }).press("Enter");
  assert.equal(await written.inputValue(), "Leakage decreases and lipid movement decreases.", "returning from teaching preserves written drafts");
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
  await page.getByRole("heading", { name: /infer membrane sidedness/i }).waitFor();
  assert.equal(await teaching.locator("summary").innerText(), "Learn: revisit this idea", "a fresh question starts with quiet teaching");
  await page.getByRole("button", { name: "Hint", exact: true }).press("Enter");
  await page.clock.fastForward(10000);
  await page.getByRole("button", { name: /Help \(reveals/ }).press("Enter");
  assert.equal(await teaching.locator("summary").innerText(), "Reteach", "Help alone offers targeted Reteach before any checked response");
  await page.getByRole("radio").nth(1).check();
  await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
  assert.match(await page.locator("[data-result]").innerText(), /cytoplasmic-facing/i);
  await page.getByRole("link", { name: "Continue", exact: true }).press("Enter");
  await page.getByRole("heading", { name: /apply the idea to vesicles/i }).waitFor();
  await page.getByRole("radio").nth(1).check();
  await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
  assert.match(await page.locator("[data-result]").innerText(), /exocytosis/i);
  assert.equal(await teaching.locator("summary").innerText(), "Learn: revisit this idea", "an independent correct answer retains quiet teaching");
  const nextChallenge = page.getByRole("link", { name: "Continue to vesicle directions challenge" });
  assert.match(await nextChallenge.getAttribute("href"), /challenge\/f170\/f170-vesicle-directions/);
  await nextChallenge.focus();
  assert(await nextChallenge.evaluate(el => document.activeElement === el), "final next action is keyboard reachable");
  assert.deepEqual(await page.evaluate(key => JSON.parse(localStorage.getItem(key)), key), oldWork, "existing saved lessons remain intact");
  assert.deepEqual(errors, []);
  await page.close();

  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    await capture.goto(url + "#q1");
    await capture.getByRole("heading", { name: /follow a signal/i }).waitFor();
    const routes = capture.getByRole("navigation", { name: "Learning routes" });
    for (const label of ["Learn", "Revise", "Challenge"]) {
      assert.equal(await routes.getByText(label, { exact: true }).count(), 1, `${name}: one ${label} route`);
    }
    for (const id of ["f170-graft-recognition", "f170-vesicle-directions"]) {
      assert.equal(await capture.locator(`a[href*="${id}"]`).count(), 1, `${name}: ${id} is available`);
    }
    const challenge = routes.locator("summary");
    await challenge.focus();
    await capture.keyboard.press("Enter");
    assert(await routes.getByRole("link", { name: "Graft recognition" }).isVisible(), `${name}: keyboard opens Challenge`);
    assert(await routes.getByRole("link", { name: "Vesicle directions" }).isVisible(), `${name}: Challenge offers both activities`);
    for (const control of await capture.locator('[data-reteach] summary, nav[aria-label="Learning routes"] a, nav[aria-label="Learning routes"] summary').all()) {
      const box = await control.boundingBox();
      assert(box && box.width >= 44 && box.height >= 44, `${name}: route and Reteach controls have a usable touch target`);
    }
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
    await capture.goto(url + "#q4");
    await capture.getByRole("radio").nth(1).check();
    await capture.getByRole("button", { name: "Check", exact: true }).click();
    await capture.getByRole("link", { name: "Continue to vesicle directions challenge" }).waitFor();
    await capture.screenshot({ path: `/tmp/narajos-membrane-components-${name}-final.png`, fullPage: true });
    await capture.close();
  }
  console.log("Membrane-components Revise: routes, support, feedback, saved work, Back, keyboard, viewport and axe checks passed.");
} finally {
  await browser.close();
  server.close();
}
