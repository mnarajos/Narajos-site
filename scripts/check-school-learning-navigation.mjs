import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const {server, base} = await servePublic();
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
    (!existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined)
});

try {
  const page = await browser.newPage({viewport: {width: 375, height: 820}, hasTouch: true});
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  const routes = page.getByRole("navigation", {name: "Learning routes", exact: true});
  const selected = async (name) => {
    const current = routes.locator('a[aria-current="page"]');
    await routes.getByRole("link", {name}).and(current).waitFor();
  };
  const fitsPhone = async () => {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), page.url());
  };

  // Course and subject entry require neither a year group nor a switch of tier.
  await page.goto(base);
  await page.locator('main a[href="/gcse/?course=combined"]').tap();
  await page.getByRole("navigation", {name: "GCSE Science subjects"}).getByRole("link", {name: "Biology"}).tap();
  await page.locator('a[href="#topic-b2"]').first().press("Enter");
  // Lesson hub: a GCSE topic page has lesson boxes and no Learn / Revise / Challenge tabs.
  await page.locator("main li.hub-row").first().waitFor();
  assert.equal(await routes.count(), 0);
  await page.locator("main li.hub-row").getByRole("link", {name: "Amylase pH practical and data", exact: true}).first().tap();
  await page.locator(".resource-breadcrumb").getByRole("link", {name: "Organisation", exact: true}).press("Enter");
  await page.goto(base + "/gcse/#topic-b2?route=challenge");
  await selected(/Challenge/);
  await page.getByRole("heading", {name: "Site in development", exact: true}).waitFor();
  assert.match(await page.getByRole("main").innerText(), /Organisation · Challenge/);
  await page.getByRole("link", {name: "Back to Revise"}).press("Enter");
  await page.locator("main li.hub-row a.hub-row-revise").first().waitFor();
  await fitsPhone();

  // The Learn directory draws all topic teaching from the existing lesson data.
  for (const [subject, count] of [["b", 7], ["c", 10], ["p", 7]]) {
    for (let i = 1; i <= count; i++) {
      const fragment = "#topic-" + subject + i + "?route=learn";
      await page.goto(base + "/gcse/" + fragment);
      await page.locator("main li.hub-row").first().waitFor();
      await page.locator(".gcse-teaching-links a").first().waitFor({state: "attached"});
    }
  }

  await page.goto(base + "/gcse/#practicals");
  const practicalList = page.locator('h3 > a[href^="#practical-"]');
  await practicalList.first().waitFor();
  const practicalLinks = await practicalList.evaluateAll(links => links.map(a => ({href: a.href, title: a.textContent})));
  assert.equal(new Set(practicalLinks.map(item => item.href)).size, 21);
  for (const {href, title} of practicalLinks) {
    await page.goto(href);
    await page.getByRole("heading", {level: 1, name: title, exact: true}).waitFor();
    assert.match(await page.locator("main .spec").first().innerText(), /AQA Combined Science: Trilogy/);
    const isLearn = await routes.getByRole("link", {name: "Learn", exact: true}).count();
    await selected(isLearn ? "Learn" : "Revise");
    const contentLink = page.getByRole("link", {name: isLearn ? "Open lesson" : "Open questions", exact: true});
    if (isLearn) {
      const courseLesson = (await contentLink.getAttribute("href")).startsWith("#subtopic-");
      await contentLink.click();
      if (courseLesson) {
        // The practical opens the course Learn page for its subtopic (for example Microscopy), which has its own heading and Learn tab.
        await page.getByRole("link", {name: "Learn", exact: true}).first().waitFor();
        assert.match(page.url(), /#subtopic-/);
      } else {
        await page.getByRole("link", {name: "Back to the practical", exact: true}).waitFor();
        assert(await page.locator(".ks3-lesson").count(), page.url());
      }
    } else {
      assert.match(await contentLink.getAttribute("href"), /^#lesson-/);
    }
  }
  await page.goto(base + "/gcse/#practical-4?route=challenge");
  await selected("Challenge");
  await page.getByRole("link", {name: "Open activity", exact: true}).tap();
  await page.getByRole("heading", {name: /Amylase and pH/}).waitFor();
  await page.goto(base + "/gcse/#practical-4");
  assert.equal(await page.getByRole("link", {name: "Open simulation"}).getAttribute("href"), "/teaching/enzyme-investigations/gcse/");
  await fitsPhone();

  await page.goto(base + "/ks3/");
  const ks3Topics = await page.locator("[data-ks3-year] a").evaluateAll(links => links.map(a => a.href));
  assert.equal(new Set(ks3Topics).size, 25);
  for (const href of ks3Topics) {
    await page.goto(href);
    await selected("Learn");
    await routes.getByRole("link", {name: "Revise", exact: true}).tap();
    await selected("Revise");
    await page.locator(".school-check-inline").getByRole("button", {name: "Check", exact: true}).waitFor();
  }
  await page.goto(base + "/ks3/lesson/?topic=fair-tests&guided=1&route=revise");
  const question = page.locator(".school-check-inline");
  const wrong = question.getByRole("radio", {name: /test is unfair because the numbers are different/});
  await wrong.press("Space");
  await question.getByRole("button", {name: "Check", exact: true}).press("Enter");
  const feedback = await question.locator(".school-check-feedback").innerText();
  assert.match(feedback, /Not quite/);
  await question.getByRole("button", {name: "Reteach", exact: true}).press("Enter");
  await page.getByRole("heading", {name: "Reteach", exact: true}).waitFor();
  await page.getByRole("button", {name: "Return to question", exact: true}).first().press("Enter");
  assert(await wrong.isChecked());
  assert.equal(await question.locator(".school-check-feedback").innerText(), feedback);
  await routes.getByRole("link", {name: /Challenge/}).tap();
  await page.getByRole("heading", {name: "Challenge", exact: true}).waitFor();
  assert(await page.locator("[data-ks3-transfer] textarea").isVisible());
  await page.getByRole("button", {name: "Back to Revise", exact: true}).press("Enter");
  assert(await wrong.isChecked());
  await fitsPhone();
  assert.deepEqual(pageErrors, []);
  console.log("GCSE topic and Trilogy practical routes, all 25 KS3 lesson routes, and phone teaching and return journeys passed.");
} finally {
  await browser.close();
  server.close();
}
