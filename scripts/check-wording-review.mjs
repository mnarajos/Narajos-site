// Wording review page: read-only, repeatable sets, every course, phone width, no page errors.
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
  const terms = () => page.locator(".wr-item h2").allInnerTexts();

  await page.goto(base + "/wording-review/?set=1234");
  await page.locator(".wr-item").first().waitFor();
  const first = await terms();
  assert.equal(first.length, 10, "ten terms are shown");
  assert.match(await page.locator("#status").innerText(), /^Set 1234: 10 terms/);
  for (const item of await page.locator(".wr-item").all()) assert((await item.locator(".wr-row").count()) > 1, "every term shows two or more wordings");
  assert(await page.locator(".wr-row h3", { hasText: "Dictionary" }).count(), "dictionary wording appears");
  assert(await page.locator(".wr-row h3", { hasText: "Glossary" }).count(), "glossary wording appears");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, "no sideways scroll at 320px");
  assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex");

  await page.reload(); await page.locator(".wr-item").first().waitFor();
  assert.deepEqual(await terms(), first, "a set number repeats the same terms");

  for (const course of ["ks3", "gcse", "alevel", "aaq"]) {
    await page.selectOption("#course", course);
    assert.equal((await terms()).length, 10, course + " shows ten terms");
    assert(new URL(page.url()).searchParams.get("course") === course);
  }
  await page.selectOption("#course", "alevel");
  await page.goto(base + "/wording-review/?set=7&course=alevel"); await page.locator(".wr-item").first().waitFor();
  let cards = 0; for (let set = 7; set < 12 && !cards; set++) { await page.goto(base + "/wording-review/?set=" + set + "&course=alevel"); await page.locator(".wr-item").first().waitFor(); cards = await page.locator(".wr-row h3", { hasText: "Flashcard" }).count(); }
  assert(cards, "flashcard wording appears for A-level");

  await page.getByRole("button", { name: "Pick another 10" }).press("Enter");
  assert.match(await page.locator("#status").innerText(), /^Set \d{4}: 10 terms/);
  await page.addScriptTag({ content: axe.source });
  const results = await page.evaluate(() => window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } }));
  assert.deepEqual(results.violations.map(v => v.id), [], "no accessibility violations");
  assert.deepEqual(errors, []);
  console.log("Wording review checks passed: ten terms, repeatable sets, each course, 320px, keyboard, accessibility.");
} finally { await browser.close(); server.close(); }
