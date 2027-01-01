import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";
const { server, base } = await servePublic();
const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
try {
  const page = await browser.newPage();
  await page.goto(base + "/alevel/root-tip-mitosis/");
  for (const stages of [["I"], ["P"], ["M"], ["A"], ["T"], ["I", "M"]]) {
    const layers = await page.evaluate(stages => {
      const cells = stages.map((ob, i) => ({ ob, x: 50 + i * 35, y: 80, a: 0, ax: 0, w: 24, h: 32, r: 6, nx: 50 + i * 35, ny: 80, pg: 0.5 }));
      return [1, 2, 3, 4].map(layer => {
        const template = document.createElement("template");
        template.innerHTML = window.__rp2.modelDrawing({ cells }, cells.map((_, i) => i), layer);
        const svg = template.content.querySelector("svg");
        return { description: svg.getAttribute("aria-label"), text: svg.textContent };
      });
    }, stages);
    assert.match(layers[0].description, new RegExp(`${stages.length} selected cell`));
    assert.match(layers[0].description, /outlines only/i);
    assert.doesNotMatch(layers[1].description, /Ruled label lines|Scale bar/);
    assert.match(layers[2].description, /Ruled label lines identify/);
    assert.match(layers[3].description, /Scale bar: 10 micrometres/);
    for (const label of ["cell wall", "nucleus", "nucleolus", "condensing chromosomes", "chromosomes on the equator", "chromatids moving to the poles", "cell plate forming", "new nucleus forming"]) {
      if (layers[2].text.includes(label)) assert(layers[2].description.includes(label), `Missing visible label: ${label}`);
    }
  }
  console.log("RP2 model drawing descriptions follow the displayed stages and labels.");
} finally {
  await browser.close();
  server.close();
}
