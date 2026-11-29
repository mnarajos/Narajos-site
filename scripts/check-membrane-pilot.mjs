import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createRequire } from "node:module";
import { servePublic } from "./browser-test-site.mjs";

// Isolated pages exercise published RP4 links without touching learner data.
const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const app = base + "/alevel/";
  const host = page.locator("#membrane-pilot");
  const go = task => page.goto(`${app}#practical-4?route=revise&task=${task}`);
  try {
    await page.clock.install();
    for (const task of ["revise-barriers", "revise-method", "revise-evidence", "revise-transfer"]) {
      await go(task);
      await host.locator(".osm-task h2").waitFor();
      assert.match(new URL(page.url()).hash, new RegExp(`task=${task}`));
      assert.equal((await host.locator('.osm-routes [aria-current="page"]').innerText()).trim(), "Revise");
      assert(await host.getByRole("button", { name: "Hint", exact: true }).isEnabled());
      assert.equal((await host.locator(".osm-feedback").innerText()).trim(), "", "feedback must start concealed");
    }
    await go("revise-barriers");
    const feedback = host.locator(".osm-feedback");
    await host.locator('input[value="surface"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "retry");
    await host.locator(".osm-teaching").getByRole("link", { name: "Reteach" }).press("Enter");
    await host.getByRole("heading", { name: "Revisit membrane permeability" }).waitFor();
    assert.match(await host.innerText(), /tonoplast/i);
    assert.match(await host.innerText(), /cannot identify which membrane/i);
    await host.getByRole("link", { name: "Return to question" }).press("Enter");
    assert(await host.locator('input[value="surface"]').isChecked(), "Reteach must preserve the answer");
    assert.equal(await feedback.getAttribute("data-outcome"), "retry");
    await host.locator('input[value="both"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "correct");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 1);
    assert.match(await feedback.innerText(), /tonoplast.*cell-surface membrane/is);
    assert(await host.getByRole("link", { name: /Continue: Compare temperature treatments/ }).isVisible());
    await go("revise-method");
    await host.locator('input[value="pq"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "retry");
    await host.locator('input[value="pr"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "correct");
    assert.match(await feedback.innerText(), /rins/i);
    await go("revise-evidence");
    await host.locator('input[value="tonoplast"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "retry");
    await host.locator('input[value="release"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "correct");
    assert.match(await feedback.innerText(), /does not identify which membrane/i);
    await go("revise-transfer");
    await host.locator('input[value="matched"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "correct");
    assert.match(await feedback.innerText(), /blank/i);
    await go("revise-barriers");
    await page.evaluate(() => sessionStorage.clear());
    await page.reload();
    await host.locator(".osm-task h2").waitFor();
    await host.getByRole("button", { name: "Hint", exact: true }).focus();
    await page.keyboard.press("Enter");
    assert(await host.locator(".osm-hints p").first().isVisible());
    assert.equal(await host.getByRole("button", { name: "Help (shows answer explanation)" }).count(), 0);
    await page.clock.fastForward(10000);
    await host.getByRole("button", { name: "Help (shows answer explanation)" }).press("Enter");
    assert.match(await host.locator(".osm-hints").innerText(), /Help:/);
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 0, "Help does not mark an answer");
    assert(await host.getByRole("link", { name: /Continue:/ }).isVisible());
    await host.getByRole("link", { name: /Continue:/ }).press("Enter");
    assert.match(new URL(page.url()).hash, /task=revise-method/);
    await host.getByRole("link", { name: /^Back:/ }).press("Enter");
    assert.match(new URL(page.url()).hash, /task=revise-barriers/);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }

  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    try {
      await capture.goto(`${app}#practical-4?route=revise&task=revise-barriers`);
      const pilot = capture.locator("#membrane-pilot");
      await pilot.locator(".osm-task h2").waitFor();
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} page overflows`);
      await capture.screenshot({ path: `/tmp/narajos-rp4-${name}-opening.png` });
      await pilot.locator("form").scrollIntoViewIfNeeded();
      await capture.screenshot({ path: `/tmp/narajos-rp4-${name}-question.png` });
      await pilot.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      await capture.screenshot({ path: `/tmp/narajos-rp4-${name}-hint.png` });
      const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
      await capture.addScriptTag({ path: axe });
      const audit = await capture.evaluate(async () => (await axe.run(document.querySelector("#membrane-pilot"), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } })).violations.map(v => `${v.id}: ${v.help}`));
      assert.deepEqual(audit, [], `${name} accessibility violations`);
    } finally { await capture.close(); }
  }
  console.log("RP4 direct links, support, keyboard, responsive layout and accessibility checks passed.");
} finally { await browser?.close(); server.close(); }
