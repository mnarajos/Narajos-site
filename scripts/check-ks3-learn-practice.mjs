import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

const {server, base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless: true, ...(!existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium") ? {executablePath: "/usr/bin/chromium"} : {})});
  const page = await browser.newPage({viewport: {width: 390, height: 844}, hasTouch: true});
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  for (const [id, prompt, model] of [
    ["journey-speed", "60 m in 30 s", "Both average 2 m/s"],
    ["balanced-moments", "20 N weight", "2 m from the pivot"]
  ]) {
    await page.goto(`${base}/ks3/lesson/?topic=${id}&guided=1`);
    await page.getByText("More practice", {exact: true}).click();
    const guided = page.locator("[data-ks3-guided-practice]");
    assert(await guided.locator(".school-guided-prompt").isVisible(), `${id}: guided cue`);
    if (id === "balanced-moments") assert(await guided.locator("svg, img, figure").count(), `${id}: guided diagram`);
    await guided.locator("button[data-correct]").click();
    assert.equal(await guided.locator(".ks3-check-button").count(), 1, `${id}: one Check action`);
    await guided.locator(".ks3-check-button").click();
    assert.equal(await guided.locator('[data-learning-feedback="correct"]').count(), 1, `${id}: guided answer checked`);
    const writing = page.locator("[data-ks3-transfer]");
    assert((await writing.innerText()).includes(prompt), `${id}: authored writing prompt`);
    const draft = `A saved response for ${id}`;
    await writing.getByLabel("Your answer").fill(draft);
    await writing.getByText("Compare your answer", {exact: true}).click();
    assert((await writing.innerText()).includes(model), `${id}: model comparison`);
    await page.reload();
    await page.getByText("More practice", {exact: true}).click();
    assert.equal(await writing.getByLabel("Your answer").inputValue(), draft, `${id}: draft restored`);
  }
  console.log("Both KS3 guided practices and written drafts passed.");
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
