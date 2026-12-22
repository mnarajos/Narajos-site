import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";
const {server, base} = await servePublic();
const browser = await chromium.launch();
const out = {};
try {
  for (const [width, mobile] of [[390, true]]) {
    const context = await browser.newContext({viewport: {width, height: 844}, isMobile: mobile, hasTouch: mobile});
    const page = await context.newPage();
    let bad = 0, can = ""; const N = Number(process.env.N || 20);
    const routes = ["/science-catch-up/lesson/?topic=osmosis&year=9|osmosis-utube", "/alevel/#catchup-a1-enzymes|enzyme-binding", "/ks3/lesson/?topic=light-and-sound&guided=1|own-marmore-falls-rainbow-valley", "/gcse/?tier=foundation#subtopic-b1-osmosis2?route=learn|osmosis-red-blood-cells"];
    for (let i = 0; i < N; i++) {
      const [path, name] = routes[i % routes.length].split("|");
      await page.goto(base + path);
      can = await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E"'));
      const sel = `lesson-animation[resource="${name}"]`;
      const first = page.locator(sel).first();
      await first.waitFor({state: "attached"}); await first.scrollIntoViewIfNeeded();
      const picture = first.locator("button.lesson-animation-picture");
      await page.evaluate(sel => {
        window.__ev = [];
        const v = document.querySelector(sel + " video"), b = document.querySelector(sel + " button.lesson-animation-picture");
        const t0 = performance.now();
        const log = (n, x) => window.__ev.push([Math.round(performance.now() - t0), n, x ?? "", v.paused ? "P" : "playing", "t=" + v.currentTime.toFixed(2), document.activeElement === b ? "focus" : "NOFOCUS:" + (document.activeElement?.tagName || "")]);
        for (const n of ["keydown", "keyup", "click", "blur", "focus"]) b.addEventListener(n, e => log(n, e.key || (e.isTrusted ? "trusted" : "synthetic")), true);
        for (const n of ["play", "pause", "playing", "waiting", "error", "stalled", "abort", "emptied", "seeking", "ended"]) v.addEventListener(n, () => log("video:" + n));
        document.addEventListener("visibilitychange", () => log("visibility", document.visibilityState));
      }, sel);
      await page.waitForTimeout(300);
      await (mobile ? picture.tap() : picture.click());
      await page.waitForFunction(sel => { const v = document.querySelector(sel + " video"); return !v.paused && v.currentTime > 0.3; }, sel, {timeout: 15000});
      await (mobile ? picture.tap() : picture.click());
      const p1 = await first.locator("video").first().evaluate(v => v.paused);
      if (process.env.SETTLE) await page.waitForTimeout(Number(process.env.SETTLE));
      await picture.focus();
      await page.keyboard.press("Enter");
      await page.waitForFunction(sel => !document.querySelector(sel + " video").paused, sel, {timeout: 5000});
      await page.keyboard.press("Space");
      const paused = await first.locator("video").first().evaluate(v => v.paused);
      if (!paused || !p1) { bad++; if (bad <= 4) console.log("BAD " + width + " #" + i + " " + name + " tapPaused=" + p1 + " " + JSON.stringify(await page.evaluate(() => window.__ev))); }
    }
    const first = null;
    out[width] = {canPlayMp4: can, bad, of: N};
    await context.close();
  }
  console.log("STRESS " + JSON.stringify(out));
} finally { await browser.close(); server.close(); }
