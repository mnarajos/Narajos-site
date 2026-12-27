import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import axe from "axe-core";

// Exercise the added learning decisions with changed evidence and inspect the
// accessible graph data before feedback is displayed.
export async function checkPilotTransfer(browser, base) {
  const page = await browser.newPage({ viewport: { width: 320, height: 760 }, reducedMotion: "reduce" });
  // Keep third-party embeds and fonts from delaying these local lesson checks.
  await page.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin
    ? route.continue() : route.fulfill({ status: 200, contentType: 'text/plain', body: '' }));
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const app = base + "/alevel/";
  const go = hash => page.goto(app + "#" + hash);
  const audit = async selector => {
    await page.addScriptTag({ content: axe.source });
    const violations = await page.evaluate(async selector => (await window.axe.run(document.querySelector(selector), {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }
    })).violations.filter(v => v.impact === "critical" || v.impact === "serious").map(v => `${v.id}: ${v.help}`), selector);
    assert.deepEqual(violations, [], `${selector}: ${violations.join("; ")}`);
  };
  try {
    await page.addInitScript(() => {
      localStorage.setItem("keystone-aqa-alevel-biology-v1", JSON.stringify({ guided: true, tier: "FH", tierSet: true, best: {}, slop: {} }));
    });
    await go("lesson-a2-osmosis");
    await page.locator(".ltop").waitFor();
    assert.equal(new URL(page.url()).hash, "#lesson-a2-osmosis", "an old guided setting must not block a direct lesson");
    await go("practical-3?route=challenge&task=challenge-interpret");
    await page.getByRole("heading", { name: "Estimate the matching concentration" }).waitFor();
    assert.match(new URL(page.url()).hash, /route=challenge&task=challenge-interpret/, "a direct Challenge link must not require a prerequisite pass");
    await page.goto(app + "chromatography/");
    await page.locator("#cstart").waitFor();
    assert.match(new URL(page.url()).pathname, /\/alevel\/chromatography\/$/, "the full simulation must also open directly");

    await go("topic-a2");
    await page.getByRole("link", { name: "Osmosis and water potential (RP3)", exact: true }).press("Enter");
    let theory = page.locator("#osmosis-theory-pilot");
    await theory.getByRole("heading", { name: "Compare water potentials" }).waitFor();
    await go("topic-a2");
    // Lesson hub: the row has the title and a Revise shortcut; the title is the way into Learn.
    assert.equal(await page.getByRole("link", { name: /^Revise\s*:\s*Osmosis and water potential \(RP3\)$/i }).getAttribute("href"), "#lesson-a2-osmosis");
    await page.getByRole("link", { name: "Osmosis and water potential (RP3)", exact: true }).press("Enter");
    await theory.getByRole("heading", { name: "Compare water potentials" }).waitFor();
    assert.equal(await theory.locator('.osm-routes [aria-current="page"]').innerText(), "Learn");
    assert(await theory.getByRole("img", { name: /number line.*minus 600.*minus 200/i }).isVisible(), "the theory guide should reuse the labelled comparison visual");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), "the theory guide must reflow at 320px");
    await audit("#osmosis-theory-pilot");
    await page.screenshot({ path: "/tmp/narajos-osmosis-theory-320.png", fullPage: true });
    await theory.locator(".osm-contents summary").press("Enter");
    assert.equal(await theory.locator(".osm-contents a").count(), 4);
    await theory.locator(".osm-contents").getByRole("link", { name: "Apply the idea to a new membrane" }).press("Enter");
    await theory.getByRole("heading", { name: "Apply the idea to a new membrane" }).waitFor();
    await theory.getByRole("radio", { name: /crosses both ways, with no net movement/ }).check();
    await theory.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await theory.locator(".osm-feedback").innerText(), /no net water movement.*both directions/is);
    await go("theory-a2-osmosis?route=learn&task=learn-movement");
    await theory.getByRole("heading", { name: "Predict net movement" }).waitFor();
    await theory.getByRole("radio", { name: "Out of the cell into the solution" }).check();
    await theory.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await theory.getByRole("heading", { name: "Retrieve the direction" }).waitFor();
    assert.equal(await theory.locator(".osm-mode-overview").count(), 0, "the matched theory revision task should open directly");
    await theory.getByRole("link", { name: "Return to Predict net movement" }).press("Enter");
    await theory.getByRole("heading", { name: "Predict net movement" }).waitFor();
    assert(await theory.getByRole("radio", { name: "Out of the cell into the solution" }).isChecked());
    await go("theory-a2-osmosis?route=revise&task=revise-explain");
    await theory.getByRole("heading", { name: "Explain a mass gain" }).waitFor();
    const theoryExplanation = "The solution has the higher water potential, so water enters the cells.";
    await theory.getByRole("textbox").fill(theoryExplanation);
    await theory.getByRole("button", { name: "Review answer" }).press("Enter");
    assert.match(await theory.locator(".osm-feedback").innerText(), /site has not marked your writing/i);
    await theory.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await theory.getByRole("heading", { name: "Predict net movement" }).waitFor();
    await theory.getByRole("link", { name: "Return to question", exact: true }).press("Enter");
    await theory.getByRole("heading", { name: "Explain a mass gain" }).waitFor();
    assert.equal(await theory.getByRole("textbox").inputValue(), theoryExplanation, "targeted teaching should preserve a written revision response");
    await go("theory-a2-osmosis?route=challenge&task=challenge-percent");
    await theory.getByRole("heading", { name: "Percentage change in mass" }).waitFor();
    const signedPotential = theory.getByRole("textbox");
    assert.equal(await signedPotential.getAttribute("inputmode"), "text", "Signed answers must not request the iOS keypad without a minus key");
    await signedPotential.focus();
    await page.keyboard.type("-8");
    assert.equal(await signedPotential.inputValue(), "-8");
    await theory.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await theory.locator(".osm-feedback").innerText(), /−8\.0%/);
    await page.getByRole("link", { name: "Explore required practical 3", exact: true }).press("Enter");
    await page.locator("#osmosis-pilot").getByRole("heading", { name: "Predict net water movement" }).waitFor();
    await page.getByRole("link", { name: "Back to osmosis learning" }).press("Enter");
    await theory.getByRole("heading", { name: "Percentage change in mass" }).waitFor();
    assert.match(new URL(page.url()).hash, /route=challenge&task=challenge-percent/);
    assert.equal(await theory.getByRole("textbox").inputValue(), "-8", "the theory-to-practical return should preserve the task and response");
    // The osmosis Challenge is its own 8-question sequence within AQA content.
    await go("theory-a2-osmosis?route=challenge");
    await theory.getByRole("heading", { name: "Which is highest?" }).waitFor();
    assert.equal(await theory.locator(".osm-task > .osm-eyebrow").innerText(), "Challenge · 1 of 8");
    assert.doesNotMatch(await theory.innerText(), /pressure potential|solute potential/i, "no beyond-specification components");
    await go("theory-a2-osmosis?route=challenge&task=challenge-curve");
    await theory.locator("#osmosis-answer").fill("0.34");
    await theory.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await theory.locator(".osm-feedback").getAttribute("data-outcome"), "correct");
    assert(await theory.locator(".lesson-challenge-figure").evaluate(el => el.scrollWidth <= el.clientWidth + 2), "potato graph fits");
    assert.equal(await theory.locator(".lesson-challenge-figure svg[role=img]").count(), 1, "potato results are shown as a graph");
    await go("theory-a2-osmosis?route=challenge&task=challenge-explain");
    await theory.getByRole("textbox").fill("Water enters by osmosis in pure water.");
    await theory.getByRole("button", { name: "Review answer" }).press("Enter");
    assert.equal(await theory.locator(".osm-feedback .osm-criteria li").count(), 3);
    await go("theory-a2-osmosis?route=challenge&task=challenge-evaluate");
    await theory.getByRole("textbox").fill("The zero-change concentration is an estimate.");
    await theory.getByRole("button", { name: "Review answer" }).press("Enter");
    assert.match(await theory.locator(".osm-feedback").innerText(), /similar initial water potentials/i);
    assert.match(await theory.locator(".osm-feedback").innerText(), /do not establish exact equality/i);


    await go("practical-3?route=learn&task=learn-method");
    let host = page.locator("#osmosis-pilot");
    await host.getByRole("heading", { name: "Prepare a fair comparison" }).waitFor();
    assert.match(await host.locator(".osm-task > .osm-eyebrow").innerText(), /Learn · 3 of 5/);
    await host.locator(".osm-contents summary").press("Enter");
    assert.deepEqual(await host.locator(".osm-contents a").allTextContents(), ["Predict net water movement", "Explain a change in mass", "Prepare a fair comparison", "Interpret a mass-change graph", "Apply the evidence to a different tissue"]);
    assert.equal(await host.locator('.osm-contents [aria-current="page"]').innerText(), "Prepare a fair comparison");
    assert(await host.locator(".osm-contents a").evaluateAll(links => links.every(link => link.getBoundingClientRect().height >= 44)), "contents links need touch-friendly targets");
    await host.locator(".osm-contents").getByRole("link", { name: "Interpret a mass-change graph" }).press("Enter");
    await host.getByRole("heading", { name: "Interpret a mass-change graph" }).waitFor();
    await host.getByRole("link", { name: "Back: Prepare a fair comparison" }).press("Enter");
    await host.getByRole("heading", { name: "Prepare a fair comparison" }).waitFor();
    await host.getByRole("radio", { name: /remove all the water from inside/ }).check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /not quite/i);
    await host.getByRole("radio", { name: /remove surface solution/ }).check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /surface solution.*final/is);
    await host.getByRole("link", { name: "Continue: Interpret a mass-change graph" }).press("Enter");
    await host.getByRole("heading", { name: "Interpret a mass-change graph" }).waitFor();
    assert(await host.getByRole("table", { name: "Simulated mean mass change for the graph" }).isVisible());
    assert.equal(await host.locator('svg[aria-hidden="true"]').count(), 1, "the adjacent table supplies the graph data");
    assert(await host.locator(".osm-table-wrap").evaluate(el => el.scrollWidth <= el.clientWidth + 2), "the graph's data table must fit without clipping at 320px");
    assert(await host.locator("svg").evaluate(el => 16 * el.getScreenCTM().a >= 12), "graph labels must remain readable at 320px");
    assert.doesNotMatch(await host.innerText(), /0\.275/, "the graph task must not show its answer before support or checking");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), "the graph must reflow at 320px");
    await audit("#osmosis-pilot");
    await page.screenshot({ path: "/tmp/narajos-rp3-transfer-graph-320.png", fullPage: true });
    const graphAnswer = host.getByRole("textbox");
    await graphAnswer.fill("0.20");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /not quite/i);
    await graphAnswer.fill("0.275");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /concentration.*not a water potential/is);
    await host.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Revise: choose an activity" }).waitFor();
    assert.doesNotMatch(await host.locator(".osm-mode-overview").innerText(), /No exact activity matches/i);
    assert(await host.locator(".osm-mode-overview").getByRole("link", { name: "Calculate percentage change" }).isVisible());
    assert.equal(await host.locator('.osm-routes [aria-current="page"]').innerText(), "Revise");
    assert(await host.locator("#osm-mode-heading").evaluate(el => document.activeElement === el), "keyboard focus should land on the overview");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), "the mode overview must reflow at 320px");
    assert(await host.locator(".osm-mode-overview a, .osm-return a").evaluateAll(links => links.every(link => link.getBoundingClientRect().height >= 44)), "the overview and return links need touch-friendly targets");
    await audit("#osmosis-pilot");
    await page.screenshot({ path: "/tmp/narajos-rp3-mode-overview-320.png" });
    await page.reload();
    await host.getByRole("heading", { name: "Revise: choose an activity" }).waitFor();
    assert.equal(await host.locator('.osm-routes [aria-current="page"]').innerText(), "Revise", "the selected mode should survive a direct reload");
    await host.locator(".osm-mode-overview").getByRole("link", { name: "Apply the calculation again" }).press("Enter");
    await host.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    await page.goBack();
    await host.getByRole("heading", { name: "Revise: choose an activity" }).waitFor();
    await host.getByRole("link", { name: "Return to Interpret a mass-change graph" }).press("Enter");
    await host.getByRole("heading", { name: "Interpret a mass-change graph" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "0.275");
    await host.getByRole("link", { name: "Challenge", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Estimate the matching concentration" }).waitFor();
    assert.equal(await host.locator(".osm-mode-overview").count(), 0, "an authored topic match should open directly");
    await host.getByRole("textbox").fill("0.30");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    await host.locator(".osm-feedback").getByRole("link", { name: "Reteach" }).press("Enter");
    await host.getByRole("heading", { name: "Explain a change in mass" }).waitFor();
    await host.getByRole("link", { name: "Return to question" }).press("Enter");
    await host.getByRole("heading", { name: "Estimate the matching concentration" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "0.30", "reteaching should restore the matched question");
    await host.getByRole("link", { name: "Return to Interpret a mass-change graph" }).press("Enter");
    await host.getByRole("heading", { name: "Interpret a mass-change graph" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "0.275");
    await host.getByRole("link", { name: "Continue: Apply the evidence to a different tissue" }).press("Enter");
    await host.getByRole("heading", { name: "Apply the evidence to a different tissue" }).waitFor();
    assert(await host.locator(".osm-table-wrap").evaluate(el => el.scrollWidth <= el.clientWidth + 2), "the calibration must fit without clipping at 320px");
    const tissueAnswer = host.getByRole("textbox");
    assert.equal((await host.locator('label[for="osmosis-answer"]').innerText()).trim(),
      "Estimate the tissue's water potential in kPa. Include − if the value is below zero or + if it is above zero.");
    assert.equal(await tissueAnswer.getAttribute("type"), "text");
    assert.equal(await tissueAnswer.getAttribute("inputmode"), "text", "A signed water potential uses a keyboard with sign keys");
    await tissueAnswer.fill("abc");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    const invalidWaterPotential = await host.locator(".osm-feedback").innerText();
    assert.match(invalidWaterPotential, /water potential.*include − for a value below zero.*\+ for a value above zero/i);
    assert.doesNotMatch(invalidWaterPotential, /gain|loss|540/i, "Water potential validation describes its sign without revealing the answer");
    await tissueAnswer.fill("0.225");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /not quite/i, "concentration alone is not a water potential");
    for (const value of ["540", "+540"]) {
      await tissueAnswer.fill(value);
      await host.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.equal(await host.locator(".osm-feedback").getAttribute("data-outcome"), "retry", "A missing or incorrect negative sign is wrong");
    }
    await tissueAnswer.fill("-540%");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /without a unit or % sign|do not include a unit or % sign/i);
    await tissueAnswer.fill("−540");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await host.locator(".osm-feedback").getAttribute("data-outcome"), "correct", "The proper minus symbol is accepted");
    await tissueAnswer.fill("-540");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await host.locator(".osm-feedback").getAttribute("data-outcome"), "correct", "Keyboard hyphen-minus is accepted");
    assert.match(await host.locator(".osm-feedback").innerText(), /0\.225.*−540.*equilibrium/is);
    await host.getByRole("link", { name: "Back: Interpret a mass-change graph" }).press("Enter");
    await host.getByRole("heading", { name: "Interpret a mass-change graph" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "0.275", "Back should restore the previous answer");

    await go("practical-2?route=learn&task=learn-apply");
    host = page.locator("#mitosis-pilot");
    await host.getByRole("heading", { name: "Apply the counting rule" }).waitFor();
    const mitosisAnswer = host.getByRole("textbox");
    await mitosisAnswer.fill("0.23");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /not quite/i);
    await mitosisAnswer.fill("0.25");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /48.*12\s*(?:÷\s*)?48.*unclear/is);
    await host.getByRole("link", { name: "Continue: Estimate actual cell size" }).press("Enter");
    await host.getByRole("heading", { name: "Estimate actual cell size" }).waitFor();
    await audit("#mitosis-pilot");
    const sizeAnswer = host.getByRole("textbox");
    await sizeAnswer.fill("0.06");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /not quite/i, "the answer in millimetres is not the answer in micrometres");
    await sizeAnswer.fill("60");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /0\.060 mm[\s\S]*60 µm/i);
    await host.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Calculate actual size" }).waitFor();
    assert.equal(await host.locator(".osm-mode-overview").count(), 0);
    await host.getByRole("link", { name: "Return to Estimate actual cell size" }).press("Enter");
    await host.getByRole("heading", { name: "Estimate actual cell size" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "60");
    await host.getByRole("link", { name: "Back: Apply the counting rule" }).press("Enter");
    await host.getByRole("heading", { name: "Apply the counting rule" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "0.25");
    await host.getByRole("link", { name: "Back: Count cells in a field" }).press("Enter");
    await host.getByRole("heading", { name: "Count cells in a field" }).waitFor();
    for (const [via, response] of [["Learn tab", "0.05"], ["return link", "0.06"]]) {
      await go("practical-2?route=revise&task=revise-size");
      await host.getByRole("heading", { name: "Calculate actual size" }).waitFor();
      await host.getByRole("textbox").fill(response);
      await host.getByRole("button", { name: "Check answer" }).press("Enter");
      const originalFeedback = await host.locator(".osm-feedback").innerText();
      assert.match(originalFeedback, /not quite/i);
      await host.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).press("Enter");
      await host.getByRole("heading", { name: "Estimate actual cell size" }).waitFor();
      assert.match(new URL(page.url()).hash, /task=learn-size&return=revise-size/);
      await host.getByRole("link", { name: "Challenge", exact: true }).press("Enter");
      await host.getByRole("heading", { name: "Challenge: choose an activity" }).waitFor();
      assert.match(new URL(page.url()).hash, /return=revise-size&from=learn-size&overview=1/);
      const backToTeaching = via === "Learn tab"
        ? host.locator(".osm-routes").getByRole("link", { name: "Learn", exact: true })
        : host.getByRole("link", { name: "Return to Estimate actual cell size", exact: true });
      await backToTeaching.press("Enter");
      await host.getByRole("heading", { name: "Estimate actual cell size" }).waitFor();
      assert.match(new URL(page.url()).hash, /task=learn-size&return=revise-size/, `${via} must retain the original question`);
      await host.getByRole("link", { name: "Return to question", exact: true }).press("Enter");
      await host.getByRole("heading", { name: "Calculate actual size" }).waitFor();
      assert.equal(await host.getByRole("textbox").inputValue(), response, `${via} should restore the original response`);
      assert.equal(await host.locator(".osm-feedback").innerText(), originalFeedback, `${via} should restore the original feedback`);
      assert.equal(await host.getByRole("link", { name: "Return to question", exact: true }).count(), 0, "the original question must not link to itself");
    }
    // An origin and a question can identify the same task in a direct link.
    // Neither way back should retain a return parameter pointing to itself.
    for (const via of ["Revise tab", "return link"]) {
      await go("practical-2?route=challenge&task=challenge-sample&return=revise-size&from=revise-size&overview=1");
      await host.getByRole("heading", { name: "Challenge: choose an activity" }).waitFor();
      const backToQuestion = via === "Revise tab"
        ? host.locator(".osm-routes").getByRole("link", { name: "Revise", exact: true })
        : host.getByRole("link", { name: "Return to Calculate actual size", exact: true });
      await backToQuestion.press("Enter");
      await host.getByRole("heading", { name: "Calculate actual size" }).waitFor();
      assert.equal(new URL(page.url()).hash, "#practical-2?route=revise&task=revise-size", `${via} must not link the question back to itself`);
      assert.equal(await host.getByRole("link", { name: "Return to question", exact: true }).count(), 0);
      assert.equal(await host.getByRole("textbox").inputValue(), "0.06");
      assert.match(await host.locator(".osm-feedback").innerText(), /not quite/i);
    }
    await host.getByRole("textbox").fill("50");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /0\.050 mm[\s\S]*50 µm/i);
    await go("practical-2?route=learn&task=learn-size&return=revise-size");
    await host.getByRole("heading", { name: "Estimate actual cell size" }).waitFor();
    await host.getByRole("link", { name: "Continue: Calculate a mitotic index" }).press("Enter");
    await host.getByRole("heading", { name: "Calculate a mitotic index" }).waitFor();
    await host.getByRole("textbox").fill("0.15");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    await host.getByRole("link", { name: "Continue: Apply the calculation again" }).press("Enter");
    await host.getByRole("heading", { name: "Apply the calculation again" }).waitFor();
    await host.getByRole("textbox").fill("0.20");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    await host.getByRole("link", { name: "Continue: Calculate actual size" }).press("Enter");
    await host.getByRole("heading", { name: "Calculate actual size" }).waitFor();
    assert.equal(await host.getByRole("link", { name: "Return to question", exact: true }).count(), 0, "reaching the original question should not create a link to itself");
    assert.equal(await host.getByRole("textbox").inputValue(), "50");

    await go("practical-7?route=learn&task=learn-apply");
    host = page.locator("#chromatography-pilot");
    await host.getByRole("heading", { name: "Apply the comparison" }).waitFor();
    await audit("#chromatography-pilot");
    await host.getByRole("radio", { name: /must be the same pigment/ }).check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /not quite/i);
    await host.getByRole("radio", { name: /support a possible match/ }).check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /0\.40.*possible match.*different pigments/is);
    const [simulationPage] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByRole("link", { name: "Open simulation", exact: true }).press("Enter")
    ]);
    await simulationPage.locator("#cstart").waitFor();
    assert.match(new URL(simulationPage.url()).pathname, /\/alevel\/chromatography\/$/);
    assert.match(await host.locator(".osm-feedback").innerText(), /0\.40.*possible match.*different pigments/is);
    await simulationPage.close();

    // The older water-potential figure offers its plotted evidence and line
    // endpoints without supplying the zero crossing in its accessible name.
    await page.evaluate(() => { window.name = "kstest"; });
    await page.goto(app);
    await page.waitForFunction(() => !!window.__k);
    const graph = await page.evaluate(() => window.__k.fig("wpGraph"));
    assert.match(graph, /minus 16\.5% at minus 800 kPa.*plus 11\.7% at 0 kPa/);
    assert.doesNotMatch(graph, /crosses 0% change at|minus 340 kPa/);
    assert.deepEqual(errors, []);
    console.log("A-level pilot transfer, graph accessibility and direct-link checks passed.");
  } finally {
    await page.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { chromium } = await import("playwright");
  const { servePublic } = await import("./browser-test-site.mjs");
  const { server, base } = await servePublic();
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
    await checkPilotTransfer(browser, base);
  } finally {
    await browser?.close();
    server.close();
  }
}
