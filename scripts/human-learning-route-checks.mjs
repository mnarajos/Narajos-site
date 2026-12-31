import assert from "node:assert/strict";


// A return to the question has failed now and then on CI with only "Timeout 30000ms exceeded"
// (22 December 2026: check-human-f170-organ-links, -tissue-links and -glucose-links, once each),
// and 440 repeat runs of these scripts on their own did not reproduce it. So the wait below reports
// what the page was showing, and the last key presses, clicks and route changes, when it fails.
const watchedPages = new WeakSet();
export async function watchReturn(page) {
  if (!watchedPages.has(page)) {
    watchedPages.add(page);
    page.returnErrors = [];
    page.on("pageerror", error => page.returnErrors.push("pageerror: " + String(error).slice(0, 160)));
    page.on("console", message => { if (message.type() === "error") page.returnErrors.push("console: " + message.text().slice(0, 160)); });
  }
  await page.evaluate(() => {
    if (window.__returnLog) { window.__returnLog.length = 0; return; }
    const log = window.__returnLog = [], started = performance.now();
    const name = el => !el ? "none" : el.tagName + (el.hasAttribute?.("data-hb-resume") ? "[resume]" : "") + ":" + (el.textContent || "").trim().slice(0, 20);
    const add = (what, detail) => { log.push([Math.round(performance.now() - started), what, detail, "focus=" + name(document.activeElement)]); if (log.length > 40) log.shift(); };
    for (const type of ["keydown", "click"]) document.addEventListener(type, event => add(type, (event.key || "") + " on " + name(event.target)), true);
    document.addEventListener("click", event => { if (event.defaultPrevented) add("click-prevented", name(event.target)); });
    window.addEventListener("hashchange", event => add("hashchange", event.newURL.split("#")[1] || ""));
  });
}
export async function waitWithReturnState(page, selector) {
  try {
    await page.locator(selector).waitFor();
  } catch (error) {
    const state = await page.evaluate(() => {
      const main = document.querySelector("main"), dialog = document.getElementById("leave-dialog"), sessions = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!/human-challenge-v2-session/.test(key)) continue;
        try { const value = JSON.parse(localStorage.getItem(key)); sessions[key.replace(/^narajos-human-challenge-v2-session-/, "")] = {phase: value.phase, index: value.index, returnTo: value.returnTo}; } catch { sessions[key] = "unreadable"; }
      }
      return {
        route: location.hash, view: main?.firstElementChild?.className || "empty", text: (main?.innerText || "").trim().slice(0, 120),
        leaveDialog: dialog ? (dialog.hidden ? "hidden" : "SHOWN") : "none",
        focus: document.activeElement ? document.activeElement.tagName + ":" + (document.activeElement.textContent || "").trim().slice(0, 24) : "none",
        resumeLinks: [...document.querySelectorAll("[data-hb-resume]")].map(link => link.getAttribute("href")),
        reteachMarker: sessionStorage.getItem("narajos-human-challenge-v2-session-reteach-return"), sessions, events: window.__returnLog || "not watched"
      };
    }).catch(failure => ({stateUnavailable: String(failure).slice(0, 120)}));
    throw new Error(`After the return, ${selector} did not appear. Page state: ${JSON.stringify({...state, errors: page.returnErrors || []})}`, {cause: error});
  }
}

export async function returnToHumanQuestion(page, returnPath) {
  await watchReturn(page);
  const grouped = page.getByRole("navigation", {name: "Learning routes"}).getByRole("link", {name: /Revise/i});
  const dedicated = page.locator("[data-hb-resume]");
  await dedicated.waitFor({state: "visible"});
  const returnHref = await dedicated.getAttribute("href");
  assert.equal(await page.locator(`a[href="${returnHref}"]`).count(), 1, "Learn offers one direct return to the unfinished question");
  if (returnPath === "dedicated") {
    // This step has timed out intermittently in CI with no detail. If the key press does not
    // navigate, say so here with the page state, so the next failure shows what happened.
    const before = page.url();
    await dedicated.press("Enter");
    try {
      await page.waitForFunction(url => location.href !== url, before, {timeout: 15000});
    } catch {
      const state = await page.evaluate(() => ({
        url: location.href,
        resumeLinks: document.querySelectorAll("[data-hb-resume]").length,
        focused: document.activeElement ? document.activeElement.tagName + (document.activeElement.hasAttribute("data-hb-resume") ? "[data-hb-resume]" : "") : "none",
        view: document.querySelector("main [class^=k-]")?.className || "unknown"
      }));
      throw new Error("Return link did not navigate within 15 s: " + JSON.stringify(state));
    }
    return;
  }

  assert.match(await grouped.getAttribute("href"), /\?route=revise$/);
  await grouped.press("Enter");
  const resume = page.getByRole("link", {name: "Resume question set", exact: true});
  await resume.waitFor({state: "visible"});
  assert.equal(await resume.getAttribute("href"), returnHref, "Revise overview resumes the same question");
  await resume.press("Enter");
}
