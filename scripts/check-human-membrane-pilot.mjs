import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// The pilot keeps the existing course's storage and task routes. Each test
// page is isolated and contains only deliberately created, fictional work.
export async function checkHumanMembranePilot(browser, base) {
  const app = base + "/human-biology/";
  const storageKey = "narajos-human-catchup-v1";
  const lessonKey = "f170/1.1.4";
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const open = suffix => page.goto(`${app}#catchup/f170/1.1.4${suffix}`);
  const stage = name => page.locator(`[data-hb-stage="${name}"]`);
  const record = () => page.evaluate(key => JSON.parse(localStorage.getItem(key) || "{}"), storageKey);
  const assertCheckedPraise = async (section, stageName, animate) => {
    const feedback = section.locator(".hb-feedback");
    const praise = feedback.locator('[data-learning-feedback="correct"]');
    assert.equal(await praise.count(), 1, "a checked correct response uses shared praise");
    const expected = await section.page().evaluate(key => {
      const template = document.createElement("template");
      template.innerHTML = window.KeystoneFeedback.markup("correct", { key });
      return template.content.textContent.trim();
    }, `human-biology/${lessonKey}/${stageName}`);
    assert.equal((await praise.innerText()).trim(), expected, "use the shared phrase selection");
    assert.equal(await praise.getAttribute("data-feedback-animate"), animate ? "" : null,
      animate ? "a new checked success may animate once" : "restored feedback does not replay");
    assert.equal(await praise.locator("svg").getAttribute("aria-hidden"), "true", "the motif is decorative");
    assert.doesNotMatch(await feedback.innerText(), /correct with support|answer checked after seeing the explanation|correct after (?:help|another try)/i,
      "support and attempt history are not displayed as success qualifications");
    assert.match(await feedback.innerText(), /electrochemical gradient opposes uptake.*energy-coupled mechanism/i,
      "the feedback explains the specific science");
    return expected;
  };
  try {
    await page.addInitScript(key => {
      if (sessionStorage.getItem("human-pilot-fixture-seeded")) return;
      localStorage.setItem(key, JSON.stringify({
        "f171/example": { independent: { draft: "Unrelated saved work" } },
        "f170/1.1.4": { independent: { draft: "Water leaves the cell." } }
      }));
      sessionStorage.setItem("human-pilot-fixture-seeded", "1");
    }, storageKey);
    await page.clock.install();
    await open("?continue=guided");
    const guided = stage("guided");
    await guided.waitFor({ state: "visible" });
    await page.locator(".vocabulary-open").waitFor({ state: "attached" });
    assert(!(await page.locator(".vocabulary-open").isVisible()), "the pilot uses contextual vocabulary instead of an extra toolbar button");
    assert(await guided.getByRole("button", { name: "Hint", exact: true }).isEnabled(), "Hint is immediate");
    assert.equal(await guided.getByRole("button", { name: /skip ahead/i }).count(), 0, "Learn must not offer Skip ahead");
    const teaching = guided.locator(".hb-targeted-teaching");
    const reteach = teaching.locator("summary");
    assert.equal(await reteach.innerText(), "Reteach", "targeted teaching uses the agreed label before an attempt");
    assert(await reteach.isVisible(), "Reteach is immediately available");
    assert.equal(await guided.getByText("Reteach", { exact: true }).count(), 1, "only one targeted-teaching control is shown");
    assert.equal(await guided.getByText("Revisit teaching", { exact: true }).count(), 0);
    assert(await guided.getByRole("button", { name: "Check", exact: true }).isEnabled(), "Check remains the current primary action");
    await guided.getByRole("radio").first().check();
    await reteach.press("Enter");
    assert(await teaching.locator("[data-hb-return-question]").isVisible());
    await teaching.locator("[data-hb-return-question]").press("Enter");
    assert(await guided.getByRole("radio").first().isChecked(), "an unchecked response survives Reteach");
    assert(await guided.locator("legend").evaluate(el => document.activeElement === el), "return restores focus to the question");
    assert.equal((await guided.locator(".hb-feedback").innerText()).trim(), "", "opening teaching does not check the response");
    await guided.getByRole("button", { name: "Check", exact: true }).press("Enter");
    const feedback = guided.locator(".hb-feedback");
    await feedback.getByText(/electrochemical gradient opposes uptake/i).waitFor();
    const feedbackBefore = await feedback.innerText();
    assert.equal(await guided.getByText("Reteach", { exact: true }).count(), 1, "support must not duplicate Reteach controls");
    await teaching.locator("summary").press("Enter");
    assert(await teaching.locator("[data-hb-return-question]").isVisible(), "targeted teaching has an explicit return");
    await teaching.locator("[data-hb-return-question]").press("Enter");
    assert(await guided.getByRole("radio").first().isChecked(), "response survives teaching return");
    assert.equal(await feedback.innerText(), feedbackBefore, "feedback survives teaching return");
    await guided.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert(await guided.locator(".hb-hints").isVisible());
    const term = guided.locator('.hb-hints button.context-vocabulary-term[data-vocabulary-term="aaq-concentration"]');
    await term.waitFor({ state: "visible" });
    await term.press("Enter");
    const glossary = page.locator("dialog.vocabulary-panel[open]");
    await glossary.locator(".vocabulary-meaning").waitFor({ state: "visible" });
    assert(!(await guided.locator('[data-hb-action="explain"]').evaluate(el => !el.hidden)), "Help is not immediate");
    await page.clock.fastForward(10000);
    assert(await glossary.isVisible(), "the delayed Help update must not close an open glossary");
    assert(await glossary.evaluate(el => el.contains(document.activeElement)), "the delayed update must not steal focus from the glossary");
    assert(await guided.locator('[data-hb-action="explain"]').evaluate(el => !el.hidden), "Help becomes available behind the glossary");
    await page.keyboard.press("Escape");
    assert(await term.evaluate(el => document.activeElement === el), "closing contextual vocabulary restores keyboard focus");
    const help = guided.getByRole("button", { name: "Help (shows answer explanation)" });
    assert(await help.isVisible(), "Help is available after the delay without a countdown");
    await help.press("Enter");
    assert.match(await guided.innerText(), /explanation/i);
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 0, "Help alone does not claim a checked success");
    assert.doesNotMatch(await feedback.innerText(), /answer checked|correct with support/i, "Help-only feedback stays neutral");
    assert.equal(await reteach.innerText(), "Reteach", "the same teaching action remains available after Help");
    assert.equal(await guided.getByText("Reteach", { exact: true }).count(), 1, "Help does not duplicate teaching actions");
    const afterHelp = await record();
    assert(!afterHelp[lessonKey].guided.accepted, "Help must not count as a correct answer");
    assert.equal(afterHelp["f171/example"].independent.draft, "Unrelated saved work", "another lesson is not overwritten");
    const helpFeedback = await feedback.innerText();
    await guided.getByRole("button", { name: "Continue: Your turn" }).press("Enter");
    await stage("independent").waitFor({ state: "visible" });
    assert.match(new URL(page.url()).hash, /\?continue=independent$/, "the current task has a shareable direct URL");
    assert(!((await record())[lessonKey].guided.accepted), "continuing after Help must not mark the task correct");
    await page.clock.resume();
    await open("?continue=independent");
    await open("?continue=guided");
    await guided.waitFor({ state: "visible" });
    assert(await guided.getByRole("radio").first().isChecked());
    assert.equal(await feedback.innerText(), helpFeedback, "Help feedback restores when returning to the task");
    await guided.getByRole("radio").last().check();
    await guided.getByRole("button", { name: "Check", exact: true }).press("Enter");
    const helpPraise = await assertCheckedPraise(guided, "guided", true);
    assert.equal(await feedback.locator('[data-learning-feedback="correct"] svg').evaluate(icon => icon.getAnimations({ subtree: true }).length), 0,
      "reduced motion suppresses success animation");
    const checkedAfterHelp = (await record())[lessonKey].guided;
    assert.equal(checkedAfterHelp.accepted, true, "the answer was actually checked");
    assert.equal(checkedAfterHelp.outcome, "explained", "Help history remains stored internally");
    assert.equal(checkedAfterHelp.revealed, true);
    assert.equal(await reteach.innerText(), "Reteach", "correct feedback does not relabel teaching");
    assert.equal(await guided.getByText("Reteach", { exact: true }).count(), 1, "correct feedback does not duplicate teaching actions");
    await guided.getByRole("button", { name: "Continue: Your turn" }).press("Enter");
    await stage("independent").waitFor({ state: "visible" });
    await stage("independent").getByRole("button", { name: "Back", exact: true }).press("Enter");
    await guided.waitFor({ state: "visible" });
    assert.match(new URL(page.url()).hash, /\?continue=guided$/, "Back updates the direct task URL");
    assert(await guided.getByRole("radio").last().isChecked());
    assert.equal(await assertCheckedPraise(guided, "guided", false), helpPraise, "Back restores the same praise without replay");
    await page.reload();
    await guided.waitFor({ state: "visible" });
    assert.equal(await assertCheckedPraise(guided, "guided", false), helpPraise, "reload restores checked feedback without replay");
    await guided.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert(await guided.getByRole("radio").last().isChecked(), "Try again keeps the response for editing");
    assert.equal((await feedback.innerText()).trim(), "");
    await open("?continue=independent");
    const independent = stage("independent");
    await independent.waitFor({ state: "visible" });
    assert.equal(await independent.getByRole("textbox").inputValue(), "Water leaves the cell.", "existing draft survives");
    await independent.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    const review = independent.locator("[data-hb-review]");
    await review.waitFor({ state: "visible" });
    assert.doesNotMatch(await review.innerText(), /self-review is saved|review completed/i, "opening criteria is not review completion");
    assert.notEqual((await record())[lessonKey].independent.outcome, "selfReview");
    assert.equal(await independent.locator("[data-learning-feedback]").count(), 0, "writing is not auto-marked");
    const improved = "Water moves out by osmosis, so the animal cell shrinks.";
    await review.locator("[data-hb-revision]").fill(improved);
    await review.getByRole("button", { name: "Finish review" }).press("Enter");
    assert.match(await review.innerText(), /review complete/i);
    await independent.getByRole("button", { name: "Continue: Try a fresh check" }).press("Enter");
    const followup = stage("followup");
    await followup.waitFor({ state: "visible" });
    assert.match(new URL(page.url()).hash, /\?continue=followup$/);
    await followup.getByRole("button", { name: "Back", exact: true }).press("Enter");
    await independent.waitFor({ state: "visible" });
    assert.match(new URL(page.url()).hash, /\?continue=independent$/);
    assert.match(await review.innerText(), /review complete/i, "Back restores a completed self-review");
    assert.match(await review.innerText(), /water leaves the cell/i, "Back restores the written response");
    await page.reload();
    await independent.waitFor({ state: "visible" });
    assert.match(await review.innerText(), /water leaves the cell/i, "review and answer restore after reload");
    assert.equal(await review.locator("[data-hb-revision]").inputValue(), improved, "the improvement survives completion and reload");
    assert.equal((await record())[lessonKey].independent.outcome, "selfReview");
    await independent.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    const writtenAnswer = independent.locator("#hb-independent");
    assert.equal(await writtenAnswer.inputValue(), improved, "Try again keeps the latest improved response editable");
    assert(await writtenAnswer.isEditable());
    await page.reload();
    await independent.waitFor({ state: "visible" });
    assert.equal(await writtenAnswer.inputValue(), improved, "the improved retry survives reload");
    await independent.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    await review.locator("[data-hb-revision]").fill("");
    await review.getByRole("button", { name: "Finish review" }).press("Enter");
    await independent.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert.equal(await writtenAnswer.inputValue(), "", "an intentionally empty improvement remains empty on retry");
    await page.reload();
    await independent.waitFor({ state: "visible" });
    assert.equal(await writtenAnswer.inputValue(), "", "an intentionally empty retry survives reload");
    await writtenAnswer.fill("An original answer without changes.");
    await independent.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    await review.getByRole("button", { name: "Finish review" }).press("Enter");
    await independent.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert.equal(await writtenAnswer.inputValue(), "An original answer without changes.", "an untouched optional improvement keeps the original response");
    assert.equal(errors.length, 0, errors.join("\n"));
  } finally { await page.close(); }

  // Hint alone is not success; a later correct check uses the same praise as
  // other attempts without displaying the stored support level.
  const hinted = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await hinted.goto(`${app}#catchup/f170/1.1.4?continue=guided`);
    const guided = hinted.locator('[data-hb-stage="guided"]');
    await guided.waitFor({ state: "visible" });
    await guided.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert.equal(await guided.locator('[data-learning-feedback="correct"]').count(), 0, "Hint alone is not a checked success");
    await guided.getByRole("radio").last().check();
    await guided.getByRole("button", { name: "Check", exact: true }).press("Enter");
    const hintPraise = await assertCheckedPraise(guided, "guided", true);
    const saved = await hinted.evaluate(key => JSON.parse(localStorage.getItem(key) || "{}"), storageKey);
    assert.equal(saved[lessonKey].guided.accepted, true);
    assert.equal(saved[lessonKey].guided.outcome, "guided", "the supported outcome remains internal");
    assert.equal(saved[lessonKey].guided.hint, 1);
    await hinted.reload();
    await guided.waitFor({ state: "visible" });
    assert.equal(await assertCheckedPraise(guided, "guided", false), hintPraise, "supported feedback restores without replay");
  } finally { await hinted.close(); }

  // A wrong attempt followed by a correct answer gets the same shared praise
  // and explanation, while the earlier attempt remains recorded internally.
  const retried = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await retried.goto(`${app}#catchup/f170/1.1.4?continue=guided`);
    const guided = retried.locator('[data-hb-stage="guided"]');
    await guided.waitFor({ state: "visible" });
    const feedback = guided.locator(".hb-feedback");
    await guided.getByRole("radio").first().check();
    await guided.getByRole("button", { name: "Check", exact: true }).press("Enter");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 0, "an incorrect answer is not praised as correct");
    await guided.getByRole("radio").last().check();
    await guided.getByRole("button", { name: "Check", exact: true }).press("Enter");
    const retryPraise = await assertCheckedPraise(guided, "guided", true);
    const saved = await retried.evaluate(key => JSON.parse(localStorage.getItem(key) || "{}"), storageKey);
    assert.equal(saved[lessonKey].guided.accepted, true);
    assert.equal(saved[lessonKey].guided.outcome, "corrected", "the retry remains recorded internally");
    assert.equal(saved[lessonKey].guided.wrong, true);
    await guided.getByRole("button", { name: "Back", exact: true }).press("Enter");
    const returnToQuestion = retried.locator("[data-hb-return-stage]");
    await returnToQuestion.waitFor({ state: "visible" });
    await returnToQuestion.press("Enter");
    await guided.waitFor({ state: "visible" });
    assert.equal(await assertCheckedPraise(guided, "guided", false), retryPraise, "returning from the worked example does not replay praise");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"] svg').evaluate(icon => icon.getAnimations({ subtree: true }).length), 0,
      "returning to feedback does not replay the animation when motion is allowed");
    await guided.getByRole("button", { name: "Continue: Your turn" }).press("Enter");
    await retried.locator('[data-hb-stage="independent"]').getByRole("button", { name: "Back", exact: true }).press("Enter");
    await guided.waitFor({ state: "visible" });
    assert.equal(await assertCheckedPraise(guided, "guided", false), retryPraise, "Back from the next stage does not replay praise");
    await retried.reload();
    await guided.waitFor({ state: "visible" });
    assert.equal(await assertCheckedPraise(guided, "guided", false), retryPraise, "a retry restores without replay");
  } finally { await retried.close(); }

  // An existing hint predating the new timer should not be locked again.
  const legacy = await browser.newPage();
  try {
    await legacy.addInitScript(key => localStorage.setItem(key, JSON.stringify({
      "f170/1.1.4": { guided: { hint: 1 } }
    })), storageKey);
    await legacy.goto(`${app}#catchup/f170/1.1.4?continue=guided`);
    const guided = legacy.locator('[data-hb-stage="guided"]');
    await guided.waitFor({ state: "visible" });
    await guided.getByRole("button", { name: "Help (shows answer explanation)" }).waitFor({ state: "visible" });
    await legacy.goto(`${app}#catchup/f170/1.1.3?continue=guided`);
    await legacy.locator('[data-hb-stage="guided"]').waitFor({ state: "visible" });
    const other = legacy.locator('[data-hb-stage="guided"]');
    assert(await legacy.locator(".vocabulary-open").isVisible(), "legacy lessons retain their existing glossary toolbar");
    await other.locator(".hb-help summary").press("Enter");
    assert(await other.getByRole("button", { name: "Get a hint" }).isVisible(), "legacy lessons keep their controls");
  } finally { await legacy.close(); }

  const direct = await browser.newPage();
  try {
    await direct.goto(`${app}#catchup/f170/1.1.4?continue=followup`);
    await direct.locator('[data-hb-stage="followup"]').waitFor({ state: "visible" });
    assert(await direct.locator('[data-hb-stage="followup"]').getByRole("button", { name: "Hint", exact: true }).isEnabled(), "a direct task link must not depend on earlier attempts");
  } finally { await direct.close(); }

  // If saving fails, the interface must not claim a persistent saved draft.
  const blocked = await browser.newPage();
  try {
    await blocked.addInitScript(key => {
      const set = Storage.prototype.setItem;
      if (!sessionStorage.getItem("human-blocked-fixture-seeded")) {
        set.call(localStorage, key, JSON.stringify({ "f171/example": { independent: { draft: "Unrelated saved work" } } }));
        sessionStorage.setItem("human-blocked-fixture-seeded", "1");
      }
      Storage.prototype.setItem = function (name, value) {
        if (name === key) throw new DOMException("Storage blocked", "QuotaExceededError");
        return set.call(this, name, value);
      };
    }, storageKey);
    await blocked.goto(`${app}#catchup/f170/1.1.4?continue=independent`);
    const independent = blocked.locator('[data-hb-stage="independent"]');
    await independent.waitFor({ state: "visible" });
    await independent.getByRole("textbox").fill("A response that cannot be saved.");
    assert.match(await blocked.locator(".hb-teaching").innerText(), /could not be saved|cannot be saved|not saved/i);
    await blocked.goto(`${app}#catchup/f170/1.1.4?continue=guided`);
    await blocked.locator('[data-hb-stage="guided"]').waitFor({ state: "visible" });
    await blocked.goto(`${app}#catchup/f170/1.1.4?continue=independent`);
    await independent.waitFor({ state: "visible" });
    assert.equal(await independent.getByRole("textbox").inputValue(), "A response that cannot be saved.", "a draft must survive in-page remount while storage is unavailable");
    assert.match(await blocked.locator(".hb-storage").innerText(), /unavailable|could not be saved|not saved/i, "a successful storage probe must not label an unsaved draft saved");
    await independent.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    const review = independent.locator("[data-hb-review]");
    await review.getByRole("button", { name: "Finish review" }).press("Enter");
    assert.match(await review.innerText(), /review complete/i, "the review can complete without persistent storage");
    assert.doesNotMatch(await independent.innerText(), /self-review (?:is )?saved|your self-review is saved/i, "review completion must not falsely claim it was saved");
    assert.match(await blocked.locator(".hb-storage").innerText(), /unavailable|could not be saved|not saved/i);
    assert.equal((await blocked.evaluate(key => JSON.parse(localStorage.getItem(key)), storageKey))["f171/example"].independent.draft, "Unrelated saved work", "failed writes must preserve unrelated course progress");
  } finally { await blocked.close(); }

  // A failing read must never be converted to an empty record and written over
  // unrelated existing work, even if a storage probe and writes would succeed.
  const readBlocked = await browser.newPage();
  try {
    await readBlocked.addInitScript(key => {
      const get = Storage.prototype.getItem;
      const set = Storage.prototype.setItem;
      const previous = JSON.stringify({ "f171/example": { independent: { draft: "Preserve this existing work" } } });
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
    await readBlocked.goto(`${app}#catchup/f170/1.1.4?continue=independent`);
    const independent = readBlocked.locator('[data-hb-stage="independent"]');
    await independent.waitFor({ state: "visible" });
    await independent.getByRole("textbox").fill("A response while reads are blocked.");
    assert.match(await readBlocked.locator(".hb-storage").innerText(), /unavailable|could not be saved|not saved/i);
    assert.equal(await readBlocked.evaluate(() => window.__humanBlockedWrites), 0, "do not write after a failed storage read");
    await readBlocked.evaluate(() => window.__humanAllowReads());
    await independent.getByRole("textbox").fill("A revised response after reads recover.");
    assert.equal(await readBlocked.evaluate(() => window.__humanBlockedWrites), 0, "recovered reads must not cause unseen prior work to be overwritten during this session");
    await readBlocked.goto(`${app}#catchup/f170/1.1.4?continue=guided`);
    await readBlocked.locator('[data-hb-stage="guided"]').waitFor({ state: "visible" });
    await readBlocked.goto(`${app}#catchup/f170/1.1.4?continue=independent`);
    await independent.waitFor({ state: "visible" });
    assert.equal(await independent.getByRole("textbox").inputValue(), "A revised response after reads recover.");
    assert.equal(await readBlocked.evaluate(() => window.__humanBlockedWrites), 0);
    assert.equal(await readBlocked.evaluate(() => window.__humanReadBacking()), await readBlocked.evaluate(() => window.__humanSavedBefore), "unrelated stored work must remain unchanged");
  } finally { await readBlocked.close(); }

  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow-phone", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    const output = state => `/tmp/narajos-teaching-human-membrane-${name}-${state}.png`;
    try {
      await capture.goto(`${app}#catchup/f170/1.1.4`);
      await capture.getByRole("heading", { name: "Cell membranes and transport" }).waitFor();
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} opening overflows`);
      if (name !== "desktop") {
        const art = capture.locator(".hb-teaching[data-common-support] .kc-visual-art:not(.kc-visual-art-compact)").first();
        await art.waitFor({ state: "visible" });
        assert(await art.evaluate(el => el.scrollWidth > el.clientWidth), `${name} diagram should scroll inside its own region`);
        assert.equal(await art.getAttribute("tabindex"), "0", "a scrollable diagram must be reachable by keyboard");
        const cue = art.locator("..").locator(".hb-pilot-scroll-cue");
        assert(await cue.isVisible(), "the learner must be told the diagram scrolls");
        assert.equal(await art.getAttribute("aria-describedby"), await cue.getAttribute("id"), "the cue must describe the keyboard-focusable region");
        await art.focus();
        await capture.keyboard.press("ArrowRight");
        await capture.waitForFunction(el => el.scrollLeft > 0, await art.elementHandle(), { timeout: 3000 });
      }
      await capture.screenshot({ path: output("opening") });
      await capture.goto(`${app}#catchup/f170/1.1.4?continue=guided`);
      const guided = capture.locator('[data-hb-stage="guided"]');
      await guided.waitFor({ state: "visible" });
      await guided.locator("legend").evaluate(el => el.scrollIntoView({ block: "start" }));
      await capture.screenshot({ path: output("question") });
      await guided.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      const term = guided.locator(".hb-hints button.context-vocabulary-term").first();
      await term.press("Enter");
      const panel = capture.locator("dialog.vocabulary-panel[open]");
      await panel.locator(".vocabulary-meaning").waitFor();
      if (name === "desktop") {
        await capture.evaluate(() => window.scrollTo(0, 0));
        const prose = await capture.locator(".hb-teach-explain").boundingBox();
        const glossary = await panel.boundingBox();
        assert(prose && glossary && prose.width >= 560, "desktop glossary should leave a readable explanation");
        assert(prose.x + prose.width <= glossary.x + 1 || glossary.x + glossary.width <= prose.x + 1, "glossary must not overlap explanation");
      }
      await capture.screenshot({ path: output("hint-glossary") });
      await capture.keyboard.press("Escape");
      await guided.getByRole("radio").last().check();
      await guided.getByRole("button", { name: "Check", exact: true }).press("Enter");
      await guided.locator(".hb-feedback").evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("feedback") });
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} feedback overflows`);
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
