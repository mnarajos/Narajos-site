// Photo flashcards (public/assets/flashcard-photos.js). Without arguments: the data. With "browser": the screens too.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";
const at = path => new URL("../public/" + path, import.meta.url), read = path => readFileSync(at(path), "utf8");
const ctx = vm.createContext({ window: {} });
for (const file of ["assets/flashcard-match.js", "assets/flashcard-photos.js", "gcse/cards-biology.js", "gcse/cards-chemistry.js", "gcse/cards-physics.js", "gcse/flashcard-rules.js", "human-biology/content-f170.js", "human-biology/cards-f171.js", "human-biology/flashcard-rules.js"]) vm.runInContext(read(file), ctx);
vm.runInContext(read("alevel/flashcard-data.js"), ctx);
const { PHOTOS, CARDS, cards } = ctx.window.KeystoneFlashPhotos, gcse = ctx.window.KeystoneGcseFlashRules, human = ctx.window.KeystoneHumanBiologyFlashRules;
const words = vm.runInContext("({CARDS,ALTS,STRICT,TWINS,FHINT_AUTO})", ctx);
const courses = {
  gcse: { decks: ctx.window.KeystoneGcseDecks, rules: { alts: gcse.ALTS, strict: gcse.STRICT, twins: gcse.TWINS, hintAuto: gcse.FHINT_AUTO, flip: gcse.FLIP } },
  alevel: { decks: words.CARDS, rules: { alts: words.ALTS, strict: words.STRICT, twins: words.TWINS, hintAuto: words.FHINT_AUTO } },
  human: { board: "OCR", rules: { alts: human.ALTS, strict: human.STRICT, twins: human.TWINS, hintAuto: human.FHINT_AUTO, flip: human.FLIP },
    decks: Object.fromEntries(ctx.window.KeystoneHumanData.areas.flatMap(a => a.sections).map(s => [s.id, s.cards.map(c => [c.q, c.a, c.aliases])]).concat(ctx.window.KeystoneF171Recall.map(d => ["f171-" + d[0], d[2].filter(Boolean)]))) }
};
const plain = text => String(text).toLowerCase(), used = new Set(); let total = 0;
for (const [course, { decks, rules, board = "AQA" }] of Object.entries(courses)) {
  const list = CARDS[course], rows = Object.values(decks).flat(), clues = new Set(rows.map(row => plain(row[0])));
  const terms = () => rows.flatMap(row => [row[1], ...(row[2] || [])]).concat(list.flatMap(c => [c.answer, ...c.also]));
  const matcher = ctx.window.KeystoneFlashMatch.create({ ...rules, board, terms }), ids = new Set();
  for (const card of list) {
    const name = course + " " + card.key; total++;
    assert(/^[a-z0-9]{1,11}$/.test(card.key), name + ": the key is up to 11 small letters and digits"); // reports allow 16 characters, with "photo" in front
    assert(decks[card.deck], name + ": unknown topic"); const id = card.deck + card.key; assert(!ids.has(id), name + ": used twice"); ids.add(id);
    assert(/\?$/.test(card.clue) && card.clue.length <= 180, name + ": ends with a question, in 180 characters or fewer"); assert(!clues.has(plain(card.clue)), name + ": a word card already asks this");
    assert(/^[A-Za-z0-9 -]+$/.test(card.answer) && card.answer.split(" ").length <= 5, name + ": the answer can be typed");
    assert(/[.!] [^.]+\?$/.test(card.clue), name + ": says something about the thing before the question");
    for (const word of [card.answer, ...card.also]) assert(!plain(card.clue).includes(plain(word)), name + ": the clue gives the answer away: " + word);
    for (const word of [card.answer, ...card.also]) { assert(["exact", "near"].includes(matcher.match(word, [card.answer, ...card.also])), name + ": should accept " + word); assert(!matcher.reject(), name + ": rejects " + word); }
    assert(card.tier === undefined || course === "gcse" && card.tier === "H", name + ": tier is only for GCSE Higher cards");
    assert(card.photos.length, name + ": no photo");
    for (const key of card.photos) {
      const photo = PHOTOS[key]; assert(photo, name + ": unknown photo " + key); used.add(key);
      for (const word of [card.answer, ...card.also]) assert(!plain(photo[3]).includes(plain(word)), name + ": the description of " + key + " gives the answer away: " + word);
    }
  }
  assert.equal(cards(course).length, list.length);
}
const names = [...read("assets/flashcard-photos.js").matchAll(/^ ([a-z0-9]+):\["\//gm)].map(m => m[1]); assert.equal(names.length, Object.keys(PHOTOS).length, "a photo name is used twice: " + names.filter((n, i) => names.indexOf(n) !== i));
for (const [key, [file, width, height, alt, credit]] of Object.entries(PHOTOS)) {
  assert(used.has(key), key + ": not used"); assert(existsSync(at(file.slice(1))), key + ": missing file " + file);
  assert(width > 0 && height > 0 && alt.length > 20, key + ": needs a size and a description");
  assert(["own", "meade", "gray", "generated"].includes(credit) || credit.length === 6 && credit[0] && credit[2] && /^https:/.test(credit[1]) && credit[3] && /^https:/.test(credit[4]), key + ": needs a full credit: title, link, creator, licence and licence link");
}
console.log("Photo flashcard data passed: " + total + " cards, " + used.size + " photos.");

if (process.argv[2] === "browser") {
  const { chromium } = await import("playwright"), { servePublic } = await import("./browser-test-site.mjs");
  const { server, base } = await servePublic(), browser = await chromium.launch({ args: ["--no-sandbox"] }), DAY = 86400000;
  const setups = {
    gcse: { url: "/gcse/", route: "#flashreview", store: "narajos-keystone-review-v1-gcse-trilogy-8464", id: c => c.deck + "-photo" + c.key },
    alevel: { url: "/alevel/", route: "#spaced-due", store: "narajos-keystone-review-v1-aqa-alevel-biology-7402", id: c => c.deck + ":photo" + c.key },
    human: { url: "/human-biology/", route: "#cards/due", store: "narajos-keystone-review-v1-ocr-human-biology-f170", id: c => (c.deck.startsWith("f171-") ? "" : "f170-") + c.deck + "-photo" + c.key }
  };
  try {
    for (const [course, setup] of Object.entries(setups)) for (const width of [390, 320, 1280]) {
      const jobs = (width === 390 ? CARDS[course] : CARDS[course].slice(0, 3)).flatMap(card => card.photos.slice(0, width === 390 ? undefined : 1).map((_, n) => [card, n]));
      // Four cards at a time, each in its own context, because the saved progress of one must not reach another.
      await Promise.all([0, 1, 2, 3].map(async () => {
      const context = await browser.newContext({ viewport: { width, height: width > 1000 ? 900 : 844 }, reducedMotion: "reduce" });
      for (let job; (job = jobs.shift());) {
        const [card, n] = job;
        const page = await context.newPage(), errors = [], id = setup.id(card), label = course + " " + card.key + " at " + width; page.on("pageerror", e => errors.push(e.message));
        await page.route(/fonts\.(googleapis|gstatic)/, route => route.abort()); await page.route("**/api/answer-reports", route => route.fulfill({ status: 204 }));
        await page.goto(base + "/terms/");
        // One card, due today, reviewed often enough that this photo is next.
        await page.evaluate(([store, id, seen, now]) => { localStorage.clear(); localStorage.setItem(store, JSON.stringify({ v: 1, cards: { [id]: { seen, good: seen, again: 0, stage: 1, last: now - 2 * 86400000, due: now - 86400000 } } })); }, [setup.store, id, n + card.photos.length, Date.now()]);
        await page.goto(base + setup.url + setup.route); const photo = page.locator(".kr-photo"); await photo.waitFor();
        const seen = await photo.evaluate(async image => { await image.decode(); const box = image.getBoundingClientRect(); return { src: image.getAttribute("src"), natural: [image.naturalWidth, image.naturalHeight], given: [image.width && +image.getAttribute("width"), +image.getAttribute("height")], ratio: box.width / box.height, width: box.width, page: document.documentElement.scrollWidth }; });
        const [file, w, h] = PHOTOS[card.photos[n]]; assert.equal(seen.src, file, label + ": the next photo"); assert.deepEqual(seen.natural, [w, h], label + ": the size in the data"); assert.deepEqual(seen.given, [w, h], label);
        assert(Math.abs(seen.ratio - w / h) < 0.02 && seen.width > 120, label + ": not squashed or tiny"); assert(seen.page <= width, label + ": no sideways scrolling");
        assert(card.clue.endsWith(await page.locator(".kr-question").innerText()), label + ": the question");
        assert(!(await page.locator(".kr-credit").isVisible()), label + ": the credit waits for the answer"); assert.notEqual(await page.evaluate(() => document.activeElement.id), "kr-input", label + ": the keyboard does not cover the photo");
        const input = await page.locator("#kr-input").boundingBox(); if (width === 390) assert(input.y < 844, label + ": the answer box is in view");
        await page.locator("#kr-input").fill(card.answer); await page.locator("#kr-check").click(); await page.locator("#kr-next").waitFor(); assert(await page.locator(".kr-credit").isVisible(), label + ": the credit shows");
        await page.locator("#kr-next").click(); await page.getByRole("heading", { name: "Review complete" }).waitFor();
        assert.equal(await page.evaluate(([store, id]) => JSON.parse(localStorage.getItem(store)).cards[id].good, [setup.store, id]), n + card.photos.length + 1, label + ": saved as right"); assert.deepEqual(errors, [], label);
        await page.close();
      }
      await context.close();
      }));
    }
    // Foundation students never see a Higher card.
    const higher = CARDS.gcse.find(c => c.tier === "H"), page = await browser.newPage(), store = setups.gcse.store;
    for (const tier of ["Higher", "Foundation"]) {
      await page.goto(base + "/terms/");
      await page.evaluate(([store, ids, now]) => { localStorage.setItem(store, JSON.stringify({ v: 1, cards: Object.fromEntries(ids.map(id => [id, { seen: 2, good: 2, again: 0, stage: 1, last: now - 2 * 86400000, due: now - 86400000 }])) })); }, [store, [setups.gcse.id(higher)], Date.now()]);
      await page.goto(base + "/gcse/"); await page.evaluate(tier => { const box = [...document.querySelectorAll("fieldset.tier input, fieldset.tier button")].find(e => new RegExp("^" + tier, "i").test((e.labels?.[0] || e).textContent.trim())); box.click(); }, tier);
      await page.goto(base + "/gcse/#flashreview"); await page.reload(); await page.waitForTimeout(500);
      assert.equal(await page.locator(".kr-photo").count(), tier === "Higher" ? 1 : 0, tier + ": a Higher photo card that is due");
    }
    console.log("Photo flashcard screens passed.");
  } finally { await browser.close(); server.close(); }
}
