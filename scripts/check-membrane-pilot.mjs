import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createRequire } from "node:module";
import { servePublic } from "./browser-test-site.mjs";

// Isolated pages exercise published RP4 links without touching learner data.
const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const app = base + "/alevel/";
  const host = page.locator("#membrane-pilot");
  const go = task => page.goto(`${app}#practical-4?route=revise&task=${task}`);
  try {
    await page.clock.install();
    for (const task of ["revise-barriers", "revise-method", "revise-evidence", "revise-transfer"]) {
      await go(task);
      await host.locator(".osm-task h2").waitFor();
      assert.match(new URL(page.url()).hash, new RegExp(`task=${task}`));
      assert.equal((await host.locator('.osm-routes [aria-current="page"]').innerText()).trim(), "Revise");
      assert(await host.getByRole("button", { name: "Hint", exact: true }).isEnabled());
      assert.equal((await host.locator(".osm-feedback").innerText()).trim(), "", "feedback must start concealed");
    }
    await go("revise-barriers");
    const feedback = host.locator(".osm-feedback");
    await host.locator('input[value="surface"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "retry");
    await host.locator(".osm-teaching").getByRole("link", { name: "Reteach" }).press("Enter");
    await host.getByRole("heading", { name: "Revisit membrane permeability" }).waitFor();
    assert.match(await host.innerText(), /tonoplast/i);
    assert.match(await host.innerText(), /cannot identify which membrane/i);
    await host.getByRole("link", { name: "Return to question" }).press("Enter");
    assert(await host.locator('input[value="surface"]').isChecked(), "Reteach must preserve the answer");
    assert.equal(await feedback.getAttribute("data-outcome"), "retry");
    await host.locator('input[value="both"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "correct");
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 1);
    assert.match(await feedback.innerText(), /tonoplast.*cell-surface membrane/is);
    assert(await host.getByRole("link", { name: /Continue: Compare temperature treatments/ }).isVisible());
    await go("revise-method");
    await host.locator('input[value="pq"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "retry");
    await host.locator('input[value="pr"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "correct");
    assert.match(await feedback.innerText(), /rins/i);
    await go("revise-evidence");
    await host.locator('input[value="tonoplast"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "retry");
    await host.locator('input[value="release"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "correct");
    assert.match(await feedback.innerText(), /does not identify which membrane/i);
    await go("revise-transfer");
    await host.locator('input[value="matched"]').check();
    await host.getByRole("button", { name: "Check answer" }).press("Enter");
    assert.equal(await feedback.getAttribute("data-outcome"), "correct");
    assert.match(await feedback.innerText(), /blank/i);
    await go("revise-barriers");
    await page.evaluate(() => sessionStorage.clear());
    await page.reload();
    await host.locator(".osm-task h2").waitFor();
    await host.getByRole("button", { name: "Hint", exact: true }).focus();
    await page.keyboard.press("Enter");
    assert(await host.locator(".osm-hints p").first().isVisible());
    assert.equal(await host.getByRole("button", { name: "Show answer", exact: true }).count(), 0);
    await page.clock.fastForward(10000);
    await host.getByRole("button", { name: "Show answer", exact: true }).press("Enter");
    assert.match(await host.locator(".osm-hints").innerText(), /Help:/);
    assert.equal(await feedback.locator('[data-learning-feedback="correct"]').count(), 0, "Help does not mark an answer");
    assert(await host.getByRole("link", { name: /Continue:/ }).isVisible());
    await host.getByRole("link", { name: /Continue:/ }).press("Enter");
    assert.match(new URL(page.url()).hash, /task=revise-method/);
    await host.getByRole("link", { name: /^Back:/ }).press("Enter");
    assert.match(new URL(page.url()).hash, /task=revise-barriers/);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }

  // A return destination and draft survive route changes after targeted teaching.
  const continuity = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await continuity.goto(`${app}#practical-4?route=revise&task=revise-method`);
    let pilot = continuity.locator("#membrane-pilot");
    await pilot.locator('input[value="pq"]').check();
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach" }).press("Enter");
    await pilot.getByRole("heading", { name: "Revisit membrane permeability" }).waitFor();
    await continuity.locator('.osm-routes').getByRole("link", { name: "Learn", exact: true }).press("Enter");
    await continuity.locator('#rp-activity').waitFor();
    assert(await continuity.getByRole("link", { name: "Return to question" }).isVisible());
    await continuity.locator('.osm-routes').getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await pilot.locator('.osm-task h2').waitFor();
    assert(await continuity.getByRole("link", { name: "Return to question" }).isVisible());
    await continuity.locator('.osm-routes').getByRole("link", { name: "Challenge" }).press("Enter");
    await continuity.getByRole("heading", { name: "Challenge investigations" }).waitFor();
    await continuity.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Compare temperature treatments" }).waitFor();
    assert(await pilot.locator('input[value="pq"]').isChecked(), "the original response survives route changes");
    assert.equal(await pilot.locator('.osm-feedback').getAttribute("data-outcome"), "retry");

    // The development page's practical shortcut must retain the original
    // question just like its Learn route, including the draft and feedback.
    await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach" }).press("Enter");
    await pilot.getByRole("heading", { name: "Revisit membrane permeability" }).waitFor();
    await continuity.locator('.osm-routes').getByRole("link", { name: "Challenge" }).press("Enter");
    await continuity.getByRole("heading", { name: "Challenge investigations" }).waitFor();
    await continuity.getByRole("link", { name: "Open the practical", exact: true }).press("Enter");
    await continuity.locator('#rp-activity').waitFor();
    assert.match(new URL(continuity.url()).hash, /route=learn&return=revise-method/);
    await continuity.getByRole("link", { name: "Return to question", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Compare temperature treatments" }).waitFor();
    assert(await pilot.locator('input[value="pq"]').isChecked(), "the original response survives the practical shortcut");
    assert.equal(await pilot.locator('.osm-feedback').getAttribute("data-outcome"), "retry");

    // The first task is also the Revise route's default, so it must not lose
    // the return context merely because the learner revisits that same task.
    await continuity.goto(`${app}#practical-4?route=revise&task=revise-barriers`);
    await pilot.locator('input[value="surface"]').check();
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach" }).press("Enter");
    await pilot.getByRole("heading", { name: "Revisit membrane permeability" }).waitFor();
    await continuity.locator('.osm-routes').getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await pilot.getByRole("heading", { name: "Trace the pigment" }).waitFor();
    await pilot.locator('input[value="both"]').check();
    await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
    await pilot.getByRole("link", { name: /Continue: Compare temperature treatments/ }).press("Enter");
    await pilot.getByRole("heading", { name: "Compare temperature treatments" }).waitFor();
    await continuity.locator('.osm-routes').getByRole("link", { name: "Challenge" }).press("Enter");
    await continuity.getByRole("heading", { name: "Challenge investigations" }).waitFor();
    await continuity.locator('.osm-routes').getByRole("link", { name: "Learn", exact: true }).press("Enter");
    await continuity.locator('#rp-activity').waitFor();
    await continuity.getByRole("link", { name: "Return to question" }).press("Enter");
    await pilot.getByRole("heading", { name: "Trace the pigment" }).waitFor();
    assert(await pilot.locator('input[value="both"]').isChecked(), "the updated response survives the longer route");
  } finally { await continuity.close(); }

  // All links within the RP4 journey retain the checked question context.
  for (const path of ["teaching-practical", "teaching-return-breadcrumb", "reteach-breadcrumb", "challenge-breadcrumb"]) {
    const journey = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    try {
      const pilot = journey.locator("#membrane-pilot");
      await journey.goto(`${app}#practical-4?route=revise&task=revise-evidence`);
      await pilot.locator('input[value="tonoplast"]').check();
      await pilot.getByRole("button", { name: "Check answer" }).press("Enter");
      const feedback = pilot.locator(".osm-feedback");
      assert.equal(await feedback.getAttribute("data-outcome"), "retry");
      const originalFeedback = await feedback.innerText();
      await pilot.locator(".osm-teaching").getByRole("link", { name: "Reteach" }).press("Enter");
      await pilot.getByRole("heading", { name: "Revisit membrane permeability" }).waitFor();
      if (path.startsWith("teaching-")) {
        await journey.locator('.osm-routes').getByRole("link", { name: "Learn", exact: true }).press("Enter");
        await journey.getByRole("link", { name: "Review membrane structure and permeability", exact: true }).press("Enter");
        await journey.getByRole("link", { name: "Explore the practical", exact: true }).press("Enter");
        if (path === "teaching-return-breadcrumb") {
          await journey.getByRole("link", { name: /Back to membrane teaching/ }).press("Enter");
          await journey.getByRole("link", { name: "Explore the practical", exact: true }).press("Enter");
        }
      } else {
        if (path === "challenge-breadcrumb") {
          await journey.locator('.osm-routes').getByRole("link", { name: "Challenge" }).press("Enter");
          await journey.getByRole("heading", { name: "Challenge investigations" }).waitFor();
        }
        await journey.locator('.crumb').getByRole("link", { name: /Required practical 4/ }).press("Enter");
      }
      await journey.locator("#rp-activity").waitFor();
      await journey.getByRole("link", { name: "Return to question", exact: true }).press("Enter");
      await pilot.getByRole("heading", { name: "Interpret the reading" }).waitFor();
      assert.equal(new URL(journey.url()).hash, "#practical-4?route=revise&task=revise-evidence", `${path}: original question`);
      assert(await pilot.locator('input[value="tonoplast"]').isChecked(), `${path}: response preserved`);
      assert.equal(await feedback.getAttribute("data-outcome"), "retry", `${path}: feedback state`);
      assert.equal(await feedback.innerText(), originalFeedback, `${path}: feedback text`);
    } finally { await journey.close(); }
  }

  // Direct visits have no original question and retain their established links.
  const direct = await browser.newPage();
  try {
    for (const route of ["#practical-4?route=learn&task=learn-reteach", "#practical-4?route=challenge"]) {
      await direct.goto(app + route);
      await direct.locator("#membrane-pilot").waitFor();
      assert.equal(await direct.locator('.crumb a').getAttribute('href'), '#practical-4');
    }
    await direct.goto(app + '#catchup-a2-membrane');
    assert.equal(await direct.getByRole('navigation', { name: 'More for this lesson' }).getByRole('link', { name: 'Required practical 4' }).getAttribute('href'), '#practical-4');
  } finally { await direct.close(); }

  // Routes preserve the existing practical, and an unfinished Challenge has an
  // honest development state even when reached by a direct link.
  const routes = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await routes.goto(app + "#practical-4?route=revise");
    const nav = routes.locator(".osm-routes");
    assert.deepEqual(await nav.getByRole("link").allTextContents(), ["Learn", "Revise", "Challenge"]);
    assert.equal((await nav.locator('[aria-current="page"]').innerText()).trim(), "Revise");
    await nav.getByRole("link", { name: "Challenge" }).press("Enter");
    await routes.getByRole("heading", { name: "Challenge investigations" }).waitFor();
    assert.match((await nav.locator('[aria-current="page"]').innerText()).trim(), /^Challenge/);
    await nav.getByRole("link", { name: "Revise", exact: true }).press("Enter");
    await routes.locator("#membrane-pilot form").waitFor();
    await nav.getByRole("link", { name: "Learn", exact: true }).press("Enter");
    await routes.locator("#rp-activity").waitFor();
    assert.match(new URL(routes.url()).hash, /^#practical-4(?:\?route=learn)?$/);
    assert(await routes.getByRole("button", { name: "Glossary", exact: true }).isVisible(), "existing practical retains its glossary");
    await routes.goto(app + "#practical-4?route=challenge");
    await routes.getByRole("heading", { name: "Challenge investigations" }).waitFor();
    assert.match(await routes.locator("main").innerText(), /challenge/i);
    for(const activity of ['chal','design','evaluate']) {
      assert(await routes.locator('#membrane-pilot a[href="/alevel/beetroot/?activity='+activity+'"]').isVisible());
    }
    assert.equal(await routes.getByRole("link", { name: "Open the practical", exact: true }).getAttribute("href"), "#practical-4", "the shortcut without return context keeps its existing destination");
    assert.equal(await routes.locator("#membrane-pilot form").count(), 0, "direct Challenge must not silently show Learn");
    assert.match((await routes.locator('.osm-routes [aria-current="page"]').innerText()).trim(), /^Challenge/);
    await routes.emulateMedia({reducedMotion:"reduce"});
    await routes.getByRole("link",{name:"Refine the temperature range"}).click();
    const challenge=routes.locator("#tasks");
    await routes.getByRole("button",{name:"Run experiment",exact:true}).click();
    await challenge.getByRole("button",{name:"Continue",exact:true}).click();
    await challenge.getByRole("radio",{name:"Every 4 °C from 40 to 60 °C",exact:true}).check();
    await challenge.getByRole("button",{name:"Check",exact:true}).click();
    await challenge.getByRole("button",{name:"Continue",exact:true}).click();
    await challenge.getByRole("button",{name:"Use these conditions"}).click();
    await routes.getByRole("button",{name:"Run experiment",exact:true}).click();
    const fine=await routes.evaluate(()=>JSON.parse(localStorage.getItem("kst-rp4-v1")).runs.at(-1).samp);
    assert.deepEqual(fine.map(p=>p.x),[40,44,48,52,56,60]);
    let steepest=0;
    for(let i=1;i<fine.length-1;i++)if(fine[i+1].A-fine[i].A>fine[steepest+1].A-fine[steepest].A)steepest=i;
    await challenge.getByLabel("Your answer").fill(String(fine[steepest].x));
    await challenge.getByRole("button",{name:"Check",exact:true}).click();
    assert.match(await challenge.innerText(),/biggest rise was from/i);
    await challenge.getByRole("button",{name:"Back",exact:true}).click();
    assert(await challenge.getByRole("radio",{name:"Every 4 °C from 40 to 60 °C",exact:true}).isChecked());
    await routes.locator("#back-lab").click();
    await routes.getByRole("heading",{name:"Challenge investigations"}).waitFor();
    await routes.getByRole("link",{name:"Evaluate a conclusion about membrane damage"}).click();
    async function checkEvidenceTable() {
      await routes.setViewportSize({ width: 320, height: 800 });
      const table = challenge.getByRole("table");
      await table.waitFor();
      assert.equal(await table.getByRole("rowheader").count(), 6);
      assert.match(await table.getByRole("row").filter({ hasText: "−20" }).innerText(), /0\.62/);
      assert(await routes.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await checkEvidenceTable();
    assert(await routes.locator(".col-app").isHidden(),"data and written evaluation are together without the unrelated bench");
    await challenge.getByLabel("Your answer").fill("The absorbance changed but the readings cannot identify a specific molecular mechanism.");
    await challenge.getByRole("button",{name:"Review answer"}).click();
    await challenge.getByRole("button",{name:"Finish review"}).click();
    assert.match(await challenge.innerText(),/Review complete/);
    await challenge.getByRole("button",{name:"Continue"}).click();
    await challenge.getByRole("link",{name:"Back to RP4 Challenge"}).click();
    await routes.getByRole("link",{name:"Independent Practice",exact:true}).click();
    await routes.getByRole("link",{name:"Interpret unfamiliar beetroot data"}).click();
    await checkEvidenceTable();
    assert.match(await challenge.innerText(),/Describe how absorbance changes/);
    await routes.locator("#back-lab").click();
    await routes.locator("[data-rp-practice] h2").first().waitFor();
    await routes.goto(app + "#practical-4?route=learn");
    await routes.locator("#rp-activity").waitFor();
    assert.equal(await routes.locator("#membrane-pilot .osm-task").count(), 0, "Learn opens the existing practical");
  } finally { await routes.close(); }

  // Hint exposes a relevant safe definition by keyboard; answer-bearing
  // definitions stay protected and the legacy toolbar remains off the pilot.
  const words = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    const pilot = words.locator("#membrane-pilot");
    for (const [task, key, protectedTerm] of [
      ["revise-barriers", "pigment", "tonoplast"],
      ["revise-method", "cuvette", null],
      ["revise-evidence", "colorimeter", "absorbance"],
      ["revise-transfer", "pigment", "colorimeter-blank"]
    ]) {
      await words.goto(`${app}#practical-4?route=revise&task=${task}`);
      await pilot.locator(".osm-task h2").waitFor();
      assert.equal(await words.getByRole("button", { name: "Glossary", exact: true }).isVisible(), false);
      assert.equal(await pilot.locator(".osm-hints [data-vocabulary-term]").count(), 0);
      if (protectedTerm) assert.equal(await pilot.locator(`[data-vocabulary-term="${protectedTerm}"]`).count(), 0, `${task} must not expose an answer-bearing definition`);
      await pilot.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      if (protectedTerm) assert.equal(await pilot.locator(`[data-vocabulary-term="${protectedTerm}"]`).count(), 0, `${task} Hint must not expose an answer-bearing definition`);
      const term = pilot.locator(`.osm-hints button.context-vocabulary-term[data-vocabulary-term="${key}"]`);
      await term.press("Enter");
      const panel = words.locator("dialog.vocabulary-panel[open]");
      await panel.locator(".vocabulary-meaning").waitFor();
      assert.equal(await panel.getByRole("link", { name: "Dictionary" }).isVisible(), false);
      if (task === "revise-barriers") assert.doesNotMatch(await panel.innerText(), /tonoplast|cell-surface membrane/i);
      if (task === "revise-evidence") assert.doesNotMatch(await panel.innerText(), /which membrane|tonoplast/i);
      await words.keyboard.press("Escape");
      assert(await term.evaluate(el => el === document.activeElement), "closing a definition returns focus to its trigger");
    }
  } finally { await words.close(); }

  for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844], ["narrow", 320, 760]]) {
    const capture = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    try {
      await capture.goto(`${app}#practical-4?route=revise&task=revise-barriers`);
      const pilot = capture.locator("#membrane-pilot");
      await pilot.locator(".osm-task h2").waitFor();
      assert(await capture.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${name} page overflows`);
      await capture.screenshot({ path: `/tmp/narajos-rp4-${name}-opening.png` });
      await pilot.locator("form").scrollIntoViewIfNeeded();
      await capture.screenshot({ path: `/tmp/narajos-rp4-${name}-question.png` });
      await pilot.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      await capture.screenshot({ path: `/tmp/narajos-rp4-${name}-hint.png` });
      const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
      await capture.addScriptTag({ path: axe });
      const audit = await capture.evaluate(async () => (await axe.run(document.querySelector("#membrane-pilot"), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } })).violations.map(v => `${v.id}: ${v.help}`));
      assert.deepEqual(audit, [], `${name} accessibility violations`);
    } finally { await capture.close(); }
  }
  console.log("RP4 direct links, support, keyboard, responsive layout and accessibility checks passed.");
} finally { await browser?.close(); server.close(); }
