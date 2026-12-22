// Wording review page (for the site owner): one term per screen, a choice for each, and a text report to copy.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const context = await browser.newContext({ viewport: { width: 320, height: 720 } });
  const page = await context.newPage();
  const errors = []; page.on("pageerror", error => errors.push(error.message));
  await page.route(/fonts\.(googleapis|gstatic)/, route => route.abort());
  const open = async query => { await page.goto(base + "/wording-review/" + query); await page.locator(".wr-card").waitFor(); };
  const accessible = async () => {
    await page.addScriptTag({ content: axe.source });
    const results = await page.evaluate(() => window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } }));
    assert.deepEqual(results.violations.map(v => v.id), [], "no accessibility violations");
  };

  await open("?set=1234&course=gcse");
  assert.match(await page.locator("#status").innerText(), /^Term 1 of 10 · set 1234/);
  const first = await page.locator(".wr-card h2").innerText();
  assert.equal(await page.locator(".wr-level").innerText(), "GCSE");
  const choices = await page.locator(".wr-choice").count();
  assert(choices >= 4, "two or more wordings, plus Fine as they are and Not sure");
  const texts = await page.locator(".wr-choice .wr-text").allInnerTexts();
  assert.equal(new Set(texts.map(t => t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).size, texts.length, "identical wordings are merged");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, "no sideways scroll at 320px");
  assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex");
  assert(await page.getByRole("button", { name: "Back", exact: true }).isDisabled());
  await accessible();

  // Keyboard: choose the second wording, add a note, move on.
  await page.locator('.wr-choice input').nth(1).focus(); await page.keyboard.press("Space");
  await page.locator("#note").fill("Prefer the shorter one.");
  await page.getByRole("button", { name: "Next" }).press("Enter");
  assert.match(await page.locator("#status").innerText(), /^Term 2 of 10/);
  assert.equal(await page.evaluate(() => document.activeElement.id), "step", "focus moves to the new term");
  await page.getByLabel("Fine as they are").check();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  assert.equal(await page.locator(".wr-card h2").innerText(), first);
  assert(await page.locator('.wr-choice input').nth(1).isChecked(), "a choice is kept when going back");
  assert.equal(await page.locator("#note").inputValue(), "Prefer the shorter one.");

  // A reload keeps the set and the choices made so far.
  await page.reload(); await page.locator(".wr-card").waitFor();
  assert.equal(await page.locator(".wr-card h2").innerText(), first, "a set number repeats the same terms");
  assert(await page.locator('.wr-choice input').nth(1).isChecked(), "choices survive a reload");

  for (let i = 0; i < 10; i++) await page.locator(".wr-nav .primary").click();
  const report = await page.locator(".wr-out").inputValue();
  assert.match(report, /^Wording review, set 1234 \(GCSE\)/);
  assert(report.includes("1. " + first + " (GCSE): Use this one:") && report.includes("Note: Prefer the shorter one."));
  assert(report.includes("Fine as they are.") && report.includes("No decision."));
  assert.match(await page.locator("#status").innerText(), /2 of 10 decided/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await accessible();

  // Decided terms are left out of new sets, so the amount left to review only goes down.
  const decided = report.split("\n").filter(line => /^\d+\. .*\((GCSE)\): (Use this one|Fine as they are)/.test(line)).map(line => line.replace(/^\d+\. /, "").replace(/ \(GCSE\):.*/, ""));
  assert.equal(decided.length, 2);
  const left = async () => Number(/· (\d+) of \d+ terms still to decide/.exec(await page.locator("#status").innerText())[1]);
  await page.getByRole("button", { name: "New set" }).click(); await page.locator(".wr-choice").first().waitFor();
  const remaining = await left();
  for (let set = 1; set <= 12; set++) {
    await open("?set=" + set + "&course=gcse");
    for (let i = 0; i < 10; i++) { assert(!decided.includes(await page.locator(".wr-card h2").innerText()), "a decided term does not come back"); await page.locator(".wr-nav .primary").click(); }
  }
  // Leaving a set half way also counts what was decided in it.
  await open("?set=77&course=gcse"); await page.getByLabel("Not sure, discuss").check();
  await page.getByRole("button", { name: "New set" }).click(); await page.locator(".wr-choice").first().waitFor();
  assert.equal(await left(), remaining - 1, "one more decision leaves one fewer to decide");
  await page.getByRole("button", { name: "Bring back decided terms" }).press("Enter"); await page.locator(".wr-choice").first().waitFor();
  assert.equal(await left(), remaining + 2, "decided terms can be brought back");
  assert.match(await page.locator("#status").innerText(), /^Decided terms are back\./);
  await accessible();

  for (const course of ["ks3", "alevel", "aaq"]) { await open("?set=7&course=" + course); assert.match(await page.locator("#status").innerText(), /^Term 1 of 10/, course); }
  await open("?set=7"); await page.getByRole("button", { name: "New set" }).click();
  assert.match(await page.locator("#status").innerText(), /^Term 1 of 10 · set \d{4}/);
  assert.deepEqual(errors, []);
  console.log("Wording review checks passed: one term per screen, choices kept, decided terms left out of new sets, report text, each course, 320px, keyboard, accessibility.");
} finally { await browser.close(); server.close(); }
