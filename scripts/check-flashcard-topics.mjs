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
  const only = g => g.title === "Topics";
  assert(!make().markup(esc, { only }).includes("Extra"), "a page can show one group only");
  assert(make().any() && !make().any(only), "a page that shows one group asks about that group only");
  t.set(["t1", "t2", "not-a-topic"], true); assert.deepEqual([...make().chosen()], ["t1", "t2", "x"], "several topics can be ticked at once, in list order");
  assert.equal(make().idle(), "You are all caught up. Come back tomorrow."); t.set("x", false);
  assert.match(make().idle(), /Tick another topic to learn more/, "with topics left to tick, the message says so");
  assert.equal(make().idle(only), "You are all caught up. Come back tomorrow."); t.set(["t1", "t2"], false); assert.equal(make().idle(), "", "nothing ticked: the list itself is the message");
  assert(make().markup(esc, { start: "#go" }).includes("Choose your topics") && !make().markup(esc, { start: "#go" }).includes("#go"));
  t.set("t1", true); assert(make().markup(esc, { start: "#go" }).includes('href="#go"'), "ticked topics with cards left offer a start button");
  store.set("k", "not json"); assert.deepEqual([...make().chosen()], [], "unreadable storage falls back safely");
  // If the browser refuses to save, the choice still holds until the page closes.
  const save = box.localStorage.setItem; box.localStorage.setItem = () => { throw new Error("full"); };
  t = make(); t.set("t1", true); assert.deepEqual([...t.chosen()], ["t1"]); t.set("t1", false); assert.deepEqual([...t.chosen()], []); box.localStorage.setItem = save;
  // Three or more topics under a heading get "Tick all"; more than ten topics fold by heading, with one open to start with.
  const many = box.KeystoneFlashTopics.create({ key: "m", groups: ["A", "B"].map(g => ({ title: g, topics: Array.from({ length: 6 }, (_, i) => ({ id: g + i, label: g + " " + i })) })) });
  assert.equal(many.markup(esc).split("<details").length - 1, 2); assert.equal(many.markup(esc).split(" open>").length - 1, 1, "only the first heading starts open");
  many.set("B1", true); assert.match(many.markup(esc), /data-krgroup="1" open/, "a heading with a ticked topic is open"); assert(!/data-krgroup="0" open/.test(many.markup(esc)));
  assert(many.markup(esc).includes('aria-label="Tick all 6: A"') && !make().markup(esc).includes("Tick all"));
}

const { server, base } = await servePublic();
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const courses = [
    { name: "A-level", url: "/alevel/#flashcards", direct: "/alevel/#spaced-new", tick: "Topic 2: Cells", active: "narajos-alevel-spaced-active-v1", inTopic: id => id.startsWith("a2:") },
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
    assert.match(await page.locator("#kr-topics > summary").innerText(), /^My topics \(1 of \d+\)$/, course.name);
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute("data-krtopic")), id, course.name + ": focus stays on the ticked box");
    assert.equal(await page.evaluate(() => document.querySelector("#kr-topics").open), true);
    await page.addScriptTag({ content: axe.source });
    const results = await page.evaluate(() => window.axe.run(document.querySelector("#kr-topics"), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } }));
    assert.deepEqual(results.violations.map(v => v.id), [], course.name + ": no accessibility violations in the topic list");
    // The choice is remembered, and the new set comes only from the ticked topic.
    await page.reload(); await page.locator("#kr-topics > summary").waitFor();
    assert(await page.locator('#kr-topics input[data-krtopic="' + id + '"]').isChecked(), course.name + ": the choice is remembered");
    assert(await page.locator("#kr-topics").evaluate(el => !el.open), course.name + ": the list is folded away on the next visit");
    await page.getByRole("link", { name: "Learn new cards" }).click(); await page.locator("#kr-input, #kr-reveal").first().waitFor();
    if (course.inTopic) { const ids = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).original, course.active); assert(ids.length > 0 && ids.every(course.inTopic), "A-level: every new card is from the ticked topic"); }
    if (course.name === "GCSE") { const ids = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).original, course.active); assert(ids.length > 0 && ids.every(x => x.startsWith(id + "-")), "GCSE: every new card is from the ticked topic"); }
    // The topic's own page has one button that adds the topic or takes it out again.
    const other = { "A-level": ["/alevel/#topic-a3", "a3"], "GCSE": ["/gcse/#topic-c1", "c1"], "Human Biology": ["/human-biology/#unit/f171/a3?route=learn", "f171-a3"] }[course.name];
    await page.goto(base + other[0]); const add = page.locator(".kr-topic-add"); await add.waitFor();
    assert.equal((await add.innerText()).trim(), "+ Add this topic to my flashcards", course.name);
    assert.equal(await add.getAttribute("aria-pressed"), "false");
    await add.focus(); await page.keyboard.press("Enter");
    assert.equal((await add.innerText()).trim(), "\u2713 In my flashcards", course.name);
    assert.equal(await add.getAttribute("aria-pressed"), "true");
    assert.equal(await page.getByRole("link", { name: "Open my flashcards" }).getAttribute("href"), "#flashcards", course.name + ": the next step is beside the button");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, course.name + ": topic page fits a phone");
    await page.goto(base + course.url); await page.locator("#kr-topics > summary").waitFor();
    assert.match(await page.locator("#kr-topics > summary").innerText(), /^My topics \(2 of \d+\)$/, course.name + ": the topic added from its page is ticked");
    assert(await page.locator('#kr-topics input[data-krtopic="' + other[1] + '"]').isChecked());
    await page.goto(base + other[0]); await add.waitFor(); assert.equal(await add.getAttribute("aria-pressed"), "true", course.name + ": the button remembers");
    await add.click(); assert.equal(await add.getAttribute("aria-pressed"), "false", course.name + ": pressing again takes the topic out");
    assert.equal(await page.getByRole("link", { name: "Open my flashcards" }).count(), 0);
    // "Tick all" ticks every topic under that heading, keeps its place on the screen and keeps focus; then the set can start.
    await page.goto(base + course.url); await page.locator("#kr-topics > summary").click();
    const last = page.locator("[data-krtopic-all]").last(), group = last.locator("xpath=ancestor::*[contains(@class,'kr-topic-group')]");
    if (await group.evaluate(el => el.tagName === "DETAILS" && !el.open)) await group.locator("summary").press("Enter");
    const wanted = await group.locator("input").count(); assert.match(await last.getAttribute("aria-label"), new RegExp("^Tick all " + wanted + ": "), course.name);
    await last.focus(); await last.evaluate(el => el.scrollIntoView({ block: "center" })); const before = await last.evaluate(el => el.getBoundingClientRect().top);
    await page.keyboard.press("Enter"); await page.waitForFunction(() => /^Untick all/.test(document.activeElement.textContent));
    assert(Math.abs(await last.evaluate(el => el.getBoundingClientRect().top) - before) <= 2, course.name + ": the page does not jump when the list changes");
    assert.equal(await group.locator("input:checked").count(), wanted, course.name);
    await page.keyboard.press("Enter"); await page.waitForFunction(() => /^Tick all/.test(document.activeElement.textContent));
    assert.equal(await group.locator("input:checked").count(), 0, course.name + ": pressing again unticks them");
    await page.keyboard.press("Enter"); await page.waitForFunction(() => /^Untick all/.test(document.activeElement.textContent));
    await page.getByRole("link", { name: "Start with these topics" }).click(); await page.locator("#kr-input, #kr-reveal").first().waitFor();
    assert.deepEqual(errors, [], course.name);
    await context.close();
  }

  // The first screen of each course's Flashcards page is the review, before any list of papers or decks.
  for (const [name, url, lists] of [["A-level", "/alevel/#flashcards", ".resource-choices"], ["GCSE", "/gcse/#flashcards", ".kr-decks"], ["Human Biology", "/human-biology/#flashcards", ".kr-decks"], ["F171", "/human-biology/#flashcards/f171", ".kr-decks"]]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } }); await page.route(/fonts\.(googleapis|gstatic)/, route => route.abort());
    await page.goto(base + url); await page.locator("#kr-topics h2").waitFor();
    const at = selector => page.locator(selector).first().evaluate(el => el.getBoundingClientRect().top + scrollY);
    assert(await at(".kr-entry") < 420 && await at("#kr-topics") < 600, name + ": choosing topics is on the first screen"); assert(await at(".kr-entry") < await at(lists), name + ": the review comes before the decks");
    assert.equal(await page.locator(".kr-metrics").count(), 0, name + ": no zeros before anything has been started");
    await page.close();
  }

  // A-level: the address sent to students (#spaced) is the same page, and a set returns there.
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } }); await page.route(/fonts\.(googleapis|gstatic)/, route => route.abort());
    await page.goto(base + "/alevel/#spaced"); await page.getByRole("heading", { name: "Flashcards", exact: true }).waitFor();
    assert.equal(await page.locator('a[href="#cards-p1"]').count(), 1); await page.getByLabel("Topic 1: Biological molecules", { exact: true }).check();
    await page.getByRole("link", { name: "Learn new cards" }).click(); await page.locator("#kr-input, #kr-reveal").first().waitFor();
    await page.getByRole("link", { name: "\u2715 Leave review" }).click(); await page.getByRole("heading", { name: "Flashcards", exact: true }).waitFor();
    assert.equal(new URL(page.url()).hash, "#flashcards"); await page.getByRole("link", { name: /^Resume your review/ }).waitFor();
    await page.close();
  }

  // Human Biology: both exam units are one system, with the same topic names as the unit pages.
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } }); await page.route(/fonts\.(googleapis|gstatic)/, route => route.abort());
    for (const [unit, n] of [["f170", 4], ["f171", 5]]) {
      await page.goto(base + "/human-biology/#challenge/" + unit); await page.locator(".hb-unit-overview").waitFor();
      const names = (await page.locator('a[href^="#unit/' + unit + '/a"] strong').allInnerTexts()).map(name => name.trim()); assert.equal(names.length, n, unit);
      await page.goto(base + "/human-biology/#flashcards"); await page.locator("#kr-topics").waitFor();
      assert.deepEqual((await page.locator('input[data-krtopic^="' + (unit === "f170" ? "area-" : "f171-") + '"] + span').allInnerTexts()).map(name => name.replace(/^Topic Area \d: /, "").trim()), names, unit + ": the same names as its unit page");
    }
    await page.locator('input[data-krtopic="f171-a4"]').check(); await page.locator('input[data-krtopic="area-2"]').check();
    const kinds = new Set(); for (let i = 0; i < 6 && kinds.size < 2; i++) {
      await page.goto(base + "/human-biology/#home"); await page.evaluate(() => localStorage.removeItem("narajos-human-biology-session-v1")); await page.goto(base + "/human-biology/#cards/new"); await page.reload(); await page.locator("#kr-input, #kr-reveal").first().waitFor();
      for (const id of await page.evaluate(() => JSON.parse(localStorage.getItem("narajos-human-biology-session-v1")).queue)) kinds.add(id.startsWith("f171-4.") ? "F171" : id.startsWith("f171-") ? "wrong" : "F170");
    }
    assert.deepEqual([...kinds].sort(), ["F170", "F171"], "new cards come from the ticked topics of both units");
    // From the F171 page, new cards are F171 only.
    await page.goto(base + "/human-biology/#home"); await page.evaluate(() => localStorage.removeItem("narajos-human-biology-session-v1")); await page.goto(base + "/human-biology/#flashcards/f171"); await page.reload();
    await page.getByRole("link", { name: "Learn new cards" }).click(); await page.locator("#kr-input, #kr-reveal").first().waitFor();
    assert((await page.evaluate(() => JSON.parse(localStorage.getItem("narajos-human-biology-session-v1")).queue)).every(id => id.startsWith("f171-4.")), "F171 page: only the ticked F171 topic");
    await page.close();
  }
  console.log("Flashcard topic checks passed: module; the review first on every course's Flashcards page; choosing topics, Tick all, the start and topic-page buttons at 390px with the keyboard; F170 and F171 as one system.");
} finally { await browser.close(); server.close(); }
