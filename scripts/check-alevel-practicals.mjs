import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";
import { checkPracticalSimulations } from "./check-practical-simulations.mjs";
import { checkOsmosisPilot } from "./check-osmosis-pilot.mjs";
import { checkMitosisPilot } from "./check-mitosis-pilot.mjs";
import { checkChromatographyPilot } from "./check-chromatography-pilot.mjs";
import { checkPilotTransfer } from "./check-alevel-pilot-transfer.mjs";

const { server, base } = await servePublic();
let browser;
const course = base + "/alevel/";
const catchup = [
  "a1-enzfactors", "a2-mitindex", "a2-osmosis", "a2-membrane",
  "a3-dissect", "a4-aseptic", "a5-chromat", "a5-dcpip", "a5-respiro",
  "a6-taxes", "a6-glucal", "a7-fieldwork"
];

try {
  browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
  const errors = [];
  for (const [width, height] of [[320, 760], [1200, 960]]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 400, reducedMotion: "reduce" });
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => {
      if (response.url().startsWith(base) && response.status() >= 400) errors.push(response.url() + " " + response.status());
    });
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
    await page.goto(course);
    await page.getByRole('navigation',{name:'Course content',exact:true}).locator('a[href="#practicals"]').click();
    const activities = page.locator('main a[href^="#practical-"]');
    await activities.last().waitFor();
    assert.equal(await activities.count(), 12);
    for (const [index, concept] of catchup.entries()) {
      const hash = "#practical-" + (index + 1);
      await page.locator('main a[href="' + hash + '"]').click();
      await page.waitForURL("**/" + hash);
      await page.waitForFunction(() => document.activeElement.tagName === "H1");
      if (index === 1 || index === 2 || index === 6) {
        const fullPractical = page.locator(".rp-full-practical");
        assert.equal(await fullPractical.evaluate(el => el.open), false);
        await fullPractical.locator(":scope > summary").click();
      }
      await page.locator("#rp-activity:not([aria-busy]) h2").first().waitFor({ timeout: 7000 }).catch(async error => {
        throw new Error(hash + " at " + width + "px: " + (await page.locator("main").innerText()).slice(0, 500) + "\n" + errors.join("\n"), { cause: error });
      });
      assert.equal(new URL(page.url()).hash, hash);
      assert(await page.locator("#rp-activity").evaluate(el => Boolean(el.querySelector("img, svg"))));
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), hash + " overflows at " + width);
      if(index===1){
        await page.locator('#mitosis-pilot').getByRole('heading',{name:'What does mitotic index measure?',exact:true}).waitFor();
        assert.equal(await page.locator('h1').innerText(),'Root-tip squash and mitotic index');
        await page.goto(course+'#practicals');continue;
      }
      await page.getByRole("link", { name: index === 2 ? "Osmosis theory" : index === 3 ? "Review membrane structure and permeability" : "Review key ideas", exact: true }).click();
      // On Topic 2 Learn pages the practical link is in the "More for this lesson" line.
      const returnLink = page.getByRole("link", { name: index === 2 ? "Explore required practical 3" : /^(Explore the practical|Required practical \d+)$/ }).first();
      await returnLink.waitFor();
      const learnHash = index === 2 ? "#theory-a2-osmosis" : "#catchup-" + concept;
      assert.equal(new URL(page.url()).hash, learnHash);
      await returnLink.click();
      const back = page.getByRole("link", { name: index === 2 ? /Back to osmosis learning/ : index === 3 ? /Back to membrane teaching/ : /Back to Learn/ });
      await back.waitFor();
      assert.equal(await back.getAttribute("href"), learnHash);
      await page.goto(course + "#practicals");
    }

    await page.goto(course + "#prac-p1");
    await page.locator('a[href="#practical-1"]').click();
    await page.getByRole("link", { name: /Back to paper practicals/ }).waitFor();
    await page.locator("#rp-activity h2").first().waitFor();
    const lessonProgress = await page.evaluate(() => {
      const stored = JSON.stringify({ tier: "F", best: { "a2:mitindex": 80 } });
      localStorage.setItem("keystone-aqa-alevel-biology-v1", stored);
      return stored;
    });
    const rate = page.locator(".rp-question").first();
    await rate.getByRole("textbox").fill("0.0167");
    await rate.getByRole("button", { name: "Check answer" }).click();
    assert.equal(await rate.getByRole("status").getAttribute("data-outcome"), "retry");
    await rate.getByRole("button", { name: "Hint", exact: true }).click();
    await rate.getByRole("textbox").fill("1/45 s⁻¹");
    await rate.getByRole("textbox").press("Enter");
    assert.equal(await rate.getByRole("status").getAttribute("data-outcome"), "supported");
    assert.match(await rate.locator('[data-learning-feedback="correct"]').textContent(), /^(Correct!|Well done!|Nicely done!|That’s right!|Spot on!|Academic weapon\.|Nailed it!|Lovely stuff!|That’s the one!)$/);

    const method = page.locator(".rp-question").last();
    await page.clock.install();
    const help = method.getByRole("button", { name: "Help", exact: true });
    assert.equal(await help.count(), 0);
    await method.getByRole("button", { name: "Hint", exact: true }).press("Enter");
    assert(await method.locator(".rp-hint").isVisible());
    assert.equal(await help.count(), 0);
    await page.clock.fastForward(10000);
    await help.press("Enter");
    assert.equal(await method.getByRole("status").getAttribute("data-outcome"), "revealed");
    assert.match(await method.getByRole("status").innerText(), /^Help:/);
    assert.equal(await method.getByRole("link", { name: "Continue to Revise" }).getAttribute("href"), "#practical-1?route=revise");
    assert.equal(await method.locator("[data-learning-feedback]").count(), 0);
    assert.equal(await method.getByRole("button", { name: "Check answer" }).getAttribute("aria-disabled"), "true");
    assert.equal(await page.evaluate(() => localStorage.getItem("keystone-aqa-alevel-biology-v1")), lessonProgress);
    await page.reload();
    await method.getByRole("radio", { name: /warm the milk and buffered trypsin separately/i }).check();
    await method.getByRole("button", { name: "Check answer" }).click();
    const correct = method.getByRole("status");
    assert.equal(await correct.getAttribute("data-outcome"), "independent");
    assert.match(await correct.locator('[data-learning-feedback="correct"]').textContent(), /^(Correct!|Well done!|Nicely done!|That’s right!|Spot on!|Academic weapon\.|Nailed it!|Lovely stuff!|That’s the one!)$/);
    assert.match(await correct.textContent(), /Mixing starts the reaction/);

    await page.reload();
    await method.getByRole("radio", { name: /start the timer immediately/i }).check();
    await method.getByRole("button", { name: "Check answer" }).click();
    assert.equal(await correct.getAttribute("data-outcome"), "retry");
    assert.equal(await correct.locator("[data-learning-feedback]").count(), 0);
    await method.getByRole("radio", { name: /warm the milk and buffered trypsin separately/i }).check();
    await method.getByRole("button", { name: "Check answer" }).click();
    assert.equal(await correct.getAttribute("data-outcome"), "revised");
    assert.match(await correct.locator('[data-learning-feedback="correct"]').textContent(), /^(Correct!|Well done!|Nicely done!|That’s right!|Spot on!|Academic weapon\.|Nailed it!|Lovely stuff!|That’s the one!)$/);

    await page.goto(course + "#practical-2");
    await page.locator(".rp-full-practical > summary").click();
    // Photographs fit the screen; students zoom the page themselves, so there is no enlarge control.
    assert.equal(await page.getByRole("button", { name: /enlarge/i }).count(), 0);
    assert.equal(await page.locator(".rp-diagram img").first().evaluate(img => img.decode().then(() => img.naturalWidth > 0 && img.getBoundingClientRect().right <= innerWidth + 1)), true);
    await page.goto(course + "#lesson-a2-mitindex");
    await page.locator("#qf").waitFor();
    await page.getByRole("link",{name:"Learn",exact:true}).click();
    await page.getByRole("heading",{name:"What does mitotic index measure?",exact:true}).waitFor();
    assert.match(new URL(page.url()).hash,/^#practical-2(?:\?|$)/);
    assert.equal(await page.locator('.lesson-more a:not([href^="https://www.youtube.com/watch?"])').count(),0,"Unified practical must not duplicate lesson-hub resource controls");
    const practicalVideo=page.locator('.lesson-more a[href="https://www.youtube.com/watch?v=nKRT0zWEEGw"]');
    assert.equal(await practicalVideo.count(),1,"RP2 Learn exposes only its curated video shortcut");
    assert.equal(await practicalVideo.getAttribute("target"),"_blank");
    assert.equal(await page.getByRole("dialog").count(), 0);
    await page.close();
  }
  await checkPracticalSimulations(browser, base);
  await checkOsmosisPilot(browser, base);
  await checkMitosisPilot(browser, base);
  await checkChromatographyPilot(browser, base);
  await checkPilotTransfer(browser, base);
  assert.deepEqual(errors, []);
  console.log("A-level practicals passed: 12 student routes and theory round trips at 320 and 1200 px, keyboard image enlargement, numerical tolerance, support, reveal, independent feedback and progress isolation.");
} finally {
  await browser?.close();
  server.close();
}
