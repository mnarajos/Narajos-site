// "My topics": a student ticks the topics they have studied and new flashcards come only from those.
// Covers the shared module on its own, then each course's flashcards page in a browser at phone width.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";

// The module on its own.
{
  const store = new Map(), box = { localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)) } };
  box.window = box; vm.createContext(box); vm.runInContext(readFileSync("public/assets/flashcard-topics.js", "utf8"), box);
  const started = new Set(["t2"]);
  const make = () => box.KeystoneFlashTopics.create({ key: "k", groups: [{ title: "Topics", topics: [{ id: "t1", label: "One" }, { id: "t2", label: "Two" }] }, { title: "Extra", topics: [{ id: "x", label: "<Extra>" }] }], started: id => started.has(id) });
  let t = make();
  assert.deepEqual([...t.chosen()], ["t2"], "a topic already started counts as ticked until the student changes anything");
  assert(t.has("t2") && !t.has("t1") && t.has("not-a-topic"), "cards outside the listed topics are never held back");
  started.clear(); t = make();
  assert(!t.any() && t.markup(String).includes("Choose your topics"), "with nothing ticked the list is the main thing shown");
  t.set("t1", true); t = make();
  assert.deepEqual([...t.chosen()], ["t1"]); assert(t.markup(String).includes("My topics (1 of 3)"));
  t.set("x", true); t.set("t1", false);
  assert.deepEqual([...make().chosen()], ["x"], "choices are saved");
  const esc = s => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  assert(make().markup(esc).includes("&lt;Extra>") && !make().markup(esc).includes("<Extra>"), "labels are escaped");
  assert(!make().markup(esc, g => g.title === "Topics").includes("Extra"), "a page can show one group only");
  store.set("k", "not json"); assert.deepEqual([...make().chosen()], [], "unreadable storage falls back safely");
}

const { server, base } = await servePublic();
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const courses = [
    { name: "A-level", url: "/alevel/#spaced", direct: "/alevel/#spaced-new", tick: "Topic 2: Cells", active: "narajos-alevel-spaced-active-v1", inTopic: id => id.startsWith("a2:") },
    { name: "GCSE", url: "/gcse/#flashcards", direct: "/gcse/#flashmixed", tick: null, active: "narajos-gcse-fc-active-v1", inTopic: null },
    { name: "Human Biology", url: "/human-biology/#flashcards", direct: "/human-biology/#cards/new", tick: null, active: null, inTopic: null }
  ];
  for (const course of courses) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" }), page = await context.newPage();
    const errors = []; page.on("pageerror", error => errors.push(error.message)); await page.route(/fonts\.(googleapis|gstatic)/, route => route.abort());
    page.setDefaultTimeout(8000);
    await page.goto(base + course.url); await page.locator("#kr-topics").waitFor();
    // Nothing ticked: the student is asked to choose, and no new cards are offered.
    assert.equal(await page.locator("#kr-topics h2").innerText(), "Choose your topics", course.name);
    assert.equal(await page.getByRole("link", { name: "Learn new cards" }).count(), 0, course.name + ": no new cards before a topic is chosen");
    assert.equal(await page.getByText("You are all caught up").count(), 0, course.name);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, course.name + ": fits a phone");
    // A direct link to new cards comes back to the chooser, not an empty set.
    await page.goto(base + course.direct); await page.locator("#kr-topics h2").waitFor();
    assert.equal(await page.locator("#kr-input, #kr-reveal").count(), 0, course.name + ": no card is shown before a topic is chosen");
    await page.goto(base + course.url); await page.locator("#kr-topics").waitFor();
    // Tick one topic with the keyboard: new cards appear, the list stays open and focus stays on the box.
    const first = course.tick ? page.getByLabel(course.tick, { exact: true }) : page.locator("#kr-topics input").first();
    const id = await first.getAttribute("data-krtopic");
    await first.focus(); await page.keyboard.press("Space");
    await page.getByRole("link", { name: "Learn new cards" }).waitFor();
    assert.match(await page.locator("#kr-topics summary").innerText(), /^My topics \(1 of \d+\)$/, course.name);
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute("data-krtopic")), id, course.name + ": focus stays on the ticked box");
    assert.equal(await page.evaluate(() => document.querySelector("#kr-topics").open), true);
    await page.addScriptTag({ content: axe.source });
    const results = await page.evaluate(() => window.axe.run(document.querySelector("#kr-topics"), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } }));
    assert.deepEqual(results.violations.map(v => v.id), [], course.name + ": no accessibility violations in the topic list");
    // The choice is remembered, and the new set comes only from the ticked topic.
    await page.reload(); await page.locator("#kr-topics summary").waitFor();
    assert(await page.locator('#kr-topics input[data-krtopic="' + id + '"]').isChecked(), course.name + ": the choice is remembered");
    await page.getByRole("link", { name: "Learn new cards" }).click(); await page.locator("#kr-input, #kr-reveal").first().waitFor();
    if (course.inTopic) { const ids = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).original, course.active); assert(ids.length > 0 && ids.every(course.inTopic), "A-level: every new card is from the ticked topic"); }
    if (course.name === "GCSE") { const ids = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).original, course.active); assert(ids.length > 0 && ids.every(x => x.startsWith(id + "-")), "GCSE: every new card is from the ticked topic"); }
    // The topic's own page has one button that adds the topic or takes it out again.
    const other = { "A-level": ["/alevel/#topic-a3", "a3"], "GCSE": ["/gcse/#topic-c1", "c1"], "Human Biology": ["/human-biology/#area/area-3", "area-3"] }[course.name];
    await page.goto(base + other[0]); const add = page.locator(".kr-topic-add"); await add.waitFor();
    assert.equal((await add.innerText()).trim(), "+ Add this topic to my flashcards", course.name);
    assert.equal(await add.getAttribute("aria-pressed"), "false");
    await add.focus(); await page.keyboard.press("Enter");
    assert.equal((await add.innerText()).trim(), "\u2713 In my flashcards", course.name);
    assert.equal(await add.getAttribute("aria-pressed"), "true");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, course.name + ": topic page fits a phone");
    await page.goto(base + course.url); await page.locator("#kr-topics summary").waitFor();
    assert.match(await page.locator("#kr-topics summary").innerText(), /^My topics \(2 of \d+\)$/, course.name + ": the topic added from its page is ticked");
    assert(await page.locator('#kr-topics input[data-krtopic="' + other[1] + '"]').isChecked());
    await page.goto(base + other[0]); await add.waitFor(); assert.equal(await add.getAttribute("aria-pressed"), "true", course.name + ": the button remembers");
    await add.click(); assert.equal(await add.getAttribute("aria-pressed"), "false", course.name + ": pressing again takes the topic out");
    assert.deepEqual(errors, [], course.name);
    await context.close();
  }
  console.log("Flashcard topic checks passed: module, and choosing topics and the topic-page button in A-level, GCSE and Human Biology at 390px with the keyboard.");
} finally { await browser.close(); server.close(); }
