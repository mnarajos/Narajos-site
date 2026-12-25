import assert from "node:assert/strict";
import axe from "axe-core";

export async function checkHumanAssessment(browser, base) {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 }, hasTouch: true });
  const root = base + "/human-biology/";
  const session = "narajos-human-challenge-v2-session";
  const method = session + "-mixed-method";
  const progress = "narajos-human-challenge-v2-progress";
  const flash = "narajos-human-biology-session-v1";
  const scheduler = "narajos-keystone-review-v1-ocr-human-biology-f170";
  const read = name => page.evaluate(key => JSON.parse(localStorage.getItem(key) || "null"), name);
  const action = name => page.locator('[data-k-action="' + name + '"]');
  const checked = page.locator('[data-feedback-heading] [data-learning-feedback="correct"]');
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3);

  try {
    await page.goto(root + "#challenge/f171/4.2.1");
    await page.locator(".k-question-view").waitFor();
    const originalRun = await read(session);
    const diagnostic = "p-health-screening-diagnostic";
    await page.evaluate(([key, old, id]) => localStorage.setItem(key, JSON.stringify({
      ...old, queue: [id], index: 0, answers: { [id]: { assessmentRevision: 1, optionOrder: [3, 1, 0, 2] } },
      first: {}, outcomes: {}, objectiveFirst: {}, retries: {}, hintsUsed: {}
    })), [session, originalRun, diagnostic]);
    await page.reload();
    const misleading = page.getByRole("radio", { name: /establishes disease and follow-up/ });
    assert.match(await misleading.locator("..").innerText(), /^B/);
    await misleading.locator("..").tap();
    assert.equal(await page.locator("[data-feedback-heading]").count(), 0, "Selection must not submit");
    await action("check").press("Enter");
    const note = page.getByText("A positive screen can be a false positive. Diagnosis investigates whether the condition is present.", { exact: true });
    await note.waitFor();
    assert.equal(await page.locator(".k-model").count(), 0, "Wrong-check feedback must not expose the model answer");
    assert(await page.locator("[data-feedback-heading]").evaluate(el => document.activeElement === el));
    await page.reload();
    await note.waitFor();
    assert.equal((await read(session)).outcomes[0], "incorrect");

    await page.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await page.locator(".hb-sequence").waitFor({ state: "visible" });
    const resume = page.getByRole("link", { name: "Resume question set" });
    await resume.press("Enter");
    await note.waitFor();

    await page.goto(root + "?methods#challenge/f171/methods");
    await page.locator(".k-question-view").waitFor();
    const methods = await read(method);
    assert.equal(methods.queue.length, 6);
    await page.getByRole("radio", { name: /fall in count and the original count/ }).check();
    await action("check").press("Enter");
    await action("next").press("Enter");
    await page.locator("#k-number").fill("18");
    await action("check").press("Enter");
    await page.getByText("This uses 68 as the denominator. The baseline count is 80.", { exact: true }).waitFor();
    assert.equal(await page.locator(".k-model").count(), 0, "Numeric feedback must not expose the model answer");
    // A wrong answer offers Try again, Hint and Reteach. Moving on without a right answer goes through Hint and Show answer.
    assert.equal(await page.locator('.k-foot-actions [data-k-action="next"]').count(), 0);
    await action("hint-retry").press("Enter");
    await action("help").click({timeout: 15000});
    await action("continue-help").press("Enter");
    await page.getByRole("img", { name: /Cumulative beats/ }).waitFor();
    await page.getByText("Graph values in a table", { exact: true }).press("Enter");
    await page.getByRole("table", { name: "Fictional cumulative heartbeat count" }).waitFor();
    await page.locator("#k-number").fill("90");
    await page.reload();
    assert.equal(await page.locator("#k-number").inputValue(), "90");
    await action("check").press("Enter");
    await checked.waitFor();
    assert.equal((await read(method)).outcomes[2], "independent");
    for (const answer of ["75", "132"]) {
      await action("next").press("Enter");
      await page.locator("#k-number").fill(answer);
      await action("check").press("Enter");
      await checked.waitFor();
    }
    assert.equal((await read(session)).queue[0], diagnostic);
    assert(await fits(), "Mixed-method practice overflows");

    await page.goto(root + "?case#challenge/f171/case-treatment-spread");
    await page.locator("#k-written").fill("Surgery can relieve local pressure. A systemic drug can reach deposits at distant sites.");
    await action("reveal").press("Enter");
    await page.getByText("Read responses A and B", { exact: true }).press("Enter");
    await page.getByText("Check your comparison", { exact: true }).press("Enter");
    await page.getByText("Conditional judgement", { exact: true }).waitFor();
    await page.locator("[data-review-criterion]").first().selectOption("work");
    await page.getByRole("radio", { name: /Level 2/ }).check();
    assert.match(await page.locator("[data-level-tip]").innerText(), /To reach the next level/, "Choosing a level gives one next step");
    const revised = page.getByLabel("Improve your answer", { exact: true });
    await revised.fill("Urgency of pressure symptoms can change which option takes priority.");
    await page.reload();
    assert.match(await revised.inputValue(), /urgency/i);
    assert(await page.getByRole("radio", { name: /Level 2/ }).isChecked(), "The chosen level is kept after a reload");
    await action("finish-review").press("Enter");
    await page.getByText(/Self-reviewed/).waitFor();
    assert.equal((await read(progress))["case-treatment-spread"].checked, 0);
    assert(await fits(), "Clinical self-review overflows");
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.getByText("Read responses A and B", { exact: true }).press("Enter");
    await page.getByText("Check your comparison", { exact: true }).press("Enter");
    await page.addScriptTag({ content: axe.source });
    const findings = await page.evaluate(async () => (await window.axe.run(".k-question-paper", {
      runOnly: ["wcag2a", "wcag2aa", "wcag21aa"]
    })).violations.map(rule => rule.id));
    assert.deepEqual(findings, []);

    await page.goto(root + "?stretch#challenge/f171/clinical");
    await page.getByRole("heading", { name: "6- and 9-mark questions", level: 1 }).waitFor();
    assert(await fits(), "The list of long questions overflows");
    await page.getByRole("link", { name: /Comparing fracture support outcomes.*optional Stretch/ }).press("Enter");
    await page.locator("#k-written").fill("The groups differ in fracture stability. That can affect alignment without a difference between treatments.");
    await action("reveal").press("Enter");
    await action("finish-review").press("Enter");
    assert.equal(await page.locator("[data-learning-feedback]").count(), 0, "Self-review must remain ungraded");
    await action("next").press("Enter");
    const stretchComplete = page.getByRole("heading", { name: "Stretch activity complete" }).locator('[data-learning-feedback="complete"]');
    assert(await stretchComplete.isVisible());
    assert.equal(await stretchComplete.getAttribute("data-feedback-animate"), "");
    await page.reload();
    assert(await stretchComplete.isVisible());
    assert.equal(await stretchComplete.getAttribute("data-feedback-animate"), null);

    await page.addInitScript(() => localStorage.setItem("narajos-human-biology-review-mode-v1", "flip"));
    await page.goto(root + "?flash#cards/f171-2.1");
    await page.getByRole("heading", { name: "Flashcard review" }).waitFor();
    const first = (await read(flash)).queue[0];
    await page.evaluate(([key, id]) => localStorage.setItem(key, JSON.stringify({
      v: 1, cards: { [id]: { seen: 8, good: 7, stage: 4, due: 9999999999999 } }
    })), [scheduler, first]);
    await page.reload();
    const gotIt = page.getByRole("button", { name: "I knew it", exact: true });
    await page.getByRole("button", { name: "Reveal answer", exact: true }).press("Enter");
    assert(await gotIt.isHidden(), "A blank reveal must not count as recall");
    assert.equal(await page.locator("#kr-comparison [data-learning-feedback]").count(), 0);
    await page.reload();
    assert(await gotIt.isHidden(), "A refreshed blank reveal must not count as recall");
    assert.equal((await read(scheduler)).cards[first].good, 7);
    await page.getByRole("button", { name: "Not yet", exact: true }).press("Enter");
    const second = (await read(flash)).queue[0];
    await page.locator("#kr-input").fill("my own attempt");
    await page.getByRole("button", { name: "Reveal answer", exact: true }).press("Enter");
    assert.equal(await page.locator("#kr-comparison [data-learning-feedback]").count(), 0);
    await gotIt.press("Enter");
    assert.equal((await read(scheduler)).cards[second].good, 1);
    const third = (await read(flash)).queue[0];
    const answer = await page.evaluate(id => {
      const [, section, position] = id.split("-");
      // Photo cards join the same queue with their own IDs, such as f171-2.1-photo3.
      const photo = window.KeystoneFlashPhotos?.cards("human").find(card => card.deck === "f171-" + section && "photo" + card.key === position);
      if (photo) return photo.back;
      return window.KeystoneF171Recall.find(([name]) => section === name)[2][Number(position) - 1][1];
    }, third);
    await page.locator("#kr-input").fill(answer);
    await page.getByRole("button", { name: "Reveal answer", exact: true }).press("Enter");
    const match = page.locator('#kr-comparison [data-learning-feedback="correct"]');
    assert(await match.isVisible());
    assert.equal(await match.getAttribute("data-feedback-animate"), "");
    await page.reload();
    assert(await match.isVisible());
    assert.equal(await match.getAttribute("data-feedback-animate"), null);
    assert.deepEqual(errors, []);
    console.log("Batch 12: shuffled misconception feedback, mixed methods, case review and saved F171 retrieval passed.");
  } finally {
    await page.close();
  }
}
