// A student's whole flashcard journey in each course, on a phone: choose a topic, learn a set, miss one and type it,
// finish, come back the next day from the reminder bar, leave and resume. Then the rules for marking fairly:
// which cards are typed, undoing a wrong tap in Flip it, and what a miss does to a secure card.
import assert from "node:assert/strict";
import { chromium, firefox, webkit } from "playwright";
import { openFresh, servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
// "node <this file> webkit" runs it in Safari's engine, "firefox" in Firefox's.
const engine = process.argv[2] || "chromium", type = { chromium, firefox, webkit }[engine]; assert(type, "Choose chromium, firefox or webkit");
const browser = await type.launch(engine === "chromium" ? { args: ["--no-sandbox"] } : {});
const DAY = 86400000;
const courses = [
  { name: "A-level", root: "/alevel/", topic: "a2", engine: "aqa-alevel-biology-7402", active: "narajos-alevel-spaced-active-v1", resume: "#spaced-resume" },
  { name: "GCSE", root: "/gcse/", topic: "b2", engine: "gcse-trilogy-8464", active: "narajos-gcse-fc-active-v1", resume: "#flashresume" },
  { name: "Human Biology F170", root: "/human-biology/", topic: "area-4", engine: "ocr-human-biology-f170", active: "narajos-human-biology-session-v1", resume: "#resume" },
  { name: "Human Biology F171", root: "/human-biology/", topic: "f171-a4", engine: "ocr-human-biology-f170", active: "narajos-human-biology-session-v1", resume: "#resume" }
];
async function open(size = { width: 390, height: 844 }) {
  const context = await browser.newContext({ viewport: size, reducedMotion: "reduce" }), page = await context.newPage();
  page.errors = []; page.on("pageerror", error => page.errors.push(error.message)); page.setDefaultTimeout(30000);
  await page.route(/fonts\.(googleapis|gstatic)/, route => route.abort()); await page.route("**/api/answer-reports", route => route.fulfill({ status: 204 }));
  return page;
}
const records = (page, engine) => page.evaluate(engine => JSON.parse(localStorage.getItem("narajos-keystone-review-v1-" + engine) || '{"cards":{}}').cards, engine);
const saved = (page, key) => page.evaluate(key => JSON.parse(localStorage.getItem(key) || "null"), key);
const card = page => page.locator(".kr-review-card").waitFor();
const typed = page => page.locator("#kr-form").count().then(Boolean);
// Photo cards often share a question ("What are they called?"), so a card is known by its setting and its question.
// Not by its photo: a card with several shows the next one when it comes back.
const clueOf = page => page.locator(".kr-review-card").evaluate(c => [c.querySelector(".kr-setting")?.innerText, c.querySelector(".kr-question")?.innerText].filter(Boolean).join(" | "));
const expected = page => page.locator(".kr-result .kr-answer").first().textContent();
// Give one answer. "right" types the expected answer or taps "I knew it"; "wrong" misses the card.
async function answer(page, how) {
  await card(page); const clue = await clueOf(page), right = await expected(page);
  if (await typed(page)) {
    await page.locator("#kr-input").fill(how === "right" ? right : "zzzz"); await page.locator("#kr-input").press("Enter");
    if (how !== "right") {
      await page.locator("#kr-retype").waitFor(); await page.locator("#kr-next").click();
      assert.equal(await clueOf(page), clue, "a missed card is typed before moving on");
      await page.locator("#kr-retype").fill(right); await page.locator("#kr-retype").press("Enter");
    } else await page.locator("#kr-next").click();
  } else {
    await page.locator("#kr-input").fill("an attempt"); await page.locator("#kr-reveal").click();
    await page.locator(how === "right" ? "#kr-good" : "#kr-again").click();
  }
  return { clue, right };
}

try {
  for (const course of courses) {
    const page = await open(), home = course.root + "#flashcards";
    // First visit: choose a topic, then learn.
    await page.goto(base + course.root); await page.locator('main a[href="#flashcards"]').first().click();
    const box = page.locator('input[data-krtopic="' + course.topic + '"]'); await page.locator("#kr-topics").waitFor();
    if (!(await box.isVisible())) await box.locator("xpath=ancestor::details").locator("summary").click();
    await box.check(); await page.getByRole("link", { name: "Learn new cards" }).click();
    const missed = await answer(page, "wrong"), firstSet = (await saved(page, course.active)).original, size = firstSet.length; let done = 0, again = 0;
    // The missed card comes back before the set ends.
    while (await page.getByRole("heading", { name: "Review complete" }).count() === 0) { const { clue } = await answer(page, "right"); done++; if (clue === missed.clue) again++; assert(done <= size + 1, course.name + ": the set ends"); }
    assert.equal(again, 1, course.name + ": the missed card came back once"); assert.equal(done, size, course.name);
    const tiles = (await page.locator(".kr-tiles strong").allInnerTexts()).map(Number); assert.deepEqual(tiles.slice(0, 2), [size, size - 1], course.name + ": cards done, and right first time");
    await page.getByRole("link", { name: "Back to review" }).click(); await page.locator(".kr-entry").waitFor();
    assert.equal(await page.locator(".kr-metrics").innerText().then(text => text.replace(/\s+/g, " ").trim()), "0 due 0 secure", course.name + ": nothing more is due today");
    // Without reloading the page, the cards just learned are not offered as new again.
    const more = page.getByRole("link", { name: "Learn new cards" });
    if (await more.count()) {
      await more.click(); await card(page); assert.deepEqual((await saved(page, course.active)).original.filter(id => firstSet.includes(id)), [], course.name + ": a second set has none of the first set's cards");
      await page.evaluate(key => localStorage.removeItem(key), course.active);
    } else assert.match(await page.locator(".kr-entry").innerText(), /You are all caught up\. Tick another topic to learn more/, course.name);
    // The next day the Flashcards card on the course home leads straight into the review.
    await page.evaluate(([engine, DAY]) => { const key = "narajos-keystone-review-v1-" + engine, all = JSON.parse(localStorage.getItem(key)); for (const r of Object.values(all.cards)) { r.due -= 1.1 * DAY; r.last -= 1.1 * DAY; } localStorage.setItem(key, JSON.stringify(all)); }, [course.engine, DAY]);
    await openFresh(page, base + course.root); const bar = page.locator(".cf-flash").filter({ hasText: "to review today" }); await bar.waitFor();
    assert.equal((await bar.locator("small").innerText()).trim(), size + " flashcards to review today", course.name);
    await bar.click(); await answer(page, "right"); await card(page);
    // Leaving keeps the rest of the set.
    await page.locator(".crumb a").first().click(); await page.getByRole("link", { name: "Resume your review (" + (size - 1) + " left)" }).click(); await card(page);
    assert.deepEqual(page.errors, [], course.name); await page.context().close();
  }

  // Only cards with one right answer are typed. Each pair is [a typed card, a card a student could answer in other words].
  for (const [course, one, open_] of [[courses[1], "b1-001", "p1-006"], [courses[2], "4.1.5-01", "4.1.3-03"], [courses[3], "f171-3.1-2", "f171-4.2.1-2"]]) {
    const page = await open(); await page.goto(base + course.root);
    const show = async id => {
      await page.evaluate(([key, id]) => localStorage.setItem(key, JSON.stringify({ route: "flashmixed", type: "cards", scope: id.startsWith("f171") ? "f171" : "all", original: [id], queue: [id], initial: 1, completed: 0, complete: 0, first: {}, over: false, phase: "front", mode: "type" })), [course.active, id]);
      await openFresh(page, base + course.root + course.resume); await card(page);
    };
    for (const [id, typing] of [[one, true], [open_, false]]) { await show(id); assert.equal(await typed(page), typing, course.name + ": " + id + (typing ? " is typed" : " uses Flip it")); }
    // Another card's answer is wrong and cannot be claimed as right. A word the course does not know can be.
    for (const [word, claimable] of [["insulin", false], ["zzzz", true]]) {
      await show(one); await page.locator("#kr-input").fill(word); await page.locator("#kr-input").press("Enter"); await page.locator("#kr-next").waitFor();
      assert.equal(await page.locator("#kr-claim").isVisible(), claimable, course.name + ": " + word + (claimable ? " can" : " cannot") + " be claimed as right");
    }
    await page.context().close();
  }

  // Undo in Flip it: a wrong tap can be taken back on the next card and on the end screen, by keyboard too.
  for (const course of courses.slice(0, 3)) {
    const page = await open(); await page.goto(base + course.root + "#flashcards"); await page.locator(".kr-more summary").click(); await page.locator('[data-krmode="flip"]').click();
    const box = page.locator('input[data-krtopic="' + course.topic + '"]'); await box.check(); await page.getByRole("link", { name: "Learn new cards" }).click();
    await card(page); assert.equal(await page.locator("#kr-undo").count(), 0, course.name + ": nothing to undo on the first card");
    const first = (await saved(page, course.active)).queue[0], { clue } = await answer(page, "right"); await card(page);
    assert((await records(page, course.engine))[first], course.name); assert.notEqual(await clueOf(page), clue);
    await page.reload(); await page.locator("#kr-undo").focus(); await page.keyboard.press("Enter"); await page.locator("#kr-again").waitFor();
    assert.equal(await clueOf(page), clue, course.name + ": the last card is back with its answer showing");
    assert.equal((await records(page, course.engine))[first], undefined, course.name + ": its record is as it was before");
    assert.equal(await page.locator("#kr-undo").count(), 0, course.name + ": one step only");
    assert.match(await page.locator(".kr-review-card").locator("xpath=preceding-sibling::p").last().innerText(), /^0 of/, course.name);
    await page.locator("#kr-again").click(); await card(page); assert.equal((await records(page, course.engine))[first].again, 1, course.name + ": the corrected answer is recorded");
    // Once the next answer is showing there is nothing to undo.
    await page.locator("#kr-input").fill("x"); await page.locator("#kr-reveal").click(); assert.equal(await page.locator("#kr-undo").isVisible(), false, course.name);
    await page.locator("#kr-good").click(); while (await page.getByRole("heading", { name: "Review complete" }).count() === 0) await answer(page, "right");
    const before = await records(page, course.engine); await page.locator("#kr-undo").click(); await page.locator("#kr-good").waitFor();
    const after = await records(page, course.engine), changed = Object.keys(before).filter(id => JSON.stringify(before[id]) !== JSON.stringify(after[id])); assert.equal(changed.length, 1, course.name + ": only the last card changes");
    await page.locator("#kr-good").click(); await page.getByRole("heading", { name: "Review complete" }).waitFor();
    assert.deepEqual(page.errors, [], course.name); await page.context().close();
  }

  // Two tabs of the same course: neither loses the other's answers.
  {
    const page = await open(); await page.goto(base + "/alevel/"); const other = await page.context().newPage(); await other.goto(base + "/alevel/");
    const mark = id => KeystoneReview.open("aqa-alevel-biology-7402").mark(id, true);
    // Safari passes a saved change to other tabs a moment later, well before a student could switch to them.
    const arrives = (tab, id) => tab.waitForFunction(id => KeystoneReview.open("aqa-alevel-biology-7402").get(id), id);
    await page.evaluate(mark, "a1:one"); await arrives(other, "a1:one"); await other.evaluate(mark, "a1:two"); await arrives(page, "a1:two"); await page.evaluate(mark, "a1:three"); await arrives(other, "a1:three");
    for (const tab of [page, other]) assert.deepEqual(Object.keys(await records(tab, "aqa-alevel-biology-7402")).sort(), ["a1:one", "a1:three", "a1:two"]);
    await page.context().close();
  }

  // A miss brings a card back at once. A card that was secure then has a 3-day gap, a new one a 1-day gap.
  {
    const page = await open(); await page.goto(base + "/gcse/");
    const gaps = await page.evaluate(DAY => { const e = KeystoneReview.open("journey-test"), out = {}, now = Date.now();
      for (const [id, stage] of [["secure", 5], ["learning", 2]]) { e.restore(id, { seen: 9, good: 8, again: 0, stage, due: now, last: now - 20 * DAY, lastGood: true, first: now - 90 * DAY }); const miss = e.mark(id, false, now), hit = e.mark(id, true, now + 60000); out[id] = [Math.round((miss.due - now) / 60000), Math.round((hit.due - now) / DAY), e.secure(id)]; } return out; }, DAY);
    assert.deepEqual(gaps, { secure: [10, 3, false], learning: [10, 1, false] }); await page.context().close();
  }
  console.log("Flashcard journey passed: A-level, GCSE, F170 and F171 at 390px from first visit to the next day's review; typed cards have one right answer; undo in Flip it; two tabs keep each other's answers; gaps after a miss.");
} finally { await browser.close(); server.close(); }
