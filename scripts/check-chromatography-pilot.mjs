import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// These checks use new isolated browser pages. They never touch a learner's data.
export async function checkChromatographyPilot(browser, base) {
  const app = base + "/alevel/";
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const pilot = page.locator("#chromatography-pilot");
  const go = hash => page.goto(`${app}#${hash}`);
  try {
    // Create real simulation progress in this isolated browser, then show that
    // navigation within the pilot neither erases nor rewrites its saved state.
    await page.goto(app + "chromatography/");
    await page.getByText("More simulation questions and saved work", { exact: true }).click();
    await page.locator('[data-act="adv"]').click();
    await page.locator('input[name="l2o"][value="1"]').check();
    await page.locator('input[name="l2r"][value="1"]').check();
    await page.locator('[data-act="lock"]').click();
    await page.locator('input[name="cspeed"][value="fast"]').check({ force: true });
    await page.locator("#cstart").click();
    await page.waitForFunction(() => parseFloat(document.querySelector("#cfront").textContent) >= 88, null, { timeout: 15000 });
    await page.locator("#cremove").click();
    await page.waitForFunction(() => document.querySelector("#cstate").textContent === "Removed", null, { timeout: 6000 });
    await page.locator("#cmark").click();
    await page.locator("#cdraw").click();
    await page.waitForFunction(() => document.querySelector("#cstate").textContent === "Finished");
    await page.waitForFunction(() => JSON.parse(localStorage.getItem("kst-rp7-v2") || "null")?.cRuns?.length > 0);
    await page.locator("#cstart").click();
    await page.waitForFunction(() => document.querySelector("#cstate").textContent === "Running");
    await page.locator("#cpause").click();
    await page.waitForFunction(() => JSON.parse(localStorage.getItem("kst-rp7-v2") || "null")?.cr?.status === "paused");
    await page.clock.install();
    await go("practical-7");
    await pilot.getByRole("heading", { name: "Set up the chromatogram" }).waitFor();
    // Capture after pagehide so the simulation's own final save is included.
    const simulationBefore = await page.evaluate(() => localStorage.getItem("kst-rp7-v2"));
    assert(JSON.parse(simulationBefore).state.adv.l1, "the previously completed simulation step must be retained");
    assert(JSON.parse(simulationBefore).cRuns.length > 0, "the completed simulation run must be retained");
    assert.equal(JSON.parse(simulationBefore).cr.status, "paused", "the interrupted simulation run must remain paused");
    const simulationLink = page.getByRole("link", { name: "Open simulation", exact: true }).first();
    assert(await simulationLink.isVisible(), "full simulation link must be visible outside the practical disclosure");
    assert.equal(await simulationLink.getAttribute("href"), "/alevel/chromatography/");
    assert.equal(await simulationLink.getAttribute("target"), "_blank");
    assert.match(await page.locator("#" + await simulationLink.getAttribute("aria-describedby")).innerText(), /opens in a new tab/i);
    const practical = page.locator(".rp-full-practical");
    await practical.locator(":scope > summary").press("Enter");
    const oldAnswer = page.locator("#rp-activity").getByLabel(/highest clearly separated spot in the basswood lane/i);
    await oldAnswer.fill("0.72");
    const ruler = page.locator("#rp-activity input[type=range]");
    await ruler.fill("430");
    await pilot.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate an Rf value" }).waitFor();
    assert.equal(await oldAnswer.inputValue(), "0.72", "the original photo practical draft must survive route changes");
    assert.equal(await ruler.inputValue(), "430", "the photo ruler must not be remounted during route changes");
    assert.equal(await page.evaluate(() => localStorage.getItem("kst-rp7-v2")), simulationBefore, "pilot navigation must not mutate saved simulation work");
    for (const [route, task, title] of [["learn", "learn-setup", "Set up the chromatogram"], ["revise", "revise-rf", "Calculate an Rf value"], ["challenge", "challenge-compare", "Compare pigment movement"]]) {
      await go(`practical-7?route=${route}&task=${task}`);
      await pilot.getByRole("heading", { name: title }).waitFor();
      assert.match(new URL(page.url()).hash, new RegExp(`route=${route}&task=${task}`));
      assert.equal((await pilot.locator('.osm-routes [aria-current="page"]').innerText()).toLowerCase(), route);
      assert(await pilot.getByRole("button", { name: "Hint", exact: true }).isEnabled());
      assert(await page.getByRole("link", { name: "Open simulation", exact: true }).first().isVisible());
    }
    await go("practical-7?route=revise&task=revise-rf");
    const answer = pilot.locator('input[type="text"]');
    const feedback = pilot.locator(".osm-feedback");
    for (const invalid of ["abc", "60%", "0.6%"]) {
      await answer.fill(invalid);
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      const message = await feedback.innerText();
      assert.match(message, /number|decimal|proportion/i);
      assert.doesNotMatch(message, /0\.6|60%/, "invalid input must not reveal the answer");
    }
    await answer.fill("0.5");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /not quite/i);
    await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Measure pigment movement" }).waitFor();
    await pilot.getByRole("link", { name: "Back: Set up the chromatogram" }).press("Enter");
    await pilot.getByRole("heading", { name: "Set up the chromatogram" }).waitFor();
    assert.match(await pilot.getByRole("link", { name: "Return to question" }).getAttribute("href"), /route=revise&task=revise-rf/);
    await pilot.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate an Rf value" }).waitFor();
    assert.equal(await answer.inputValue(), "0.5");
    assert.match(await feedback.innerText(), /not quite/i);
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
    await pilot.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert(await pilot.locator(".osm-hints p").first().isVisible());
    assert.equal(await pilot.getByRole("button", { name: "Show answer", exact: true }).count(), 0);
    await page.clock.fastForward(10000);
    /* The jump lands exactly on the 10-second wait. On a slow runner it can fall a few milliseconds short, so step the
       clock on until the button has appeared before pressing it. */
    for (let k = 0; k < 20 && !(await pilot.getByRole("button", { name: "Show answer", exact: true }).count()); k++) await page.clock.runFor(250);
    await pilot.getByRole("button", { name: "Show answer", exact: true }).press("Enter");
    assert.equal(await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).count(), 1);
    await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    await pilot.getByRole("link", { name: "Back: Calculate an Rf value" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate an Rf value" }).waitFor();
    assert.equal(await answer.inputValue(), "0.5");
    assert.match(await feedback.innerText(), /not quite/i, "Help must not mark a wrong answer correct");
    await page.clock.resume();
    await answer.fill("0.6");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 1, "A correct answer gets shared praise");
    assert.match(await feedback.innerText(), /36\s*(?:÷\s*)?60\s*=\s*0\.60/i, "Feedback explains the Rf calculation");
    assert.equal(await feedback.getByText(/Reteach|another explanation/i).count(), 0, "Success feedback does not duplicate Reteach");
    assert.equal(await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).count(), 1, "Quiet Reteach remains accessible");
    assert.match(await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).getAttribute("class") || "", /osm-primary/);
    await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    await pilot.getByRole("link", { name: "Back: Calculate an Rf value" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate an Rf value" }).waitFor();
    assert.equal(await answer.inputValue(), "0.6");
    assert.match(await feedback.innerText(), /36\s*(?:÷\s*)?60\s*=\s*0\.60/i, "Back restores scientific feedback");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').getAttribute("data-feedback-animate"), null, "Back does not replay praise");
    await pilot.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert.equal(await answer.inputValue(), "0.6");
    assert.equal((await feedback.innerText()).trim(), "");
    await go("practical-7?route=challenge&task=challenge-compare");
    await pilot.getByRole("radio", { name: /spot 56 mm from the origin/i }).check();
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /not quite/i);
    await feedback.getByRole("link", { name: "Reteach" }).press("Enter");
    await pilot.getByRole("heading", { name: "Measure pigment movement" }).waitFor();
    assert.match(await pilot.innerText(), /Rf alone does not distinguish the separate effects/i, "reteaching must explain the comparison");
    await pilot.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Compare pigment movement" }).waitFor();
    assert(await pilot.getByRole("radio", { name: /spot 56 mm from the origin/i }).isChecked());
    assert.match(await feedback.innerText(), /not quite/i, "Challenge reteaching must restore the original response and feedback");
    await go("practical-7?route=challenge&task=challenge-evaluate");
    const written = "Similar Rf values can support, but cannot prove, a match.";
    await pilot.getByRole("textbox").fill(written);
    await pilot.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    assert.match(await feedback.innerText(), /site has not marked your writing/i);
    assert.doesNotMatch(await feedback.innerText(), /review complete|you have completed/i);
    await pilot.getByRole("link", { name: "Back: Compare pigment movement" }).press("Enter");
    await pilot.getByRole("heading", { name: "Compare pigment movement" }).waitFor();
    await go("practical-7?route=challenge&task=challenge-evaluate");
    await pilot.getByRole("heading", { name: "Evaluate pigment evidence" }).waitFor();
    assert.equal(await pilot.getByRole("textbox").inputValue(), written);
    assert.match(await feedback.innerText(), /site has not marked your writing/i);
    assert.equal(await page.evaluate(() => localStorage.getItem("kst-rp7-v2")), simulationBefore);
    const [simulationPage] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByRole("link", { name: "Open simulation", exact: true }).first().press("Enter")
    ]);
    await simulationPage.waitForURL("**/alevel/chromatography/");
    await simulationPage.getByText("More simulation questions and saved work", { exact: true }).click();
    await simulationPage.locator("#tasks").waitFor();
    const simulationAfter = await simulationPage.evaluate(() => JSON.parse(localStorage.getItem("kst-rp7-v2")));
    assert.deepEqual(simulationAfter.state.adv, JSON.parse(simulationBefore).state.adv, "simulation progress must remain available after returning from the pilot");
    assert.deepEqual(simulationAfter.cRuns, JSON.parse(simulationBefore).cRuns, "saved simulation runs must remain available");
    assert.equal(simulationAfter.cr.status, "paused", "returning to the simulation must restore the interrupted run paused");
    assert.equal(await simulationPage.locator("#cstate").innerText(), "Paused");
    assert.equal(await pilot.getByRole("textbox").inputValue(), written, "the original pilot response remains available");
    await simulationPage.close();
    assert.equal(errors.length, 0, errors.join("\n"));
  } finally { await page.close(); }

  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow-phone", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    const host = capture.locator("#chromatography-pilot");
    const output = state => `/tmp/narajos-rp7-${name}-${state}.png`;
    try {
      await capture.goto(`${app}#practical-7?route=learn&task=learn-setup`);
      await host.getByRole("heading", { name: "Set up the chromatogram" }).waitFor();
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} opening overflows`);
      await capture.screenshot({ path: output("opening") });
      await host.locator("form legend").evaluate(el => el.scrollIntoView({ block: "start" }));
      await capture.screenshot({ path: output("question") });
      await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      const term = host.locator('.osm-hints button.context-vocabulary-term[data-vocabulary-term="solvent"]');
      await term.press("Enter");
      const panel = capture.locator("dialog.vocabulary-panel[open]");
      await panel.locator(".vocabulary-meaning").waitFor();
      if (name === "desktop") {
        await capture.evaluate(() => window.scrollTo(0, 0));
        const prose = await host.locator(".osm-explanation > div").first().boundingBox();
        const glossary = await panel.boundingBox();
        assert(prose && glossary, "desktop glossary and explanation must be visible");
        assert(prose.width >= 560, `desktop glossary leaves a narrow prose column (${Math.round(prose.width)}px)`);
        assert(prose.x + prose.width <= glossary.x + 1 || glossary.x + glossary.width <= prose.x + 1, "glossary must not overlap the explanation");
      }
      await capture.screenshot({ path: output("hint-glossary") });
      await capture.keyboard.press("Escape");
      await host.locator('input[type="radio"][value="above"]').check();
      await host.getByRole("button", { name: "Check answer" }).press("Enter");
      await host.locator(".osm-feedback").evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("feedback") });
    } finally { await capture.close(); }
  }
  console.log("RP7 learning routes, help, feedback, practical and simulation continuity, and viewport checks passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { chromium } = await import("playwright");
  const { servePublic } = await import("./browser-test-site.mjs");
  const { server, base } = await servePublic();
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
    await checkChromatographyPilot(browser, base);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
