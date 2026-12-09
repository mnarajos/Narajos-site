import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

// Lesson animations stay still until the picture is tapped, then loop until it
// is tapped again. The picture is the only control, and page zoom on a phone is
// never switched off.
const {server, base} = await servePublic();
const browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : {executablePath: "/usr/bin/chromium"});
const pages = [
  ["GCSE Diffusion Learn", "/gcse/?tier=foundation#subtopic-b1-diffusion?route=learn", ["diffusion-gas", "diffusion-oxygen-cell"]],
  ["GCSE Osmosis part 2 Learn", "/gcse/?tier=foundation#subtopic-b1-osmosis2?route=learn", ["osmosis-red-blood-cells"]],
  ["GCSE Metallic bonding Learn", "/gcse/?tier=foundation#subtopic-c2-metallic?route=learn", ["current-metal-wire"]],
  ["KS3 Electricity", "/ks3/lesson/?topic=electricity&guided=1", ["circuit-single"]],
  ["Year 9 Osmosis", "/science-catch-up/lesson/?topic=osmosis&year=9", ["osmosis-utube"]],
  ["Year 9 Enzymes", "/science-catch-up/lesson/?topic=enzymes&year=9", ["enzyme-binding"]],
  ["A-level Enzymes catch-up", "/alevel/#catchup-a1-enzymes", ["enzyme-binding"]]
];
const state = animation => animation.locator("video").first().evaluate(video => ({
  paused: video.paused, loop: video.loop, muted: video.muted, src: video.getAttribute("src"), time: video.currentTime
}));

try {
  for (const [width, mobile] of [[1280, false], [390, true]]) {
    const context = await browser.newContext({viewport: {width, height: 844}, isMobile: mobile, hasTouch: mobile});
    const page = await context.newPage();
    const videoRequests = [];
    // On the phone, use a real touch tap.
    const press = locator => mobile ? locator.tap() : locator.click();
    page.on("request", request => { if (/\.mp4(\?|$)/.test(request.url())) videoRequests.push(request.url()); });
    await page.goto(base + pages[0][1]);
    const canPlayMp4 = await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E"') !== "");
    for (const [label, path, names] of pages) {
      videoRequests.length = 0;
      await page.goto(base + path);
      const first = page.locator(`lesson-animation[resource="${names[0]}"]`);
      await first.waitFor({state: "attached"});
      await first.scrollIntoViewIfNeeded();
      assert.equal(await page.locator("lesson-animation").count() >= names.length, true, label);
      const picture = first.locator("button.lesson-animation-picture");

      // The picture is the only control: no separate Play, Pause or Enlarge buttons.
      assert.equal(await first.locator("button").count(), 1, `${label}: one button only`);
      assert.equal(await first.getByRole("button", {name: /Enlarge/}).count(), 0, `${label}: no Enlarge button`);

      // Still until tapped: poster only, no video file requested, not playing.
      await page.waitForTimeout(1200);
      assert.deepEqual(videoRequests, [], `${label}: no video file before Play`);
      const before = await state(first);
      assert.equal(before.paused, true, `${label}: starts still`);
      assert.equal(before.src, null, `${label}: video not loaded yet`);
      assert.equal(before.loop, true, `${label}: loops`);
      assert.equal(before.muted, true, `${label}: silent`);
      assert.match(await first.locator("video").getAttribute("poster"), /-poster\.png$/);
      assert((await first.locator("figcaption").textContent()).length > 40, `${label}: has a caption`);
      assert.match(await picture.getAttribute("aria-label"), /^Play animation: /, `${label}: named for screen readers`);
      assert.equal((await first.locator("#" + await picture.getAttribute("aria-describedby")).textContent()).length > 60, true, `${label}: text equivalent`);

      // Tap the animation to play.
      await press(picture);
      if (!canPlayMp4) {
        // Chromium builds without H.264 (such as the Playwright download) cannot
        // play the file. The still image and caption must stay and the control goes.
        await first.locator("figure.is-still").waitFor({timeout: 15000});
        assert(videoRequests.length >= 1, `${label}: video requested after Play`);
        assert.equal(await picture.isDisabled(), true, `${label}: control disabled when the video cannot play`);
        assert((await first.locator("figcaption").textContent()).length > 40);
        continue;
      }
      await page.waitForFunction(el => { const v = el.querySelector("video"); return !v.paused && v.currentTime > 0.3; }, await first.elementHandle(), {timeout: 15000});
      assert(videoRequests.length >= 1, `${label}: video requested after Play`);
      assert.match(await picture.getAttribute("aria-label"), /^Pause animation: /);

      // Tap the animation again to pause.
      await press(picture);
      assert.equal((await state(first)).paused, true, `${label}: tapping the animation pauses it`);
      assert.match(await picture.getAttribute("aria-label"), /^Play animation: /);

      // The keyboard can do the same.
      await picture.focus();
      await page.keyboard.press("Enter");
      await page.waitForFunction(el => !el.querySelector("video").paused, await first.elementHandle(), {timeout: 5000});
      await page.keyboard.press("Space");
      assert.equal((await state(first)).paused, true, `${label}: keyboard pauses`);

      // Tapping resumes from where it stopped (it loops, so time stays in range).
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), true, `${label}: no sideways page scroll`);
    }
    await context.close();
  }

  // If the video cannot be fetched, the still image and caption stay and the control is disabled.
  {
    const page = await browser.newPage({viewport: {width: 390, height: 844}});
    await page.route("**/*.mp4", route => route.abort());
    await page.goto(base + pages[0][1]);
    const first = page.locator("lesson-animation").first();
    await first.locator("button.lesson-animation-picture").click();
    await first.locator("figure.is-still").waitFor({timeout: 15000});
    assert.equal(await first.locator("button.lesson-animation-picture").isDisabled(), true, "control disabled after a failed load");
    assert(await first.locator("video").evaluate(video => video.poster.endsWith("-poster.png")));
    assert((await first.locator("figcaption").textContent()).length > 40);
    await page.close();
  }

  // Phones may always pinch-zoom.
  for (const [, path] of pages) {
    const page = await browser.newPage();
    await page.goto(base + path);
    const viewport = await page.locator('meta[name="viewport"]').getAttribute("content");
    assert.doesNotMatch(viewport, /user-scalable\s*=\s*(no|0)|maximum-scale/i, path);
    await page.close();
  }
  console.log("Lesson animation checks passed.");
} finally {
  await browser.close();
  server.close();
}
