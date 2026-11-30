import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const {server, base} = await servePublic();
const course = base + "/gcse/";
const screenshotFolder = process.env.GCSE_NAV_SCREENSHOTS;
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
  (!existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
let browser;
try {
  browser = await chromium.launch({executablePath});
  if (screenshotFolder) await mkdir(screenshotFolder, {recursive: true});
  for (const [name, width, touches] of [["desktop", 1280, false], ["phone", 320, true]]) {
    const context = await browser.newContext({viewport: {width, height: 870}, hasTouch: touches});
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());

    const main = page.getByRole("main");
    const resources = main.getByRole("navigation", {name: "Study resources", exact: true});
    const h1 = text => main.getByRole("heading", {name: text, exact: true, level: 1});
    const within = async (route, title) => {
      await page.waitForURL(course + "#" + route);
      await h1(title).waitFor();
    };
    const activate = locator => touches ? locator.tap() : locator.press("Enter");
    const capture = async label => {
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), page.url());
      if (screenshotFolder) await page.screenshot({path: resolve(screenshotFolder, name + "-" + label + ".png"), animations: "disabled"});
    };
    const activeTier = page.locator("#gcse-tier-summary");
    const gear = page.locator("#gear > summary");

    await page.goto(course);
    await h1("Choose a subject").waitFor();
    assert.equal(await activeTier.innerText(), "Higher");
    assert.equal(await page.getByLabel("Exam tier", {exact: true}).filter({visible: true}).count(), 0);
    await capture("subjects");
    await activate(main.getByRole("navigation", {name: "GCSE Science subjects"}).getByRole("link", {name: /^Physics/}));
    await within("subject-physics", "Physics topics");
    assert.equal(await main.locator(".topics a").count(), 7);
    assert.equal(await main.getByRole("combobox").count(), 0);
    await capture("physics");

    await activate(resources.getByRole("link", {name: "Required practicals", exact: true}));
    await within("practicals-p", "Physics required practicals");
    assert.equal(await main.locator('a[href="#practical-16"]').count(), 1);
    assert.equal(await main.locator('a[href="#practical-4"]').count(), 0);

    await activate(resources.getByRole("link", {name: "Flashcards", exact: true}));
    await within("flashcards-p", "Physics flashcards");
    assert.equal(await main.locator('a[href="#cards-b1"]').count(), 0);
    assert.equal(await main.locator('a[href="#cards-p1"]').count(), 1);
    await capture("flashcards");
    await activate(main.getByRole("navigation", {name: "Flashcards by paper"}).getByRole("link", {name: "Paper 1", exact: true}));
    await within("paperflash-p1", "Flashcard review");
    const queue = await page.evaluate(() => JSON.parse(localStorage.getItem("narajos-gcse-fc-active-v1")).queue);
    assert(queue.length && queue.every(id => /^p[1-4]-/.test(id)), "Physics Paper 1 uses its own topics");
    assert.match(await main.locator(".kr-subtle").first().innerText(), /Physics Paper 1/);
    await capture("physics-paper-cards");
    await activate(main.getByRole("link", {name: /Leave flashcards/}));
    await activate(page.getByRole("button", {name: "Leave", exact: true}));
    await within("flashcards-p", "Physics flashcards");

    await activate(resources.getByRole("link", {name: "By paper", exact: true}));
    await within("papers-p", "Physics papers");
    await activate(main.getByRole("link", {name: "Physics Paper 2", exact: true}));
    await within("paper-p2", "Physics Paper 2");
    assert.equal(await resources.getByRole("link", {name: "Flashcards", exact: true}).getAttribute("href"), "#paperflash-p2");
    assert.equal(await resources.getByRole("link", {name: "Topics", exact: true}).getAttribute("href"), "#subject-physics");
    await capture("paper");

    await page.goto(course + "#topic-c3?route=revise");
    const higherMaterial = main.getByRole("heading", {name: "Moles HT", exact: true});
    await higherMaterial.waitFor();
    await capture("higher-mark");
    await activate(gear);
    await page.getByRole("radio", {name: "Foundation only", exact: true}).check();
    assert.equal(await activeTier.innerText(), "Foundation");
    await higherMaterial.waitFor({state: "detached"});
    await page.reload();
    await h1("5.3 Quantitative chemistry").waitFor();
    assert.equal(await activeTier.innerText(), "Foundation");
    assert.equal(await higherMaterial.count(), 0);
    assert.equal(await page.getByRole("heading", {name: "Exam Technique", exact: true}).count(), 0);
    await activate(main.getByText("Other ways to revise this topic", {exact: true}));
    const extra = main.locator("details[open]").filter({hasText: "Other ways to revise this topic"});
    await extra.getByRole("link", {name: "Flashcards", exact: true}).waitFor();
    await extra.getByRole("link", {name: /^Exam traps: Quantitative chemistry/}).waitFor();
    await capture("topic-extras");

    await page.goto(course + "#lesson-c3-moles");
    await h1("Moles HT").waitFor();
    await main.getByText("Choose Higher in Settings to open this material.", {exact: true}).waitFor();
    assert.equal(await activeTier.innerText(), "Foundation");
    assert.equal(await main.locator("#qf").count(), 0);

    await page.goto(course + "#subtopic-b1-pro?route=learn");
    const routes = main.getByRole("navigation", {name: "Learning routes"});
    await main.getByRole("heading", {name: "Site in development", exact: true}).waitFor();
    assert.equal(await routes.locator("a").count(), 3);
    const widths = await routes.locator("a").evaluateAll(links => links.map(link => link.getBoundingClientRect().width));
    assert(Math.max(...widths)-Math.min(...widths) < 1, "Learning routes share a width");
    assert.equal(await main.getByRole("link", {name: "Support on Ko-fi", exact: true}).getAttribute("href"), "/support/");
    await activate(main.getByRole("link", {name: "Back to Revise", exact: true}));
    await main.locator("#qf").waitFor();
    assert.equal(await routes.getByRole("link", {name: "Revise", exact: true}).getAttribute("aria-current"), "page");

    const fresh = await browser.newPage({viewport: {width, height: 870}});
    try {
      await fresh.goto(course + "?tier=foundation#paperflash-p2");
      await fresh.getByRole("heading", {name: "Flashcard review", exact: true}).waitFor();
      assert.equal(await fresh.locator("#gcse-tier-summary").innerText(), "Foundation");
      assert.match(await fresh.locator(".kr-subtle").first().innerText(), /Physics Paper 2/);
      const direct = await fresh.evaluate(() => JSON.parse(localStorage.getItem("narajos-gcse-fc-active-v1")).queue);
      assert(direct.length && direct.every(id => /^p[5-7]-/.test(id)), "A bookmarked deck keeps its paper and subject");
      const chooser = await browser.newPage();
      try {
        await chooser.goto(course + "#flashcards");
        await chooser.getByRole("navigation", {name: "Choose a subject", exact: true}).getByRole("link", {name: "Chemistry", exact: true}).press("Enter");
        await chooser.getByRole("heading", {name: "Chemistry flashcards", exact: true}).waitFor();
        assert.equal(await chooser.locator('a[href="#cards-p1"]').count(), 0);
      } finally {
        await chooser.close();
      }
    } finally {
      await fresh.close();
    }
    assert.deepEqual(errors, []);
    await context.close();
    console.log(name + " passed GCSE scoped study tools, Higher and Foundation, direct flashcards and learning routes");
  }
} finally {
  await browser?.close();
  server.close();
}
