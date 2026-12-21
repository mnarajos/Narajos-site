import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

const {server, base} = await servePublic();
const executablePath = process.env.CHROMIUM_PATH || (!existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
const browser = await chromium.launch({headless: true, ...(executablePath ? {executablePath} : {})});
try {
  for (const width of [390, 1280]) {
    const context = await browser.newContext({viewport: {width, height: 900}, reducedMotion: "reduce"});
    const page = await context.newPage();
    await page.route(/^https:\/\/(fonts|www\.youtube)/, route => route.abort());
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const year of [7, 8]) {
      await page.goto(`${base}/science-catch-up/?year=${year}`);
      const paths = await page.locator(".school-topic-list > li").evaluateAll(rows => rows.map(row => row.querySelector("a").href));
      assert.equal(paths.length, year === 7 ? 12 : 13, `Year ${year}: lesson inventory`);
      for (const [index, path] of paths.entries()) {
        await page.goto(path);
        await page.locator(".ks3-lesson [data-catchup-check]").first().waitFor();
        const writing = page.locator("[data-ks3-transfer]");
        const draft = `Draft for Year ${year}, lesson ${index + 1}, ${width}px`;
        assert.equal(await writing.count(), 1, `${path}: one writing task`);
        assert(await writing.isVisible(), `${path}: Learn writing visible`);
        const answer = writing.locator("textarea").first();
        assert.equal(await answer.count(), 1, `${path}: written response input available`);
        const review = writing.locator("details").filter({has: page.locator('summary:text-matches("^Compare your (answer|explanation)$")')});
        assert.equal(await review.count(), 1, `${path}: model review available`);
        assert.equal(await review.evaluate(node => node.open), false, `${path}: model initially concealed`);
        await answer.fill(draft);
        const routes = page.getByRole("navigation", {name: "Learning routes"});
        const challenge = routes.getByRole("link", {name: "Challenge", exact: true});
        await challenge.focus(); await page.keyboard.press("Enter");
        if (await page.locator("[data-ks3-challenge]").count()) {
          // Lessons with an authored step-by-step Challenge show it here; the written task stays in Learn.
          assert(await page.locator("[data-ks3-challenge]").isVisible(), `${path}: guided Challenge visible`);
          assert.equal(await writing.isVisible(), false, `${path}: written task stays in Learn`);
        } else {
          assert(await writing.isVisible(), `${path}: Challenge writing visible`);
          assert.equal(await answer.inputValue(), draft, `${path}: draft follows Challenge`);
          assert.equal(await review.evaluate(node => node.open), false, `${path}: model stays concealed`);
        }
        await routes.getByRole("link", {name: "Revise", exact: true}).click();
        assert.equal(await writing.isVisible(), false, `${path}: writing hidden in Revise`);
        await page.getByRole("button", {name: "Reteach", exact: true}).click();
        assert.equal(await writing.isVisible(), false, `${path}: writing hidden during Reteach`);
        await page.getByRole("button", {name: "Return to question", exact: true}).first().click();
        const learn = routes.getByRole("link", {name: "Learn", exact: true});
        await learn.focus(); await page.keyboard.press("Enter");
        assert(await writing.isVisible(), `${path}: Learn writing restored`);
        assert.equal(await answer.inputValue(), draft, `${path}: draft returns to Learn`);
        await page.reload();
        assert.equal(await answer.inputValue(), draft, `${path}: Learn draft restored after reload`);
        assert.equal(await review.evaluate(node => node.open), false, `${path}: model concealed after reload`);
        await review.locator("summary").focus(); await page.keyboard.press("Enter");
        assert.equal(await review.evaluate(node => node.open), true, `${path}: model review works by keyboard`);
        const direct = new URL(path); direct.searchParams.set("route", "challenge");
        await page.goto(direct.href);
        if (await page.locator("[data-ks3-challenge]").count()) {
          assert(await page.locator("[data-ks3-challenge]").isVisible(), `${path}: direct guided Challenge entry`);
        } else {
          assert(await writing.isVisible(), `${path}: direct Challenge entry`);
          assert.equal(await answer.inputValue(), draft, `${path}: direct Challenge retains draft`);
          assert.equal(await review.evaluate(node => node.open), false, `${path}: direct entry conceals model`);
        }
        await page.goBack();
        assert(await writing.isVisible(), `${path}: browser return to Learn`);
        assert.equal(await answer.inputValue(), draft, `${path}: browser return retains draft`);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${path}: no horizontal overflow at ${width}px`);
      }
    }
    assert.deepEqual(errors, [], `No page errors at ${width}px`);
    await context.close();
  }
  console.log("All Year 7–8 Learn, Revise, Reteach and Challenge writing routes, keyboard review and saved drafts passed at 390 and 1280 px.");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
