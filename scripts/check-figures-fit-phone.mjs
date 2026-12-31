import assert from "node:assert/strict";
import {existsSync, readdirSync, readFileSync, statSync} from "node:fs";
import {join} from "node:path";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

// Site-wide rule (owner decision, 18 December 2026; diagram standard §10, rule V11):
// a figure fits the width of the screen, never scrolls sideways, and has no enlarge,
// magnify, zoom or view-full-size button. Phone users zoom the page themselves.
// This check opens every static page, every A-level Learn and lesson route, the
// Human Biology teaching routes and the GCSE and KS3 lesson routes at phone width.
// Tables may still scroll inside their own labelled area, so only figures are tested.
// It also checks that the course logo and the Narajos home control in a page header do not touch.

const WIDTHS = (process.env.FIT_WIDTHS || "320").split(",").map(Number);
const ENLARGE_WORDS = /\b(enlarge|enlarged diagram|view larger|view full size|full[- ]size|magnify|zoom in)\b/i;
// Lesson content, not a figure control: these reveal a different, closer picture as part of the teaching.
const CONTENT_REVEALS = /^(zoom in on (a cheek cell|the lung))$/i;

function staticPages(dir = "") {
  const found = [];
  for (const name of readdirSync(join("public", dir))) {
    const rel = join(dir, name);
    if (statSync(join("public", rel)).isDirectory()) found.push(...staticPages(rel));
    else if (name === "index.html") found.push("/" + dir + (dir ? "/" : ""));
  }
  return found;
}

function humanBiologyRoutes() {
  const ids = new Set();
  for (const file of readdirSync("public/human-biology").filter(name => name.endsWith(".js"))) {
    for (const match of readFileSync(join("public/human-biology", file), "utf8").matchAll(/(?<![0-9a-z])(f17[0-9]\/[0-9]+\.[0-9]+\.[0-9]+)/g)) ids.add(match[1]);
  }
  return [...ids].sort().map(id => "/human-biology/#catchup/" + id);
}

// Runs in the page. Returns a list of problems.
function findProblems([enlargeSource, revealSource]) {
  const enlarge = new RegExp(enlargeSource, "i"), reveal = new RegExp(revealSource, "i");
  const vw = innerWidth, problems = [];
  const label = el => (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "") || el.tagName.toLowerCase();
  const visible = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden"; };
  if (document.documentElement.scrollWidth > vw + 2) problems.push("page scrolls sideways (" + document.documentElement.scrollWidth + " > " + vw + ")");
  // Header: a course logo and the Narajos home control share one row with a gap of at least 8 px between them.
  for (const home of document.querySelectorAll("header.top > .top-inner > a.narajos-home")) {
    const brand = home.parentElement.querySelector(":scope > a.brand");
    if (!brand) continue;
    const h = home.getBoundingClientRect(), range = document.createRange();
    range.selectNodeContents(brand);
    for (const b of range.getClientRects()) {
      const sameRow = Math.min(b.bottom, h.bottom) - Math.max(b.top, h.top) > 0;
      if (b.width > 0 && sameRow && b.right > h.left - 8 && b.left < h.right + 8) { problems.push("header: the course logo touches the Narajos home control"); break; }
    }
  }
  for (const el of document.querySelectorAll("svg, img, canvas, object")) {
    if (el.closest("button, a, summary, [role=button], nav, header, footer")) continue;
    if (el.tagName.toLowerCase() === "svg" && el.parentElement?.closest("svg")) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 90 || r.height < 40 || !visible(el)) continue;
    if (r.right > vw + 1 || r.left < -1) problems.push("figure runs off the screen: " + label(el) + " " + Math.round(r.left) + ".." + Math.round(r.right));
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const overflow = getComputedStyle(a).overflowX;
      if (/(auto|scroll)/.test(overflow) && a.scrollWidth > a.clientWidth + 1) {
        problems.push("figure scrolls sideways: " + label(a) + " " + a.scrollWidth + " > " + a.clientWidth + " holding " + label(el));
        break;
      }
    }
  }
  for (const el of document.querySelectorAll("button, a, [role=button], summary")) {
    const text = ((el.textContent || "") + " " + (el.getAttribute("aria-label") || "")).replace(/\s+/g, " ").trim();
    if (enlarge.test(text) && !reveal.test((el.textContent || "").trim()) && visible(el)) problems.push("enlarge control: " + text.slice(0, 70));
  }
  return problems;
}

async function collectRoutes(browser, base, seeds, depth, pattern) {
  const page = await (await browser.newContext({viewport: {width: 375, height: 800}})).newPage();
  const seen = new Set(), keep = new Set(), queue = seeds.map(seed => [seed, 0]);
  while (queue.length) {
    const [url, level] = queue.shift();
    if (seen.has(url)) continue;
    seen.add(url);
    try {
      await page.goto(base + url, {waitUntil: "load", timeout: 20000});
      await page.waitForTimeout(250);
      keep.add(url);
      if (level >= depth) continue;
      for (const href of await page.evaluate(() => [...document.querySelectorAll("a[href]")].map(a => a.getAttribute("href")))) {
        let target;
        try { target = new URL(href, base + url); } catch { continue; }
        if (target.origin !== base || /\.(webp|png|svg|pdf|jpg)$/.test(target.pathname)) continue;
        const path = target.pathname + target.search + target.hash;
        if (pattern.test(path) && !seen.has(path)) queue.push([path, level + 1]);
      }
    } catch (_) { /* a page that cannot load is reported by the other checks */ }
  }
  await page.context().close();
  return [...keep];
}

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium") ? {executablePath: "/usr/bin/chromium"} : {});
try {
  const alevel = (await collectRoutes(browser, base, ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "p3s", "p3e", "p3w"].map(topic => "/alevel/#topic-" + topic), 1, /^\/alevel\/#(catchup|lesson)-[a-z0-9-]+(\?.*)?$/))
    .filter(url => /#(catchup|lesson)-/.test(url)).map(url => url.split("?")[0]);
  const courses = (await collectRoutes(browser, base, ["/gcse/", "/science-catch-up/", "/science-practice/"], 2, /^\/(gcse|ks3|science-catch-up|science-practice)\//))
    .filter(url => /lesson|topic=|guided=/.test(url));
  const urls = [...new Set([...staticPages(), ...alevel, ...courses, ...humanBiologyRoutes()])];
  assert(alevel.length > 150, "A-level lesson routes should be found (" + alevel.length + ")");
  assert(courses.length > 40, "GCSE and KS3 lesson routes should be found (" + courses.length + ")");

  const failures = [];
  const queue = urls.flatMap(url => WIDTHS.map(width => [url, width]));
  let finished = 0;
  const workers = [0, 1, 2, 3].map(async () => {
    const context = await browser.newContext({viewport: {width: WIDTHS[0], height: 800}, reducedMotion: "reduce"});
    const page = await context.newPage();
    while (queue.length) {
      const [url, width] = queue.shift();
      try {
        await page.setViewportSize({width, height: 800});
        await page.goto(base + url, {waitUntil: "load", timeout: 20000});
        await page.waitForTimeout(350);
        for (const problem of await page.evaluate(findProblems, [ENLARGE_WORDS.source, CONTENT_REVEALS.source]))
          failures.push(url + " at " + width + "px: " + problem);
      } catch (error) {
        failures.push(url + " at " + width + "px: could not be checked (" + String(error).slice(0, 80) + ")");
      }
      finished += 1;
    }
    await context.close();
  });
  await Promise.all(workers);
  assert.deepEqual(failures, [], "Figures must fit the screen width with no sideways scroll and no enlarge button:\n" + failures.slice(0, 40).join("\n"));
  console.log(`Figures fit the screen at ${WIDTHS.join(", ")} px on ${urls.length} pages (${alevel.length} A-level, ${courses.length} GCSE and KS3, ${humanBiologyRoutes().length} Human Biology); no enlarge buttons.`);
} finally {
  await browser.close();
  server.close();
}
