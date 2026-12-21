import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// Browser-level checks for the RP3 routes and their integration with the
// existing practical application. Called with the shared browser test server.
export async function checkOsmosisPilot(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const app = base + "/alevel/";
  const pilot = page.locator("#osmosis-pilot");
  const go = hash => page.goto(app + "#" + hash);
  try {
    await page.clock.install();
    // A previously published practical URL remains usable, with the full
    // practical and its own controls still mounted alongside the new route.
    await go("practical-3");
    await pilot.waitFor();
    assert(await page.getByRole("heading", { name: "Osmosis and water potential", level: 1 }).isVisible());
    assert(await pilot.getByRole("heading", { name: "Predict net water movement", level: 2 }).isVisible());
    const full = page.getByText("Explore the full practical and worked answers", { exact: true });
    await full.waitFor();
    await full.press("Enter");
    await page.locator("#rp-activity").getByText(/Loading the activity/).waitFor({ state: "hidden" });
    assert(await page.locator("#rp-activity").isVisible());
    const existingDraft = page.locator("#rp-activity").getByLabel(/Calculate the percentage change in mass for the 0.40/);
    await existingDraft.fill("-5.8");
    await pilot.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert.equal(await existingDraft.inputValue(), "-5.8", "route changes must preserve the existing practical draft");
    for (const [route, task, title] of [["learn", "learn-water", "Predict net water movement"], ["revise", "revise-mass", "Calculate percentage change"], ["challenge", "challenge-interpret", "Estimate the matching concentration"]]) {
      await go(`practical-3?route=${route}&task=${task}`);
      await pilot.getByRole("heading", { name: title }).waitFor();
      assert.match(new URL(page.url()).hash, new RegExp(`route=${route}&task=${task}`));
      assert.equal((await pilot.locator('.osm-routes [aria-current="page"]').innerText()).toLowerCase(), route);
      const hint = pilot.getByRole("button", { name: "Hint", exact: true });
      assert(await hint.isEnabled(), "help should be immediately available");
      await hint.press("Enter");
      assert(await pilot.locator(".osm-hints p").first().isVisible());
    }
    const interpolation = pilot.getByLabel(/Estimate the sucrose concentration/);
    assert.equal(await interpolation.getAttribute("inputmode"), "decimal", "Unsigned concentration keeps its existing decimal keyboard");
    await interpolation.fill("0.28%");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await pilot.locator(".osm-feedback").innerText(), /without a % sign or other unit/i);
    assert.doesNotMatch(await pilot.locator(".osm-feedback").innerText(), /\bcorrect\b/i, "a percentage is not a concentration in mol dm⁻³");
    assert.equal(await pilot.getByRole("link", { name: /Continue:/ }).count(), 0);
    await interpolation.fill("0.3");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    const challengeFeedback = pilot.locator(".osm-feedback");
    assert.match(await challengeFeedback.innerText(), /interpolate/i);
    await challengeFeedback.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert(await pilot.getByText(/Worked example: estimate a zero-change concentration/).isVisible());
    await pilot.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    assert.doesNotMatch(await pilot.locator(".osm-feedback").innerText(), /reviewed|completed|correct/i);
    assert.equal(await pilot.getByRole("link", { name: /Continue:/ }).count(), 0, "review without a response must not claim completion");
    await pilot.getByRole("link", { name: "Back: Predict net water movement" }).press("Enter");
    await pilot.getByRole("heading", { name: "Predict net water movement" }).waitFor();
    await pilot.getByRole("radio", { name: "Out of the tissue into the solution" }).check();
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    await pilot.getByRole("link", { name: /Continue: Explain a change in mass/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert(await pilot.getByText(/Worked example: estimate a zero-change concentration/).isVisible());
    // A second Reteach from within teaching must keep the original Challenge
    // destination across another Back/Continue journey.
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
    await pilot.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    await page.clock.fastForward(10000);
    await pilot.getByRole("button", { name: "Show answer", exact: true }).press("Enter");
    const nestedReteach = pilot.locator(".osm-hints").getByRole("link", { name: "Reteach", exact: true });
    assert.match(await nestedReteach.getAttribute("href"), /return=challenge-interpret/);
    await nestedReteach.press("Enter");
    await pilot.getByRole("heading", { name: "Predict net water movement" }).waitFor();
    assert.match(await pilot.getByRole("link", { name: "Return to question" }).getAttribute("href"), /route=challenge&task=challenge-interpret/);
    await pilot.getByRole("link", { name: /Continue: Explain a change in mass/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    await page.clock.resume();
    await pilot.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Estimate the matching concentration" }).waitFor();
    assert.match(new URL(page.url()).hash, /route=challenge&task=challenge-interpret/);
    assert.equal(await interpolation.inputValue(), "0.3");
    await go("practical-3?route=challenge&task=challenge-loss");
    await pilot.getByRole("radio", { name: /The result at 0\.30/ }).check();
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await pilot.locator(".osm-feedback").innerText(), /water loss/i);
    assert.equal(await pilot.locator('.osm-feedback [data-learning-feedback="correct"]').count(), 1);
    await pilot.getByRole("link", { name: /Continue: Estimate the matching concentration/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Estimate the matching concentration" }).waitFor();
    await pilot.getByRole("link", { name: "Back: Identify water loss" }).press("Enter");
    await pilot.getByRole("heading", { name: "Identify water loss" }).waitFor();
    assert(await pilot.getByRole("radio", { name: /The result at 0\.30/ }).isChecked());
    await page.evaluate(() => sessionStorage.removeItem("narajos.osmosis-rp3.pilot.v1.revise-mass"));
    await page.reload(); // Clear the module's in-memory fallback for this fresh timing scenario.
    await go("practical-3?route=revise&task=revise-mass");
    const answer = pilot.getByLabel(/Calculate the percentage change in mass/);
    const feedback = pilot.locator(".osm-feedback");
    await answer.fill("5");
    assert.equal(await pilot.getByRole("button", { name: "Check answer" }).innerText(), "Check");
    assert.equal(await pilot.getByRole("button", { name: "Show answer" }).count(), 0);
    const targetedTeaching = pilot.locator(".osm-teaching");
    const quietReteach = targetedTeaching.getByRole("link", { name: "Reteach", exact: true });
    assert.equal(await quietReteach.count(), 1, "Reteach is available before checking");
    const touchTarget = await quietReteach.boundingBox();
    assert(touchTarget && touchTarget.height >= 44 && touchTarget.width >= 44, "Reteach has a usable mobile touch target");
    await quietReteach.press("Enter");
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert.doesNotMatch(await pilot.innerText(), /\+?4\.0\s*%/, "immediate teaching must not disclose the current answer");
    await pilot.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert.equal(await answer.inputValue(), "5", "Reteach before a check preserves the response");
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
    assert.equal(await pilot.getByRole("button", { name: "Show answer", exact: true }).count(), 0);
    await pilot.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert(await pilot.locator(".osm-hints p").first().isVisible());
    assert.equal(await answer.inputValue(), "5");
    assert.equal(await pilot.getByRole("button", { name: "Show answer", exact: true }).count(), 0);
    assert.doesNotMatch(await pilot.innerText(), /\b\d+ seconds?\b/i);
    await page.clock.fastForward(5000);
    await pilot.getByRole("link", { name: "Learn", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Predict net water movement" }).waitFor();
    await pilot.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert(await pilot.locator(".osm-hints p").first().isVisible());
    await page.clock.fastForward(4999);
    assert.equal(await pilot.getByRole("button", { name: "Show answer", exact: true }).count(), 0);
    await page.clock.fastForward(1);
    await pilot.getByRole("link", { name: "Learn", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Predict net water movement" }).waitFor();
    await pilot.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert(await pilot.locator(".osm-hints p").first().isVisible());
    assert(await pilot.getByRole("button", { name: "Show answer", exact: true }).isVisible(), "available help stays available after navigating away and back");
    await pilot.getByRole("button", { name: "Show answer", exact: true }).press("Enter");
    assert.match(await pilot.locator(".osm-hints").innerText(), /Help:/);
    assert.doesNotMatch(await feedback.innerText(), /correct|independent|complete/i);
    assert.equal(await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).count(), 1, "Help offers exactly one continuation before checking");
    await pilot.locator(".osm-hints").getByRole("link", { name: /Continue: Apply the calculation again/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    await pilot.getByRole("link", { name: "Back: Calculate percentage change" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert.equal(await answer.inputValue(), "5", "Help continuation does not replace the student's answer");
    assert.doesNotMatch(await feedback.innerText(), /correct|independent|complete/i);
    await pilot.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert.equal(await pilot.getByText(/Worked example: estimate a zero-change concentration/).count(), 0);
    await pilot.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert.match(new URL(page.url()).hash, /route=revise&task=revise-mass/);
    assert.equal(await answer.inputValue(), "5");
    assert.match(await pilot.locator(".osm-hints").innerText(), /Help:/, "opened explanation remains visible on return");
    assert(await pilot.getByRole("link", { name: "Reteach", exact: true }).isVisible());
    await page.clock.resume();
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /initial mass.*try again/i);
    await page.evaluate(() => { location.hash = "#practical-3?route=revise&task=revise-apply"; });
    await pilot.getByRole("link", { name: "Back: Calculate percentage change" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert.equal(await answer.inputValue(), "5");
    assert.match(await feedback.innerText(), /initial mass.*try again/i, "Back restores incorrect feedback");
    await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    await pilot.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert.match(new URL(page.url()).hash, /route=revise&task=revise-mass/);
    assert.equal(await answer.inputValue(), "5", "feedback reteaching must retain the attempted response");
    await answer.fill("+4%");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /4\.0%/i);
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 1, "A correct answer uses shared encouraging praise");
    assert.equal(await feedback.getByText(/Reteach|another explanation/i).count(), 0, "Success does not repeat teaching prompts in feedback");
    assert.equal(await pilot.locator(".osm-hints").getByRole("link", { name: "Reteach", exact: true }).count(), 0, "Help must not leave a duplicate Reteach prompt after success");
    assert.equal(await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).count(), 1, "Optional Reteach remains available quietly");
    assert.match(await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).getAttribute("class") || "", /osm-primary/, "Continue is prominent after success");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').getAttribute("data-feedback-animate"), null,
      "Checking the same correct answer again does not replay the celebration");
    assert.equal(await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).count(), 1, "a correct check replaces rather than duplicates the Help continuation");
    await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    assert.match(new URL(page.url()).hash, /route=revise&task=revise-apply/);
    await pilot.getByRole("link", { name: "Back: Calculate percentage change" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert.equal(await answer.inputValue(), "+4%");
    assert.match(await feedback.innerText(), /4\.0%/i, "Back restores scientific feedback");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').getAttribute("data-feedback-animate"), null, "Returning does not replay the celebration");
    assert.equal(await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).count(), 1, "restoring feedback retains a single continuation");
    await pilot.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert.equal(await answer.inputValue(), "+4%", "Try again preserves the response");
    assert(await answer.evaluate(el => el === document.activeElement));
    assert.equal((await feedback.innerText()).trim(), "");
    assert.equal(await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).count(), 1, "Try again restores the Help continuation");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    await page.reload();
    await pilot.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    assert.equal(await pilot.getByRole("button", { name: "Show answer" }).count(), 0);
    const secondAnswer = pilot.getByLabel(/Calculate the percentage change in mass/);
    await secondAnswer.fill("-5.9");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /Not quite/);
    await secondAnswer.fill("-5.8");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 1);
    await go("practical-3?route=learn&task=learn-results");
    assert.equal(await pilot.getByText(/Worked example: estimate a zero-change concentration/).count(), 0);
    assert.match(await pilot.getByLabel(/For the cylinder that loses mass/).getAttribute("id"), /osmosis-answer/);
    const writing = pilot.getByRole("textbox");
    const draft = "Water leaves the tissue because its water potential is higher.";
    assert.equal(await pilot.getByRole("button", { name: "Show answer" }).count(), 0);
    await writing.fill(draft);
    await pilot.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    assert.match(await feedback.innerText(), /site has not marked your writing/i);
    assert.match(await feedback.innerText(), /Model:/);
    await pilot.getByRole("link", { name: "Back: Predict net water movement" }).press("Enter");
    await pilot.getByRole("heading", { name: "Predict net water movement" }).waitFor();
    await page.goBack();
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert.equal(await writing.inputValue(), draft);
    assert.match(await feedback.innerText(), /site has not marked your writing/i, "Back restores self-review");
    await page.reload();
    assert.equal(await writing.inputValue(), draft);
    await go("practical-3?route=challenge&task=challenge-explain");
    const finalResponse = pilot.getByRole("textbox");
    await finalResponse.fill("At equilibrium the water potentials may be similar, but measurements vary.");
    await pilot.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    assert.match(await feedback.innerText(), /compare your response with these criteria/i);
    assert.match(await feedback.innerText(), /site has not marked your writing/i);
    assert.match(await feedback.innerText(), /identify and explain a relevant limitation/i);
    assert.doesNotMatch(await feedback.innerText(), /\b(?:correct|incorrect|completed|mastery|score)\b/i);
    const endRoute = pilot.locator(".osm-next");
    assert.match(await endRoute.innerText(), /end of this route/i);
    assert.doesNotMatch(await endRoute.innerText(), /\b(?:completed|reviewed|correct|score|mastery)\b/i, "opening criteria does not establish completion or accuracy");
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await go("practical-3?route=learn&task=learn-water");
      assert((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 3, `${width}px page overflow`);
      assert(await pilot.getByRole("heading", { name: "Predict net water movement", level: 2 }).isVisible());
      const check = pilot.getByRole("button", { name: "Check answer" });
      await check.focus();
      assert(await check.evaluate(el => el === document.activeElement));
      await pilot.getByRole("radio", { name: "Out of the tissue into the solution" }).check();
      await check.press("Enter");
      assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 1);
    }
    // An unrelated practical retains its original route and activity.
    await go("practical-10");
    await page.getByRole("heading", { name: "Follow an animal’s track" }).waitFor();
    assert.equal(await pilot.count(), 0);
    assert(await page.getByRole("button", { name: "Advance 4 intervals" }).isVisible());
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
  // Storage may be blocked in private or managed browsers. In-page teaching
  // and moving between pilot tasks must not silently discard the response.
  const blocked = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await blocked.clock.install();
    await blocked.addInitScript(() => {
      for (const name of ["localStorage", "sessionStorage"]) Object.defineProperty(window, name, { configurable: true, get() { throw new DOMException("Blocked", "SecurityError"); } });
    });
    await blocked.goto(app + "#practical-3?route=learn&task=learn-results");
    const host = blocked.locator("#osmosis-pilot");
    const text = host.getByRole("textbox");
    await text.fill("A response kept in memory.");
    await host.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    assert.match(await host.locator(".osm-storage").innerText(), /keep.*page open|could not be saved/i);
    await blocked.clock.pauseAt((await blocked.evaluate(() => Date.now())) + 1000);
    await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    await blocked.clock.fastForward(10000);
    await host.getByRole("button", { name: "Show answer", exact: true }).press("Enter");
    await host.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Predict net water movement" }).waitFor();
    await host.getByRole("link", { name: "Return to question" }).press("Enter");
    await host.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert.equal(await text.inputValue(), "A response kept in memory.");
    assert.match(await host.locator(".osm-hints").innerText(), /Help:/);
    assert.match(await host.locator(".osm-feedback").innerText(), /site has not marked your writing/i);
    await host.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert.equal(await text.inputValue(), "A response kept in memory.");
    assert.equal((await host.locator(".osm-feedback").innerText()).trim(), "");
    await blocked.clock.resume();
    await host.locator(".osm-teaching summary").press("Enter");
    assert.equal(await text.inputValue(), "A response kept in memory.");
    await host.locator('.osm-routes a').getByText("Revise", { exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    const reviseAnswer = host.getByLabel(/Calculate the percentage change in mass/);
    await reviseAnswer.fill("3.7");
    const blockedTeaching = host.locator(".osm-teaching");
    await blockedTeaching.getByText("Reteach", { exact: true }).press("Enter");
    assert.equal(await reviseAnswer.inputValue(), "3.7", "Blocked storage must not discard the draft when opening Reteach");
    await blockedTeaching.getByRole("button", { name: "Return to question", exact: true }).press("Enter");
    assert.equal(await reviseAnswer.inputValue(), "3.7", "Blocked storage preserves the response on return");
    assert(await reviseAnswer.evaluate(el => document.activeElement === el), "Returning restores focus to the response");
    assert.match(new URL(blocked.url()).hash, /route=revise&task=revise-mass/, "In-place teaching preserves question context");
    await host.locator('.osm-routes a').getByText("Learn", { exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert.equal(await text.inputValue(), "A response kept in memory.");
  } finally {
    await blocked.close();
  }
  // Storage can also fail after its initial availability probe succeeds.
  const failsLater = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await failsLater.addInitScript(() => {
      const originalSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (this === window.sessionStorage && window.blockSessionWrites) throw new DOMException("Blocked", "SecurityError");
        return originalSetItem.call(this, key, value);
      };
    });
    await failsLater.goto(app + "#practical-3?route=revise&task=revise-mass");
    const host = failsLater.locator("#osmosis-pilot");
    const input = host.getByLabel(/Calculate the percentage change in mass/);
    await input.fill("2.1");
    assert.equal(await host.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).count(), 1);
    await failsLater.evaluate(() => { window.blockSessionWrites = true; });
    await input.fill("2.3");
    assert.match(await host.locator(".osm-storage").innerText(), /could not be saved/i);
    const teaching = host.locator(".osm-teaching");
    await teaching.getByText("Reteach", { exact: true }).press("Enter");
    assert.equal(await input.inputValue(), "2.3", "A write failure must not discard the latest response");
    await teaching.getByRole("button", { name: "Return to question", exact: true }).press("Enter");
    assert.equal(await input.inputValue(), "2.3", "Return after a write failure preserves the response");
    assert(await input.evaluate(el => document.activeElement === el), "Return restores focus after a write failure");
    assert.match(new URL(failsLater.url()).hash, /route=revise&task=revise-mass/);
  } finally {
    await failsLater.close();
  }
  // Hints offer contextual glossary support without a separate toolbar or
  // answer-bearing definitions. Other activities keep the existing toolbar.
  const words = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await words.goto(app + "#practical-3?route=learn&task=learn-water");
    const host = words.locator("#osmosis-pilot");
    const panel = words.locator("dialog.vocabulary-panel[open]");
    assert.equal(await words.getByRole("button", { name: "Glossary", exact: true }).isVisible(), false);
    assert.equal(await host.locator('.osm-hints [data-vocabulary-term]').count(), 0);
    await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    const term = host.locator('.osm-hints button.context-vocabulary-term[data-vocabulary-term="sucrose"]');
    await term.press("Enter");
    assert(await panel.locator(".vocabulary-meaning").isVisible());
    assert.equal(await panel.getByRole("link", { name: "Dictionary" }).isVisible(), false);
    await words.keyboard.press("Escape");
    assert(await term.evaluate(el => el === document.activeElement), "closing a definition returns focus to its trigger");
    assert.equal(await host.locator('.osm-hints [data-vocabulary-term="water-potential"], .osm-hints [data-vocabulary-term="osmosis"]').count(), 0);
    await words.evaluate(() => { location.hash = "#practical-3?route=learn&task=learn-results"; });
    await host.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    const sucrose = host.locator('.osm-hints button.context-vocabulary-term[data-vocabulary-term="sucrose"]');
    await sucrose.press("Enter");
    assert(await panel.locator(".vocabulary-meaning").isVisible());
    await panel.getByRole("button", { name: "Close word help" }).press("Enter");
    assert(await sucrose.evaluate(el => el === document.activeElement));
    await words.evaluate(() => { location.hash = "#practical-3?route=challenge&task=challenge-interpret"; });
    await host.getByRole("heading", { name: "Estimate the matching concentration" }).waitFor();
    await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    const estimate = host.locator('.osm-hints button.context-vocabulary-term[data-vocabulary-term="estimate"]');
    await estimate.press("Enter");
    assert(await panel.locator(".vocabulary-meaning").isVisible());
    await panel.getByRole("button", { name: "Close word help" }).press("Enter");
    assert(await estimate.evaluate(el => el === document.activeElement));
    await words.goto(app + "#practical-10");
    await words.getByRole("heading", { name: "Follow an animal’s track" }).waitFor();
    assert(await words.getByRole("button", { name: "Glossary", exact: true }).isVisible());
  } finally {
    await words.close();
  }
  // Signed answers use the regular mobile keyboard and retain the numerical
  // checker’s sign and optional-percent behaviour on both Revise tasks.
  const signed = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  try {
    const host = signed.locator("#osmosis-pilot");
    const instruction = "Calculate the percentage change in mass to one decimal place. Include + for a gain in mass or − for a loss.";
    for (const [taskId, values] of [
      ["revise-mass", [["4", true], ["+4", true], ["4%", true], ["+4%", true], ["-4", false]]],
      ["revise-apply", [["5.8", false], ["+5.8", false], ["-5.8", true], ["−5.8", true], ["-5.8%", true], ["−5.8%", true]]]
    ]) {
      await signed.goto(app + `#practical-3?route=revise&task=${taskId}`);
      const input = host.getByRole("textbox");
      await input.waitFor();
      assert.equal((await host.locator('label[for="osmosis-answer"]').innerText()).trim(), instruction);
      assert.equal(await input.getAttribute("type"), "text");
      assert.equal(await input.getAttribute("inputmode"), "text", "Signed input requests a keyboard with sign keys");
      const unitId = await input.getAttribute("aria-describedby");
      assert(unitId, "The adjacent percent unit is associated with the answer field");
      const unit = host.locator(`#${unitId}`);
      assert(await unit.isVisible());
      assert.equal((await unit.innerText()).trim(), "%");
      await input.fill("");
      await input.focus();
      await signed.keyboard.type("+4");
      assert.equal(await input.inputValue(), "+4", "The field accepts an entered plus sign");
      await input.fill("");
      await signed.keyboard.type("-5.8");
      assert.equal(await input.inputValue(), "-5.8", "The field accepts an entered keyboard minus sign");
      await input.fill("");
      await signed.keyboard.insertText("−5.8");
      assert.equal(await input.inputValue(), "−5.8", "The field accepts the proper minus symbol");
      await input.fill("abc");
      await host.getByRole("button", { name: "Check answer" }).press("Enter");
      const invalid = await host.locator(".osm-feedback").innerText();
      assert.match(invalid, /include \+ for a gain.*− for a loss/i);
      assert.doesNotMatch(invalid, /4\.0|5\.8/, "Invalid input must not reveal an answer");
      for (const [value, correct] of values) {
        await input.fill(value);
        await host.getByRole("button", { name: "Check answer" }).press("Enter");
        const result = host.locator(".osm-feedback");
        assert.equal(await result.getAttribute("data-outcome"), correct ? "correct" : "retry", `${taskId}: ${value}`);
        if (correct) assert.match(await result.innerText(), taskId === "revise-mass" ? /\+4\.0%/ : /−5\.8%/, "Feedback displays the sign");
      }
    }
  } finally {
    await signed.close();
  }
  // CI retains these real browser captures for review at both viewport sizes.
  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    const output = stage => `/tmp/narajos-osmosis-${name}-${stage}.png`;
    try {
      await capture.goto(app + "#practical-3?route=learn&task=learn-water");
      const host = capture.locator("#osmosis-pilot");
      await host.getByRole("heading", { name: "Predict net water movement" }).waitFor();
      await capture.screenshot({ path: output("opening") });
      await host.locator("form legend").evaluate(el => el.scrollIntoView({ block: "start" }));
      await capture.screenshot({ path: output("question") });
      await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      const term = host.locator('.osm-hints button.context-vocabulary-term[data-vocabulary-term="sucrose"]');
      await term.press("Enter");
      await capture.locator("dialog.vocabulary-panel[open] .vocabulary-meaning").waitFor();
      await capture.screenshot({ path: output("hint-definition") });
      await capture.keyboard.press("Escape");
      await host.getByRole("radio", { name: "Out of the tissue into the solution" }).check();
      await host.getByRole("button", { name: "Check answer" }).press("Enter");
      await host.locator(".osm-feedback").evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("feedback") });
    } finally {
      await capture.close();
    }
  }
  console.log("Osmosis RP3 route, feedback, accessibility and continuity checks passed.");
}

// Run directly with: node scripts/check-osmosis-pilot.mjs
// The optional executable path supports environments with a system Chromium.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { chromium } = await import("playwright");
  const { servePublic } = await import("./browser-test-site.mjs");
  const { server, base } = await servePublic();
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
    await checkOsmosisPilot(browser, base);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
