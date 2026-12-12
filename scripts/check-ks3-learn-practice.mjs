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
    // Learn checks sit inline beside the teaching, each with one Check action.
    const inline = page.locator(".ks3-lesson [data-catchup-check]");
    assert.equal(await inline.count(), 2, `${id}: two inline checks`);
    for (const card of await inline.all()) {
      assert.match(await card.locator(".ks3-question-label").innerText(), /^Question \d of 2$/, `${id}: marked as a question`);
      await card.locator("button[data-correct]").click();
      assert.equal(await card.locator(".ks3-check-button").count(), 1, `${id}: one Check action`);
      await card.locator(".ks3-check-button").click();
      assert.equal(await card.locator('[data-learning-feedback="correct"]').count(), 1, `${id}: inline answer checked`);
    }
    const writing = page.locator("[data-ks3-transfer]");
    assert(await writing.isVisible(), `${id}: written application is visible in Learn`);
    assert((await writing.innerText()).includes(prompt), `${id}: authored writing prompt`);
    const draft = `A saved response for ${id}`;
    await writing.getByLabel("Your answer").fill(draft);
    await page.getByRole("navigation", {name: "Learning routes"}).getByRole("link", {name: "Challenge", exact: true}).click();
    assert(await writing.isVisible(), `${id}: the same writing task is available in Challenge`);
    assert.equal(await writing.getByLabel("Your answer").inputValue(), draft, `${id}: draft follows the route`);
    await writing.getByText("Compare your answer", {exact: true}).click();
    assert((await writing.innerText()).includes(model), `${id}: model comparison`);
    await page.reload();
    assert.equal(await writing.getByLabel("Your answer").inputValue(), draft, `${id}: draft restored`);
  }
  console.log("KS3 inline Learn checks and written drafts passed for Speed and Moments.");
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
