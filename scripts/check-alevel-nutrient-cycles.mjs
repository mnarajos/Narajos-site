import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";
import {readPracticeContent} from './independent-practice-content.mjs';

const { server, base } = await servePublic();
const executablePath = chromium.executablePath();
const browser=readPracticeContent(await chromium.launch(!existsSync(executablePath) && existsSync("/usr/bin/chromium") ? { executablePath: "/usr/bin/chromium" } : {}));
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
      assert.equal(await pilot.getByRole("link", { name: /^Independent Practice/ }).first().getAttribute("href"), "/alevel/independent-practice/nutrient-cycles/");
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
      assert.match(page.url(), /task=challenge-tracer-interpret$/);
      await pilot.getByRole("textbox").fill("Oxygen limits nitrification. The measurements show recovery after two hours.");
      await pilot.getByRole("button", { name: "Review answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /instantaneous rate/i);
      await pilot.getByRole("link", { name: /Continue: From leaf to nitrate/ }).press("Enter");
      await pilot.getByRole("heading", { name: "From leaf to nitrate" }).waitFor();
      const response = pilot.getByLabel(/Describe how the nitrogen in the leaf proteins/);
      await response.fill("Saprobionts release ammonium; nitrifying bacteria make nitrate with oxygen.");
      await pilot.getByRole("button", { name: "Review answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /site has not marked your writing/i);
      assert.match(await pilot.locator(".osm-criteria").innerText(), /ammonification/i);
      await pilot.getByRole("link", { name: "Learn", exact: true }).press("Enter");
      await pilot.getByRole("heading", { name: "From dead material to ammonium" }).waitFor();
      await pilot.getByRole("link", { name: "Return to From leaf to nitrate" }).press("Enter");
      await pilot.getByRole("heading", { name: "From leaf to nitrate" }).waitFor();
      assert.match(await pilot.getByLabel(/Describe how the nitrogen in the leaf proteins/).inputValue(), /nitrifying bacteria/);
      assert.equal(await pilot.locator(".osm-feedback").getAttribute("data-outcome"), "review", "switching routes restores self-review");
      await pilot.getByRole("link", { name: /Continue: Evaluate the explanation/ }).press("Enter");
      await pilot.getByRole("heading", { name: "Evaluate the explanation" }).waitFor();
      assert.match(await pilot.innerText(), /Challenge · 8 of 8/);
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
      assert.equal(await pilot.getByRole("button", { name: /Show answer/ }).count(), 0);
      await page.clock.fastForward(10001);
      await pilot.getByRole("button", { name: /Show answer/ }).waitFor();
      await pilot.getByRole("button", { name: /Show answer/ }).press("Enter");
      assert.match(await pilot.locator(".osm-hints").innerText(), /2\.2 mg L⁻¹ higher/i);
      assert.equal(await pilot.locator('.osm-feedback[data-outcome="correct"]').count(), 0, "opening Help does not mark an answer");
      assert.equal(await pilot.getByText("Reteach", { exact: true }).count(), 1, "Help leaves one Reteach control");
      await page.clock.resume();

      await go("nitrogen", "route=learn&task=learn-transfer");
      await pilot.getByRole("heading", { name: "Apply pathways to changing soil" }).waitFor();
      await pilot.getByLabel(/Suggest how greater aeration/).fill("Nitrification may rise and denitrification fall, but uptake and leaching also change the nitrate pool.");
      await pilot.getByRole("button", { name: "Review answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /uptake and losses/i);

      await go("phosphorus", "route=learn&task=learn-phosphate-flow");
      await pilot.getByRole("radio", { name: /Making new DNA containing phosphate/ }).check();
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /DNA contains phosphate/i);
      await pilot.getByRole("link", { name: /Continue: Follow phosphate and the fungus/ }).press("Enter");
      await pilot.getByLabel(/Explain how the fungus and the plant/).fill("The hyphae help the plant obtain phosphate; the plant supplies carbohydrates to the fungus.");
      await pilot.getByRole("button", { name: "Review answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /transfer phosphate to the plant/i);
      await go("phosphorus", "route=challenge&task=challenge-fungi-predict");
      await pilot.getByRole("radio", { name: /More labelled phosphorus in plants when hyphae can cross/ }).check();
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      await pilot.getByRole("link", { name: /Continue: How much more\?/ }).press("Enter");
      await pilot.getByLabel(/percentage increase in labelled phosphorus/).fill("67");
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /67%/);
      await go("phosphorus", "route=challenge&task=challenge-fungi");
      await pilot.getByLabel(/Use the results to explain how hyphae/).fill("The plants contain more label; independent repeats could help check the finding.");
      await pilot.getByRole("button", { name: "Review answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /2\.0 mg.*1\.2 mg/s);

      await go("fertil", "route=challenge&task=challenge-water-predict");
      await pilot.getByRole("radio", { name: /It may fall because aerobic respiration uses oxygen/ }).check();
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /respiration uses oxygen/i);
      await pilot.getByRole("link", { name: /Continue: Evaluate a water-quality claim/ }).press("Enter");
      await pilot.getByLabel(/A student concludes that fertiliser/).fill("The measurements are consistent with the claim but do not establish the source or cause.");
      await pilot.getByRole("button", { name: "Review answer" }).press("Enter");
      assert.match(await pilot.locator(".osm-feedback").innerText(), /2\.2 mg L⁻¹ higher.*2\.8 mg L⁻¹ lower/s);

      // Each topic keeps its own Learn, Revise and Challenge; check both entry
      // directions from an answered original question, across pilot task changes.
      for (const [concept, title, initialLearn, initialChallenge, answerText, legacyTask, legacyHeading] of [
        ["nitrogen", "The nitrogen cycle", "From dead material to ammonium", "Breaking down dead leaves", "Proteins", "challenge-n-evaluate", "Evaluate the explanation"],
        ["phosphorus", "The phosphorus cycle and mycorrhizae", "Follow phosphate through organisms", "Where phosphate is used", "Roots", "challenge-fungi", "Evaluate a phosphate pathway"],
        ["fertil", "Fertilisers, leaching, and eutrophication", "Replace nutrients after harvest", "Why add fertiliser?", "To provide mineral ions for crop growth", "challenge-water", "Evaluate a water-quality claim"]
      ]) {
        await page.goto(`${base}/alevel/#topic-a5`);
        const card = page.locator(".concept").filter({ has: page.locator(`h3 a[href="#nutrient-${concept}?route=learn"]`) });
        assert.equal(await card.count(), 1, `${concept}: topic card`);
        assert.equal(await card.getByRole("link", { name: /^Challenge/ }).getAttribute("href"), `#nutrient-${concept}?route=challenge`);
        assert.equal(await card.getByRole("link", { name: /^Independent Practice/ }).getAttribute("href"), "/alevel/independent-practice/nutrient-cycles/");
        await card.locator("a.lesson-row-title").press("Enter");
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
        await page.goto(`${base}/alevel/#challenge-a5-${concept}`);
        await pilot.getByRole("heading", { name: initialChallenge }).waitFor();
        assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(), "Challenge", `${concept}: old Challenge URL opens its activity`);
        await page.goto(`${base}/alevel/#challenge-a5-${concept}?task=${legacyTask}`);
        await pilot.getByRole("heading", { name: legacyHeading }).waitFor();
        assert.equal(new URL(page.url()).hash, `#challenge-a5-${concept}?task=${legacyTask}`, `${concept}: old Challenge URL retains a direct task`);
      }

      await page.goto(`${base}/alevel/independent-practice/nutrient-cycles/`);
      await page.getByRole("heading", { name: "Nutrient cycles and evidence", level: 1 }).waitFor();
      assert.match(await page.locator("main").innerText(), /25–45 minutes/);
      assert.match(await page.locator("main").innerText(), /simulated/i);
      assert.equal(await page.locator(".ip-q details").count(), 9);
      // Chromium exposes native summary controls as DisclosureTriangle rather
      // than the ARIA button role; inspect their actual accessibility tree.
      const ax = await page.context().newCDPSession(page);
      await ax.send("Accessibility.enable");
      const reviewNodes = async () => (await ax.send("Accessibility.getFullAXTree")).nodes.filter(node => node.role?.value === "DisclosureTriangle" && node.name?.value?.startsWith("Review answer to question "));
      const reviews = await reviewNodes();
      assert.deepEqual(reviews.map(node => node.name.value).sort(), Array.from({ length: 9 }, (_, index) => `Review answer to question ${index + 1}`).sort(), "review disclosures have distinct accessible names");
      assert(reviews.every(node => node.properties?.find(property => property.name === "expanded")?.value.value === false), "all review disclosures begin collapsed");
      assert(await page.locator('table.soil').evaluate(table => table.scrollWidth <= table.parentElement.clientWidth + 1), "soil data fits without horizontal scrolling");
      assert.equal(await page.locator(".ip-q details[open]").count(), 0, "answers start concealed");
      await page.locator("#q3 summary").press("Enter");
      assert.match(await page.locator("#q3 details").innerText(), /\+9.*−17/s);
      assert.equal(await page.locator("#q2 details[open]").count(), 0, "review opens only the chosen answer");
      const openedReviews = await reviewNodes();
      const expanded = number => openedReviews.find(node => node.name.value === `Review answer to question ${number}`).properties.find(property => property.name === "expanded").value.value;
      assert.equal(expanded(3), true, "opened review reports expanded");
      assert.equal(expanded(2), false, "another review remains collapsed");
      await page.locator("#q8 summary").press("Enter");
      assert.match(await page.locator("#q8 details").innerText(), /0\.3.*1\.7.*1\.4/s);
      await audit(page, `Independent Practice ${viewport.width}`);
      await ax.detach();
    } finally { await page.close(); }
  }
  assert.deepEqual(failures, [], "no browser errors");
  const learning = readFileSync("public/alevel/nutrient-cycles/learning.js", "utf8");
  const practice = readFileSync("public/alevel/independent-practice/nutrient-cycles/index.html", "utf8");
  assert(learning.includes("answer: 16") && learning.includes("24 − 8 = 16"));
  assert(practice.includes("18 − 9") && practice.includes("8 − 25") && practice.includes("2.4 − 0.7"));
  // Test the production Poppins weights as well as offline fallback fonts. A
  // narrow layout can pass with fallback text but clip when Poppins is loaded.
  const fontCSS = [600, 700].map(weight => {
    const font = readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString("base64");
    return `@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:${weight}}`;
  }).join("\n");
  const views = [
    ["/alevel/#nutrient-nitrogen?route=learn&task=learn-decomposition", "learn"],
    ["/alevel/#nutrient-nitrogen?route=challenge&task=challenge-tracer", "nitrogen"],
    ["/alevel/#nutrient-phosphorus?route=challenge&task=challenge-fungi", "phosphorus"],
    ["/alevel/#nutrient-fertil?route=challenge&task=challenge-water", "water"],
    ["/alevel/independent-practice/nutrient-cycles/", "practice"]
  ];
  for (const width of [320, 1280]) for (const mode of ["fallback", "poppins"]) for (const [path, label] of views) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
    try {
      await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
      await page.goto(base + path);
      if (mode === "poppins") await page.addStyleTag({ content: fontCSS });
      await page.evaluate(() => document.fonts.ready);
      if (mode === "poppins") assert(await page.evaluate(() => [...document.fonts].some(font => /Source Sans 3/.test(font.family) && font.weight === "700" && font.status === "loaded")), "Poppins fixture loaded");
      const tables = page.locator(label === "practice" ? ".data-wrap" : "#nutrient-cycles-pilot .osm-table-wrap");
      for (const table of await tables.all()) {
        assert(await table.evaluate(el => el.scrollWidth <= el.clientWidth + 2), `${label}: ${mode} table fits at ${width}px`);
        const cells = await table.locator("th, td, caption").evaluateAll(elements => elements.map(el => ({ text: el.innerText, clipped: el.scrollWidth > el.clientWidth + 2, size: parseFloat(getComputedStyle(el).fontSize) })));
        assert(cells.every(cell => !cell.clipped && cell.size >= 16), `${label}: ${mode} table labels are legible at ${width}px`);
      }
      if (label === "water") {
        assert.equal(await page.getByRole("columnheader", { name: "Site A, upstream" }).count(), 1);
        assert.equal(await page.getByRole("columnheader", { name: "Site B, downstream" }).count(), 1);
        const dissolved = page.getByRole("rowheader", { name: /Dissolved oxygen/ });
        assert(await dissolved.evaluate(el => {
          const range = document.createRange(); range.setStart(el.firstChild, 0); range.setEnd(el.firstChild, "Dissolved".length);
          return range.getClientRects().length === 1;
        }), `${mode}: Dissolved is not split mid-word at ${width}px`);
      }
      if (label !== "practice") {
        const nav = page.locator("#nutrient-cycles-pilot .osm-routes");
        const links = await nav.locator("a").evaluateAll(elements => elements.map(el => {
          const range = document.createRange(); range.selectNodeContents(el); const box = el.getBoundingClientRect();
          return { name: el.textContent.trim(), lines: range.getClientRects().length, width: box.width, height: box.height, size: parseFloat(getComputedStyle(el).fontSize) };
        }));
        assert.deepEqual(links.map(link => link.name), ["Learn", "Revise", "Challenge"]);
        assert(links.every(link => link.lines === 1 && link.height >= 44 && link.size >= 14), `${label}: ${mode} route labels fit at ${width}px`);
        assert(Math.max(...links.map(link => link.width)) - Math.min(...links.map(link => link.width)) < 2, `${label}: equal route controls at ${width}px`);
        await nav.getByRole("link", { name: "Challenge", exact: true }).focus();
        assert(await nav.getByRole("link", { name: "Challenge", exact: true }).evaluate(el => el.matches(":focus-visible") && parseFloat(getComputedStyle(el).outlineWidth) >= 3), `${label}: visible route focus`);
      }
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${label}: no page overflow at ${width}px`);
      if (width === 320 || mode === "poppins") await page.screenshot({ path: `/tmp/narajos-nutrients-${label}-${mode}-${width}.png`, fullPage: true });
    } finally { await page.close(); }
  }
  console.log("Nutrient-cycle learning and Independent Practice checks passed at 320, 390 and 1280 CSS pixels.");
} finally { await browser.close(); server.close(); }
