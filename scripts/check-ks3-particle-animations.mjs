import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  for (const width of [320, 768, 1280]) {
    for (const motion of ["no-preference", "reduce"]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: motion });
      for (const guided of ["", "&guided=1"]) {
        await page.goto(`${base}/ks3/lesson/?topic=states-of-matter${guided}`);
        const groups = page.locator(".ks3-particle-models");
        assert.equal(await groups.count(), 3);
        assert.equal(await groups.nth(0).locator("figure").count(), 2);
        const figures = groups.locator("figure");
        assert.equal(await figures.count(), 4);
        for (const [index, name] of ["solid-cool", "solid-warm", "liquid", "gas"].entries()) {
          const image = figures.nth(index).locator("img");
          await image.evaluate(element => element.decode());
          assert.match(await image.evaluate(element => element.currentSrc), new RegExp(`${name}${motion === "reduce" ? "-still\\.png" : "\\.gif"}$`));
          assert.equal(await image.evaluate(element => element.naturalWidth), 360);
          assert(await figures.nth(index).locator("figcaption").innerText());
        }
        for (const group of await groups.all()) {
          const control = group.getByRole("button");
          // A small symbol on the drawing, not a full-width button, with a short line underneath.
          const size = await control.boundingBox();
          assert(size.width >= 44 && size.width <= 48 && size.height >= 44 && size.height <= 48, "pause control is a small touch target");
          assert.equal(await group.locator("figure").last().getByRole("button").count(), 1);
          assert.match(await group.locator(".ks3-particle-note").innerText(), /^Models?, not to scale\./);
          if (motion !== "reduce") await control.press("Enter");
          for (const image of await group.locator("img").all()) { await image.evaluate(el => el.decode()); assert.match(await image.evaluate(el => el.currentSrc), /-still\.png$/); }
          await control.press("Enter");
          for (const image of await group.locator("img").all()) { await image.evaluate(el => el.decode()); assert.match(await image.evaluate(el => el.currentSrc), /\.gif$/); }
          await control.press("Enter");
        }
        const x = await groups.first().locator("figure").evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().x));
        assert(x[1] > x[0], "solid models should be side by side");
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2), false);
      }
      await page.close();
    }
  }
  console.log("KS3 particle animations passed desktop, tablet, phone, guided and reduced-motion checks.");
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
