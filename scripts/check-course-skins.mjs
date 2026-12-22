/* Course skins for A-level, GCSE and KS3: no text may be lost in dark or
   light mode, and every picture must sit on a light panel in dark mode.
   Follows the links each course offers. Every route is opened in dark mode;
   contrast is measured on a regular sample of them, a smaller sample is
   repeated in light mode, and on some an option is chosen and Check, Hint,
   Reteach, Show answer and a key-term pop-up are opened first.
   Human Biology has its own check (check-human-biology-skin.mjs).
   See docs/course-skin-standard.md. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";

/* The generated Learn stylesheet must match its sources, so a new hard-coded
   colour in a shared stylesheet cannot be forgotten. */
const fresh = join(tmpdir(), "course-skin-learn-generated.css");
execFileSync("sh", ["scripts/generate-course-skin-learn.sh", fresh]);
assert.equal(readFileSync("public/assets/course-skin-learn-generated.css", "utf8"), readFileSync(fresh, "utf8"),
  "public/assets/course-skin-learn-generated.css is out of date. Run: sh scripts/generate-course-skin-learn.sh");

const COURSES = [
  { key: "alevel", name: "A-level app", start: ["/alevel/"], allow: /^\/alevel\/$/, depth: 3, every: 6, minimum: 300 },
  { key: "gcse", name: "GCSE app", start: ["/gcse/"], allow: /^\/gcse\/$/, depth: 4, every: 6, minimum: 300 },
  { key: "learn", name: "KS3 and GCSE Learn pages", start: ["/ks3/", "/science-catch-up/", "/science-catch-up/?year=7", "/science-catch-up/?year=8", "/science-catch-up/?year=9", "/science-catch-up/?year=10", "/science-catch-up/?year=11"], allow: /^\/(?:ks3|science-catch-up)\//, depth: 1, every: 1, minimum: 80 }
];
/* SKIN_COURSE=alevel|gcse|learn checks one course, so the three can run side by side on CI.
   With no value every course is checked, as before. */
const ONLY = process.env.SKIN_COURSE || "";
const SELECTED = ONLY ? COURSES.filter(course => course.key === ONLY) : COURSES;
assert(SELECTED.length > 0, `Unknown SKIN_COURSE "${ONLY}". Use one of: ${COURSES.map(course => course.key).join(", ")}.`);
const ROUTE_LIMIT_MS = 90000; // far above a normal route (under 5 s); see bounded()
const LIGHT_EVERY = 6;     // of the measured routes
const INTERACT_EVERY = 8;  // of the measured routes
const WORKERS = 2;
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
  const contexts = {};
  for (const scheme of ["dark", "light"]) {
    contexts[scheme] = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: scheme, reducedMotion: "reduce" });
    await contexts[scheme].route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  }
  const issues = [];
  const summary = [];

  for (const course of SELECTED) {
    const depth = new Map(course.start.map(route => [route, 0]));
    const queue = [...course.start];
    const pages = new Map();
    let visited = 0, measured = 0, light = 0, active = 0;

    async function contrast(page, label) {
      // Measure resting colours, not the hover colour left by the last click.
      await page.mouse.move(0, 0);
      await page.waitForTimeout(200);
      const found = await page.evaluate(async () => (await axe.run({ runOnly: ["color-contrast"] })).violations
        .flatMap(rule => rule.nodes.map(node => `${node.target.join(" ").slice(0, 120)} :: ${(node.any[0]?.message || "").slice(0, 110)}`)));
      for (const item of found) issues.push(`${label} :: ${item}`);
    }
    async function press(locator) {
      try {
        if (await locator.count() && await locator.first().isVisible()) { await locator.first().click({ timeout: 800 }); return true; }
      } catch { /* The control is optional on this page. */ }
      return false;
    }
    /* Routes inside one app differ only by their hash, so the page is kept
       open and only the hash changes. */
    async function open(route, scheme, worker) {
      const key = scheme + worker;
      const [path, hash] = route.split("#");
      let page = pages.get(key);
      if (page && page.coursePath === path && hash) {
        await page.evaluate(target => { location.hash = target; scrollTo(0, 0); }, "#" + hash);
        await page.waitForTimeout(450);
        return page;
      }
      if (page) await page.close().catch(() => {});
      page = await contexts[scheme].newPage();
      page.on("dialog", dialog => dialog.accept());
      pages.set(key, page);
      await page.goto(base + route, { waitUntil: "load" });
      page.coursePath = path;
      await page.waitForTimeout(800);
      return page;
    }
    async function check(route, scheme, worker, { links = false, measure = true, interact = false } = {}) {
      const page = await open(route, scheme, worker);
      const found = links ? await page.evaluate(() => [...new Set([...document.querySelectorAll("a[href]")].map(a => {
        try { const url = new URL(a.getAttribute("href"), location.href); return url.origin === location.origin ? url.pathname + url.search + url.hash : null; } catch { return null; }
      }).filter(Boolean))]) : [];
      if (!measure) return found;
      await page.locator("main details:not([open])").evaluateAll(all => all.forEach(detail => { detail.open = true; }));
      if (!(await page.evaluate(() => Boolean(window.axe)))) await page.addScriptTag({ content: axe.source });
      await contrast(page, `${scheme} ${route}`);
      if (scheme === "dark") for (const item of await page.evaluate(mediaOnDark)) issues.push(`dark ${route} :: picture on a dark background: ${item}`);
      if (interact) {
        let changed = await press(page.locator("main label.opt, main .ks3-choices button, main .school-check-options label"));
        for (const name of ["Check", "Hint", "Reteach", "Show answer"]) changed = await press(page.getByRole("button", { name, exact: true })) || changed;
        // Wait for the answer panel's fade-in to finish, or mid-fade colours are measured.
        if (changed) { await page.waitForTimeout(900); await contrast(page, `${scheme} ${route} after Check, Hint, Reteach and Show answer`); }
        if (await press(page.locator("main .context-vocabulary-term"))) { await page.waitForTimeout(300); await contrast(page, `${scheme} ${route} key-term pop-up`); }
      }
      return found;
    }
    /* One route may not stall the whole crawl. On CI a route has now and then never finished, and the
       job was cancelled at its 30-minute limit with nothing printed. A route that passes the limit is
       named, its page is reopened and it is tried once more; a second stall is reported as a problem. */
    async function bounded(route, scheme, id, options) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        const run = check(route, scheme, id, options).then(value => ({ value }));
        let timer;
        const limit = new Promise(done => { timer = setTimeout(() => done(null), ROUTE_LIMIT_MS); });
        const result = await Promise.race([run, limit]).finally(() => clearTimeout(timer));
        if (result) return result.value;
        run.catch(() => {});
        console.log(`${course.name}: ${scheme} ${route} did not finish in ${ROUTE_LIMIT_MS / 1000} s (attempt ${attempt}); reopening the page.`);
        const key = scheme + id, stuck = pages.get(key);
        pages.delete(key);
        void stuck?.close().catch(() => {});
      }
      issues.push(`${scheme} ${route} :: did not finish in ${ROUTE_LIMIT_MS / 1000} s, twice`);
      return [];
    }
    async function worker(_, id) {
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
          const measure = index % course.every === 0 || depth.get(route) === 0;
          const sample = measure ? measured++ : -1;
          const interact = measure && sample % INTERACT_EVERY === 0;
          const links = await bounded(route, "dark", id, { links: true, measure, interact });
          if (visited % 100 === 0) console.log(`${course.name}: ${visited} routes opened so far.`);
          if (depth.get(route) < course.depth) for (const link of links) {
            if (depth.has(link) || /#(?:main)?$/.test(link) || !course.allow.test(link.split(/[?#]/)[0])) continue;
            depth.set(link, depth.get(route) + 1);
            queue.push(link);
          }
          if (measure && sample % LIGHT_EVERY === 0) { light++; await bounded(route, "light", id, { interact }); }
        } finally {
          active--;
        }
      }
    }
    await Promise.all(Array.from({ length: WORKERS }, worker));
    for (const page of pages.values()) await page.close().catch(() => {});
    assert(visited >= course.minimum, `Expected to reach the ${course.name} routes, but only visited ${visited}.`);
    summary.push(`${course.name}: ${visited} routes opened, ${measured} measured in dark and ${light} in light`);
  }

  const unique = [...new Set(issues)];
  assert.equal(unique.length, 0, `${unique.length} contrast or display problems in the course skins:\n${unique.slice(0, 40).join("\n")}`);
  console.log(`Course skin contrast passed at 390px. ${summary.join("; ")}.`);
} finally {
  await browser?.close();
  await new Promise(done => server.close(done));
}
