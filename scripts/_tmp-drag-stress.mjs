import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";
const {server, base} = await servePublic();
const browser = await chromium.launch();
let immediate = 0, late = 0, never = 0; const N = Number(process.env.N || 40);
try {
  for (let i = 0; i < N; i++) {
    const touch = await browser.newPage({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
    await touch.goto(base + "/diagram-practice/#electrolysis");
    await touch.waitForURL(/\/science-catch-up\/lesson\/\?topic=salt-electrolysis&from=gcse#activity-electrolysis/);
    const touchLabels = touch.locator('diagram-practice[topic="electrolysis"] .dp-question').first();
    await touchLabels.locator("summary").tap();
    const tch = touchLabels.getByRole("button", {name: "Cathode", exact: true});
    const dst = touchLabels.getByRole("button", {name: /^A\./});
    await touch.evaluate(() => document.fonts.ready);
    await tch.evaluate(el => el.scrollIntoView({block: "center", behavior: "instant"}));
    await touch.evaluate(() => { window.__ev = []; const t0 = performance.now(); for (const n of ["touchstart", "touchmove", "touchend", "touchcancel", "pointerdown", "pointermove", "pointerup", "pointercancel", "click", "scroll"]) document.addEventListener(n, e => window.__ev.push([Math.round(performance.now() - t0), n, (e.target && e.target.textContent || "").trim().slice(0, 12)]), true); });
    const settle = () => touch.evaluate(() => new Promise(done => { let last = "", still = 0; const end = performance.now() + 5000; const tick = () => { const now = [scrollY, document.documentElement.scrollHeight].join(); still = now === last ? still + 1 : 0; last = now; if (still >= 15 || performance.now() > end) done(still); else requestAnimationFrame(tick); }; requestAnimationFrame(tick); }));
    if (process.env.FIX) { await settle(); await tch.evaluate(el => el.scrollIntoView({block: "center", behavior: "instant"})); await settle(); }
    const y0 = await touch.evaluate(() => scrollY);
    const t1 = await tch.boundingBox(), t2 = await dst.boundingBox();
    const hit = await touch.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y); return (el && (el.textContent || "").trim().slice(0, 12)) + "|" + (el && el.className && String(el.className.baseVal ?? el.className).slice(0, 20)) + "|y=" + scrollY; }, [t1.x + t1.width / 2, t1.y + t1.height / 2]);
    const device = await touch.context().newCDPSession(touch);
    const center = rect => ({x: rect.x + rect.width / 2, y: rect.y + rect.height / 2});
    await device.send("Input.dispatchTouchEvent", {type: "touchStart", touchPoints: [center(t1)]});
    await device.send("Input.dispatchTouchEvent", {type: "touchMove", touchPoints: [center(t2)]});
    await device.send("Input.dispatchTouchEvent", {type: "touchEnd", touchPoints: []});
    const now = await touchLabels.locator(".dp-placements").innerText();
    if (/A · Cathode/.test(now)) immediate++;
    else {
      await touch.waitForTimeout(1500);
      const then = await touchLabels.locator(".dp-placements").innerText();
      const ok = /A · Cathode/.test(then);
      if (ok) late++; else never++;
      if (late + never <= 3) console.log("DRAGBAD #" + i + " late=" + ok + " y0=" + y0 + " hit=" + hit + " yAfter=" + (await touch.evaluate(() => scrollY)) + " boxes=" + JSON.stringify([t1, t2]) + " after=" + JSON.stringify(await Promise.all([tch.boundingBox(), dst.boundingBox()])) + " ev=" + JSON.stringify((await touch.evaluate(() => window.__ev)).slice(0, 9)));
    }
    await touch.close();
  }
  console.log("DRAG " + JSON.stringify({immediate, late, never, of: N}));
} finally { await browser.close(); server.close(); }
