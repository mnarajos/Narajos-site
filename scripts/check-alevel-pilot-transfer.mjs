import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import axe from "axe-core";

// Exercise the added learning decisions with changed evidence and inspect the
// accessible graph data before feedback is displayed.
export async function checkPilotTransfer(browser, base) {
  const page = await browser.newPage({ viewport: { width: 320, height: 760 }, reducedMotion: "reduce" });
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
    assert.match(await host.locator(".osm-feedback").innerText(), /surface solution.*final/i);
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
    assert.match(await host.locator(".osm-feedback").innerText(), /concentration.*not a water potential/i);
    await host.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Revise: choose an activity" }).waitFor();
    assert.match(await host.locator(".osm-mode-overview").innerText(), /No exact activity matches Interpret a mass-change graph/i);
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
    await tissueAnswer.fill("0.225");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /not quite/i, "concentration alone is not a water potential");
    await tissueAnswer.fill("-540");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /0\.225.*−540.*equilibrium/i);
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
    assert.match(await host.locator(".osm-feedback").innerText(), /48.*12 ÷ 48.*unclear/i);
    await host.getByRole("link", { name: "Continue: Estimate actual cell size" }).press("Enter");
    await host.getByRole("heading", { name: "Estimate actual cell size" }).waitFor();
    await audit("#mitosis-pilot");
    const sizeAnswer = host.getByRole("textbox");
    await sizeAnswer.fill("0.06");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /not quite/i, "the answer in millimetres is not the answer in micrometres");
    await sizeAnswer.fill("60");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /0\.060 mm.*60 µm/i);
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
    await go("practical-2?route=revise&task=revise-size");
    await host.getByRole("heading", { name: "Calculate actual size" }).waitFor();
    await host.getByRole("textbox").fill("0.05");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    await host.locator(".osm-feedback").getByRole("link", { name: "Reteach" }).press("Enter");
    await host.getByRole("heading", { name: "Estimate actual cell size" }).waitFor();
    await host.getByRole("link", { name: "Return to question" }).press("Enter");
    await host.getByRole("heading", { name: "Calculate actual size" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "0.05", "reteaching should preserve the original response");
    await host.getByRole("textbox").fill("50");
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /0\.050 mm.*50 µm/i);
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
    assert.match(await host.locator(".osm-feedback").innerText(), /0\.40.*possible match.*different pigments/i);
    await page.getByRole("link", { name: "Open the RP7 simulation", exact: true }).press("Enter");
    await page.locator("#cstart").waitFor();
    assert.match(new URL(page.url()).pathname, /\/alevel\/chromatography\/$/);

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
