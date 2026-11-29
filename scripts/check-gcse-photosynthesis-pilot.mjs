import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// The pilot and its old progress format are exercised in isolated pages.
export async function checkGCSEPhotosynthesisPilot(browser, base) {
  const url = base + "/science-catch-up/lesson/?topic=photosynthesis-limits&year=10";
  const key = "narajos.catchup.v1.10.photosynthesis-limits";
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const task = page.locator(".school-check");
  const stored = () => page.evaluate(key => JSON.parse(localStorage.getItem(key) || "{}"), key);
  const open = n => page.goto(url + (n ? `&task=${n}` : ""));
  // Compare against the shared component itself, rather than duplicating its
  // phrase list in this pilot's tests.
  const checkedPraise = async (target, taskNumber, animate) => {
    const praise = target.locator('[data-learning-feedback="correct"]');
    assert.equal(await praise.count(), 1, "A checked correct answer gets shared feedback");
    const expected = await target.page().evaluate(key => {
      const template = document.createElement("template");
      template.innerHTML = window.KeystoneFeedback.markup("correct", { key });
      return template.content.textContent.trim();
    }, `photosynthesis-limits:${taskNumber}`);
    assert.equal((await praise.innerText()).trim(), expected, "Use the shared praise selection");
    assert.equal(await praise.getAttribute("data-feedback-animate"), animate ? "" : null,
      animate ? "A new checked success can animate once" : "Restored feedback must not replay");
    assert.equal(await praise.locator("svg").getAttribute("aria-hidden"), "true", "The motif is decorative");
    assert.doesNotMatch(await target.locator(".school-check-feedback").innerText(),
      /correct (?:with support|after help|after another try)/i, "Support history is not displayed as a qualification");
    return expected;
  };
  try {
    await page.clock.install();
    await open(1);
    await task.getByRole("heading", { name: "Which gas does photosynthesis produce?" }).waitFor();
    const revisionLink = page.locator(".school-journey").getByRole("link", { name: "B4 revision questions", exact: true });
    assert(await revisionLink.isVisible(), "Existing B4 revision is available on direct task entry");
    assert.match(await revisionLink.getAttribute("href"), /^\/gcse\/#topic-b4$/);
    assert.doesNotMatch(await revisionLink.getAttribute("class") || "", /school-primary/, "Revision stays secondary to the current task");
    assert(!(await page.getByRole("button", { name: "Word help", exact: true }).isVisible()), "The pilot uses contextual Hint vocabulary without an extra toolbar");
    assert.equal(await task.locator('button.context-vocabulary-term[data-vocabulary-term="gcse-photosynthesis"]').count(), 0, "An assessed definition must not reveal the answer");
    assert(await task.getByRole("button", { name: "Hint", exact: true }).isEnabled());
    assert.equal(await task.getByText("Reteach", { exact: true }).count(), 1, "Targeted teaching is available before an attempt");
    assert.equal(await task.getByText("Revisit teaching", { exact: true }).count(), 0, "Use the agreed Reteach label");
    const result = task.locator(".school-check-feedback");
    const wrong = task.getByRole("radio", { name: "Carbon dioxide", exact: true });
    await wrong.check();
    const initialReteach = task.locator("details").filter({ has: page.getByText("Reteach", { exact: true }) });
    await initialReteach.locator("summary").press("Enter");
    await initialReteach.getByRole("button", { name: "Return to question" }).press("Enter");
    assert(await wrong.isChecked(), "Reteach before checking preserves the selected answer");
    assert(await task.getByRole("heading", { name: "Which gas does photosynthesis produce?" }).evaluate(node => node === document.activeElement), "Returning from teaching focuses the same question");
    await page.clock.fastForward(250);
    assert.equal((await result.innerText()).trim(), "", "Selecting must not check an answer");
    assert(!(await task.getByRole("button", { name: "Help (shows answer explanation)" }).isVisible()));
    await task.getByRole("button", { name: "Check", exact: true }).press("Enter");
    assert.match(await result.innerText(), /incorrect|not quite/i);
    assert.doesNotMatch(await result.innerText(), /oxygen is a product/i, "Incorrect feedback must not reveal the answer");
    const firstFeedback = await result.innerText();
    await open(2);
    await task.getByRole("heading", { name: "What does the rate do from medium to high light?" }).waitFor();
    assert.doesNotMatch(await page.locator(".school-journey").innerText(), /checks complete|lesson complete/i, "Direct entry is not completion");
    await page.locator(".school-current-stage").getByRole("button", { name: "Back", exact: true }).press("Enter");
    await task.getByRole("heading", { name: "Which gas does photosynthesis produce?" }).waitFor();
    assert(await wrong.isChecked(), "Back restores the actual selected answer");
    assert.equal(await result.innerText(), firstFeedback, "Back restores the feedback");
    assert.match(page.url(), /[?&]task=1(?:&|$)/, "Back exposes the exact task link");
    const reteach = task.locator("details").filter({ has: page.getByText("Reteach", { exact: true }) });
    await reteach.locator("summary").press("Enter");
    await reteach.getByRole("button", { name: "Return to question" }).press("Enter");
    assert(await wrong.isChecked());
    assert.equal(await result.innerText(), firstFeedback, "Reteach must not erase feedback");
    await task.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert(!(await task.getByRole("button", { name: "Help (shows answer explanation)" }).isVisible()));
    await page.clock.fastForward(10000);
    const help = task.getByRole("button", { name: "Help (shows answer explanation)" });
    await help.waitFor({ state: "visible" });
    await help.press("Enter");
    assert.match(await task.innerText(), /oxygen/i, "Help supplies the prepared explanation");
    assert.equal(await result.locator('[data-learning-feedback="correct"]').count(), 0, "Opening Help cannot claim a checked success");
    assert.equal(await task.getByText("Reteach", { exact: true }).count(), 1, "Reteach remains available after Help");
    const afterHelp = await stored();
    assert.notEqual(afterHelp.b4Pilot?.tasks?.["1"]?.outcome, "independent", "Help is not independently correct");
    await task.getByRole("radio", { name: "Oxygen", exact: true }).check();
    await task.getByRole("button", { name: "Check", exact: true }).press("Enter");
    const supportedPraise = await checkedPraise(task, 1, true);
    assert.match(await result.innerText(), /oxygen is a product of photosynthesis/i, "A checked success explains the science");
    assert.equal((await stored()).b4Pilot.tasks["1"].outcome, "after-help", "Support history remains internal");
    assert.equal(await task.getByText("Reteach", { exact: true }).count(), 1, "Success retains one quiet teaching option");
    assert.match(await task.getByRole("button", { name: "Continue", exact: true }).getAttribute("class"), /school-primary/, "Continue is prominent after success");
    const correctAnswer = task.getByRole("radio", { name: "Oxygen", exact: true });
    await reteach.locator("summary").press("Enter");
    await reteach.getByRole("button", { name: "Return to question" }).press("Enter");
    assert(await correctAnswer.isChecked(), "Reteach after success retains the checked answer");
    assert.match(await result.innerText(), /oxygen is a product of photosynthesis/i, "Reteach after success retains scientific feedback");
    await page.reload();
    await task.getByRole("heading", { name: "Which gas does photosynthesis produce?" }).waitFor();
    assert.equal(await checkedPraise(task, 1, false), supportedPraise, "Reload restores the same praise without replay");
    await task.getByRole("button", { name: "Continue", exact: true }).press("Enter");
    await task.getByRole("heading", { name: "What does the rate do from medium to high light?" }).waitFor();
    assert.notEqual((await stored()).b4Pilot?.tasks?.["1"]?.outcome, "independent");
    const plateau = task.getByRole("radio", { name: "It stays at 5 cm³ per minute.", exact: true });
    await plateau.check();
    await task.getByRole("button", { name: "Check", exact: true }).press("Enter");
    const plateauPraise = await checkedPraise(task, 2, true);
    assert.match(await result.innerText(), /positive measured rate stays the same/i, "Feedback explains the plateau");
    assert.equal(await result.locator('[data-learning-feedback="correct"] svg').evaluate(icon => icon.getAnimations({ subtree: true }).length), 0,
      "Reduced motion suppresses the success animation");
    await task.getByRole("button", { name: "Continue", exact: true }).press("Enter");
    await task.getByRole("heading", { name: "Which result would support carbon dioxide being limiting?" }).waitFor();
    await page.locator(".school-current-stage").getByRole("button", { name: "Back", exact: true }).press("Enter");
    await task.getByRole("heading", { name: "What does the rate do from medium to high light?" }).waitFor();
    assert(await plateau.isChecked(), "Back restores the checked response");
    assert.equal(await checkedPraise(task, 2, false), plateauPraise, "Back restores checked feedback without replay");
    await task.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert(await plateau.isChecked(), "Try again keeps the response for editing");
    assert.equal((await result.innerText()).trim(), "");
    await task.getByRole("radio", { name: "It drops to zero.", exact: true }).check();
    await task.getByRole("button", { name: "Check", exact: true }).press("Enter");
    assert.equal(await result.locator('[data-learning-feedback="correct"]').count(), 0, "An incorrect retry is not a success");
    await plateau.check();
    await task.getByRole("button", { name: "Check", exact: true }).press("Enter");
    assert.equal(await checkedPraise(task, 2, true), plateauPraise, "Retry uses the same shared praise for this task");
    assert.equal((await stored()).b4Pilot.tasks["2"].outcome, "corrected", "Retry history stays internal");
    await open(3);
    await task.getByRole("heading", { name: "Which result would support carbon dioxide being limiting?" }).waitFor();
    await task.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    const term = task.locator('button.context-vocabulary-term[data-vocabulary-term="gcse-limiting-factor"]');
    await term.press("Enter");
    const panel = page.locator("dialog.vocabulary-panel[open]");
    await panel.locator(".vocabulary-meaning").waitFor();
    await page.clock.fastForward(10000);
    assert(await panel.isVisible(), "Help becoming available must not close an open definition");
    await page.keyboard.press("Escape");
    assert(await term.evaluate(el => el === document.activeElement), "Closing the definition restores focus");
    assert(await task.getByRole("button", { name: "Help (shows answer explanation)" }).isVisible());
    assert.equal(errors.length, 0, errors.join("\n"));
  } finally { await page.close(); }

  // Legacy work is migrated without erasing annotations or the current answer.
  const legacy = await browser.newPage();
  try {
    await legacy.addInitScript(key => localStorage.setItem(key, JSON.stringify({
      step: 0, open: true, selected: "Carbon dioxide", correct: false,
      feedback: "Incorrect.", prompt: "Which gas does photosynthesis produce?", draft: "My earlier draft", notes: { 0: ["My earlier note"], previous: ["Keep this note"] }
    })), key);
    await legacy.goto(url);
    await legacy.locator(".school-check").getByRole("radio", { name: "Carbon dioxide", exact: true }).waitFor();
    assert(await legacy.locator(".school-check").getByRole("radio", { name: "Carbon dioxide", exact: true }).isChecked());
    assert.match(await legacy.locator(".school-check-feedback").innerText(), /incorrect/i, "Legacy feedback remains visible");
    await legacy.getByText("Saved notes from the earlier activity", { exact: true }).press("Enter");
    assert(await legacy.getByText("My earlier draft", { exact: true }).isVisible());
    assert(await legacy.getByText("My earlier note", { exact: true }).isVisible());
    assert.deepEqual((await legacy.evaluate(key => JSON.parse(localStorage.getItem(key)), key)).notes.previous, ["Keep this note"]);
  } finally { await legacy.close(); }

  // Existing pilot snapshots may contain the former support-qualified text.
  // They must restore a truthful checked success without replay or badges.
  const qualifiedLegacy = await browser.newPage();
  try {
    await qualifiedLegacy.addInitScript(key => localStorage.setItem(key, JSON.stringify({
      step: 0, b4Pilot: { version: 1, active: 1, tasks: { 1: {
        selected: "Oxygen", correct: true, helped: true, hintOpened: true, helpViewed: true,
        outcome: "after-help", feedback: "Correct after Help. Oxygen is a product of photosynthesis; carbon dioxide and water are reactants."
      } } }
    })), key);
    await qualifiedLegacy.goto(url);
    const oldTask = qualifiedLegacy.locator(".school-check");
    await oldTask.getByRole("heading", { name: "Which gas does photosynthesis produce?" }).waitFor();
    await checkedPraise(oldTask, 1, false);
    assert.match(await oldTask.locator(".school-check-feedback").innerText(), /oxygen is a product of photosynthesis/i);
    assert.equal((await qualifiedLegacy.evaluate(key => JSON.parse(localStorage.getItem(key)), key)).b4Pilot.tasks["1"].outcome, "after-help",
      "Earlier support history remains stored");
  } finally { await qualifiedLegacy.close(); }

  const completedLegacy = await browser.newPage();
  try {
    await completedLegacy.addInitScript(key => localStorage.setItem(key, JSON.stringify({
      step: 3, done: true, outcomes: ["independent", "supported", "independent", "explained"],
      notes: { previous: ["Keep completed work"] }
    })), key);
    await completedLegacy.goto(url);
    await completedLegacy.locator(".school-check").getByRole("heading", { name: /Pondweed under a bright lamp/ }).waitFor();
    assert.match(await completedLegacy.locator(".school-journey").innerText(), /previously completed|earlier.*complete/i, "Previous completion must remain visible");
    const saved = await completedLegacy.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
    assert.equal(saved.done, true);
    assert.deepEqual(saved.outcomes, ["independent", "supported", "independent", "explained"]);
    assert.deepEqual(saved.notes.previous, ["Keep completed work"]);
    for (const question of ["Which gas does photosynthesis produce?", "What does the rate do from medium to high light?"]) {
      const chooser = completedLegacy.locator(".school-b4-task-chooser");
      await chooser.locator("summary").press("Enter");
      await chooser.getByRole("link", { name: question, exact: true }).press("Enter");
      const oldTask = completedLegacy.locator(".school-current-stage");
      await oldTask.getByRole("heading", { name: question }).waitFor();
      assert.equal(await oldTask.locator(".school-b4-earlier-status").innerText(), "Earlier activity: answer checked and correct.",
        "Earlier independent and supported outcomes share neutral wording");
      assert.equal(await oldTask.locator('[data-learning-feedback="correct"]').count(), 0,
        "A legacy completion status must not invent a restored checked response");
    }
    assert.deepEqual((await completedLegacy.evaluate(key => JSON.parse(localStorage.getItem(key)), key)).outcomes,
      ["independent", "supported", "independent", "explained"], "Legacy support history remains stored");
  } finally { await completedLegacy.close(); }

  const catalogue = await browser.newPage();
  try {
    await catalogue.goto(url + "&task=3");
    await catalogue.locator(".school-check").getByRole("heading", { name: "Which result would support carbon dioxide being limiting?" }).waitFor();
    const taskChooser = catalogue.locator(".school-journey").getByText("Choose a task", { exact: true });
    await taskChooser.press("Enter");
    const taskLinks = catalogue.locator(".school-journey a[href*='task=']");
    assert.equal(await taskLinks.count(), 5, "Every authored task has a shareable link");
    assert.equal(await taskLinks.nth(2).getAttribute("aria-current"), "page", "The current task is identified");
    assert.match(await taskLinks.nth(4).getAttribute("href"), /[?&]task=5(?:&|$)/);
    await catalogue.goto(base + "/science-catch-up/?year=10");
    assert.equal(await catalogue.locator(".school-continue").count(), 0, "A direct visit alone must not create a resume item");
    await catalogue.goto(url + "&task=1");
    const scoped = catalogue.locator(".school-check");
    await scoped.getByRole("radio", { name: "Oxygen", exact: true }).check();
    await scoped.getByRole("button", { name: "Check", exact: true }).press("Enter");
    await scoped.getByRole("button", { name: "Continue", exact: true }).press("Enter");
    await scoped.getByRole("heading", { name: "What does the rate do from medium to high light?" }).waitFor();
    await catalogue.goto(base + "/science-catch-up/?year=10");
    const resume = catalogue.locator(".school-continue");
    await resume.getByText(/Photosynthesis and limiting factors/i).waitFor();
    assert.doesNotMatch(await resume.innerText(), /complete|mastered/i, "The catalogue must not infer completion from navigation");
    await resume.getByRole("link", { name: "Resume", exact: true }).press("Enter");
    await catalogue.locator(".school-check").getByRole("heading", { name: "What does the rate do from medium to high light?" }).waitFor();
    const second = catalogue.locator(".school-check");
    await second.getByRole("radio", { name: "It stays at 5 cm³ per minute.", exact: true }).check();
    await second.getByRole("button", { name: "Check", exact: true }).press("Enter");
    await second.getByRole("button", { name: "Continue", exact: true }).press("Enter");
    await second.getByRole("heading", { name: "Which result would support carbon dioxide being limiting?" }).waitFor();
    await catalogue.goto(base + "/science-catch-up/?year=10");
    await catalogue.locator(".school-continue").getByRole("link", { name: "Resume", exact: true }).press("Enter");
    await catalogue.locator(".school-check").getByRole("heading", { name: "Which result would support carbon dioxide being limiting?" }).waitFor();
  } finally { await catalogue.close(); }

  // An immediate Hint is available without attaching a visible support grade.
  const hintOnly = await browser.newPage();
  try {
    await hintOnly.goto(url + "&task=3");
    const scoped = hintOnly.locator(".school-check");
    await scoped.getByRole("heading", { name: "Which result would support carbon dioxide being limiting?" }).waitFor();
    await scoped.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert.equal(await scoped.locator('[data-learning-feedback="correct"]').count(), 0, "A Hint alone does not check an answer");
    await scoped.getByRole("radio", { name: "More oxygen collected per minute after adding carbon dioxide.", exact: true }).check();
    await scoped.getByRole("button", { name: "Check", exact: true }).press("Enter");
    await checkedPraise(scoped, 3, true);
    assert.match(await scoped.locator(".school-check-feedback").innerText(), /higher collection rate/i);
    assert.equal((await hintOnly.evaluate(key => JSON.parse(localStorage.getItem(key)), key)).b4Pilot.tasks["3"].outcome, "supported");
  } finally { await hintOnly.close(); }

  const directFinal = await browser.newPage();
  try {
    await directFinal.clock.install();
    await directFinal.goto(url + "&task=5");
    const scoped = directFinal.locator(".school-check");
    await scoped.getByRole("heading", { name: /Increasing light leaves a positive oxygen production rate unchanged/ }).waitFor();
    await scoped.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    await directFinal.clock.fastForward(10000);
    await scoped.getByRole("button", { name: "Help (shows answer explanation)" }).press("Enter");
    assert.equal(await scoped.locator('[data-learning-feedback="correct"]').count(), 0, "Viewing Help without checking is not correct feedback");
    assert.notEqual(await scoped.locator(".school-check-feedback").getAttribute("data-verdict"), "correct");
    assert.notEqual((await directFinal.evaluate(key => JSON.parse(localStorage.getItem(key)), key)).done, true, "Help is not completion");
    await directFinal.goto(base + "/science-catch-up/?year=10");
    const resume = directFinal.locator(".school-continue");
    assert.match(await resume.innerText(), /Photosynthesis and limiting factors.*Task 5/is, "A supported final task remains resumable");
    await resume.getByRole("link", { name: "Resume", exact: true }).press("Enter");
    await scoped.getByRole("heading", { name: /Increasing light leaves a positive oxygen production rate unchanged/ }).waitFor();
    await scoped.getByRole("radio", { name: "Change one other potential limiting factor.", exact: true }).check();
    await scoped.getByRole("button", { name: "Check", exact: true }).press("Enter");
    assert.notEqual((await directFinal.evaluate(key => JSON.parse(localStorage.getItem(key)), key)).done, true, "Checking the final task cannot complete skipped earlier checks");
    await directFinal.goto(base + "/science-catch-up/?year=10");
    assert.match(await directFinal.locator(".school-continue").innerText(), /Photosynthesis and limiting factors.*Task 5/is, "A final answer alone must not hide the unfinished sequence");
  } finally { await directFinal.close(); }

  for (const mode of ["help", "correct"]) {
    const fourth = await browser.newPage();
    try {
      await fourth.clock.install();
      await fourth.goto(url + "&task=4");
      const scoped = fourth.locator(".school-check");
      await scoped.getByRole("heading", { name: /Pondweed under a bright lamp/ }).waitFor();
      if (mode === "help") {
        await scoped.getByRole("button", { name: "Hint", exact: true }).press("Enter");
        await fourth.clock.fastForward(10000);
        await scoped.getByRole("button", { name: "Help (shows answer explanation)" }).press("Enter");
        assert.notEqual((await fourth.evaluate(key => JSON.parse(localStorage.getItem(key)), key)).done, true, "Viewing Help does not complete the lesson");
      } else {
        await scoped.getByRole("radio", { name: "Temperature", exact: true }).check();
        await scoped.getByRole("button", { name: "Check", exact: true }).press("Enter");
      }
      const continuation = scoped.getByRole("button", { name: "Continue: Further practice", exact: true });
      assert(await continuation.isVisible());
      assert.match(await continuation.getAttribute("class"), /school-primary/, "Continuing is the prominent action");
      const revision = scoped.getByRole("link", { name: "Return to B4 revision", exact: true });
      assert(await revision.isVisible(), "Revision remains a discoverable alternative");
      assert.match(await revision.getAttribute("href"), /^\/gcse\/#topic-b4$/);
    } finally { await fourth.close(); }
  }

  // Reject overwriting unseen work when reads fail although writes can succeed.
  const blocked = await browser.newPage();
  try {
    await blocked.addInitScript(key => {
      const get = Storage.prototype.getItem, set = Storage.prototype.setItem;
      const previous = JSON.stringify({ step: 2, notes: { previous: ["Do not overwrite"] } });
      set.call(localStorage, key, previous);
      window.__savedBefore = previous;
      window.__readBacking = () => get.call(localStorage, key);
      window.__blockedWrites = 0;
      Storage.prototype.getItem = function (name) {
        if (name === key) throw new DOMException("Read blocked", "SecurityError");
        return get.call(this, name);
      };
      Storage.prototype.setItem = function (name, value) {
        if (name === key) window.__blockedWrites++;
        return set.call(this, name, value);
      };
    }, key);
    await blocked.goto(url + "&task=1");
    const scoped = blocked.locator(".school-check");
    await scoped.getByRole("radio", { name: "Carbon dioxide", exact: true }).check();
    await scoped.getByRole("button", { name: "Check", exact: true }).press("Enter");
    assert.match(await blocked.locator(".school-storage-note").innerText(), /cannot|unavailable|could not|not saved|only be kept/i);
    assert.equal(await blocked.evaluate(() => window.__blockedWrites), 0, "A failed read must prevent overwrite");
    assert.equal(await blocked.evaluate(() => window.__readBacking()), await blocked.evaluate(() => window.__savedBefore));
  } finally { await blocked.close(); }

  const writeBlocked = await browser.newPage();
  try {
    await writeBlocked.addInitScript(key => {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (name, value) {
        if (name === key) throw new DOMException("Write blocked", "QuotaExceededError");
        return set.call(this, name, value);
      };
    }, key);
    await writeBlocked.clock.install();
    await writeBlocked.goto(url + "&task=1");
    const first = writeBlocked.locator(".school-check");
    await first.getByRole("radio", { name: "Carbon dioxide", exact: true }).check();
    await first.getByRole("button", { name: "Check", exact: true }).press("Enter");
    assert.match(await writeBlocked.locator(".school-storage-note").innerText(), /cannot|unavailable|could not|not saved|only be kept/i);
    await first.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    await writeBlocked.clock.fastForward(10000);
    await first.getByRole("button", { name: "Help (shows answer explanation)" }).press("Enter");
    await first.getByRole("button", { name: "Continue", exact: true }).press("Enter");
    await first.getByRole("heading", { name: "What does the rate do from medium to high light?" }).waitFor();
    await writeBlocked.locator(".school-current-stage").getByRole("button", { name: "Back", exact: true }).press("Enter");
    await first.getByRole("heading", { name: "Which gas does photosynthesis produce?" }).waitFor();
    assert(await first.getByRole("radio", { name: "Carbon dioxide", exact: true }).isChecked(), "A failed write retains the response in this page session");
    assert.match(await writeBlocked.locator(".school-storage-note").innerText(), /cannot|unavailable|could not|not saved|only be kept/i, "Storage status remains honest after remount");
  } finally { await writeBlocked.close(); }

  // Other GCSE and Year 9 resources keep their existing controls during the
  // phased rollout; their legacy progress must not be rewritten by B4.
  const other = await browser.newPage();
  try {
    const otherKey = "narajos.catchup.v1.10.vaccine-memory";
    await other.addInitScript(({ key, otherKey }) => {
      localStorage.setItem(otherKey, JSON.stringify({ step: 1, notes: { previous: ["Unrelated work"] } }));
      localStorage.setItem(key, JSON.stringify({ step: 0 }));
    }, { key, otherKey });
    await other.goto(url + "&task=1");
    await other.locator(".school-check").getByRole("heading", { name: "Which gas does photosynthesis produce?" }).waitFor();
    assert.deepEqual(JSON.parse(await other.evaluate(key => localStorage.getItem(key), otherKey)).notes.previous, ["Unrelated work"]);
    await other.goto(base + "/science-catch-up/lesson/?topic=vaccine-memory&year=10");
    assert(await other.getByRole("button", { name: "Word help", exact: true }).isVisible(), "Other GCSE lessons retain the legacy glossary toolbar");
    const journey = other.locator(".school-journey");
    const start = journey.getByRole("button", { name: /^(Check|Resume check)$/ }).first();
    await start.press("Enter");
    const check = journey.locator(".school-check-inline");
    await check.getByText("Need help?", { exact: true }).press("Enter");
    assert(await check.getByRole("button", { name: "Need a clue?", exact: true }).isVisible(), "Other GCSE lessons retain the legacy flow");
  } finally { await other.close(); }

  // Real captures are retained by the existing visual CI artifact.
  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow-phone", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    const output = state => `/tmp/narajos-teaching-gcse-b4-${name}-${state}.png`;
    const scoped = capture.locator(".school-check");
    try {
      await capture.goto(url);
      await capture.getByRole("heading", { name: "Photosynthesis and limiting factors" }).waitFor();
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} opening overflows`);
      await capture.screenshot({ path: output("opening") });
      await capture.goto(url + "&task=3");
      await scoped.getByRole("heading", { name: "Which result would support carbon dioxide being limiting?" }).waitFor();
      await scoped.locator("h2").evaluate(el => el.scrollIntoView({ block: "start" }));
      await capture.screenshot({ path: output("question") });
      await scoped.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      await scoped.locator('button.context-vocabulary-term[data-vocabulary-term="gcse-limiting-factor"]').press("Enter");
      const panel = capture.locator("dialog.vocabulary-panel[open]");
      await panel.locator(".vocabulary-meaning").waitFor();
      if (name === "desktop") {
        const question = await scoped.boundingBox(), glossary = await panel.boundingBox();
        assert(question && glossary, "question and glossary are visible");
        assert(question.width >= 560, `desktop reading width is too narrow (${Math.round(question.width)}px)`);
        assert(question.x + question.width <= glossary.x + 1 || glossary.x + glossary.width <= question.x + 1, "glossary must not overlap the task");
      }
      await capture.screenshot({ path: output("hint-glossary") });
      await capture.keyboard.press("Escape");
      await scoped.getByRole("radio", { name: "More oxygen collected per minute after adding carbon dioxide.", exact: true }).check();
      await scoped.getByRole("button", { name: "Check", exact: true }).press("Enter");
      await scoped.locator(".school-check-feedback").evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("feedback") });
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} feedback overflows`);
    } finally { await capture.close(); }
  }
  console.log("GCSE photosynthesis pilot routes, help, progress and viewport checks passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { chromium } = await import("playwright");
  const { servePublic } = await import("./browser-test-site.mjs");
  const { server, base } = await servePublic();
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    await checkGCSEPhotosynthesisPilot(browser, base);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
