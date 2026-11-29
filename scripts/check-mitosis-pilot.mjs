import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// Browser-level continuity and accessibility checks for the RP2 pilot.
// Real viewport captures are retained in the existing browser-smoke artifact.
export async function checkMitosisPilot(browser, base) {
  const app = base + "/alevel/";
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const pilot = page.locator("#mitosis-pilot");
  const go = hash => page.goto(`${app}#${hash}`);
  try {
    await page.clock.install();
    await go("practical-2");
    await pilot.getByRole("heading", { name: "Prepare cells to observe" }).waitFor();
    const practical = page.locator(".rp-full-practical");
    const wordHelp = page.getByRole("button", { name: "Word help", exact: true });
    assert.equal(await wordHelp.isVisible(), false, "the pilot uses contextual Hint vocabulary");
    await practical.locator(":scope > summary").press("Enter");
    assert(await wordHelp.isVisible(), "the full practical retains its existing glossary");
    await wordHelp.press("Enter");
    await page.locator("dialog.vocabulary-panel[open]").waitFor();
    await page.keyboard.press("Escape");
    assert(await wordHelp.evaluate(el => el === document.activeElement), "closing the practical glossary restores keyboard focus");
    const oldAnswer = page.locator("#rp-activity").getByLabel(/mitotic index for Field B as a decimal/i);
    await oldAnswer.fill("0.27");
    await pilot.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate a mitotic index" }).waitFor();
    assert.equal(await oldAnswer.inputValue(), "0.27", "route navigation must preserve the existing practical draft");
    for (const [route, task, title] of [["learn", "learn-squash", "Prepare cells to observe"], ["revise", "revise-index", "Calculate a mitotic index"], ["challenge", "challenge-sample", "Choose fields fairly"]]) {
      await go(`practical-2?route=${route}&task=${task}`);
      await pilot.getByRole("heading", { name: title }).waitFor();
      assert.match(new URL(page.url()).hash, new RegExp(`route=${route}&task=${task}`));
      assert.equal((await pilot.locator('.osm-routes [aria-current="page"]').innerText()).toLowerCase(), route);
      assert(await pilot.getByRole("button", { name: "Hint", exact: true }).isEnabled());
    }
    await go("practical-2?route=revise&task=revise-index");
    const answer = pilot.getByLabel(/Calculate the mitotic index/);
    const feedback = pilot.locator(".osm-feedback");
    for (const invalid of ["abc", "15%", "0.15%"]) {
      await answer.fill(invalid);
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      const message = await feedback.innerText();
      assert.equal(message, "Enter the mitotic index as a decimal proportion, without a % sign.");
      assert.doesNotMatch(message, /0\.15|15%/, "invalid input must not reveal the answer");
    }
    await answer.fill("0.12");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /not quite/i);
    await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Count cells in a field" }).waitFor();
    await pilot.getByRole("link", { name: "Back: Prepare cells to observe" }).press("Enter");
    await pilot.getByRole("heading", { name: "Prepare cells to observe" }).waitFor();
    assert.match(await pilot.getByRole("link", { name: "Return to question" }).getAttribute("href"), /route=revise&task=revise-index/);
    await pilot.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate a mitotic index" }).waitFor();
    assert.equal(await answer.inputValue(), "0.12");
    assert.match(await feedback.innerText(), /not quite/i, "reteaching restores the attempted answer and feedback");
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
    await pilot.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert(await pilot.locator(".osm-hints p").first().isVisible());
    assert.equal(await pilot.getByRole("button", { name: "Help (shows answer explanation)" }).count(), 0);
    await page.clock.fastForward(10000);
    await pilot.getByRole("button", { name: "Help (shows answer explanation)" }).press("Enter");
    assert.match(await pilot.locator(".osm-hints").innerText(), /12\s*÷\s*80\s*=\s*0\.15/);
    assert.equal(await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).count(), 1);
    await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    await pilot.getByRole("link", { name: "Back: Calculate a mitotic index" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate a mitotic index" }).waitFor();
    assert.equal(await answer.inputValue(), "0.12");
    assert.match(await feedback.innerText(), /not quite/i, "viewing Help does not make a wrong answer correct");
    await page.clock.resume();
    await answer.fill("0.15");
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /0\.15/i);
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 1, "A correct answer gets shared praise");
    assert.equal(await feedback.getByText(/Reteach|another explanation/i).count(), 0, "Success feedback does not duplicate Reteach");
    assert.equal(await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).count(), 1, "Quiet Reteach remains accessible");
    assert.match(await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).getAttribute("class") || "", /osm-primary/);
    await pilot.getByRole("link", { name: /Continue: Apply the calculation again/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    await pilot.getByRole("link", { name: "Back: Calculate a mitotic index" }).press("Enter");
    await pilot.getByRole("heading", { name: "Calculate a mitotic index" }).waitFor();
    assert.equal(await answer.inputValue(), "0.15");
    assert.match(await feedback.innerText(), /0\.15/i, "Back restores scientific feedback");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').getAttribute("data-feedback-animate"), null, "Back does not replay praise");
    await pilot.getByRole("button", { name: "Try again", exact: true }).press("Enter");
    assert.equal(await answer.inputValue(), "0.15");
    assert.equal((await feedback.innerText()).trim(), "");
    await go("practical-2?route=challenge&task=challenge-sample");
    await pilot.getByRole("radio", { name: /Choose field positions across the meristem/ }).check();
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await feedback.innerText(), /reduces selection bias/i);
    await pilot.getByRole("link", { name: /Continue: Interpret and evaluate/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Interpret and evaluate an estimate" }).waitFor();
    await pilot.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    assert.doesNotMatch(await feedback.innerText(), /completed|reviewed|correct/i);
    const written = "A is 0.20, B is 0.15; the sampling methods differ.";
    await pilot.getByRole("textbox").fill(written);
    await pilot.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    assert.match(await feedback.innerText(), /site has not marked your writing/i);
    assert.doesNotMatch(await feedback.innerText(), /review complete|you have completed/i);
    await pilot.getByRole("link", { name: "Back: Choose fields fairly" }).press("Enter");
    await pilot.getByRole("heading", { name: "Choose fields fairly" }).waitFor();
    await pilot.getByRole("link", { name: /Continue: Interpret and evaluate/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Interpret and evaluate an estimate" }).waitFor();
    assert.equal(await pilot.getByRole("textbox").inputValue(), written);
    assert.match(await feedback.innerText(), /site has not marked your writing/i, "Back restores self-review feedback");
    assert.equal(errors.length, 0, errors.join("\n"));
  } finally { await page.close(); }

  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow-phone", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    const host = capture.locator("#mitosis-pilot");
    const output = state => `/tmp/narajos-rp2-${name}-${state}.png`;
    try {
      await capture.goto(`${app}#practical-2?route=learn&task=learn-squash`);
      await host.getByRole("heading", { name: "Prepare cells to observe" }).waitFor();
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} opening overflows`);
      await capture.screenshot({ path: output("opening") });
      await host.locator("form legend").evaluate(el => el.scrollIntoView({ block: "start" }));
      await capture.screenshot({ path: output("question") });
      await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      const term = host.locator('.osm-hints button.context-vocabulary-term[data-vocabulary-term="meristem"]');
      await term.press("Enter");
      const panel = capture.locator("dialog.vocabulary-panel[open]");
      await panel.locator(".vocabulary-meaning").waitFor();
      if (name === "desktop") {
        await capture.evaluate(() => window.scrollTo(0, 0));
        const explanation = await host.locator(".osm-explanation").boundingBox();
        const prose = await host.locator(".osm-explanation > div").first().boundingBox();
        const glossary = await panel.boundingBox();
        assert(explanation && prose && glossary, "desktop glossary and explanation must be visible");
        assert(prose.width >= 560, `desktop glossary leaves a narrow prose column (${Math.round(prose.width)}px)`);
        assert(prose.x + prose.width <= glossary.x + 1 || glossary.x + glossary.width <= prose.x + 1, "glossary must not overlap the explanation");
      }
      await capture.screenshot({ path: output("hint-glossary") });
      await capture.keyboard.press("Escape");
      await host.getByRole("radio", { name: /To spread cells into a thinner layer/ }).check();
      await host.getByRole("button", { name: "Check answer" }).press("Enter");
      await host.locator(".osm-feedback").evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("feedback") });
    } finally { await capture.close(); }
  }
  console.log("Mitosis RP2 routes, help, feedback, continuity and viewport checks passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { chromium } = await import("playwright");
  const { servePublic } = await import("./browser-test-site.mjs");
  const { server, base } = await servePublic();
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
    await checkMitosisPilot(browser, base);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
