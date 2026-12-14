import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
const screenshots = process.env.ALEVEL_SKILLS_SCREENSHOTS;
let browser;
try {
  if (screenshots) await mkdir(screenshots, { recursive: true });
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  for (const [device, width, height] of [["desktop", 1280, 900], ["phone", 375, 812]]) {
    const touch = device === "phone";
    const page = await browser.newPage({ viewport: { width, height }, isMobile: touch, hasTouch: touch, reducedMotion: "reduce" });
    await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const main = page.getByRole("main");
    const heading = name => main.getByRole("heading", { name, level: 1, exact: typeof name === "string" }).waitFor();
    const link = name => main.getByRole("link", { name, exact: typeof name === "string" });
    const activate = control => touch ? control.tap() : control.press("Enter");
    const go = fragment => page.goto(base + "/alevel/#" + fragment);
    const breadcrumb = () => main.locator(".crumb a").first();

    for (const number of [1, 2]) {
      const scope = "p" + number;
      const title = "Paper " + number + " Exam Skills";
      await go("exam-" + scope);
      await heading(title);
      assert.equal(await breadcrumb().getAttribute("href"), "#paper-" + scope);
      assert.equal(await link(/Essay skills|Develop extended answers/).count(), 0);
      assert.equal(await main.locator('a[href="#exam"]').count(), 0);
      const wording = link(new RegExp("^Exam wording: Paper " + number));
      assert.equal(await wording.getAttribute("href"), number === 1 ? "#lesson-a4-wordp1" : "#lesson-a8-wordp2");
      assert.equal(await link(new RegExp("^Exam wording: Paper " + (3 - number))).count(), 0);
      await activate(wording);
      await page.locator("#qf, #go").first().waitFor();
      await go("exam-" + scope);
      await heading(title);
      const maths = link("Maths skills");
      assert.equal(await maths.getAttribute("href"), "#pskills-" + scope);
      assert.equal(await maths.locator('.al-icon[aria-hidden="true"] svg').count(), 1);
      assert(await maths.evaluate(el => el.getBoundingClientRect().height >= 44));
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (screenshots && number === 1) {
        await page.screenshot({ path: join(screenshots, "paper-1-exam-skills-" + device + ".png"), animations: "disabled" });
      }
      await activate(maths);
      await heading("Paper " + number + " Maths Skills");

      await go("exam-" + scope + "-precision");
      await heading("Explain precisely");
      assert.equal(await breadcrumb().getAttribute("href"), "#exam-" + scope);
      await page.reload();
      await heading("Explain precisely");
      await activate(breadcrumb());
      await heading(title);

      assert.equal(await link(/^Water potential and calibration/).count(), number === 1 ? 1 : 0);
      assert.equal(await link(/^Calvin cycle/).count(), number === 2 ? 1 : 0);
      await go("exam-" + scope + "-essaywriting");
      await heading(title);
      assert.equal(await link("Essay skills").count(), 0);
    }

    await go("exam-p2-interpret");
    await heading("Understand the question");
    const passage = main.locator('a[href="#exam-p2-passages"]');
    await activate(passage);
    await heading(/passage|comprehension/i);
    assert.equal(await breadcrumb().getAttribute("href"), "#exam-p2");

    await go("exam-p3");
    await heading("Paper 3 Exam Skills");
    assert.equal(await link(/^Exam wording: data and methods/).getAttribute("href"), "#lesson-p3e-wordp3");
    assert.equal(await link(/^Exam wording: Paper/).count(), 0);
    await activate(link("Essay skills"));
    await heading(/essay/i);
    assert.equal(await breadcrumb().getAttribute("href"), "#exam-p3");

    await go("exam");
    await heading("Exam Skills");
    assert.equal(await link("Maths skills").getAttribute("href"), "#practice");
    assert.equal(await link("Essay skills").getAttribute("href"), "#exam-essaywriting");
    await go("exam-essaywriting");
    await heading(/essay/i);
    assert.deepEqual(errors, []);
    await page.close();
    console.log(device + " passed paper scope, maths nesting, direct skill links and Paper 3 essay access");
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
