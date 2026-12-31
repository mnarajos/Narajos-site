// KS3 Challenges (Cartesian diver on gas pressure, rainbow on light and sound):
// each step appears when the one before is finished, nothing is hidden in a
// disclosure, hints and model sentences appear as a result of the student's
// own action, progress survives a reload, and the page fits at 390 and 1280 px.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { existsSync } from "node:fs";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
const browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : { executablePath: "/usr/bin/chromium" });
const shots = process.env.CHALLENGE_SHOTS;

async function fits(page, label) {
  const excess = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert(excess <= 3, label + " overflows by " + excess + "px");
}

const visibleSteps = page => page.locator("[data-ks3-challenge] .ks3c-step:not([hidden])").count();

async function diver(page, width) {
  await page.goto(base + "/ks3/particles/?route=challenge");
  const challenge = page.locator('[data-ks3-challenge="diver"]');
  await challenge.waitFor();
  assert.equal(await page.getByRole("link", { name: /Challenge/ }).getAttribute("aria-label"), null, "Challenge is not marked as in development");
  assert.equal(await challenge.locator("details, summary").count(), 0, "no disclosure buttons in the diver Challenge");
  assert.equal(await visibleSteps(page), 1, "only the prediction shows at the start");
  assert.equal(await challenge.locator("lesson-animation").count(), 0, "the clip appears after the prediction");

  await challenge.getByRole("button", { name: "It will sink." }).click();
  await challenge.locator("lesson-animation").waitFor();
  assert.match(await challenge.locator(".ks3c-status").nth(1).textContent(), /You predicted/);
  assert.equal(await visibleSteps(page), 2, "the chain appears after the prediction");

  // A wrong card gives a hint and is not placed; the right cards go in order.
  await challenge.locator(".ks3c-card", { hasText: "so it sinks" }).click();
  assert.match(await challenge.locator('[data-step="2"] .ks3c-status').textContent(), /does the hand do first|not where it starts/i);
  assert.equal(await challenge.locator(".ks3c-chain li[data-filled]").count(), 0);
  const cards = ["The hand squeezes the bottle", "The pressure inside the bottle increases", "The higher pressure squeezes the bubble", "Water is pushed into the sachet", "The sachet now has more water", "The sachet is denser than the water around it"];
  for (const text of cards) await challenge.locator(".ks3c-card:visible", { hasText: text }).click();
  assert.equal(await challenge.locator(".ks3c-chain li[data-filled]").count(), 6);
  assert.equal(await visibleSteps(page), 3);

  const sentence = challenge.locator('[data-step="3"] textarea');
  await challenge.getByRole("button", { name: "Check my sentence" }).click();
  assert.match(await challenge.locator('[data-step="3"] .ks3c-status').textContent(), /Finish the sentence first/);
  await sentence.fill("The sachet sinks because it gets heavier.");
  await challenge.getByRole("button", { name: "Check my sentence" }).click();
  assert.match(await challenge.locator('[data-step="3"] .ks3c-status').textContent(), /Heavier is part of it/);
  assert(await challenge.locator(".ks3c-model:visible").count() >= 1, "the model sentence appears after checking");
  await sentence.fill("The sachet sinks because the higher pressure squeezes the air bubble so it gets smaller and water is pushed in, which makes the sachet's average density greater than the water around it.");
  await challenge.getByRole("button", { name: "Check my sentence" }).click();
  assert.match(await challenge.locator('[data-step="3"] .ks3c-status').textContent(), /includes every idea/);
  assert.equal(await challenge.locator('[data-step="3"] .ks3c-missing').count(), 0);

  await page.reload();
  await challenge.waitFor();
  assert.equal(await visibleSteps(page), 4, "progress and answers survive a reload");
  assert.match(await sentence.inputValue(), /average density greater/);

  const join = challenge.locator('[data-step="4"] textarea');
  assert.match(await join.inputValue(), /average density greater/, "the short answer starts from the student's sentence");
  await challenge.locator('[data-step="4"]').getByRole("button", { name: "Check my answer" }).click();
  assert.match(await challenge.locator('[data-step="4"] .ks3c-model').textContent(), /A model answer/);
  assert.equal(await visibleSteps(page), 5);

  const twist = challenge.locator('[data-step="5"]');
  await twist.getByRole("button", { name: /Water cannot be squeezed/ }).click();
  assert.match(await twist.locator(".ks3c-status").textContent(), /Not quite/);
  assert.equal(await challenge.locator(".ks3c-finish:not([hidden])").count(), 0);
  await twist.getByRole("button", { name: /Some of your squeeze compresses the air/ }).click();
  await challenge.locator(".ks3c-finish:not([hidden])").waitFor();
  await fits(page, "diver at " + width);
  if (shots) await page.screenshot({ path: shots + "/diver-" + width + ".png", fullPage: true });
}

async function rainbow(page, width) {
  await page.goto(base + "/ks3/lesson/?topic=light-and-sound&route=challenge");
  const challenge = page.locator('[data-ks3-challenge="rainbow"]');
  await challenge.waitFor();
  assert.equal(await challenge.locator("details, summary").count(), 0, "no disclosure buttons in the rainbow Challenge");
  await challenge.locator("lesson-animation").waitFor();
  assert.equal(await visibleSteps(page), 1);
  await challenge.getByRole("button", { name: "Sunlight and tiny drops of water in the air." }).click();
  assert.equal(await visibleSteps(page), 2);

  const figure = challenge.locator(".ks3c-figure svg");
  assert.match(await figure.getAttribute("aria-label"), /arriving from the left/);
  const sentences = [
    ["Sunlight enters the raindrop and bends because light changes direction in water.", /bends|enter/],
    ["Each colour of the light bends by a different amount so the colours spread out.", /different amounts|spread/],
    ["At the back of the raindrop, the light reflects off the water.", /reflect/],
    ["When the light leaves the raindrop it bends again and the colours spread out further into a band.", /leave|band/]
  ];
  assert.equal(await challenge.locator(".ks3c-sentence:not([hidden])").count(), 1, "only the first sentence shows at the start");
  for (const [index, [text]] of sentences.entries()) {
    const section = challenge.locator(".ks3c-sentence").nth(index);
    await section.locator("textarea").fill(text);
    await section.getByRole("button", { name: "Check my sentence" }).click();
    assert.match(await section.locator(".ks3c-status").textContent(), /every idea/, "sentence " + (index + 1));
    assert.equal(await section.locator(".ks3c-missing").count(), 0, "sentence " + (index + 1));
    assert((await figure.getAttribute("aria-label")).length > 20);
  }
  assert.match(await figure.getAttribute("aria-label"), /leave the drop and bend again/);
  if (width >= 900) {
    // On a wide screen the diagram stays beside the sentences while the student works on the last one.
    await challenge.locator(".ks3c-sentence").nth(3).locator("textarea").scrollIntoViewIfNeeded();
    const box = await figure.boundingBox();
    const viewport = page.viewportSize();
    assert(box.y >= 0 && box.y + box.height <= viewport.height, "the diagram stays in view beside the last sentence");
  }
  assert.equal(await visibleSteps(page), 3);

  const join = challenge.locator('[data-step="3"] textarea');
  assert.match(await join.inputValue(), /Sunlight enters the raindrop/);
  assert.match(await join.inputValue(), /band/);
  await challenge.locator('[data-step="3"]').getByRole("button", { name: "Check my answer" }).click();
  assert.equal(await challenge.locator('[data-step="3"] .ks3c-missing').count(), 0, "the joined sentences cover every part");
  assert.equal(await visibleSteps(page), 4);

  const twist = challenge.locator('[data-step="4"]');
  await twist.getByRole("button", { name: "Towards the Sun." }).click();
  assert.match(await twist.locator(".ks3c-status").first().textContent(), /Not quite/);
  await twist.getByRole("button", { name: /Away from the Sun/ }).click();
  await twist.getByRole("button", { name: /too high in the sky/ }).click();
  await challenge.locator(".ks3c-finish:not([hidden])").waitFor();
  await fits(page, "rainbow at " + width);
  if (shots) await page.screenshot({ path: shots + "/rainbow-" + width + ".png", fullPage: true });
}

try {
  for (const width of [390, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, hasTouch: width < 600 });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await diver(page, width);
    await rainbow(page, width);
    // Learn and Revise remain after the Challenge has been used.
    await page.goto(base + "/ks3/particles/");
    assert.equal(await page.locator("[data-ks3-transfer]").first().isVisible(), true, "the written syringe task is still in Learn");
    assert.deepEqual(errors, [], "page errors at " + width);
    await context.close();
  }
  console.log("KS3 Challenges (diver and rainbow) passed: steps appear in order, no disclosure buttons, hints and models follow the student's action, progress survives reload, 390 and 1280 px.");
} finally {
  await browser.close();
  server.close();
}
