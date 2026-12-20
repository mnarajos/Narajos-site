import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// The pilot keeps the existing course's storage and task routes. Each test
// page is isolated and contains only deliberately created, fictional work.
export async function checkHumanMembranePilot(browser, base) {
  const app = base + "/human-biology/";
  const storageKey = "narajos-human-sequence-v1";
  const lessonKey = "f170/1.1.4";
  const card = (page, id) => page.locator(`[data-hb-seq-card="${id}"]`);
  const check = async (form, option) => {
    await form.getByRole("radio").nth(option).check();
    await form.getByRole("button", { name: "Check", exact: true }).press("Enter");
  };
  const record = page => page.evaluate(key => JSON.parse(localStorage.getItem(key) || "{}"), storageKey);
  const fits = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2);
  // Answers the opening check and the recall question so the first question of the next set is on screen.
  const reachFirstSetQuestion = async page => {
    await check(card(page, "pre"), 1);
    await check(card(page, "net"), 2);
    await card(page, "ion-uptake").waitFor({ state: "visible" });
  };
  const praiseFor = (page, id) => page.evaluate(([key, id]) => {
    const template = document.createElement("template");
    template.innerHTML = window.KeystoneFeedback.markup("correct", { key: id });
    return template.content.textContent.trim();
  }, [lessonKey, id]);

  // Controls, saved answers, Reteach and Show answer on the one-page lesson.
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.addInitScript(key => {
      if (sessionStorage.getItem("human-pilot-fixture-seeded")) return;
      localStorage.setItem(key, JSON.stringify({
        "f171/example": { q1: { draft: "Unrelated saved work" } },
        "f170/1.1.4": { apply: { draft: "Water leaves the cell." } }
      }));
      sessionStorage.setItem("human-pilot-fixture-seeded", "1");
    }, storageKey);
    await page.goto(`${app}#catchup/f170/1.1.4`);
    await page.getByRole("heading", { name: "Cell membranes and transport" }).waitFor();
    assert(await fits(page), "opening fits the phone width");
    assert.equal(await page.getByText(/Question \d+ of \d+/).count(), 0, "no question counter");
    assert.equal(await page.getByRole("button", { name: /skip ahead/i }).count(), 0, "Learn must not offer Skip ahead");
    await reachFirstSetQuestion(page);

    const ion = card(page, "ion-uptake");
    assert(await ion.getByRole("button", { name: "Hint" }).isEnabled(), "Hint is immediate");
    assert(await ion.getByRole("button", { name: "Check", exact: true }).isEnabled(), "Check is available");
    assert.equal(await ion.getByRole("button", { name: "Show answer", exact: true }).isVisible(), false, "Show answer waits for a Hint");

    // An unchecked response survives Reteach, and opening Reteach does not check anything.
    await ion.getByRole("radio").first().check();
    await ion.getByRole("button", { name: "Reteach", exact: true }).press("Enter");
    const back = ion.getByRole("link", { name: "Go back to the teaching" });
    assert(await back.isVisible(), "Reteach offers a way back to the teaching");
    assert.equal(await back.getAttribute("href"), "#hb-seq-input-diffusion", "Reteach points at the matching teaching section");
    assert.equal((await ion.locator(".hb-feedback").innerText()).trim(), "", "Reteach does not check the response");
    assert(await ion.getByRole("radio").first().isChecked(), "the response survives Reteach");

    // A wrong check explains the specific mistake and does not praise.
    await ion.getByRole("button", { name: "Check", exact: true }).press("Enter");
    await ion.locator(".hb-feedback").getByText(/already more concentrated inside/i).waitFor();
    assert.equal(await ion.locator('[data-learning-feedback="correct"]').count(), 0, "a wrong answer is not praised");
    assert.equal(await ion.getByRole("button", { name: "Show answer", exact: true }).isVisible(), false, "a wrong attempt alone does not offer Show answer");

    // A glossary term in the question can be opened with the keyboard; Show answer is neutral and does not count as correct.
    await ion.getByRole("button", { name: "Hint" }).press("Enter");
    assert(await ion.locator(".hb-hints").isVisible());
    assert.equal(await ion.getByRole("button", { name: "Show answer", exact: true }).isVisible(), false, "Show answer follows Hint by ten seconds");
    const term = ion.locator('button.context-vocabulary-term[data-vocabulary-term="aaq-concentration"]');
    await term.waitFor({ state: "visible" });
    await term.press("Enter");
    const glossary = page.locator("dialog.vocabulary-panel[open]");
    await glossary.locator(".vocabulary-meaning").waitFor({ state: "visible" });
    await page.keyboard.press("Escape");
    assert(await term.evaluate(el => document.activeElement === el), "closing the glossary restores focus to the term");
    await ion.getByRole("button", { name: "Show answer", exact: true }).waitFor({ state: "visible", timeout: 15000 });
    await ion.getByRole("button", { name: "Show answer", exact: true }).press("Enter");
    assert.match(await ion.locator(".hb-feedback").innerText(), /Answer\./);
    assert.equal(await ion.locator('[data-learning-feedback="correct"]').count(), 0, "Show answer alone does not claim a checked success");
    const afterAnswer = await record(page);
    assert.equal(afterAnswer[lessonKey]["ion-uptake"].revealed, true);
    assert(!afterAnswer[lessonKey]["ion-uptake"].solved, "Show answer must not count as a correct answer");
    assert.equal(afterAnswer["f171/example"].q1.draft, "Unrelated saved work", "another lesson is not overwritten");
    assert(await ion.getByRole("button", { name: "Next question" }).isVisible(), "the set can continue after Show answer");

    // A later correct check still uses the shared praise.
    await check(ion, 2);
    const praise = ion.locator('[data-learning-feedback="correct"]');
    assert.equal(await praise.count(), 1, "a checked correct response uses shared praise");
    assert.equal((await praise.innerText()).trim(), await praiseFor(page, "ion-uptake"), "use the shared phrase selection");
    assert.equal(await praise.locator("svg").getAttribute("aria-hidden"), "true", "the motif is decorative");
    assert.doesNotMatch(await ion.locator(".hb-feedback").innerText(), /correct with support|answer checked after seeing the explanation|correct after (?:help|another try)/i,
      "support and attempt history are not displayed as success qualifications");
    assert.match(await ion.locator(".hb-feedback").innerText(), /uses energy \(active transport\)/i, "the feedback explains the specific science");
    const saved = (await record(page))[lessonKey]["ion-uptake"];
    assert.equal(saved.solved, true, "the answer was actually checked");
    assert.equal(saved.hint, 1);
    assert.equal(saved.revealed, true);

    // After a reload the set reopens at the next unfinished question and the record is intact.
    await page.reload();
    await page.getByRole("heading", { name: "Cell membranes and transport" }).waitFor();
    assert.equal(await ion.isHidden(), true, "a finished question is not shown again");
    await card(page, "equal").waitFor({ state: "visible" });
    assert.equal((await record(page))[lessonKey]["ion-uptake"].solved, true, "the answer persists");

    // The written question keeps an existing draft and compares with the model without auto-marking.
    const written = card(page, "apply");
    assert.equal(await written.getByRole("textbox").inputValue(), "Water leaves the cell.", "existing draft survives");
    await written.getByRole("button", { name: "Check", exact: true }).press("Enter");
    await written.locator(".hb-feedback").getByRole("heading", { name: "Compare with the model" }).waitFor();
    assert.equal(await written.locator("[data-learning-feedback]").count(), 0, "writing is not auto-marked");
    await page.reload();
    await page.getByRole("heading", { name: "Cell membranes and transport" }).waitFor();
    assert.equal(await written.getByRole("textbox").inputValue(), "Water leaves the cell.", "the draft survives a reload");
    assert.match(await written.locator(".hb-feedback").innerText(), /Compare with the model/, "the comparison restores");
    assert.equal(errors.length, 0, errors.join("\n"));
  } finally { await page.close(); }

  // A Hint alone is not success; a later correct check gets the same praise.
  const hinted = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await hinted.goto(`${app}#catchup/f170/1.1.4`);
    await reachFirstSetQuestion(hinted);
    const ion = card(hinted, "ion-uptake");
    await ion.getByRole("button", { name: "Hint" }).press("Enter");
    assert.equal(await ion.locator('[data-learning-feedback="correct"]').count(), 0, "Hint alone is not a checked success");
    await check(ion, 2);
    assert.equal(await ion.locator('[data-learning-feedback="correct"]').count(), 1);
    assert.equal((await record(hinted))[lessonKey]["ion-uptake"].hint, 1);
    await hinted.reload();
    assert.equal(await ion.locator('[data-learning-feedback="correct"]').count(), 1, "supported feedback restores");
  } finally { await hinted.close(); }

  // A wrong attempt then a correct one is praised the same way and recorded internally.
  const retried = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await retried.goto(`${app}#catchup/f170/1.1.4`);
    await reachFirstSetQuestion(retried);
    const ion = card(retried, "ion-uptake");
    await check(ion, 0);
    assert.equal(await ion.locator('[data-learning-feedback="correct"]').count(), 0, "an incorrect answer is not praised");
    await check(ion, 2);
    assert.equal(await ion.locator('[data-learning-feedback="correct"]').count(), 1);
    assert.equal((await record(retried))[lessonKey]["ion-uptake"].wrong, true, "the earlier attempt remains recorded");
    await retried.reload();
    assert.equal(await ion.locator('[data-learning-feedback="correct"]').count(), 1, "a retry restores");
  } finally { await retried.close(); }

  // Staged lessons that have not been converted keep their controls.
  const legacy = await browser.newPage();
  try {
    await legacy.goto(app);
    await legacy.waitForFunction(() => window.KeystoneHumanLessons && document.readyState === "complete");
    const stagedKeys = await legacy.evaluate(() => Object.entries(window.KeystoneHumanLessons)
      .filter(([key, lesson]) => !lesson.flow && lesson.guided && !lesson.commonSupportPilot && !key.endsWith("/a1")).map(([key]) => key));
    // Check the first remaining step-by-step lesson that offers Hint controls. Once every lesson is a
    // one-page lesson there is nothing left to check here.
    for (const stagedKey of stagedKeys.slice(0, 8)) {
      await legacy.goto(`${app}?legacy=${stagedKey}#catchup/${stagedKey}?continue=guided`);
      await legacy.locator('[data-hb-stage="guided"]').waitFor({ state: "visible" });
      const other = legacy.locator('[data-hb-stage="guided"]');
      if (!(await other.locator(".hb-help summary").count())) continue;
      assert(await legacy.locator(".vocabulary-open").isVisible(), "legacy lessons retain their existing glossary toolbar");
      await other.locator(".hb-help summary").press("Enter");
      assert(await other.getByRole("button", { name: "Hint" }).isVisible(), "legacy lessons keep their controls");
      break;
    }
  } finally { await legacy.close(); }

  // A Reteach link from practice opens the teaching for that worked step.
  const direct = await browser.newPage();
  try {
    await direct.goto(`${app}#catchup/f170/1.1.4?review=2`);
    await direct.locator('.hb-seq-input[data-hb-review~="2"]').waitFor();
    assert(await direct.locator('.hb-seq-input[data-hb-review~="2"]').evaluate(el => document.activeElement === el), "the matching teaching section takes focus");
  } finally { await direct.close(); }

  // If saving fails, answers still work and unrelated saved work is untouched.
  const blocked = await browser.newPage();
  try {
    await blocked.addInitScript(key => {
      const set = Storage.prototype.setItem;
      if (!sessionStorage.getItem("human-blocked-fixture-seeded")) {
        set.call(localStorage, key, JSON.stringify({ "f171/example": { q1: { draft: "Unrelated saved work" } } }));
        sessionStorage.setItem("human-blocked-fixture-seeded", "1");
      }
      Storage.prototype.setItem = function (name, value) {
        if (name === key) throw new DOMException("Storage blocked", "QuotaExceededError");
        return set.call(this, name, value);
      };
    }, storageKey);
    await blocked.goto(`${app}#catchup/f170/1.1.4`);
    const written = card(blocked, "apply");
    await written.getByRole("textbox").fill("A response that cannot be saved.");
    await written.getByRole("button", { name: "Check", exact: true }).press("Enter");
    await written.locator(".hb-feedback").getByRole("heading", { name: "Compare with the model" }).waitFor();
    assert.doesNotMatch(await blocked.locator(".hb-sequence").innerText(), /\bsaved\b/i, "nothing claims the work was saved");
    await blocked.goto(`${app}#catchup/f170/1.1.4?review=1`);
    await blocked.locator('.hb-seq-input[data-hb-review~="1"]').waitFor();
    assert.equal(await card(blocked, "apply").getByRole("textbox").inputValue(), "A response that cannot be saved.", "a draft survives an in-page remount while storage is unavailable");
    assert.equal((await blocked.evaluate(key => JSON.parse(localStorage.getItem(key)), storageKey))["f171/example"].q1.draft, "Unrelated saved work", "failed writes preserve unrelated progress");
  } finally { await blocked.close(); }

  // A failing read must never be turned into an empty record that overwrites existing work.
  const readBlocked = await browser.newPage();
  try {
    await readBlocked.addInitScript(key => {
      const get = Storage.prototype.getItem;
      const set = Storage.prototype.setItem;
      const previous = JSON.stringify({ "f171/example": { q1: { draft: "Preserve this existing work" } } });
      set.call(localStorage, key, previous);
      window.__humanSavedBefore = previous;
      window.__humanBlockedWrites = 0;
      window.__humanReadBacking = () => get.call(localStorage, key);
      window.__humanAllowReads = () => { Storage.prototype.getItem = get; };
      Storage.prototype.getItem = function (name) {
        if (name === key) throw new DOMException("Read blocked", "SecurityError");
        return get.call(this, name);
      };
      Storage.prototype.setItem = function (name, value) {
        if (name === key) window.__humanBlockedWrites++;
        return set.call(this, name, value);
      };
    }, storageKey);
    await readBlocked.goto(`${app}#catchup/f170/1.1.4`);
    const written = card(readBlocked, "apply");
    await written.getByRole("textbox").fill("A response while reads are blocked.");
    assert.equal(await readBlocked.evaluate(() => window.__humanBlockedWrites), 0, "do not write after a failed storage read");
    await readBlocked.evaluate(() => window.__humanAllowReads());
    await written.getByRole("textbox").fill("A revised response after reads recover.");
    assert.equal(await readBlocked.evaluate(() => window.__humanBlockedWrites), 0, "recovered reads must not overwrite unseen prior work during this session");
    await readBlocked.goto(`${app}#catchup/f170/1.1.4?review=1`);
    await readBlocked.locator('.hb-seq-input[data-hb-review~="1"]').waitFor();
    assert.equal(await card(readBlocked, "apply").getByRole("textbox").inputValue(), "A revised response after reads recover.");
    assert.equal(await readBlocked.evaluate(() => window.__humanBlockedWrites), 0);
    assert.equal(await readBlocked.evaluate(() => window.__humanReadBacking()), await readBlocked.evaluate(() => window.__humanSavedBefore), "unrelated stored work must remain unchanged");
  } finally { await readBlocked.close(); }

  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow-phone", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    const output = state => `/tmp/narajos-teaching-human-membrane-${name}-${state}.png`;
    try {
      await capture.goto(`${app}#catchup/f170/1.1.4`);
      await capture.getByRole("heading", { name: "Cell membranes and transport" }).waitFor();
      assert(await fits(capture), `${name} opening overflows`);
      await capture.screenshot({ path: output("opening") });
      await reachFirstSetQuestion(capture);
      const ion = card(capture, "ion-uptake");
      await ion.locator("legend").evaluate(el => el.scrollIntoView({ block: "start" }));
      await capture.screenshot({ path: output("question") });
      await ion.getByRole("button", { name: "Hint" }).press("Enter");
      const term = ion.locator("button.context-vocabulary-term").first();
      await term.press("Enter");
      const panel = capture.locator("dialog.vocabulary-panel[open]");
      await panel.locator(".vocabulary-meaning").waitFor();
      await capture.screenshot({ path: output("hint-glossary") });
      await capture.keyboard.press("Escape");
      await check(ion, 2);
      await ion.locator(".hb-feedback").evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("feedback") });
      assert(await fits(capture), `${name} feedback overflows`);
    } finally { await capture.close(); }
  }
  console.log("Human membrane pilot support, review, progress and viewport checks passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { chromium } = await import("playwright");
  const { servePublic } = await import("./browser-test-site.mjs");
  const { server, base } = await servePublic();
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    await checkHumanMembranePilot(browser, base);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
