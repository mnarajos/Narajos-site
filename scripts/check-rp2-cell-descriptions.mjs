import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
try {
  for (const variant of [0, 1]) for (const width of [320, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await page.addInitScript(v => localStorage.setItem("kst-rp2-v1", JSON.stringify({ st: { area: "apply", sec: 5, adv: {}, vr: { a1: v } }, runs: [], cid: 0 })), variant);
    await page.goto(base + "/alevel/root-tip-mitosis/");
    const figure = page.locator("#p-task .pfig").first();
    await figure.waitFor();
    const names = await figure.getByRole("img").evaluateAll(nodes => nodes.map(node => node.getAttribute("aria-label")));
    assert.equal(names.length, 4);
    for (const [index, name] of names.entries()) {
      assert.match(name, new RegExp(`^Cell ${"ABCD"[index]}: .+`));
      assert.doesNotMatch(name, /anaphase|metaphase|telophase|interphase/i);
    }
    const input = page.getByText(variant ? "Cell B" : "Cell C", { exact: true }).locator("..").locator("input");
    await input.focus();
    await page.keyboard.press("Space");
    await page.getByRole("button", { name: "Check", exact: true }).focus();
    await page.keyboard.press("Enter");
    assert.match(await page.locator("#tasks").innerText(), /Correct\./);
    await page.close();
  }
  console.log("RP2 unfamiliar cell descriptions and both question variants passed.");
} finally {
  await browser.close();
  server.close();
}
