// Due flashcards: the front page's Flashcards card says how many; topic pages show a bar only when cards are due,
// leads straight into the review, can be hidden for the day, and never appears on the review screen itself.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";
import { tickAllFlashcardTopics } from "./flashcard-topics-test.mjs";

const { server, base } = await servePublic();
const browser = await chromium.launch({ args: ["--no-sandbox"] });
const shots = process.env.REMINDER_SHOTS;
try {
  const courses = [
    { name: "A-level", engine: "aqa-alevel-biology-7402", home: "/alevel/", topic: "/alevel/#topic-a2", start: "/alevel/#spaced-new", active: "narajos-alevel-spaced-active-v1", review: "#spaced-due" },
    { name: "GCSE", engine: "gcse-trilogy-8464", home: "/gcse/", topic: "/gcse/#topic-b1", unit: "/gcse/#subject-biology", start: "/gcse/#flashmixed", active: "narajos-gcse-fc-active-v1", review: "#flashreview" },
    { name: "Human Biology", engine: "ocr-human-biology-f170", home: "/human-biology/", topic: "/human-biology/#unit/f171/a2?route=learn", unit: "/human-biology/#challenge/f170", start: "/human-biology/#cards/new", active: "narajos-human-biology-session-v1", review: "#cards/due" }
  ];
  for (const course of courses) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", colorScheme: course.name === "Human Biology" ? "dark" : "light" }), page = await context.newPage();
    const errors = []; page.on("pageerror", error => errors.push(error.message)); await page.route(/fonts\.(googleapis|gstatic)/, route => route.abort());
    page.setDefaultTimeout(8000); await page.addInitScript(tickAllFlashcardTopics);
    const bar = page.locator(".kr-remind");
    // A student with nothing due sees no bar.
    await page.goto(base + course.home); await page.locator("h1").first().waitFor();
    assert.equal(await bar.count(), 0, course.name + ": no bar when nothing is due");
    // Make three cards due: they were missed two days ago.
    let ids;
    await page.goto(base + course.start); await page.locator("#kr-input, #kr-reveal").first().waitFor();
    ids = (await page.evaluate(key => { const set = JSON.parse(localStorage.getItem(key)); return set.original || set.queue; }, course.active)).slice(0, 3);
    await page.evaluate(key => localStorage.removeItem(key), course.active);
    await page.evaluate(([engine, ids]) => { const e = KeystoneReview.open(engine); for (const id of ids) e.mark(id, false, Date.now() - 2 * 86400000); }, [course.engine, ids]);
    // The front page has one Flashcards card, which says how many are due and goes straight to them.
    await page.goto(base + course.home); await page.reload(); const card = page.locator(".cf-flash");
    await card.filter({ hasText: "3 flashcards to review today" }).waitFor();
    assert.equal(await card.getAttribute("href"), course.review, course.name + " home card");
    assert.equal(await bar.count(), 0, course.name + ": no second reminder on the front page");
    if (shots) await page.screenshot({ path: shots + "/reminder-" + course.name.toLowerCase().replace(/\W+/g, "-") + ".png" });
    for (const [where, url] of [["topic", course.topic], ["unit", course.unit]].filter(([, url]) => url)) {
      await page.goto(base + url); await page.reload(); await bar.waitFor();
      assert.equal((await bar.locator("strong").innerText()).trim(), "3 flashcards to review today", course.name + " " + where);
      assert.equal(await bar.locator("a").getAttribute("href"), course.review, course.name + " " + where);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, course.name + " " + where + ": fits a phone");
      assert.equal(await bar.evaluate(el => getComputedStyle(el).animationName), "none", "the bar does not animate");
      await page.addScriptTag({ content: axe.source });
      const results = await page.evaluate(() => window.axe.run(document.querySelector(".kr-remind"), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } }));
      assert.deepEqual(results.violations.map(v => v.id), [], course.name + " " + where + ": no accessibility violations in the bar");
    }
    // It leads straight into the review, where the bar is not shown.
    await bar.locator("a").press("Enter"); await page.locator("#kr-input, #kr-reveal").first().waitFor();
    assert.equal(await bar.count(), 0, course.name + ": no bar on the review screen");
    // "×" hides it for the rest of the day, on every page, and keeps keyboard focus on the page.
    await page.evaluate(key => localStorage.removeItem(key), course.active);
    await page.goto(base + course.topic); await page.reload(); await bar.waitFor();
    await bar.getByRole("button", { name: "Hide this reminder for today" }).press("Enter");
    assert.equal(await bar.count(), 0);
    assert.notEqual(await page.evaluate(() => document.activeElement === document.body), true, course.name + ": focus is not lost when the bar is hidden");
    await page.goto(base + (course.unit || course.topic)); await page.reload(); await page.locator("h1").first().waitFor();
    assert.equal(await bar.count(), 0, course.name + ": hidden for the day on other pages too");
    // The next day it is back.
    await page.evaluate(() => { for (const key of Object.keys(localStorage)) if (/flashcard-reminder-hidden/.test(key)) localStorage.setItem(key, "2000-1-1"); });
    await page.reload(); await bar.waitFor();
    assert.deepEqual(errors, [], course.name);
    await context.close();
  }
  console.log("Flashcard reminder checks passed: A-level, GCSE and Human Biology front-page card, subject or unit and topic pages at 390px, keyboard, hide for the day.");
} finally { await browser.close(); server.close(); }
