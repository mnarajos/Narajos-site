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
    await interpolation.fill("0.3");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    const challengeFeedback = pilot.locator(".osm-feedback");
    assert.match(await challengeFeedback.innerText(), /interpolate/i);
    await challengeFeedback.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert(await pilot.getByText(/Worked example: estimate a zero-change concentration/).isVisible());
    await pilot.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Estimate the matching concentration" }).waitFor();
    assert.match(new URL(page.url()).hash, /route=challenge&task=challenge-interpret/);
    assert.equal(await interpolation.inputValue(), "0.3");
    await go("practical-3?route=challenge&task=challenge-loss");
    await pilot.getByRole("radio", { name: /−1% at 0.30/ }).check();
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await pilot.locator(".osm-feedback").innerText(), /Correct.*water loss/i);
    await pilot.getByRole("link", { name: /Continue: Estimate the matching concentration/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Estimate the matching concentration" }).waitFor();
    await pilot.getByRole("link", { name: "Back: Identify water loss" }).press("Enter");
    assert(await pilot.getByRole("radio", { name: /−1% at 0.30/ }).isChecked());
    await page.evaluate(() => sessionStorage.removeItem("narajos.osmosis-rp3.pilot.v1.revise-mass"));
    await page.reload(); // Clear the module's in-memory fallback for this fresh timing scenario.
    await go("practical-3?route=revise&task=revise-mass");
    const answer = pilot.getByLabel(/Calculate the percentage change in mass/);
    const feedback = pilot.locator(".osm-feedback");
    await answer.fill("5");
    assert.equal(await pilot.getByRole("button", { name: "Check answer" }).innerText(), "Check");
    assert.equal(await pilot.getByRole("button", { name: "Show answer" }).count(), 0);
    assert(await pilot.getByText("Revisit percentage change and water potential", { exact: true }).isVisible());
    const targetedTeaching = pilot.locator(".osm-teaching");
    await targetedTeaching.locator("summary").press("Enter");
    assert.match(await targetedTeaching.innerText(), /final mass.*initial mass/i);
    assert.match(await targetedTeaching.innerText(), /\+5\.0\s*%/);
    assert.doesNotMatch(await targetedTeaching.innerText(), /\+?4\.0\s*%/, "immediate teaching must not disclose the current answer");
    await targetedTeaching.locator("summary").press("Enter");
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
    assert.equal(await pilot.getByRole("button", { name: "Help (shows answer explanation)", exact: true }).count(), 0);
    await pilot.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert(await pilot.locator(".osm-hints p").first().isVisible());
    assert.equal(await answer.inputValue(), "5");
    assert.equal(await pilot.getByRole("button", { name: "Help (shows answer explanation)", exact: true }).count(), 0);
    assert.doesNotMatch(await pilot.innerText(), /\b\d+ seconds?\b/i);
    await page.clock.fastForward(5000);
    await pilot.getByRole("link", { name: "Learn", exact: true }).press("Enter");
    await pilot.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert(await pilot.locator(".osm-hints p").first().isVisible());
    await page.clock.fastForward(4999);
    assert.equal(await pilot.getByRole("button", { name: "Help (shows answer explanation)", exact: true }).count(), 0);
    await page.clock.fastForward(1);
    await pilot.getByRole("link", { name: "Learn", exact: true }).press("Enter");
    await pilot.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert(await pilot.locator(".osm-hints p").first().isVisible());
    assert(await pilot.getByRole("button", { name: "Help (shows answer explanation)", exact: true }).isVisible(), "available help stays available after navigating away and back");
    await pilot.getByRole("button", { name: "Help (shows answer explanation)", exact: true }).press("Enter");
    assert.match(await pilot.locator(".osm-hints").innerText(), /Help:/);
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
    assert.equal(await answer.inputValue(), "5");
    assert.match(await feedback.innerText(), /initial mass.*try again/i, "Back restores incorrect feedback");
    await feedback.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    await pilot.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    assert.match(new URL(page.url()).hash, /route=revise&task=revise-mass/);
    assert.equal(await answer.inputValue(), "5", "feedback reteaching must retain the attempted response");
    // Revisit teaching and return without discarding the attempted response.
    await pilot.getByText("Revisit percentage change and water potential", { exact: true }).press("Enter");
    assert(await pilot.getByText(/Water moves by osmosis/).isVisible());
    assert.equal(await answer.inputValue(), "5");
    await pilot.getByText("Revisit percentage change and water potential", { exact: true }).press("Enter");
    assert.equal(await answer.inputValue(), "5");
    await answer.fill("4");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /Correct.*4\.0%/i);
    await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).press("Enter");
    assert.match(new URL(page.url()).hash, /route=revise&task=revise-apply/);
    await pilot.getByRole("link", { name: "Back: Calculate percentage change" }).press("Enter");
    assert.equal(await answer.inputValue(), "4");
    assert.match(await feedback.innerText(), /Correct.*4\.0%/i, "Back restores correct feedback");
    await pilot.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert.equal(await answer.inputValue(), "4", "Try again preserves the response");
    assert(await answer.evaluate(el => el === document.activeElement));
    assert.equal((await feedback.innerText()).trim(), "");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).press("Enter");
    await page.reload();
    await pilot.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    assert.equal(await pilot.getByRole("button", { name: "Show answer" }).count(), 0);
    const secondAnswer = pilot.getByLabel(/Calculate the percentage change in mass/);
    await secondAnswer.fill("-5.9");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /Not quite/);
    await secondAnswer.fill("-5.8");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /Correct/);
    await go("practical-3?route=learn&task=learn-results");
    assert.equal(await pilot.getByText(/Worked example: estimate a zero-change concentration/).count(), 0);
    const writing = pilot.getByRole("textbox");
    const draft = "Water leaves the tissue because its water potential is higher.";
    assert.equal(await pilot.getByRole("button", { name: "Show answer" }).count(), 0);
    await writing.fill(draft);
    await pilot.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    assert.match(await feedback.innerText(), /site has not marked your writing/i);
    assert.match(await feedback.innerText(), /Model:/);
    await pilot.getByRole("link", { name: "Back: Predict net water movement" }).press("Enter");
    await page.goBack();
    await pilot.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert.equal(await writing.inputValue(), draft);
    assert.match(await feedback.innerText(), /site has not marked your writing/i, "Back restores self-review");
    await page.reload();
    assert.equal(await writing.inputValue(), draft);
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await go("practical-3?route=learn&task=learn-water");
      assert((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 3, `${width}px page overflow`);
      const check = pilot.getByRole("button", { name: "Check answer" });
      await check.focus();
      assert(await check.evaluate(el => el === document.activeElement));
      await pilot.getByRole("radio", { name: "Out of the tissue into the solution" }).check();
      await check.press("Enter");
      assert.match(await feedback.innerText(), /Correct/);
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
    await host.getByRole("button", { name: "Help (shows answer explanation)", exact: true }).press("Enter");
    await host.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await host.getByRole("link", { name: "Return to question" }).press("Enter");
    await host.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert.equal(await text.inputValue(), "A response kept in memory.");
    assert.match(await host.locator(".osm-hints").innerText(), /Help:/);
    assert.match(await host.locator(".osm-feedback").innerText(), /site has not marked your writing/i);
    await host.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert.equal(await text.inputValue(), "A response kept in memory.");
    assert.equal((await host.locator(".osm-feedback").innerText()).trim(), "");
    await blocked.clock.resume();
    await host.getByText("Revisit water potential", { exact: true }).press("Enter");
    assert.equal(await text.inputValue(), "A response kept in memory.");
    await host.locator('.osm-routes a').getByText("Revise", { exact: true }).press("Enter");
    await host.locator('.osm-routes a').getByText("Learn", { exact: true }).press("Enter");
    await blocked.evaluate(() => { location.hash = "#practical-3?route=learn&task=learn-results"; });
    await host.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    assert.equal(await text.inputValue(), "A response kept in memory.");
  } finally {
    await blocked.close();
  }
  // Incidental terms are available before focusing the form. Answer-bearing
  // terms remain protected until Help and are re-protected on another task.
  const words = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await words.clock.install();
    await words.goto(app + "#practical-3?route=learn&task=learn-water");
    const panel = words.locator("dialog.vocabulary-panel[open]");
    const open = words.getByRole("button", { name: "Word help", exact: true });
    const search = panel.getByRole("searchbox", { name: "Find a biology term" });
    const close = panel.getByRole("button", { name: "Close word help" });
    await open.press("Enter");
    await search.fill("sucrose");
    await panel.getByRole("button", { name: "Sucrose", exact: true }).press("Enter");
    assert(await panel.locator(".vocabulary-meaning").isVisible(), "incidental definition opens before the question is focused");
    await panel.getByRole("button", { name: "Look up another word" }).press("Enter");
    await search.fill("water potential");
    assert.equal(await panel.getByRole("button", { name: "Water potential", exact: true }).count(), 0, "target knowledge is unavailable before Help");
    await close.press("Enter");
    await words.clock.pauseAt((await words.evaluate(() => Date.now())) + 1000);
    await words.locator("#osmosis-pilot").getByRole("button", { name: "Hint", exact: true }).press("Enter");
    await words.clock.fastForward(10000);
    await words.locator("#osmosis-pilot").getByRole("button", { name: "Help (shows answer explanation)", exact: true }).press("Enter");
    assert.equal(await words.evaluate(() => JSON.parse(sessionStorage.getItem("narajos.osmosis-rp3.pilot.v1.learn-water") || "{}").helpViewed), true);
    await open.press("Enter");
    await search.fill("water potential");
    await panel.getByRole("button", { name: "Water potential", exact: true }).press("Enter");
    assert(await panel.locator(".vocabulary-meaning").isVisible());
    await close.press("Enter");
    await words.clock.resume();
    await words.evaluate(() => { location.hash = "#practical-3?route=challenge&task=challenge-explain"; });
    await words.locator("#osmosis-pilot").getByRole("heading", { name: "Interpret and evaluate" }).waitFor();
    await open.press("Enter");
    await search.fill("water potential");
    assert.equal(await panel.getByRole("button", { name: "Water potential", exact: true }).count(), 0, "the target definition is protected again on the new task");
    await close.press("Enter");
    await words.evaluate(() => { location.hash = "#practical-3?route=revise&task=revise-mass"; });
    await words.locator("#osmosis-pilot").getByRole("heading", { name: "Calculate percentage change" }).waitFor();
    await open.press("Enter");
    await search.fill("water potential");
    await panel.getByRole("button", { name: "Water potential", exact: true }).press("Enter");
    assert(await panel.locator(".vocabulary-meaning").isVisible(), "the term is incidental to this calculation");
    await close.press("Enter");
    await words.evaluate(() => sessionStorage.removeItem("narajos.osmosis-rp3.pilot.v1.learn-water"));
    await words.goto(app + "#practical-3?route=learn&task=learn-water");
    await words.evaluate(() => {
      const form = document.createElement("form");
      form.innerHTML = '<label>Another task <input></label>';
      document.querySelector("main").append(form);
      window.ALevelVocabulary.setAssessment(form, { incidental: ["solute"], targets: [] });
    });
    await open.press("Enter");
    await search.fill("sucrose");
    assert.equal(await panel.getByRole("button", { name: "Sucrose", exact: true }).count(), 0, "multiple active tasks must not apply an arbitrary single-task allowlist");
  } finally {
    await words.close();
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
