// Wording review page (for the site owner): one term per screen, a choice for each, and a text report to copy.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";

// Real glossary and dictionary definitions are being aligned, so a live data count is
// not a stable UI fixture. Introduce deterministic dictionary-only differences in the
// test response while retaining the real courses, senses and flashcard references.
const fixture = JSON.parse(readFileSync(new URL("../public/dictionary/data.json", import.meta.url), "utf8"));
for (const entry of fixture.entries) entry.definition += " (Review fixture)";
const injectDifferences = context => context.route("**/dictionary/data.json", route =>
  route.fulfill({ contentType: "application/json", body: JSON.stringify(fixture) }));

const { server, base } = await servePublic();
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const context = await browser.newContext({ viewport: { width: 320, height: 720 } });
  await injectDifferences(context);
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
  assert.match(await page.locator(".wr-level").innerText(), /^GCSE( · .+)?$/);
  const choices = await page.locator(".wr-choice").count();
  assert(choices >= 4, "two or more wordings, plus Fine as they are and Not sure");
  // Meanings and courses are never mixed, and flashcards are never one of the choices.
  const units = await page.evaluate(() => window.NarajosWordingReview.units.map(u => ({ course: u.course, refs: u.wordings.flatMap(w => w.refs), where: u.wordings.flatMap(w => w.where) })));
  assert(units.length > 100);
  for (const u of units) {
    assert(!(u.refs.includes("Dictionary SCI-0132") && u.refs.includes("Dictionary SCI-0133")), "the two meanings of cell stay apart");
    assert(!(u.refs.includes("Dictionary SCI-0015") && u.refs.includes("Dictionary SCI-1106")), "the two meanings of activation energy stay apart");
    assert(u.refs.filter(r => r.startsWith("Dictionary ")).length <= 1, "one dictionary meaning per screen");
    assert(u.where.every(w => w === "Dictionary" || w === "Glossary"), "only definitions are choices");
  }
  assert(units.some(u => u.course === "alevel-biology"), "the A-level Biology glossary is included");
  assert.deepEqual(await page.locator("#course option").allInnerTexts(), ["All courses", "KS3", "GCSE", "A-level Biology", "AAQ"], "only courses with something to review are offered");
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
  assert(new RegExp("^1\\. " + first.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + " \\(GCSE[^)]*\\): Use this one:", "m").test(report) && report.includes("Note: Prefer the shorter one."));
  assert(report.includes("Fine as they are.") && report.includes("No decision."));
  assert.match(await page.locator("#status").innerText(), /2 of 10 decided/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await accessible();

  // Decided terms are left out of new sets, so the amount left to review only goes down.
  const decided = report.split("\n").filter(line => /^\d+\. .*\(GCSE[^)]*\): (Use this one|Fine as they are)/.test(line)).map(line => line.replace(/^\d+\. /, "").replace(/ \(GCSE[^)]*\):.*/, ""));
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

  for (const course of ["ks3", "alevel-biology", "aaq"]) { await open("?set=7&course=" + course); assert.match(await page.locator("#status").innerText(), /^Term 1 of 10/, course); }
  await open("?set=7"); await page.getByRole("button", { name: "New set" }).click();
  assert.match(await page.locator("#status").innerText(), /^Term 1 of 10 · set \d{4}/);
  // A flashcard on the term is shown for information, with one tick box; ticking it reaches the report.
  const clean = await browser.newContext({ viewport: { width: 390, height: 800 } }), second = await clean.newPage();
  await injectDifferences(clean);
  second.on("pageerror", error => errors.push(error.message)); await second.route(/fonts\.(googleapis|gstatic)/, route => route.abort());
  await second.goto(base + "/wording-review/?set=1&course=gcse"); await second.locator(".wr-card").waitFor();
  // Find a seed that includes a real linked flashcard in this fixture. The
  // underlying vocabulary can change without breaking this interaction test.
  const cardSeed = await second.evaluate(() => {
    const units = window.NarajosWordingReview.units.filter(u => u.course === "gcse");
    for (let seed = 1; seed <= 1000; seed++) {
      let a = seed >>> 0;
      const rand = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const copy = units.slice();
      for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
      if (copy.slice(0, 10).some(u => u.cards.length)) return seed;
    }
    return null;
  });
  assert(cardSeed, "a GCSE review set includes a term with a flashcard");
  await second.goto(base + "/wording-review/?set=" + cardSeed + "&course=gcse"); await second.locator(".wr-card").waitFor();
  let flagged = "";
  for (let i = 0; i < 10; i++) {
    if (!flagged && await second.locator(".wr-flag").count()) { flagged = await second.locator(".wr-card h2").innerText(); assert(await second.locator(".wr-cards li").count()); await second.getByLabel("A flashcard here looks wrong").check(); }
    await second.locator(".wr-nav .primary").click();
  }
  assert(flagged, "the selected set renders its flashcard flag");
  const flaggedReport = await second.locator(".wr-out").inputValue();
  assert(flaggedReport.includes("A flashcard here looks wrong:") && flaggedReport.includes("GCSE deck "), "the flagged flashcard and its reference are in the report");
  await clean.close();
  assert.deepEqual(errors, []);
  console.log("Wording review checks passed: one term per screen, choices kept, decided terms left out of new sets, meanings kept apart, flashcard flag, report text, each course, 320px, keyboard, accessibility.");
} finally { await browser.close(); server.close(); }
