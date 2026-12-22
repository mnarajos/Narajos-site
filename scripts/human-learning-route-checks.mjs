import assert from "node:assert/strict";


// ---- TEMPORARY DIAGNOSIS (scratch branch only) ----
const watched = new WeakSet();
export async function instrument(page) {
  if (!watched.has(page)) {
    watched.add(page); page.__errors = [];
    page.on("pageerror", error => page.__errors.push("pageerror: " + String(error).slice(0, 200)));
    page.on("console", message => { if (message.type() === "error") page.__errors.push("console: " + message.text().slice(0, 200)); });
  }
  await page.evaluate(() => {
    if (window.__ev) { window.__ev.length = 0; window.__t0 = performance.now(); return; }
    window.__ev = []; window.__t0 = performance.now();
    const what = el => !el ? "none" : el.tagName + (el.id ? "#" + el.id : "") + (el.hasAttribute && el.hasAttribute("data-hb-resume") ? "[resume]" : "") + (el.getAttribute && el.getAttribute("href") ? "(" + el.getAttribute("href").slice(0, 60) + ")" : "") + ":" + (el.textContent || "").trim().slice(0, 24);
    const log = (name, detail) => window.__ev.push([Math.round(performance.now() - window.__t0), name, detail, "active=" + what(document.activeElement)]);
    for (const name of ["keydown", "keyup", "click"]) document.addEventListener(name, event => log(name, (event.key || "") + " target=" + what(event.target) + (event.defaultPrevented ? " PREVENTED" : "")), true);
    document.addEventListener("click", event => log("click-bubbled", "prevented=" + event.defaultPrevented), false);
    window.addEventListener("hashchange", event => log("hashchange", event.oldURL.split("#")[1] + " -> " + event.newURL.split("#")[1]));
    window.addEventListener("popstate", () => log("popstate", location.hash));
    new MutationObserver(() => { const main = document.querySelector("main"); const first = main && main.firstElementChild; const sig = first ? first.className : "empty"; if (window.__lastSig !== sig) { window.__lastSig = sig; log("main-view", sig); } }).observe(document.querySelector("main") || document.body, {childList: true, subtree: false});
  });
}
export async function diagWaitQuestion(page, label) {
  try {
    await page.locator(".k-question-view").waitFor({timeout: 8000});
  } catch {
    const state = await page.evaluate(() => {
      const sessions = {};
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/session/.test(k)) { try { const v = JSON.parse(localStorage.getItem(k)); sessions[k.replace("narajos-human-challenge-v2-", "")] = {phase: v.phase, index: v.index, returnTo: v.returnTo, paused: v.paused}; } catch { sessions[k] = "unparsed"; } } }
      const main = document.querySelector("main"), dialog = document.getElementById("leave-dialog");
      return {url: location.href.replace(/^https?:\/\/[^/]+/, ""), historyLength: history.length, historyState: history.state, mainFirst: main && main.firstElementChild && main.firstElementChild.className, mainText: main && main.innerText.trim().slice(0, 160), leaveDialogHidden: dialog ? dialog.hidden : "none", resumeLinks: [...document.querySelectorAll("[data-hb-resume]")].map(a => a.getAttribute("href")), active: document.activeElement && document.activeElement.tagName + ":" + (document.activeElement.textContent || "").trim().slice(0, 30), marker: sessionStorage.getItem("narajos-human-challenge-v2-session-reteach-return"), sessions, events: window.__ev};
    }).catch(error => ({evaluateFailed: String(error)}));
    console.log("HBDIAG " + JSON.stringify({label, errors: page.__errors, state}));
    throw new Error("HBDIAG return did not show the question: " + label);
  }
}
// ---- END TEMPORARY DIAGNOSIS ----

export async function returnToHumanQuestion(page, returnPath) {
  await instrument(page);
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
    await diagWaitQuestion(page, "dedicated");
    return;
  }

  assert.match(await grouped.getAttribute("href"), /\?route=revise$/);
  await grouped.press("Enter");
  const resume = page.getByRole("link", {name: "Resume question set", exact: true});
  await resume.waitFor({state: "visible"});
  assert.equal(await resume.getAttribute("href"), returnHref, "Revise overview resumes the same question");
  await resume.press("Enter");
  await diagWaitQuestion(page, "grouped");
}
