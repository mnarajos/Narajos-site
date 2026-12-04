import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
const executablePath = chromium.executablePath();
const browser = await chromium.launch(!existsSync(executablePath) && existsSync("/usr/bin/chromium") ? { executablePath: "/usr/bin/chromium" } : {});
const failures = [];
async function audit(page, label, selector = "main") {
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async (scope) => (await window.axe.run(scope, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] }
  })).violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]), selector);
  assert.deepEqual(violations, [], `${label}: accessibility violations`);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${label}: page overflow`);
}

try {
  for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 780 }]) {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    page.on("pageerror", error => failures.push(error.message));
    const go = (concept, hash) => page.goto(`${base}/alevel/#nutrient-${concept}?${hash}`);
    const pilot = page.locator("#nutrient-cycles-pilot");
    try {
      await page.clock.install();
      await go("nitrogen", "route=learn&task=learn-decomposition");
      await pilot.getByRole("heading", { name: "From dead material to ammonium" }).waitFor();
      assert(await pilot.getByRole("img", { name: /ammonification releases ammonium/i }).isVisible(), "existing decomposition figure is used");
      assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(), "Learn");
      assert.equal(await pilot.getByRole("link", { name: "Revise", exact: true }).getAttribute("href"), "#lesson-a5-nitrogen");
      assert.equal(await pilot.getByRole("link", { name: "Independent Practice", exact: true }).getAttribute("href"), "/alevel/independent-practice/nutrient-cycles/");
      await pilot.getByRole("radio", { name: /hydrolysed more slowly inside/ }).check();
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /not quite/i);
      assert.equal(await pilot.getByText("Reteach", { exact: true }).count(), 1, "wrong answer has one Reteach control");
      await pilot.getByRole("button", { name: "Try again" }).press("Enter");
      assert(await pilot.getByRole("radio", { name: /hydrolysed more slowly inside/ }).isChecked(), "retry keeps the response");
      await pilot.getByRole("radio", { name: /Less protein is hydrolysed/ }).check();
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /hydrolysed outside/i);
      await pilot.getByRole("link", { name: /Continue: Compare nitrogen pathways/ }).press("Enter");
      await pilot.getByRole("heading", { name: "Compare nitrogen pathways" }).waitFor();
      await pilot.getByRole("link", { name: /Back: From dead material to ammonium/ }).press("Enter");
      await pilot.getByRole("heading", { name: "From dead material to ammonium" }).waitFor();
      assert(await pilot.getByRole("radio", { name: /Less protein is hydrolysed/ }).isChecked());
      assert.equal(await pilot.locator(".osm-feedback").getAttribute("data-outcome"), "correct", "Back restores checked feedback");
      await audit(page, `Learn ${viewport.width}`, "#nutrient-cycles-pilot");

      await go("fertil", "route=learn&task=learn-fertiliser");
      await pilot.getByRole("heading", { name: "Replace nutrients after harvest" }).waitFor();
      assert(await pilot.getByRole("img", { name: /two schematic pathways are compared/i }).isVisible(), "existing fertiliser figure is used");
      await pilot.getByRole("radio", { name: /Avoid applying it just before heavy rain/ }).check();
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      await pilot.getByRole("link", { name: /Continue: From fertiliser to water quality/ }).press("Enter");
      await pilot.getByRole("heading", { name: "From fertiliser to water quality" }).waitFor();
      assert.match(await pilot.innerText(), /an algal bloom may shade submerged plants/i);
      await pilot.getByLabel(/After a bloom, oxygen in a lake falls/).fill("Aerobic decomposers respire and use oxygen, but a single reading does not show change over time.");
      await pilot.getByRole("button", { name: "Review answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /site has not marked your writing/i);

      await go("nitrogen", "route=challenge&task=challenge-tracer");
      await pilot.getByRole("heading", { name: "Compare labelled nitrogen" }).waitFor();
      assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(), "Challenge");
      assert.match(await pilot.innerText(), /simulated/i);
      const answer = pilot.getByLabel(/difference between the two percentages/);
      await answer.fill("8");
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /not quite/i);
      await answer.fill("16%");
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /without a % sign/i);
      await answer.fill("16");
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /16 percentage points/i);
      await pilot.getByRole("link", { name: /Continue: Interpret the tracer evidence/ }).press("Enter");
      await pilot.getByRole("heading", { name: "Interpret the tracer evidence" }).waitFor();
      const response = pilot.getByLabel(/Suggest why less labelled nitrogen/);
      await response.fill("Less oxygen may restrict the nitrifying microorganisms; other transfers can affect the measured end point.");
      await pilot.getByRole("button", { name: "Review answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /site has not marked your writing/i);
      await pilot.getByRole("link", { name: "Learn", exact: true }).press("Enter");
      await pilot.getByRole("heading", { name: "Compare nitrogen pathways" }).waitFor();
      await pilot.getByRole("link", { name: "Return to Interpret the tracer evidence" }).press("Enter");
      await pilot.getByRole("heading", { name: "Interpret the tracer evidence" }).waitFor();
      assert.match(await pilot.getByLabel(/Suggest why less labelled nitrogen/).inputValue(), /other transfers/);
      assert.equal(await pilot.locator(".osm-feedback").getAttribute("data-outcome"), "review", "switching routes restores self-review");
      await pilot.getByText("Reteach", { exact: true }).first().press("Enter");
      assert.match(await pilot.locator(".osm-teaching").innerText(), /nitrifying bacteria/i);
      await audit(page, `Challenge ${viewport.width}`, "#nutrient-cycles-pilot");

      await go("phosphorus", "route=challenge&task=challenge-fungi");
      await pilot.getByRole("heading", { name: "Evaluate a phosphate pathway" }).waitFor();
      assert.equal(await pilot.getByRole("link", { name: "Revise", exact: true }).getAttribute("href"), "#lesson-a5-phosphorus");
      assert.match(await pilot.innerText(), /1\.2.*2\.0/s);
      await go("fertil", "route=challenge&task=challenge-water");
      await pilot.getByRole("heading", { name: "Evaluate a water-quality claim" }).waitFor();
      assert.equal(await pilot.getByRole("link", { name: "Revise", exact: true }).getAttribute("href"), "#lesson-a5-fertil");
      await pilot.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      assert.equal(await pilot.getByRole("button", { name: /Help \(shows answer explanation\)/ }).count(), 0);
      await page.clock.fastForward(10001);
      await pilot.getByRole("button", { name: /Help \(shows answer explanation\)/ }).waitFor();
      await pilot.getByRole("button", { name: /Help \(shows answer explanation\)/ }).press("Enter");
      assert.match(await pilot.locator(".osm-hints").innerText(), /2\.2 mg L⁻¹ higher/i);
      assert.equal(await pilot.locator('.osm-feedback[data-outcome="correct"]').count(), 0, "opening Help does not mark an answer");
      assert.equal(await pilot.getByText("Reteach", { exact: true }).count(), 1, "Help leaves one Reteach control");
      await page.clock.resume();

      // Each topic keeps its own Learn, Revise and Challenge; check both entry
      // directions from an answered original question, across pilot task changes.
      for (const [concept, title, initialLearn, initialChallenge, answerText] of [
        ["nitrogen", "The nitrogen cycle", "From dead material to ammonium", "Compare labelled nitrogen", "Proteins"],
        ["phosphorus", "The phosphorus cycle and mycorrhizae", "Follow phosphate through organisms", "Predict a phosphate transfer", "Roots"],
        ["fertil", "Fertilisers, leaching, and eutrophication", "Replace nutrients after harvest", "Predict an oxygen change", "To provide mineral ions for crop growth"]
      ]) {
        await page.goto(`${base}/alevel/#topic-a5`);
        const card = page.locator(".concept").filter({ has: page.locator(`h3 a[href="#nutrient-${concept}?route=learn"]`) });
        assert.equal(await card.count(), 1, `${concept}: topic card`);
        assert.equal(await card.getByRole("link", { name: /^Challenge/ }).getAttribute("href"), `#nutrient-${concept}?route=challenge`);
        assert.equal(await card.getByRole("link", { name: /^Independent Practice/ }).getAttribute("href"), "/alevel/independent-practice/nutrient-cycles/");
        await card.getByRole("link", { name: /^Learn/ }).press("Enter");
        await pilot.getByRole("heading", { name: initialLearn }).waitFor();
        assert.equal(await page.locator("main h1").first().innerText(), title);
        await pilot.locator(".osm-routes").getByRole("link", { name: "Challenge", exact: true }).press("Enter");
        await pilot.getByRole("heading", { name: initialChallenge }).waitFor();
        assert.match(new URL(page.url()).hash, new RegExp(`^#nutrient-${concept}\\?`));

        await page.goto(`${base}/alevel/#lesson-a5-${concept}`);
        // Checked options gain a visible “Your answer” marker in their label.
        const originalAnswer = page.locator("#qf").getByRole("radio", { name: new RegExp(`^${answerText}`) });
        await originalAnswer.check();
        await page.locator("#qf").getByRole("button", { name: "Check", exact: true }).press("Enter");
        await page.locator("#fb").waitFor({ state: "visible" });
        const feedback = await page.locator("#fb").innerText();
        await page.locator(".learning-routes").getByRole("link", { name: "Learn", exact: true }).press("Enter");
        await pilot.getByRole("heading", { name: initialLearn }).waitFor();
        await pilot.locator(".osm-routes").getByRole("link", { name: "Challenge", exact: true }).press("Enter");
        await pilot.getByRole("heading", { name: initialChallenge }).waitFor();
        await page.getByRole("link", { name: "Return to your question", exact: true }).press("Enter");
        assert(await originalAnswer.isChecked(), `${concept}: checked selection returns`);
        assert.equal(await page.locator("#fb").innerText(), feedback, `${concept}: checked feedback returns`);
        await page.locator(".learning-routes").getByRole("link", { name: "Challenge", exact: true }).press("Enter");
        await pilot.getByRole("heading", { name: initialChallenge }).waitFor();
        await page.getByRole("link", { name: "Return to your question", exact: true }).press("Enter");
        assert(await originalAnswer.isChecked(), `${concept}: direct Challenge returns to checked question`);
        assert.equal(await page.locator("#fb").innerText(), feedback, `${concept}: direct Challenge returns feedback`);

        await page.goto(`${base}/alevel/#catchup-a5-${concept}`);
        assert.equal(await page.locator("main h1").first().innerText(), title, `${concept}: old catch-up URL remains meaningful`);
        assert((await page.locator("main").innerText()).length > 200, `${concept}: existing teaching remains available`);
      }

      await page.goto(`${base}/alevel/independent-practice/nutrient-cycles/`);
      await page.getByRole("heading", { name: "Nutrient cycles and evidence", level: 1 }).waitFor();
      assert.match(await page.locator("main").innerText(), /25–45 minutes/);
      assert.match(await page.locator("main").innerText(), /simulated/i);
      assert.equal(await page.locator(".question details").count(), 9);
      assert(await page.locator('table.soil').evaluate(table => table.scrollWidth <= table.parentElement.clientWidth + 1), "soil data fits without horizontal scrolling");
      assert.equal(await page.locator(".question details[open]").count(), 0, "answers start concealed");
      await page.locator("#question-3 summary").press("Enter");
      assert.match(await page.locator("#question-3 details").innerText(), /\+9.*−17/s);
      assert.equal(await page.locator("#question-2 details[open]").count(), 0, "review opens only the chosen answer");
      await page.locator("#question-8 summary").press("Enter");
      assert.match(await page.locator("#question-8 details").innerText(), /0\.3.*1\.7.*1\.4/s);
      await audit(page, `Independent Practice ${viewport.width}`);
    } finally { await page.close(); }
  }
  assert.deepEqual(failures, [], "no browser errors");
  const learning = readFileSync("public/alevel/nutrient-cycles/learning.js", "utf8");
  const practice = readFileSync("public/alevel/independent-practice/nutrient-cycles/index.html", "utf8");
  assert(learning.includes("answer: 16") && learning.includes("24 − 8 = 16"));
  assert(practice.includes("18 − 9") && practice.includes("8 − 25") && practice.includes("2.4 − 0.7"));
  console.log("Nutrient-cycle learning and Independent Practice checks passed at 320, 390 and 1280 CSS pixels.");
} finally { await browser.close(); server.close(); }
