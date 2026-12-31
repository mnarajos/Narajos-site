/* Each A-level and Human Biology equation card still finds its place: the step sentence or key-ideas line that it replaces or follows. */
import assert from "node:assert/strict";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

const {server, base} = await servePublic();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({viewport: {width: 320, height: 800}});
  for (const route of ["a3-lungdata", "a3-heart", "a5-chromat"]) {
    await page.goto(base + "/alevel/#catchup-" + route);
    await page.reload();
    await page.locator("main .equation-card").first().waitFor({state: "attached", timeout: 15000});
    assert.equal(await page.locator("main .equation-card").count(), 1, route);
  }
  // Every step pattern must still match the step's text.
  await page.goto(base + "/alevel/#exam-a5prodeff");
  await page.waitForFunction(() => window.ALevelEquationCards && window.ALevelTeachingFamilies);
  const results = await page.evaluate(() => [["a2micro", 1], ["a2mitindex", 3], ["a4biodiv", 2], ["a5prodeff", 1], ["a5prodeff", 2], ["a5prodeff", 4], ["a7recapture", 3]].map(([id, index]) => {
    const text = window.ALevelTeachingFamilies[id].model[index];
    const nodes = window.ALevelEquationCards.step(id, index, text);
    const host = document.createElement("div");
    host.style.width = "280px";
    host.append(...nodes);
    document.querySelector("main").append(host);
    const out = {id: id + ":" + index, cards: host.querySelectorAll(".equation-card").length, replaced: (host.querySelector(":scope > p")?.textContent || "") !== text, wide: host.scrollWidth > 281};
    host.remove();
    return out;
  }));
  for (const result of results) assert.deepEqual(result, {id: result.id, cards: 1, replaced: true, wide: false});
  // Human Biology: every teaching paragraph that an entry names still reads the same.
  await page.setViewportSize({width: 390, height: 844});
  for (const route of ["f171/2.2.lines", "f170/2.2.3.heartchecks", "f170/1.1.2/3", "f174/a4", "f170/1.1.2", "f170/2.2.3"]) {
    await page.goto("about:blank");
    await page.goto(base + "/human-biology/#catchup/" + route);
    await page.locator("main .equation-card").first().waitFor({state: "attached", timeout: 30000}).catch(() => {});
    assert.equal(await page.locator("main .equation-card").count(), 1, route);
  }
  console.log("Equation cards OK");
} finally {
  await browser.close();
  server.close();
}
