import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium") ? { executablePath: "/usr/bin/chromium" } : {});
const root = `${base}/human-biology/`;
const origin = id => `catchup/f170/${id}`;
const sessionKey = scope => `narajos-human-challenge-v2-session-topic-f170/${scope}`;

async function openLesson(page, id) {
  await page.goto(`${root}#${origin(id)}`);
  await page.locator(".k-catchup-concept").waitFor();
}

async function followPractice(page, id, scope) {
  await openLesson(page, id);
  const href = `#challenge/f170/${scope}?from=${origin(id)}`;
  const link = page.locator(`a[href="${href}"]`).first();
  assert.equal(await link.count(), 1, `${id} should link to ${scope} with its teaching origin`);
  await link.evaluate(el => { for (const d of el.closest("details") ? [el.closest("details")] : []) d.open = true; });
  await link.focus();
  await page.keyboard.press("Enter");
  await page.locator(".k-question-view").waitFor();
  const state = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), sessionKey(scope));
  assert.equal(state.returnTo, origin(id), "practice preserves the teaching origin");
  assert.equal(state.scope, scope, "practice opens the intended objective");
  return state;
}

try {
  const cases = [
    ["1.1.1", "f170-blood-cell-evidence"],
    ["1.1.1.surfaces", "f170-microvilli-transfer"],
    ["1.1.2", "f170-fractionation-guided"],
    ["1.1.2", "cell-microscope-method"],
    ["1.1.2", "f170-microscopy-preparation-transfer"],
    ["1.1.3", "p-cell-protein-route"],
    ["1.1.4", "p-cell-membrane-transport"],
    ["1.1.5", "p-cell-stage-metaphase"],
    ["1.1.5.meiosis", "f170-division-variation"]
  ];
  for (const [id, scope] of cases) {
    console.log(`Checking ${id} → ${scope}`);
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      const state = await followPractice(page, id, scope);
      if (scope.startsWith("p-")) {
        const point = await page.evaluate(id => window.KeystoneHumanProgressions.get(id), scope);
        assert.equal(state.queue[0], point.foundation, "sequence begins with its own foundation question");
        assert.equal(state.queue[1], point.diagnostic, "sequence contains its own diagnostic question");
        assert.equal(state.queue.at(-1), point.challenge, "sequence ends with its own challenge question");
      } else assert.deepEqual(state.queue, [scope], "individual practice opens only the selected question");
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3), `${id} fits a phone`);
    } finally { await page.close(); }
  }

  // Broad, related sequences are labelled as such and are not presented as exact practice.
  for (const [id, scope] of [["1.1.1.signals", "p-endo-reflex-arc"], ["1.1.1.muscle", "p-f170-tissue-hierarchy"]]) {
    const page = await browser.newPage();
    try {
      await openLesson(page, id);
      // These lessons now have their own authored Revise set, so their exact practice opens that set only.
      const practice = page.locator("[data-hb-practice]");
      assert.equal(await practice.count(), 1, `${id} has one exact practice action`);
      assert.match(await practice.getAttribute("href"), new RegExp(`^#challenge/f170/lesson-${id.replace(/\./g, "\\.")}-revise\\?`), `${id} practice opens its own lesson Revise set`);
      const related = page.locator(`a[href="#challenge/f170/${scope}?from=${origin(id)}"]`);
      assert.match(await related.textContent(), /related/i);
      assert.equal(await related.count(), 1, "existing related sequence remains linked");
    } finally { await page.close(); }
  }

  {
    const page = await browser.newPage();
    try {
      await openLesson(page, "1.1.1.signals");
      const results = await page.evaluate(() => window.KeystoneHumanCatchup.searchTopics());
      assert(!results.some(item => item.actions.some(([, href]) => /\/null(?:\?|$)/.test(href))), "search must not offer a null practice route");
      for (const title of ["From light detection to a nerve signal", "How muscle cells produce force together"]) {
        const result = results.find(item => item.title === title);
        assert(result, `${title} remains discoverable`);
        assert(result.actions.some(([label]) => label === "Learn"));
        // Both lessons now have their own lesson Revise set, so search may offer Practise for that set only.
        const practise = result.actions.find(([label]) => label === "Practise");
        assert(!practise || /lesson-1\.1\.1\.(?:signals|muscle)-revise/.test(practise[1]), `${title} practice opens only its own lesson set`);
      }
    } finally { await page.close(); }
  }

  // Reteach opens the question's actual explanation, then restores its draft.
  for (const scope of ["cell-microscope-method", "f170-fractionation-guided"]) {
    const page = await browser.newPage();
    try {
      await followPractice(page, "1.1.2", scope);
      const match = page.locator('[data-match="0"]');
      const pellet = page.getByRole("radio", { name: /Pellet P, containing most of the nuclei/ });
      if (scope === "cell-microscope-method") await match.selectOption("2");
      else await pellet.check();
      await page.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
      await page.locator("#leave-confirm").press("Enter");
      const target = page.locator(scope === "cell-microscope-method"
        ? '[data-hb-explanation="comparison"]' : '[data-hb-explanation="fractionation"]');
      await target.waitFor({ state: "visible" });
      const teaching = await target.innerText();
      if (scope === "cell-microscope-method") {
        assert.match(teaching, /light micrograph/i);
        assert.match(teaching, /TEM.*internal/i);
        assert.match(teaching, /SEM.*surface/i);
      } else {
        assert.match(teaching, /pellet.*supernatant/is);
        assert.match(teaching, /transfer.*supernatant.*fresh tube/is);
      }
      const resume = page.locator("[data-hb-resume]");
      await resume.waitFor({ state: "visible" });
      await resume.press("Enter");
      if (scope === "cell-microscope-method") assert.equal(await match.inputValue(), "2");
      else assert(await pellet.isChecked());
      assert.match(page.url(), new RegExp(`#challenge/f170/${scope}\\?from=catchup/f170/1\\.1\\.2$`));
    } finally { await page.close(); }
  }

  // A shared single-question URL and its lesson link use the same objective rule.
  for (const direct of [true, false]) {
    const page = await browser.newPage();
    const id = "f170-microscopy-preparation-transfer";
    try {
      if (direct) {
        await page.goto(`${root}#challenge/f170/${id}`);
        await page.locator(".k-question-view").waitFor();
      } else await followPractice(page, "1.1.2", id);
      await page.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      await page.getByRole("radio", { name: /A living specimen observed with a light microscope/ }).check();
      await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
      const key = direct ? "narajos-human-challenge-v2-session" : sessionKey(id);
      const state = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
      assert.equal(state.outcomes[0], "supported");
      assert.deepEqual(state.queue, [id, id], "support repeats this question without adding another objective");
      await page.locator('[data-k-action="next"]').press("Enter");
      assert.match(await page.locator(".k-reading-prompt").innerText(), /cilia.*living epithelial cells/i);
    } finally { await page.close(); }
  }

  // Another focused question retains its objective through either entrance.
  for (const direct of [true, false]) {
    const page = await browser.newPage();
    const id = "f170-microvilli-transfer";
    try {
      if (direct) {
        await page.goto(`${root}#challenge/f170/${id}`);
        await page.locator(".k-question-view").waitFor();
      } else await followPractice(page, "1.1.1.surfaces", id);
      await page.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      await page.getByRole("radio", { name: /P could transfer solute faster because more exposed membrane/ }).check();
      await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
      const key = direct ? "narajos-human-challenge-v2-session" : sessionKey(id);
      const state = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
      assert.equal(state.outcomes[0], "supported");
      assert.deepEqual(state.queue, [id, id], "a focused contextual question cannot insert a different objective");
    } finally { await page.close(); }
  }

  // Sequence completion and repeat retain the exact originating explanation step.
  {
    const page = await browser.newPage();
    try {
      const scope = "p-cell-protein-route", id = "1.1.3/1";
      const state = await followPractice(page, id, scope);
      await page.evaluate(([key, data]) => {
        data.index = data.queue.length - 1;
        localStorage.setItem(key, JSON.stringify(data));
      }, [sessionKey(scope), state]);
      await page.reload();
      await page.locator("#k-written").fill("A response for comparison.");
      await page.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
      for (const select of await page.locator("[data-review-criterion]").all()) await select.selectOption("met");
      await page.getByRole("button", { name: "Finish review", exact: true }).press("Enter");
      await page.locator('[data-k-action="next"]').press("Enter");
      await page.locator(".k-done").waitFor();
      const repeat = page.locator("[data-repeat-point]");
      assert.equal(await repeat.getAttribute("data-return-to"), origin(id), "repeat preserves the exact originating step");
      const back = page.locator(`a[href="#${origin(id)}"]`);
      assert.equal(await back.count(), 1, "completion links back to the exact originating step");
      await repeat.press("Enter");
      await page.locator(".k-question-view").waitFor();
      const restarted = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), sessionKey(scope));
      assert.equal(restarted.returnTo, origin(id), "repeating preserves the exact originating step");
      await page.getByRole("link", { name: "Return to lesson", exact: true }).press("Enter");
      await page.locator("#leave-confirm").press("Enter");
      await page.locator(".k-catchup-concept").waitFor();
      assert.match(page.url(), /#catchup\/f170\/1\.1\.3\/1$/);
    } finally { await page.close(); }
  }

  // Existing direct links and the membrane pilot continue to resolve.
  {
    const page = await browser.newPage();
    try {
      await page.goto(`${root}#challenge/f170/f170-fractionation-guided`);
      await page.locator(".k-question-view").waitFor();
      assert.match(await page.locator("h1").innerText(), /spin|spun|pellet|tube/i);
    } finally { await page.close(); }
    const pilot = await browser.newPage();
    try {
      await pilot.goto(`${root}#catchup/f170/1.1.4`);
      await pilot.locator(".hb-sequence").waitFor({ state: "visible" });
      await pilot.goto(`${root}#catchup/f170/1.1.4.surface`);
      await pilot.locator('a[href*="f170-graft-recognition"]').first().waitFor({ state: "attached" });
      await pilot.locator('a[href*="f170-vesicle-directions"]').first().waitFor({ state: "attached" });
    } finally { await pilot.close(); }
  }
  console.log("F170 teaching links, objective sequences, direct routes and Reteach return passed.");
} finally {
  await browser.close();
  server.close();
}
