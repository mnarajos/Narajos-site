import assert from "node:assert/strict";

export async function returnToHumanQuestion(page, returnPath) {
  const grouped = page.getByRole("navigation", {name: "Learning routes"}).getByRole("link", {name: /Revise/i});
  const dedicated = page.locator("[data-hb-resume]");
  await dedicated.waitFor({state: "visible"});
  const returnHref = await dedicated.getAttribute("href");
  assert.equal(await page.locator(`a[href="${returnHref}"]`).count(), 1, "Learn offers one direct return to the unfinished question");
  if (returnPath === "dedicated") {
    await dedicated.press("Enter");
    return;
  }

  assert.match(await grouped.getAttribute("href"), /\?route=revise$/);
  await grouped.press("Enter");
  const resume = page.getByRole("link", {name: "Return to your unfinished question set", exact: true});
  await resume.waitFor({state: "visible"});
  assert.equal(await resume.getAttribute("href"), returnHref, "Revise overview resumes the same question");
  await resume.press("Enter");
}
