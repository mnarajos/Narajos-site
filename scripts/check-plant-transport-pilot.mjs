import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// The plant activities use the existing pilot renderer. Check their own data,
// routing and state continuity, including genuinely open written responses.
export async function checkPlantTransportPilot(browser, base) {
  const app = base + "/alevel/";
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const host = page.locator("#plant-transport-pilot");
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const go = async (route, task) => {
    await page.goto(`${app}#plant-transport?route=${route}&task=${task}`);
    await host.locator("#osm-task-heading").waitFor();
  };
  try {
    await page.clock.install();
    await page.goto(app + "#topic-a3");
    // Lesson hub: the xylem and phloem boxes open the plant transport lessons.
    assert.equal(await page.locator('a.lesson-row-title[href^="#plant-transport?route=learn"]').count(), 2);
    for (const [route, id, heading] of [
      ["learn", "learn-tissues", "Compare transport tissues"],
      ["revise", "revise-cohesion", "Retrieve a link in xylem transport"],
      ["challenge", "challenge-apoplast-a", "Cellulose and the apoplast · part a"]
    ]) {
      await go(route, id);
      assert.equal(await page.locator('main > .crumb a[href="#topic-a3"]').count(), 1, "The topic breadcrumb remains available");
      assert.equal(await host.locator('.osm-heading a[href="#topic-a3"]').count(), 0, "Do not repeat the breadcrumb in the route heading");
      assert.equal(await host.locator("#osm-task-heading").innerText(), heading);
      assert.equal((await host.locator('.osm-routes [aria-current="page"]').innerText()).toLowerCase(), route);
      assert(await host.getByRole("button", { name: "Hint", exact: true }).isEnabled());
      const reteach = route === "revise" ? host.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }) : host.locator(".osm-teaching summary");
      assert(await reteach.isVisible(), "Reteach is available immediately on every route");
    }
    // Each lesson has its own Challenge; the root contexts are optional extras.
    const sets = await page.evaluate(() => Object.fromEntries(Object.entries(window.PlantTransportPilot.lessonSets).map(([c, t]) => [c, Object.values(t).map(x => ({ kind: x.kind, text: [x.title, x.intro, x.prompt, (x.choices || []).map(y => y[1]).join(" "), x.model].join(" ") }))])));
    for (const [lesson, tasks] of Object.entries(sets)) {
      assert(tasks.length >= 7, lesson);
      assert.equal(tasks[0].kind, "choice", `${lesson} starts with a choice question`);
      assert(tasks.some(x => x.kind === "number") && tasks.some(x => x.kind === "written"), `${lesson} mixes formats`);
    }
    assert(sets.xylem.every(x => !/sieve tube|sucrose|aphid|mass flow|source|sink/i.test(x.text.replace(/sieve plates/i, ""))), "xylem Challenge uses no phloem content");
    for (const [lesson, first, count] of [["xylem", "Built for a water column", 8], ["phloem", "Source or sink?", 7]]) {
      await page.goto(`${app}#lesson-a3-${lesson}`);
      await page.locator(`a[href^="#plant-transport?route=challenge"]`).first().press("Enter");
      await host.getByRole("heading", { name: first }).waitFor();
      assert.equal(await host.locator(".osm-eyebrow").innerText(), `Challenge · 1 of ${count}`);
    }
    await go("learn", "learn-phloem");
    await host.locator(".osm-routes").getByRole("link", { name: "Challenge", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Source or sink?" }).waitFor();
    for (const [id, answer] of [["xy-change", "250"], ["xy-rate", "9.4"], ["ph-speed", "80"]]) {
      await go("challenge", `challenge-${id}`);
      await host.locator("#osmosis-answer").fill(answer);
      await host.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.equal(await host.locator('.osm-feedback [data-learning-feedback="correct"]').count(), 1, id);
      if (await host.locator(".osm-table-wrap").count()) assert(await host.locator(".osm-table-wrap").evaluate(el => el.scrollWidth <= el.clientWidth + 2), `${id} table fits`);
    }
    // Previously published aphid task URLs still lead to their own sequence.
    await go("challenge", "challenge-tracer-a");
    const tracerHeading = "Aphid stylets and labelled carbon · part a";
    await host.getByRole("heading", { name: tracerHeading, exact: true }).waitFor();
    assert.equal(await host.locator(".osm-eyebrow").innerText(), "Challenge · 1 of 5");
    const tracerDraft = "Pressure in the sieve tube is higher than at the cut end.";
    await host.getByRole("textbox").fill(tracerDraft);
    await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    await page.clock.fastForward(10001);
    await host.getByRole("button", { name: "Show answer", exact: true }).press("Enter");
    await host.locator(".osm-hints").getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Explain pressure in phloem", exact: true }).waitFor();
    await host.getByRole("link", { name: "Return to question", exact: true }).press("Enter");
    await host.getByRole("heading", { name: tracerHeading, exact: true }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), tracerDraft);
    await host.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /hydrostatic pressure.*higher.*open cut end/i);
    await host.getByRole("link", { name: "Continue: Aphid stylets and labelled carbon · part b", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Aphid stylets and labelled carbon · part b", exact: true }).waitFor();
    await host.getByRole("textbox").fill("10");
    await host.getByRole("button", { name: "Check answer", exact: true }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /10 cm h⁻¹/);
    await page.reload();
    await host.getByRole("heading", { name: "Aphid stylets and labelled carbon · part b", exact: true }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "10");

    await go("challenge", "challenge-ph-evaluate");
    await host.getByRole("heading", { name: "Evaluate the claim", exact: true }).waitFor();
    await host.getByRole("textbox").fill("The outflow supports local pressure above the cut end, but does not measure pressure elsewhere.");
    await host.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
    const phloemReview = await host.locator(".osm-feedback").innerText();
    assert.match(phloemReview, /higher pressure inside the sieve tube than at the cut end/i);
    assert.match(phloemReview, /do not measure a pressure difference from source to sink/i);
    assert.doesNotMatch(phloemReview, /solutes moving in different directions/i);

    await go("challenge", "challenge-xy-evaluate");
    assert.equal(await host.locator("details.plant-contexts summary").innerText(), "Optional: more unfamiliar contexts about roots");
    assert.equal(await host.locator("details.plant-contexts a").count(), 5);
    await host.getByRole("textbox").fill("The cut shoot took up water without roots.");
    await host.getByRole("button", { name: "Review answer" }).press("Enter");
    assert.equal(await host.locator(".osm-feedback .osm-criteria li").count(), 4, "mark points listed");
    await host.locator("details.plant-contexts summary").press("Enter");
    await host.locator("details.plant-contexts").getByRole("link", { name: "Cellulose and the apoplast" }).press("Enter");
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part a" }).waitFor();
    await go("revise", "revise-cohesion");
    const response = host.getByRole("radio", { name: "ATP bonds joining adjacent water molecules" });
    await response.check();
    await host.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Explain the transpiration pull" }).waitFor();
    await host.getByRole("link", { name: "Return to question", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Retrieve a link in xylem transport" }).waitFor();
    assert(await response.isChecked(), "Reteach preserves the plant-transport answer");
    await host.getByRole("radio", { name: "Hydrogen bonds between water molecules" }).check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    const reviseFeedback = host.locator(".osm-feedback");
    assert.equal(await reviseFeedback.locator('[data-learning-feedback="correct"]').count(), 1);
    assert.match(await reviseFeedback.innerText(), /hydrogen bonds.*cohesion/i);
    assert.equal(await reviseFeedback.getByText(/Reteach|another explanation/i).count(), 0);
    assert.equal(await host.locator(".osm-teaching").getByRole("link", { name: "Reteach", exact: true }).count(), 1);
    assert.match(await host.getByRole("link", { name: /Continue: Apply a change in humidity/ }).getAttribute("class") || "", /osm-primary/);
    for (const [id, heading] of [
      ["apoplast", "Cellulose and the apoplast"], ["casparian", "The Casparian strip and mineral uptake"],
      ["plasmodesmata", "Plasmodesmata and the symplast"], ["root-pressure", "Root pressure and respiration"],
      ["aquaporins", "Aquaporins and water movement"]
    ]) {
      await go("challenge", `challenge-${id}-a`);
      assert.match(await host.locator("#osm-task-heading").innerText(), new RegExp(heading));
      assert(await host.getByRole("table", { name: "Illustrative data" }).isVisible());
    }
    for (const [id, answer] of [
      ["apoplast-c", "60%"], ["casparian-c", "60"], ["plasmodesmata-b", "40"],
      ["root-pressure-b", "62.5"], ["aquaporins-c", "40"]
    ]) {
      await go("challenge", `challenge-${id}`);
      const field = host.locator("#osmosis-answer");
      if (id === "casparian-c") {
        await field.fill("60%");
        await host.getByRole("button", { name: "Check answer" }).press("Enter");
        assert.match(await host.locator(".osm-feedback").innerText(), /without a unit symbol/i);
      }
      await field.fill(answer);
      await host.getByRole("button", { name: "Check answer" }).press("Enter");
      assert.equal(await host.locator('.osm-feedback [data-learning-feedback="correct"]').count(), 1, "A checked correct answer gets shared praise");
    }
    await go("challenge", "challenge-apoplast-a");
    const written = "The polar groups can interact with water.";
    await host.getByRole("textbox").fill(written);
    await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert.equal(await host.getByRole("textbox").inputValue(), written);
    const term = host.locator('.osm-hints button.context-vocabulary-term[data-vocabulary-term="cellulose"]');
    await term.press("Enter");
    const glossary = page.locator("dialog.vocabulary-panel[open]");
    await glossary.locator(".vocabulary-meaning").waitFor();
    assert.doesNotMatch(await glossary.innerText(), /hydrogen bonds/i, "the incidental definition must not disclose the answer");
    await page.keyboard.press("Escape");
    assert.equal(await host.getByRole("textbox").inputValue(), written);
    assert.equal(await host.getByRole("button", { name: "Show answer", exact: true }).count(), 0);
    await page.clock.fastForward(10000);
    await host.getByRole("button", { name: "Show answer", exact: true }).press("Enter");
    assert.equal(await host.getByRole("textbox").inputValue(), written);
    await host.getByRole("button", { name: "Review answer" }).press("Enter");
    assert.match(await host.locator(".osm-feedback").innerText(), /site has not marked your writing/i);
    // An unmatched mode switch offers an overview and preserves the originating
    // question, including its response and self-review, by either return path.
    await host.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Revise: choose an activity" }).waitFor();
    assert.doesNotMatch(await host.locator(".osm-mode-overview").innerText(), /this practical/i, "plant transport is a topic");
    assert(await host.locator("#osm-mode-heading").evaluate(el => el === document.activeElement), "mode overview receives focus");
    await host.getByRole("link", { name: "Return to Cellulose and the apoplast · part a", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part a" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), written);
    assert.match(await host.locator(".osm-feedback").innerText(), /site has not marked your writing/i);
    await host.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Revise: choose an activity" }).waitFor();
    await host.getByRole("link", { name: "Challenge", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part a" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), written);
    await host.locator(".osm-hints").getByRole("link", { name: "Reteach" }).press("Enter");
    await host.getByRole("heading", { name: "Compare water potentials" }).waitFor();
    await host.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Revise: choose an activity" }).waitFor();
    await host.getByRole("link", { name: "Learn", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Compare water potentials" }).waitFor();
    assert.equal(await host.getByRole("link", { name: "Return to Compare water potentials", exact: true }).count(), 0, "no self-return link");
    await host.getByRole("link", { name: "Return to question" }).press("Enter");
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part a" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), written);
    assert.match(await host.locator(".osm-feedback").innerText(), /site has not marked your writing/i);
    await host.getByRole("link", { name: /Continue: Cellulose and the apoplast · part b/ }).press("Enter");
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part b" }).waitFor();
    await host.getByRole("link", { name: /Back: Cellulose and the apoplast · part a/ }).press("Enter");
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part a" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), written);
    await page.reload();
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part a" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), written);
    await go("challenge", "challenge-apoplast-e");
    await host.getByRole("textbox").fill("Water can also cross living cell membranes.");
    await host.getByRole("button", { name: "Review answer" }).press("Enter");
    await host.getByRole("link", { name: /Continue: The Casparian strip and mineral uptake · part a/ }).press("Enter");
    await host.getByRole("heading", { name: "The Casparian strip and mineral uptake · part a" }).waitFor();
    await host.getByRole("link", { name: /Back: Cellulose and the apoplast · part e/ }).press("Enter");
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part e" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "Water can also cross living cell membranes.");
    await page.goto(`${app}#plant-transport?route=challenge&task=challenge-apoplast-a&from=revise-evidence`);
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part a" }).waitFor();
    assert.match(await host.getByRole("link", { name: "The Casparian strip and mineral uptake", exact: true }).getAttribute("href"), /from=revise-evidence/);
    assert.equal(errors.length, 0, errors.join("\n"));
  } finally { await page.close(); }

  const blocked = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await blocked.addInitScript(() => Object.defineProperty(window, "sessionStorage", { configurable: true, get() { throw new Error("Storage blocked"); } }));
    await blocked.goto(`${app}#plant-transport?route=challenge&task=challenge-apoplast-a`);
    const host = blocked.locator("#plant-transport-pilot");
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part a" }).waitFor();
    assert.match(await host.locator(".osm-storage").innerText(), /kept on this page only/i);
    await host.getByRole("textbox").fill("A draft in memory");
    await host.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Retrieve a link in xylem transport" }).waitFor();
    await host.getByRole("link", { name: "Challenge", exact: true }).press("Enter");
    await host.getByRole("heading", { name: "Cellulose and the apoplast · part a" }).waitFor();
    assert.equal(await host.getByRole("textbox").inputValue(), "A draft in memory");
  } finally { await blocked.close(); }

  for (const [label, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow-phone", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    const host = capture.locator("#plant-transport-pilot");
    const output = state => `/tmp/narajos-plant-${label}-${state}.png`;
    try {
      await capture.goto(`${app}#plant-transport?route=learn&task=learn-tissues`);
      await host.getByRole("heading", { name: "Compare transport tissues" }).waitFor();
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${label}: page overflow`);
      const diagram = host.getByRole("region", { name: "Scrollable plant transport tissue diagram" });
      assert(await diagram.isVisible());
      if (width < 500) {
        assert(await diagram.evaluate(el => el.scrollWidth > el.clientWidth), `${label}: the wide diagram should scroll locally`);
        await diagram.focus();
        await capture.keyboard.press("ArrowRight");
        await capture.waitForFunction(el => el.scrollLeft > 0, await diagram.elementHandle(), { timeout: 3000 });
      }
      await capture.screenshot({ path: output("opening") });
      await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      await host.locator(".osm-hints").evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("hint") });
      await host.locator('.osm-hints button.context-vocabulary-term[data-vocabulary-term="xylem"]').press("Enter");
      await capture.locator("dialog.vocabulary-panel[open] .vocabulary-meaning").waitFor();
      await capture.screenshot({ path: output("hint-glossary") });
      await capture.keyboard.press("Escape");
      await host.getByRole("radio", { name: "Its lignified walls" }).check();
      await host.getByRole("button", { name: "Check answer" }).press("Enter");
      await host.locator(".osm-feedback").evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("feedback") });
      await capture.goto(`${app}#plant-transport?route=challenge&task=challenge-casparian-a`);
      await host.getByRole("heading", { name: "The Casparian strip and mineral uptake · part a" }).waitFor();
      await host.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      await host.getByRole("textbox").fill("The strip blocks the wall pathway.");
      await host.getByRole("button", { name: "Review answer" }).press("Enter");
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${label}: challenge overflows`);
      await host.locator(".osm-feedback").evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("challenge-review") });
      await host.getByRole("region", { name: "Scrollable diagram of routes through a root" }).evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("root-diagram") });
      await capture.goto(`${app}#plant-transport?route=challenge&task=challenge-root-pressure-b`);
      await host.getByRole("heading", { name: "Root pressure and respiration · part b" }).waitFor();
      const table = host.getByRole("region", { name: "Scrollable illustrative data table" });
      if (width === 320) {
        assert(await table.evaluate(el => el.scrollWidth > el.clientWidth), "narrow phone: data table should scroll locally");
        await table.focus();
        await capture.keyboard.press("ArrowRight");
        await capture.waitForFunction(el => el.scrollLeft > 0, await table.elementHandle(), { timeout: 3000 });
      }
      await table.evaluate(el => el.scrollIntoView({ block: "center" }));
      await capture.screenshot({ path: output("data-table") });
      await capture.goto(`${app}#plant-transport?route=challenge&task=challenge-tracer-a`);
      await host.getByRole("heading", { name: "Aphid stylets and labelled carbon · part a", exact: true }).waitFor();
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${label}: tracer context reflows`);
      const tracerTable = host.getByRole("region", { name: "Scrollable illustrative data table" });
      assert(await tracerTable.evaluate(el => el.scrollWidth <= el.clientWidth + 2), `${label}: tracer columns fit`);
      await capture.screenshot({ path: output("tracer-bookmark") });
    } finally { await capture.close(); }
  }
  console.log("Plant transport routes, calculations, self-review, support, continuity and viewports passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { chromium } = await import("playwright");
  const { servePublic } = await import("./browser-test-site.mjs");
  const { server, base } = await servePublic();
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
    await checkPlantTransportPilot(browser, base);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
