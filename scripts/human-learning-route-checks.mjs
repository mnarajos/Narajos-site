import assert from "node:assert/strict";

export async function returnToHumanQuestion(page, returnPath) {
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
