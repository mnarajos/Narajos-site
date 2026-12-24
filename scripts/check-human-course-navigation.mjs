import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
const screenshots = process.env.HUMAN_NAV_SCREENSHOTS;
const root = base + "/human-biology/";
const sizes = [["desktop", 1280, 900], ["phone", 320, 800]];
const chromiumPath = !existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined;
let browser;
try {
  browser = await chromium.launch({ executablePath: chromiumPath });
  if (screenshots) await mkdir(screenshots, { recursive: true });
  for (const [device, width, height] of sizes) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: device === "phone", reducedMotion: "reduce" });
    const main = page.locator("main"), heading = main.getByRole("heading", { level: 1 });
    const routes = main.getByRole("navigation", { name: "Learning routes" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
    const open = hash => page.goto(root + "#" + hash);
    const fits = async () => assert((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 2);
    const selected = async name => {
      await routes.locator('[aria-current="page"]').filter({hasText: new RegExp("^" + name)}).waitFor();
      await fits();
    };
    const snapshot = async name => {
      if (screenshots) await page.screenshot({ path: resolve(screenshots, `${device}-${name}.png`), animations: "disabled" });
    };
    await page.goto(base + "/");
    const course = page.locator('main a[href="/human-biology/"]');
    if (device === "phone") await course.tap();
    else await course.press("Enter");
    // The course front greets the student and asks what to revise; the course name sits under it.
    await heading.filter({ hasText: /^What are we revising today\?$/ }).waitFor();
    assert.equal(await main.locator(".cf-sub").innerText(), "Human Biology · Cambridge OCR AAQ");
    // Eight unit links, plus the Flashcards card under the two exam units.
    assert.equal(await main.locator('.hb-unit-list a:not([href="#flashcards"])').count(), 8);
    assert.equal(await main.locator('.hb-unit-list a[href="#flashcards"]').count(), 1);
    await snapshot("course");
    await main.getByRole("link", { name: /F170.*Fundamentals of human biology/ }).press("Enter");
    await main.getByRole("heading", { name: /Start with a topic/ }).waitFor();
    await fits();
    await snapshot("unit");
    const cellTopic = main.locator('a[href="#unit/f170/a1"]');
    const topic = await cellTopic.locator("strong").innerText();
    await cellTopic.press("Enter");
    await main.getByRole("heading", {level: 1, name: topic, exact: true}).waitFor();
    // Lesson hub: a topic page has no Learn / Revise / Challenge tabs. The topic header offers Flashcards; Revise and Challenge are on each lesson row.
    const topicActions = main.getByRole("navigation", { name: "Topic practice" });
    await topicActions.waitFor();
    assert.equal(await routes.count(), 0, "no route tabs on a topic page");
    await fits();
    await snapshot("learn");
    await main.locator('a.hub-row-title[href="#catchup/f170/1.1.1"]').press("Enter");
    await heading.filter({ hasText: "Human cells and specialisation" }).waitFor();
    await main.locator('.crumb a[href="#unit/f170/a1"]').press("Enter");
    await main.getByRole("heading", { level: 1, name: topic, exact: true }).waitFor();
    await main.locator('li:has(a.hub-row-title[href="#catchup/f170/1.1.1"]) a.hub-row-revise').press("Enter");
    await selected("Revise");
    await snapshot("revise");
    const question = main.locator(".k-question-paper");
    await question.waitFor();
    const firstChoice = question.locator('input[type="radio"]').first();
    if (await firstChoice.count()) await firstChoice.check();
    const hint = question.locator('[data-k-action="hint"]');
    await hint.press("Enter");
    await question.locator("[data-hint-content]").waitFor();
    const draft = await page.evaluate(() => (()=>{const key=Object.keys(localStorage).find(k=>k.startsWith("narajos-human-challenge-v2-session-")&&k.includes("f170"));return key?JSON.parse(localStorage.getItem(key)):null;})());
    assert(draft?.queue.length);
    await main.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
    await main.locator(".k-catchup-concept").waitFor();
    await main.locator("[data-hb-resume]").press("Enter");
    await selected("Revise");
    await question.locator("[data-hint-content]").waitFor();
    const returned = await page.evaluate(() => (()=>{const key=Object.keys(localStorage).find(k=>k.startsWith("narajos-human-challenge-v2-session-")&&k.includes("f170"));return key?JSON.parse(localStorage.getItem(key)):null;})());
    assert.deepEqual(returned.queue, draft.queue);
    assert.equal(returned.index, draft.index);
    assert.deepEqual(returned.answers, draft.answers);
    if (await firstChoice.count()) assert(await firstChoice.isChecked());

    const reviseIsScoped = await page.evaluate(ids => ids.every(id => {
      const q = window.KeystoneHumanChallenges.questions.find(item => item.id === id);
      return q?.area === 1 && q?.level !== "stretch";
    }), draft.queue);
    assert(reviseIsScoped, "Revise stays in the selected topic");

    // Open Challenge as an assigned link in a fresh tab, with no prerequisite or saved position.
    const direct = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    await direct.goto(root + "#unit/f170/a1?route=challenge");
    await direct.getByRole("navigation", { name: "Learning routes" }).getByText("Challenge", { exact: true }).waitFor();
    const challengeIsScoped = await direct.evaluate(() => {
      const saved = JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session-topic-f170/a1-challenge"));
      return saved.queue.every(id => {
        const q = window.KeystoneHumanChallenges.questions.find(item => item.id === id);
        return q?.area === 1 && q?.level === "stretch";
      });
    });
    assert(challengeIsScoped, "Challenge keeps the topic and uses its demanding questions");
    if (screenshots) await direct.screenshot({ path: resolve(screenshots, `${device}-challenge.png`), animations: "disabled" });
    await direct.close();
    // Use fresh page state for a development view and an assigned simulation.
    await page.close();
    const nea = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    await nea.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
    await nea.goto(root + "#challenge/f175");
    await nea.getByRole("link", { name: "Open simulation", exact: true }).press("Enter");
    await nea.locator(".hb-inline-model[open]").waitFor();
    await nea.locator("[data-krp=reset]").waitFor();
    const noStretch = await nea.evaluate(() => window.KeystoneHumanCatchup.unitList.flatMap(unit => unit.areas.map(area => [unit.id, area.code, Number(area.code.slice(1))])).find(([unit, , area]) =>
      !window.KeystoneHumanChallenges.questions.some(q => q.unit === unit && q.area === area && q.level === "stretch")));
    if (noStretch) {
      await nea.goto(root + "#unit/" + noStretch[0] + "/" + noStretch[1] + "?route=challenge");
      await nea.getByRole("heading", { name: "Site in development", exact: true }).waitFor();
      await nea.getByRole("link", { name: "Back to Revise", exact: true }).press("Enter");
      await nea.locator(".k-question-paper").waitFor();
    }
    await nea.close();
    assert.deepEqual(errors, []);
  }
  console.log("Human Biology navigation passed across unit, topic, Learn, Revise, Reteach return, Challenge, and direct simulation.");
} finally {
  await browser?.close();
  server.close();
}
