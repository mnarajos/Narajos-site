import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

const {server, base} = await servePublic();
const browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : {executablePath: "/usr/bin/chromium"});
const cases = [
  ["translation", "/alevel/#catchup-a4-translation", "gG7uCskUOrA", 108, 140],
  ["food-energy", "/ks3/lesson/?topic=health-and-lifestyle&guided=1", "VEQaH4LruUo", 51, 65],
  ["bile-route", "/science-catch-up/lesson/?topic=b2-digestion&generic=1", "wbh3SjzydnQ", 152, 160],
  ["clotting-proteins", "/human-biology/#catchup/f170/2.1.3.cirrhosis", "wbh3SjzydnQ", 126, 133],
  // No times: the whole video plays.
  ["diffusion-agar", "/science-catch-up/lesson/?topic=b1-diffusion&generic=1", "VZ1Y_ecT34M", null, null],
  ["limiting-balloons", "/science-catch-up/lesson/?topic=c3-limiting&generic=1", "nQ-uy2l5zCw", null, null],
  ["glow-sticks-temperature", "/science-catch-up/lesson/?topic=c6-collision&generic=1", "cpWRf9xNJM8", null, null],
  ["copper-oxide-carbon", "/science-catch-up/lesson/?topic=c4-extraction&generic=1", "HrS7ENLxoIc", null, null],
  ["sodium-chlorine", "/science-catch-up/lesson/?topic=c2-bonds&generic=1", "EPsN_XdMTRM", null, null],
  ["iron-sulfur", "/science-catch-up/lesson/?topic=c1-atoms&generic=1", "hFaxkBYuH2o", null, null],
  ["sound-echo", "/science-catch-up/lesson/?topic=p6-wavespeed&generic=1", "kbY7Lu1SP54", null, null],
  ["hydrogen-explosions", "/science-catch-up/lesson/?topic=c5-bonds&generic=1", "qOTgeeTB_kA", null, null],
  ["burning-oil-fractions", "/science-catch-up/lesson/?topic=c7-props&generic=1", "nXNCelwqUYw", null, null],
  ["newton-second-law-cart", "/science-catch-up/lesson/?topic=p5-newton&generic=1", "kAWB772aM-0", null, null],
  ["acceleration-air-track", "/science-catch-up/lesson/?topic=p5-accelrp&generic=1", "_0oDbrVYePc", null, null],
  ["cracking-paraffin", "/science-catch-up/lesson/?topic=c7-cracking&generic=1", "ZYyKUePdC2Y", 193, 254],
  ["cracking-bromine-test", "/science-catch-up/lesson/?topic=c7-cracking&generic=1", "ZYyKUePdC2Y", 369, 396]
];
try {
  for (const width of [1280, 375, 320]) {
    const page = await browser.newPage({viewport: {width, height: 820}});
    const requests = [];
    await page.route("https://www.youtube-nocookie.com/**", route => {
      requests.push(route.request().url());
      return route.abort();
    });
    for (const [id, path, video, start, end] of cases) {
      requests.length = 0;
      await page.goto(base + path);
      const media = page.locator('lesson-media[resource="' + id + '"]');
      const frame = media.locator("iframe");
      const summary = media.locator("summary");
      if (id === "translation") {
        assert.equal(await summary.count(), 0);
      } else {
        await summary.waitFor();
        // The clip on bile is an animation, not a demonstration, so its box keeps the "Optional video" label.
        assert.match(await summary.innerText(), path.includes("generic=1") && id !== "bile-route" ? /^Demonstration video · / : /^Optional video · /);
        assert.equal(await frame.count(), 0);
        assert.equal(requests.length, 0);
        await summary.press("Enter");
      }
      await frame.waitFor({state: "visible"});
      const src = new URL(await frame.getAttribute("src"));
      assert.equal(src.origin, "https://www.youtube-nocookie.com");
      assert.equal(src.pathname, "/embed/" + video);
      assert.equal(src.searchParams.get("start"), start === null ? null : String(start));
      assert.equal(src.searchParams.get("end"), end === null ? null : String(end));
      assert.equal(src.searchParams.get("playsinline"), "1");
      assert.notEqual(src.searchParams.get("autoplay"), "1");
      assert(await frame.evaluate(node => node.allowFullscreen && node.title.length > 0));
      if (!requests.includes(src.href)) {
        await Promise.all([page.waitForRequest(src.href), frame.scrollIntoViewIfNeeded()]);
      }
      const box = await frame.boundingBox();
      assert(box.width > 0 && box.width <= width);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      const fallback = media.getByRole("link");
      assert.equal(await fallback.getAttribute("href"), "https://www.youtube.com/watch?v=" + video + (start === null ? "" : "&t=" + start + "s"));
      if (end === null) assert.doesNotMatch(await fallback.locator("..").innerText(), /Stop at/);
      const endTime = Math.floor(end / 60) + ":" + String(end % 60).padStart(2, "0");
      if (end !== null) assert.match(await fallback.locator("..").innerText(), new RegExp("Stop at " + endTime + "; YouTube continues beyond the clip\\."));
      if (id !== "translation") {
        await summary.press("Enter");
        await frame.waitFor({state: "detached"});
      }
    }
    await page.close();
  }
  console.log("Course and enrichment players, keyboard, timestamps, fullscreen permission, blocked provider and responsive sizing passed.");
} finally {
  await browser.close();
  server.close();
}
