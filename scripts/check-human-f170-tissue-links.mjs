import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";
import { instrument, diagWaitQuestion } from "./human-learning-route-checks.mjs";

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium") ? { executablePath: "/usr/bin/chromium" } : {});
const root = `${base}/human-biology/`;
const sessionKey = scope => `narajos-human-challenge-v2-session-revise-f170/${scope}`;
const cases = [
  { section: "1.2.1", scope: "p-f170-tissue-hierarchy", origin: "catchup/f170/1.2.1", teaching: /Several tissues work together in an organ/i },
  { section: "1.2.2", scope: "p-cell-epithelium", origin: "catchup/f170/1.2.2", teaching: /thin squamous layer gives substances a short path for exchange/i },
  { section: "1.2.3", scope: "p-cell-organoid", origin: "catchup/f170/1.2.3", teaching: /Organoids are three-dimensional, self-organised tissue models/i }
];

async function saved(page, scope) {
  return page.evaluate(key => JSON.parse(localStorage.getItem(key)), sessionKey(scope));
}

async function openPair(page, item) {
  await page.goto(`${root}#${item.origin}`);
  await page.locator(".k-catchup-concept").waitFor();
  const routes = page.getByRole("navigation", { name: "Learning routes" });
  await routes.waitFor();
  assert.equal(await routes.getByText("Learn", { exact: true }).getAttribute("aria-current"), "page");
  const revise = routes.getByRole("link", { name: /Revise/i });
  if (item.section === "1.2.2") assert.equal(await revise.getAttribute("aria-label"), "Revise: Epithelial structure and function");
  await revise.focus();
  await page.keyboard.press("Enter");
  await page.locator(".k-question-view").waitFor();
  const state = await saved(page, item.scope);
  assert.equal(state.returnTo, item.origin, "Revise preserves the exact Learn step");
  const point = await page.evaluate(id => window.KeystoneHumanProgressions.get(id), item.scope);
  assert.equal(state.queue[0], point.foundation);
  assert.equal(state.queue[1], point.diagnostic);
  assert.equal(state.queue.at(-1), point.challenge);
  const questionRoutes = page.getByRole("navigation", { name: "Learning routes" });
  assert.equal(await questionRoutes.getByText("Revise", { exact: true }).getAttribute("aria-current"), "page");
  return state;
}

try {
  {
    const page = await browser.newPage({ viewport: { width: 320, height: 820 } });
    try {
      const origin = cases[1].origin;
      await page.goto(root + "#" + origin);
      const routes = page.getByRole("navigation", { name: "Learning routes" });
      await routes.getByRole("link", { name: "Learn", exact: true }).and(routes.locator('[aria-current="page"]')).waitFor();
      const boxes = await routes.getByRole("link").evaluateAll(links => links.map(link => {
        const {width, height} = link.getBoundingClientRect();
        return [width, height];
      }));
      assert.equal(boxes.length, 3);
      assert(boxes.every(([width, height]) => Math.abs(width - boxes[0][0]) < 1 && height === boxes[0][1] && height >= 44));
      await routes.getByRole("link", { name: "Challenge", exact: true }).press("Enter");
      await page.locator(".k-question-paper").waitFor();
      await routes.getByRole("link", { name: "Challenge", exact: true }).and(routes.locator('[aria-current="page"]')).waitFor();
      assert.equal(await routes.getByRole("link", {name: "Learn", exact: true}).getAttribute("href"), "#" + origin);
      const scope = await page.evaluate(() => {
        const saved = JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session-topic-f170/lesson-1.2.2-challenge"));
        return saved.queue.map(id => window.KeystoneHumanChallenges.questions.find(q => q.id === id))
          .map(question => [question.level, question.catchup || question.section]);
      });
      assert(scope.length && scope.every(([level, lesson]) => level === "stretch" && lesson === "1.2.2"));
    } finally { await page.close(); }
  }
  {
    const page = await browser.newPage({ viewport: { width: 320, height: 820 } });
    try {
      // Any lesson still without a Challenge set; every Human Biology lesson now has one, so this check is skipped unless one appears.
      await page.goto(root);
      const missing = await page.evaluate(() => window.KeystoneHumanCatchup.unitList.flatMap(u => window.KeystoneHumanCatchup.lessonSequence(u.id).map(it => [u.id, it.id]))
        .find(([u, id]) => !window.KeystoneHumanChallenge.lessonChallengeRoute(u, id, "catchup/" + u + "/" + id)));
      if (!missing) { await page.close(); }
      else {
      const unavailable = "catchup/" + missing[0] + "/" + missing[1];
      await page.goto(root + "#" + unavailable + "?route=challenge");
      await page.getByRole("heading", { name: "Site in development" }).waitFor();
      assert.equal(await page.getByRole("link", { name: "Support on Ko-fi" }).getAttribute("href"), "/support/");
      await page.getByRole("link", { name: "Back to Learn" }).press("Enter");
      await page.getByRole("navigation", { name: "Learning routes" }).locator('[aria-current="page"]').filter({hasText: "Learn"}).waitFor();
      assert.equal(new URL(page.url()).hash, "#" + unavailable);
      }
    } finally { if (!page.isClosed()) await page.close(); }
  }
  for (const item of cases) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      const state = await openPair(page, item);
      const id = state.queue[0];
      const correct = await page.evaluate(qid => window.KeystoneHumanChallenges.questions.find(q => q.id === qid).correct, id);
      const wrong = (correct + 1) % 4;
      const radio = page.locator(`input[name="kchoice"][value="${wrong}"]`);
      await radio.focus();
      await page.keyboard.press("Space");
      await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
      await page.locator('.k-feedback.incorrect').waitFor();
      const before = await saved(page, item.scope);
      assert.deepEqual(before.answers[id].selected, [wrong]);
      assert.equal(before.phase, "feedback");
      await page.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
      const teaching = page.getByText(item.teaching).first();
      await teaching.waitFor({ state: "visible" });
      const resume = page.locator("[data-hb-resume]");
      await resume.waitFor({ state: "visible" });
      await resume.press("Enter");
      await page.locator('.k-feedback.incorrect').waitFor();
      const after = await saved(page, item.scope);
      assert.deepEqual(after.answers[id].selected, [wrong], "Reteach return preserves the response");
      assert.equal(after.phase, "feedback", "Reteach return preserves checked feedback");
      assert.equal(after.returnTo, item.origin, "Reteach return preserves originating Learn step");
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3), "phone layout fits");
    } finally { await page.close(); }
  }

  // Keep one exact return on Learn. The route group opens a Revise overview.
  for (const returnPath of ["grouped", "dedicated"]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const item = cases[1];
    try {
      const state = await openPair(page, item);
      const choice = page.locator('input[name="kchoice"]').first();
      await choice.check();
      const selected = (await saved(page, item.scope)).answers[state.queue[0]].selected;
      await page.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
      await page.getByText(item.teaching).first().waitFor({ state: "visible" });
      const grouped = page.getByRole("navigation", { name: "Learning routes" }).getByRole("link", { name: /Revise/i });
      const dedicated = page.locator("[data-hb-resume]");
      await dedicated.waitFor({ state: "visible" });
      await instrument(page);
      const returnHref = await dedicated.getAttribute("href");
      assert.equal(await page.locator(`a[href="${returnHref}"]`).count(), 1, "Learn has just one direct return to the unfinished question");
      const returnLabel = "Resume question set";
      if (returnPath === "grouped") {
        assert.match(await grouped.getAttribute("href"), /\?route=revise$/);
        await grouped.press("Enter");
        const overview = page.getByRole("link", {name: returnLabel, exact: true});
        await overview.waitFor();
        assert.equal(await overview.getAttribute("href"), returnHref);
        await overview.press("Enter");
      } else {
        await dedicated.press("Enter");
      }
      await diagWaitQuestion(page, "tissue-" + returnPath);
      await page.locator(".k-question-view").waitFor();
      const restored = await saved(page, item.scope);
      assert.deepEqual(restored.answers[state.queue[0]].selected, selected, `${returnPath} return preserves selection`);
      assert.equal(restored.returnTo, item.origin, `${returnPath} return preserves the original Learn step`);
      const learn = page.getByRole("navigation", { name: "Learning routes" }).getByRole("link", { name: "Learn", exact: true });
      assert.equal(await learn.getAttribute("href"), `#${item.origin}`);
      await learn.press("Enter");
      await page.locator(".k-catchup-concept").waitFor();
      assert.match(page.url(), /#catchup\/f170\/1\.2\.2$/, `${returnPath} return retains the actual Learn destination`);
    } finally { await page.close(); }
  }

  // Organoid diagnostic and evaluation ask about the limits, not the definition.
  {
    const page = await browser.newPage();
    const item = cases[2];
    try {
      const state = await openPair(page, item);
      await page.evaluate(([key, value]) => { value.index = 1; localStorage.setItem(key, JSON.stringify(value)); }, [sessionKey(item.scope), state]);
      await page.reload();
      assert.match(await page.locator(".k-question-paper").innerText(), /drug.*organoid/i);
      await page.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
      await page.getByText(/whole-body physiology/i).first().waitFor({ state: "visible" });
      assert.match(page.url(), /#catchup\/f170\/1\.2\.3\?review=3$/);
    } finally { await page.close(); }
  }

  // Checked success moves forward with one quiet Learn route; support stays available after Help or error.
  {
    const page = await browser.newPage();
    const item = cases[1];
    try {
      await page.clock.install({ time: new Date("2026-01-01T12:00:00Z") });
      const state = await openPair(page, item);
      // Show answer needs one checked attempt as well as Hint.
      const right = await page.evaluate(id => window.KeystoneHumanChallenges.questions.find(q => q.id === id).correct, state.queue[0]);
      await page.locator(`input[name="kchoice"]:not([value="${right}"])`).first().check();
      await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
      await page.getByRole("button", { name: "Try again", exact: true }).press("Enter");
      await page.getByRole("button", { name: "Hint", exact: true }).press("Enter");
      await page.clock.fastForward(10010);
      await page.locator('[data-k-action="help"]').press("Enter");
      assert(await page.getByRole("link", { name: "Reteach", exact: true }).isVisible(), "targeted Reteach remains after Help");
      const correct = await page.evaluate(id => window.KeystoneHumanChallenges.questions.find(q => q.id === id).correct, state.queue[0]);
      await page.locator(`input[name="kchoice"][value="${correct}"]`).check();
      await page.getByRole("button", { name: "Check", exact: true }).press("Enter");
      await page.locator('[data-feedback-heading] [data-learning-feedback="correct"]').waitFor();
      assert.match(await page.locator(".k-feedback.correct").innerText(), /Why it works:/);
      assert.equal(await page.getByRole("link", { name: "Reteach", exact: true }).count(), 0, "success does not add an inline teaching prompt");
      assert(await page.getByRole("navigation", { name: "Learning routes" }).getByRole("link", { name: "Learn", exact: true }).isVisible());
      const next = page.getByRole("button", { name: /^Continue/ });
      assert(await next.evaluate(el => el.classList.contains("primary")), "Continue is prominent when another question follows");
      await next.press("Enter");
      assert.equal((await saved(page, item.scope)).index, 1, "Continue advances to the next question");
    } finally { await page.close(); }
  }

  // The organoid evaluation remains an honest written self-review, with a preserved draft and feedback.
  {
    const page = await browser.newPage();
    const item = cases[2];
    try {
      const state = await openPair(page, item);
      await page.evaluate(([key, value]) => { value.index = value.queue.length - 1; localStorage.setItem(key, JSON.stringify(value)); }, [sessionKey(item.scope), state]);
      await page.reload();
      const draft = "A liver organoid misses other tissues, including the heart.";
      await page.locator("#k-written").fill(draft);
      await page.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
      assert.equal(await page.locator('[data-learning-feedback="correct"]').count(), 0, "review must not claim a checked correct answer");
      await page.getByText(/compare|key points/i).first().waitFor();
      const before = await saved(page, item.scope);
      const id = state.queue.at(-1);
      assert.equal(before.answers[id].text, draft);
      await page.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
      await page.getByText(/whole-body physiology/i).first().waitFor({ state: "visible" });
      await page.locator("[data-hb-resume]").press("Enter");
      const after = await saved(page, item.scope);
      assert.equal(after.answers[id].text, draft);
      assert.equal(after.phase, "feedback");
      assert.equal(after.returnTo, item.origin);
      assert.equal(await page.locator('[data-learning-feedback="correct"]').count(), 0);
      await page.getByRole("button", { name: "Finish review", exact: true }).waitFor();
    } finally { await page.close(); }
  }
  // Revise has course word help, but the active assessment protects answers.
  {
    const page = await browser.newPage();
    try {
      await page.goto(`${root}#revise/f170/1.2.1`);
      await page.locator(".k-question-view").waitFor();
      await page.getByRole("button", { name: "Glossary", exact: true }).click();
      const dialog = page.locator("dialog.vocabulary-panel[open]");
      await dialog.getByRole("searchbox", { name: "Find a science term" }).fill("tissue");
      assert.equal(await dialog.getByRole("button", { name: "Tissue", exact: true }).count(), 0, "assessment glossary must not expose the current answer");
    } finally { await page.close(); }
  }
  // Existing direct sequence and broader section routes remain reachable.
  for (const scope of ["p-f170-tissue-hierarchy", "p-cell-epithelium", "p-cell-organoid", "1.2.2"]) {
    const page = await browser.newPage();
    try {
      await page.goto(`${root}#challenge/f170/${scope}`);
      await page.locator(".k-question-view").waitFor();
      const state = await page.evaluate(() => JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session")));
      assert.equal(state.scope, scope, `existing ${scope} Challenge route opens`);
      if (scope === "1.2.2") assert(state.queue.length > 1, "broader section practice remains available");
    } finally { await page.close(); }
  }
  // A direct Revise URL remains in Revise after completion and repeat.
  {
    const page = await browser.newPage();
    const item = cases[2];
    try {
      await page.goto(`${root}#revise/f170/${item.section}`);
      await page.locator(".k-question-view").waitFor();
      assert.equal(await page.getByRole("navigation", { name: "Learning routes" }).getByText("Revise", { exact: true }).getAttribute("aria-current"), "page");
      const state = await saved(page, item.scope);
      assert.equal(state.returnTo, `catchup/f170/${item.section}`);
      await page.evaluate(([key, value]) => { value.index = value.queue.length - 1; localStorage.setItem(key, JSON.stringify(value)); }, [sessionKey(item.scope), state]);
      await page.reload();
      await page.locator("#k-written").fill("A model can omit effects elsewhere in the body.");
      await page.getByRole("button", { name: "Review answer", exact: true }).press("Enter");
      for (const select of await page.locator("[data-review-criterion]").all()) await select.selectOption("met");
      await page.getByRole("button", { name: "Finish review", exact: true }).press("Enter");
      await page.locator('[data-k-action="next"]').press("Enter");
      await page.locator("[data-repeat-point]").press("Enter");
      await page.locator(".k-question-view").waitFor();
      assert.match(page.url(), /#revise\/f170\/1\.2\.3/);
      assert.equal(await page.getByRole("navigation", { name: "Learning routes" }).getByText("Revise", { exact: true }).getAttribute("aria-current"), "page");
    } finally { await page.close(); }
  }
  // Existing linked Challenge and new Revise drafts for the same scope stay independent.
  {
    const page = await browser.newPage();
    const scope = "p-f170-tissue-hierarchy";
    const legacyKey = `narajos-human-challenge-v2-session-topic-f170/${scope}`;
    try {
      await page.goto(`${root}#challenge/f170/${scope}?from=catchup/f170/1.1.1.muscle`);
      await page.locator(".k-question-view").waitFor();
      const choice = page.locator('input[name="kchoice"]').first();
      await choice.check();
      const legacy = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), legacyKey);
      await page.evaluate(() => { location.hash = "#revise/f170/1.2.1"; });
      await page.getByRole("navigation", { name: "Learning routes" }).getByText("Revise", { exact: true }).waitFor();
      const revise = await saved(page, scope);
      assert.equal(revise.returnTo, "catchup/f170/1.2.1");
      assert.equal((await page.evaluate(key => JSON.parse(localStorage.getItem(key)), legacyKey)).returnTo, "catchup/f170/1.1.1.muscle");
      assert.deepEqual((await page.evaluate(key => JSON.parse(localStorage.getItem(key)), legacyKey)).answers, legacy.answers);
      await page.evaluate(id => { location.hash = `#challenge/f170/${id}?from=catchup/f170/1.1.1.muscle`; }, scope);
      await page.locator(".k-question-view").waitFor();
      assert(await choice.isChecked(), "existing Challenge draft remains available");
      assert.equal((await saved(page, scope)).returnTo, "catchup/f170/1.2.1");
      await page.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
      await page.getByText(/Several tissues work together in an organ/i).first().waitFor({ state: "visible" });
      await page.locator("[data-hb-resume]").press("Enter");
      assert.match(page.url(), /#challenge\/f170\/p-f170-tissue-hierarchy\?from=catchup\/f170\/1\.1\.1\.muscle$/);
      assert(await choice.isChecked(), "Reteach resumes the current Challenge rather than the newer Revise draft");
      await page.evaluate(() => { location.hash = "#revise/f170/1.2.1"; });
      await page.getByRole("navigation", { name: "Learning routes" }).getByText("Revise", { exact: true }).waitFor();
      const reviseChoice = page.locator('input[name="kchoice"]').last();
      await reviseChoice.check();
      await page.getByRole("link", { name: "Reteach", exact: true }).press("Enter");
      await page.getByText(/Several tissues work together in an organ/i).first().waitFor({ state: "visible" });
      await page.locator("[data-hb-resume]").press("Enter");
      assert.match(page.url(), /#revise\/f170\/1\.2\.1$/);
      assert(await reviseChoice.isChecked(), "Reteach resumes the current Revise draft");
    } finally { await page.close(); }
  }
  console.log("F170 tissue Learn/Revise links, Reteach returns, keyboard, phone and written review passed.");
} finally {
  await browser.close();
  server.close();
}
