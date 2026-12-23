// Saving a copy of flashcard progress as a file and opening it on another device: what goes in the file, what is
// refused, and that opening a file never replaces a newer review.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { chromium, firefox, webkit } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";

const NOW = Date.now(), DAY = 86400000;
const review = (over = {}) => ({ seen: 3, good: 2, again: 1, last: NOW - DAY, stage: 2, due: NOW + DAY, lastGood: true, first: NOW - 9 * DAY, evidence: { matched: 2, again: 1 }, lastEvidence: "matched", ...over });
// Reading a file: only a well-formed file is accepted, and only the expected fields survive.
{
  const box = { document: null }; box.window = box; vm.createContext(box); vm.runInContext(readFileSync("public/assets/flashcard-backup.js", "utf8"), box);
  const read = value => { const out = box.KeystoneFlashBackup.read(typeof value === "string" ? value : JSON.stringify(value)); return out && JSON.parse(JSON.stringify(out)); };
  const GCSE = "gcse-trilogy-8464", file = (cards, more = {}) => ({ narajos: "flashcards", v: 1, reviews: { [GCSE]: cards }, ...more });
  for (const bad of ["", "not json", "[]", "null", { v: 1, reviews: {} }, { narajos: "flashcards", v: 2, reviews: {} }, { narajos: "flashcards", v: 1, reviews: [] }, " ".repeat(3000001)]) assert.equal(read(bad), null, "refused: " + JSON.stringify(bad).slice(0, 40));
  assert.deepEqual(read(file({ "b1-001": review() })).reviews[GCSE]["b1-001"], review(), "a real review is kept exactly");
  assert.deepEqual(Object.keys(read(file({ "b1-001": review({ extra: "<b>" }) })).reviews[GCSE]["b1-001"]).sort(), ["again", "due", "evidence", "first", "good", "last", "lastEvidence", "lastGood", "seen", "stage"], "unknown fields are dropped");
  for (const [what, bad] of Object.entries({ stage: { stage: 99 }, count: { good: 7 }, text: { seen: "3" }, future: { last: NOW + 9 * DAY }, far: { due: NOW + 900 * DAY }, nothing: { seen: 0 } })) assert.deepEqual(read(file({ "b1-001": review(bad) })).reviews[GCSE], {}, "a review with a bad " + what + " is left out");
  assert.deepEqual(read(`{"narajos":"flashcards","v":1,"reviews":{"${GCSE}":{"__proto__":${JSON.stringify(review())},"<img src=x>":${JSON.stringify(review())}},"some-other-course":{"x":${JSON.stringify(review())}}}}`).reviews, { [GCSE]: {} }, "odd card names and unknown courses are left out");
  const rest = read(file({}, { topics: { "narajos-gcse-flashcard-topics-v1": ["b1", 5, "<x>"], other: ["b1"] }, dictionary: [{ id: "SCI-0388", course: "gcse", review: review(), note: "x" }, { id: "nope", course: "gcse" }, { id: "SCI-0001", course: "gcse", review: { seen: -1 } }] }));
  assert.deepEqual(rest.topics, { "narajos-gcse-flashcard-topics-v1": ["b1"] }); assert.deepEqual(rest.dictionary, [{ id: "SCI-0388", course: "gcse", review: review() }, { id: "SCI-0001", course: "gcse" }]);
}

const { server, base } = await servePublic();
// "node <this file> webkit" runs it in Safari's engine, "firefox" in Firefox's.
const engine = process.argv[2] || "chromium", type = { chromium, firefox, webkit }[engine]; assert(type, "Choose chromium, firefox or webkit");
const browser = await type.launch(engine === "chromium" ? { args: ["--no-sandbox"] } : {});
const open = async (options = {}) => { const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", acceptDownloads: true, ...options }), page = await context.newPage(); page.errors = []; page.on("pageerror", e => page.errors.push(e.message)); page.setDefaultTimeout(30000); await page.route(/fonts\.(googleapis|gstatic)/, route => route.abort()); return page; };
const put = (page, all) => page.evaluate(all => { for (const [key, value] of Object.entries(all)) localStorage.setItem(key, JSON.stringify(value)); }, all);
const get = (page, key) => page.evaluate(key => JSON.parse(localStorage.getItem(key) || "null"), key);
const message = page => page.locator("[data-krbackup-message]");
const E = { a: "narajos-keystone-review-v1-aqa-alevel-biology-7402", g: "narajos-keystone-review-v1-gcse-trilogy-8464", h: "narajos-keystone-review-v1-ocr-human-biology-f170", gt: "narajos-gcse-flashcard-topics-v1", d: "narajos-dictionary-cards-v1" };
try {
  // The first device has progress in all three courses, two ticked topics and a saved dictionary word.
  const one = await open(); await one.goto(base + "/gcse/");
  await put(one, { [E.a]: { v: 1, cards: { "a1:abc": review() } }, [E.g]: { v: 1, cards: { "b1-001": review({ stage: 5 }), "b1-002": review(), "b1-003": review({ due: NOW - 1000 }) } }, [E.h]: { v: 1, cards: { "1.1.1-01": review() } }, [E.gt]: { v: 1, ids: ["b1", "b2"] }, [E.d]: { version: 1, cards: [{ id: "SCI-0388", course: "gcse", review: review() }] } });
  await one.goto(base + "/gcse/#flashcards"); await one.reload(); await one.locator(".kr-more summary").press("Enter");
  await one.addScriptTag({ content: axe.source }); assert.deepEqual((await one.evaluate(() => window.axe.run(document.querySelector(".kr-backup"), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } }))).violations.map(v => v.id), []);
  const [download] = await Promise.all([one.waitForEvent("download"), one.getByRole("button", { name: "Save a copy" }).press("Enter")]);
  assert.match(download.suggestedFilename(), /^narajos-flashcards-\d{4}-\d\d-\d\d\.txt$/); await message(one).filter({ hasText: "Saved as" }).waitFor();
  const path = await download.path(), text = readFileSync(path, "utf8"), data = JSON.parse(text);
  assert.deepEqual(Object.keys(data).sort(), ["dictionary", "narajos", "reviews", "saved", "topics", "v"], "nothing else is in the file"); assert.equal(Object.keys(data.reviews).length, 3);

  // The second device has done some of the same cards: b1-001 more recently, b1-002 less recently.
  for (const [root, hash] of [["/gcse/", "#flashcards"], ["/alevel/", "#flashcards"], ["/human-biology/", "#flashcards"]]) {
    const two = await open(); await two.goto(base + root); const newer = review({ last: NOW - 3600000, stage: 1, seen: 8, good: 5 });
    await put(two, { [E.g]: { v: 1, cards: { "b1-001": newer, "b1-002": review({ last: NOW - 5 * DAY, stage: 1 }), "c1-001": review() } }, [E.gt]: { v: 1, ids: ["c1"] } });
    await two.goto(base + root + hash); await two.reload(); await two.locator(".kr-more summary").click();
    const choose = async files => { const [chooser] = await Promise.all([two.waitForEvent("filechooser"), two.getByRole("button", { name: "Open a saved copy" }).click()]); await chooser.setFiles(files); };
    await choose({ name: "holiday.txt", mimeType: "text/plain", buffer: Buffer.from("{}") }); await message(two).filter({ hasText: "That is not a Narajos flashcards file." }).waitFor();
    assert.deepEqual((await get(two, E.g)).cards["b1-001"], newer, "a wrong file changes nothing");
    await choose(path); await message(two).filter({ hasText: "Done. 5 cards brought up to date." }).waitFor();
    const g = (await get(two, E.g)).cards; assert.deepEqual(g["b1-001"], newer, root + ": the newer review on this device is kept"); assert.deepEqual(g["b1-002"], review(), root + ": an older one is brought up to date"); assert.deepEqual(Object.keys(g).sort(), ["b1-001", "b1-002", "b1-003", "c1-001"]);
    assert.deepEqual((await get(two, E.a)).cards, { "a1:abc": review() }); assert.deepEqual((await get(two, E.gt)).ids.sort(), ["b1", "b2", "c1"], root + ": ticked topics from both"); assert.deepEqual((await get(two, E.d)).cards, [{ id: "SCI-0388", course: "gcse", review: review() }]);
    if (root === "/gcse/") assert.match(await two.locator(".kr-metrics").innerText(), /^1\s+due/, "the page shows the new numbers at once");
    assert(await two.locator(".kr-more").evaluate(el => el.open)); assert.equal(await two.evaluate(() => document.activeElement.textContent), "Open a saved copy", root + ": focus stays");
    await choose(path); await message(two).filter({ hasText: "Everything in that file is already here." }).waitFor();
    assert.equal(await two.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true); assert.deepEqual(two.errors, [], root); await two.context().close();
  }

  // On a phone the share sheet is used. Closing it saves nothing and says nothing.
  // (Firefox's test engine has no phone mode, so the page is told it has a touch screen.)
  const phone = await open({ hasTouch: true });
  await phone.addInitScript(() => { const real = window.matchMedia.bind(window); window.matchMedia = query => /pointer:\s*coarse/.test(query) ? { matches: true, addEventListener() {}, removeEventListener() {} } : real(query); window.shared = []; navigator.canShare = data => !!(data && data.files); navigator.share = data => { window.shared.push(data.files[0].name); return window.closed_ ? Promise.reject(new DOMException("closed", "AbortError")) : Promise.resolve(); }; });
  await phone.goto(base + "/gcse/#flashcards"); await phone.locator(".kr-more summary").click(); let downloads = 0; phone.on("download", () => downloads++);
  await phone.getByRole("button", { name: "Save a copy" }).click(); await message(phone).filter({ hasText: "Copy sent." }).waitFor();
  await phone.evaluate(() => { window.closed_ = true; document.querySelector("[data-krbackup-message]").textContent = ""; }); await phone.getByRole("button", { name: "Save a copy" }).click(); await phone.waitForFunction(() => window.shared.length === 2); await phone.waitForTimeout(200);
  assert.equal(await message(phone).innerText(), ""); assert.equal(downloads, 0); assert.deepEqual(phone.errors, []);
  console.log("Flashcard backup passed: file contents and refusals; save and open in GCSE, A-level and Human Biology at 390px; newer reviews kept; topics and dictionary words added; phone share sheet.");
} finally { await browser.close(); server.close(); }
