import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  for (const width of [320, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const requests = [];
    page.on("request", request => { if (request.url().endsWith(".gif")) requests.push(request.url()); });
    await page.goto(`${base}/ks3/lesson/?topic=states-of-matter`);
    const section = page.locator("details").filter({ has: page.getByText("Watch particle motion", { exact: true }) });
    await section.locator("summary").focus();
    await page.keyboard.press("Enter");
    assert.equal(await section.getAttribute("open"), "");
    assert.equal(requests.length, 0, "motion must not start on opening, including with reduced motion");
    for (const [index, name] of ["cool solid", "warm solid", "liquid", "gas"].entries()) {
      const play = section.getByRole("button", { name: `Play ${name}` });
      await play.focus();
      await page.keyboard.press("Enter");
      const stop = section.getByRole("button", { name: `Stop ${name}` });
      assert.equal(await stop.count(), 1);
      const image = section.locator("img").nth(index);
      await image.evaluate(element => element.decode());
      assert.match(await image.getAttribute("src"), /\.gif$/);
      assert.equal(await image.evaluate(element => element.naturalWidth), 360);
      await stop.focus();
      await page.keyboard.press("Enter");
      assert.match(await image.getAttribute("src"), /-still\.png$/);
    }
    await section.getByRole("button", { name: "Play liquid" }).click();
    await section.locator("summary").click();
    await page.waitForFunction(element => element.querySelectorAll('img[src$="-still.png"]').length === 4, await section.elementHandle());
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await page.goto(`${base}/ks3/lesson/?topic=states-of-matter&guided=1`);
    const guided = page.locator("details").filter({ has: page.getByText("Watch particle motion", { exact: true }) });
    await guided.locator("summary").click();
    await guided.getByRole("button", { name: "Play liquid" }).click();
    assert(await guided.getByRole("button", { name: "Stop liquid" }).isVisible());
    await guided.getByRole("button", { name: "Stop liquid" }).click();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    await page.close();
  }
  console.log("KS3 particle animation controls passed at phone, tablet and desktop widths.");
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
