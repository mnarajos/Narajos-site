/* Human Biology course skin: no text may be lost in dark or light mode.
   Visits every route the app links to, in the device's dark colour scheme,
   and a sample in light. On each page it also chooses an option and opens
   Check, Hint, Reteach and Show answer where present, and opens a key-term
   pop-up on a sample. See docs/course-skin-standard.md. */
import assert from "node:assert/strict";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";

const WORKERS = 4;
const MAX_DEPTH = 3;
const LIGHT_EVERY = 5;
const POPUP_EVERY = 5;
const { server, base } = await servePublic();
let browser;

/* In dark mode a diagram, photograph, graph or video must sit on a light
   panel, because its labels are drawn in dark ink. */
function mediaOnDark() {
  const parse = value => {
    let m = value.match(/color\(srgb ([^)]+)\)/);
    if (m) { const p = m[1].split(/[ ,/]+/).map(Number); return { r: p[0] * 255, g: p[1] * 255, b: p[2] * 255, a: p.length > 3 ? p[3] : 1 }; }
    m = value.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const luminance = c => [c.r, c.g, c.b].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; })
    .reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
  const found = [];
  for (const el of document.querySelectorAll("main svg, main img, main canvas, main video")) {
    if (el.closest("svg") !== el && el.closest("svg")) continue;
    const box = el.getBoundingClientRect();
    if (box.width < 110 || box.height < 70) continue;
    let hidden = false, background = null;
    for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.display === "none" || style.visibility === "hidden") { hidden = true; break; }
      const colour = parse(style.backgroundColor);
      if (!background && colour && colour.a >= .9) background = colour;
    }
    if (hidden || !background) continue;
    if (luminance(background) < .6) found.push(`${el.tagName.toLowerCase()} in .${(el.parentElement.className.baseVal ?? el.parentElement.className).toString().trim().split(/\s+/).join(".")}`);
  }
  return found;
}

try {
  browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined });
  const contexts = {
    dark: await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: "dark", reducedMotion: "reduce" }),
    light: await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: "light", reducedMotion: "reduce" })
  };
  for (const context of Object.values(contexts)) await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());

  const issues = [];
  const depth = new Map([["#home", 0]]);
  const queue = ["#home"];
  let visited = 0, lightVisited = 0, active = 0;

  async function contrast(page, label) {
    const found = await page.evaluate(async () => (await axe.run({ runOnly: ["color-contrast"] })).violations
      .flatMap(rule => rule.nodes.map(node => `${node.target.join(" ")} :: ${(node.any[0]?.message || "").slice(0, 110)}`)));
    for (const item of found) issues.push(`${label} :: ${item}`);
  }
  async function press(locator) {
    try {
      if (await locator.count() && await locator.first().isVisible()) { await locator.first().click({ timeout: 800 }); return true; }
    } catch { /* The control is optional on this page. */ }
    return false;
  }
  async function check(route, scheme, index) {
    const page = await contexts[scheme].newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(String(error).slice(0, 100)));
    page.on("dialog", dialog => dialog.accept());
    try {
      await page.goto(`${base}/human-biology/${route}`, { waitUntil: "load" });
      await page.waitForTimeout(700);
      const links = scheme === "dark" ? await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute("href")).filter(href => href.length > 1 && href !== "#main"))]) : [];
      await page.locator("main details:not([open])").evaluateAll(all => all.forEach(detail => { detail.open = true; }));
      await page.addScriptTag({ content: axe.source });
      await contrast(page, `${scheme} ${route}`);
      if (scheme === "dark") for (const item of await page.evaluate(mediaOnDark)) issues.push(`dark ${route} :: picture on a dark background: ${item}`);
      await press(page.locator("main label.k-option, main label.hb-teach-option"));
      let changed = false;
      for (const name of ["Check", "Hint", "Reteach", "Show answer"]) changed = await press(page.getByRole("button", { name, exact: true })) || changed;
      if (changed) await contrast(page, `${scheme} ${route} after Check, Hint, Reteach and Show answer`);
      if (index % POPUP_EVERY === 0 && await press(page.locator("main button.context-vocabulary-term"))) {
        await page.waitForTimeout(300);
        await contrast(page, `${scheme} ${route} key-term pop-up`);
      }
      for (const error of errors) issues.push(`${scheme} ${route} :: page error: ${error}`);
      return links;
    } finally {
      await page.close();
    }
  }
  async function worker() {
    for (;;) {
      const route = queue.shift();
      if (route === undefined) {
        if (!active) return;
        await new Promise(done => setTimeout(done, 50));
        continue;
      }
      active++;
      try {
        const index = visited++;
        const links = await check(route, "dark", index);
        if (depth.get(route) < MAX_DEPTH) for (const link of links) if (!depth.has(link)) { depth.set(link, depth.get(route) + 1); queue.push(link); }
        if (index % LIGHT_EVERY === 0) { lightVisited++; await check(route, "light", index); }
      } finally {
        active--;
      }
    }
  }
  await Promise.all(Array.from({ length: WORKERS }, worker));

  assert(visited > 100, `Expected to reach the Human Biology lesson routes, but only visited ${visited}.`);
  const unique = [...new Set(issues)];
  assert.equal(unique.length, 0, `${unique.length} contrast or display problems in the Human Biology skin:\n${unique.slice(0, 40).join("\n")}`);
  console.log(`Human Biology skin contrast passed: ${visited} routes in dark mode and ${lightVisited} in light mode at 390px, with answered questions, hints, reteach, shown answers and key-term pop-ups.`);
} finally {
  await browser?.close();
  await new Promise(done => server.close(done));
}
