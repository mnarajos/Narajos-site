import assert from "node:assert/strict";
import axe from "axe-core";
import { checkDrawingObservations } from "./check-drawing-observations.mjs";
import { checkALevelStatistics } from "./check-alevel-statistics.mjs";
import { checkALevelInterpretData } from "./check-alevel-interpret-data.mjs";
import { checkALevelScientificPrecision } from "./check-alevel-scientific-precision.mjs";
import { checkQuestionInterpretation } from "./check-alevel-question-interpretation.mjs";
import { tickAllFlashcardTopics } from "./flashcard-topics-test.mjs";

export async function checkExistingRoutes(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  await page.addInitScript(()=>{try{localStorage.setItem("narajos-alevel-review-mode-v1","flip");}catch(_){}});
  await page.addInitScript(tickAllFlashcardTopics);
  const route = hash => page.goto(base + "/alevel/#" + hash);
  const main = page.locator("main");
  try {
    await route("settings");
    let fullSetSize;
    for (const oldTier of ["F", "FH"]) {
      await page.evaluate(tier => localStorage.setItem("keystone-aqa-alevel-biology-v1", JSON.stringify({tier, tierSet:true, big:true})), oldTier);
      await route("settings");
      await page.reload();
      assert.equal(await page.locator('input[name="tier"]').count(), 0);
      assert.equal(await page.getByRole("checkbox", { name: "Larger text" }).count(), 0);
      assert.equal(await page.locator("html").evaluate(el => el.classList.contains("big")), false);
      await route("exam");
      await main.getByRole("heading", { name: "Exam Skills", exact: true }).waitFor();
      assert.equal(await main.locator(".al-catalogue-row").count(), 21);
      assert.equal(await main.locator('.al-catalogue-row[href="#exam-essaywriting"]').count(),1,'global Exam Skills includes Paper 3 essay writing');
      await route("lesson-a1-monopoly");
      await main.locator(".ltop").waitFor();
      const size = await main.getByRole("progressbar", { name: "Lesson progress" }).getAttribute("aria-valuemax");
      if (fullSetSize === undefined) fullSetSize = size;
      else assert.equal(size, fullSetSize, "old tier settings use the same question set");
      await page.goto(base + "/alevel/?check=" + oldTier + "#topic-a1");
      await main.getByRole("heading", { name: /Biological molecules/, level: 1 }).waitFor();
    }
    for (const n of [1, 2, 3]) {
      await route("papers");
      await main.locator('a[href="#paper-p' + n + '"]').tap();
      await main.getByRole("heading", { name: "Paper " + n, exact: true }).waitFor();
      await main.locator('a[href="#prac-p' + n + '"]').click();
      await main.getByRole("heading", { name: "Paper " + n + " required practicals", exact: true }).waitFor();
      assert((await main.locator(".rp-entry").count()) > 0);
      await route("pskills-p" + n);
      await main.getByRole("heading", { name: "Paper " + n + " Maths Skills", exact: true }).waitFor();
      assert((await main.locator('a[href^="#practice-"]').count()) > 0);
    }
    await route("flashcards");
    await main.getByRole("heading", { name: "Flashcards", exact: true }).waitFor();
    await main.getByRole("heading", { name: "Flashcard review" }).waitFor();
    await main.getByRole("link", { name: "Learn new cards", exact: true }).click();
    const current = await main.locator(".kr-question").innerText();
    await page.reload();
    assert.equal(await main.locator(".kr-question").innerText(), current);
    await main.getByRole("button", {name:"Reveal answer",exact:true}).press("Enter");
    await main.getByText("Expected answer", {exact:true}).waitFor();
  } finally {
    await page.close();
  }
}

export async function checkALevelExam(browser, base) {
  checkALevelStatistics();
  checkALevelInterpretData();
  checkALevelScientificPrecision();
  await checkQuestionInterpretation(browser, base, axe.source);
  await checkDrawingObservations(browser, base, axe.source);
  const page = await browser.newPage({ viewport: { width: 320, height: 780 } });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    await page.goto(base + "/alevel/#exam");
    await page
      .getByRole("heading", { name: "Exam Skills", exact: true })
      .waitFor();
    const families = await page.evaluate(() => {
      // Learn-only families share the teaching engine but are not Exam Skills.
      const ids = new Set(window.ALevelExamSkills.searchActivities().flatMap(activity =>
        activity.actions.map(([, href]) => href.slice("#exam-".length))));
      return Object.values(window.ALevelTeachingFamilies).filter(family => ids.has(family.id));
    });
    assert.equal(families.length, 15);
    const topic7ExamLinks = await page.evaluate(() => window.ALevelExamSkills.links("a7"));
    assert.match(topic7ExamLinks, /#exam-dihybrid/);
    assert.match(topic7ExamLinks, /#exam-hardy/);
    assert.doesNotMatch(topic7ExamLinks, /#exam-a7/);
    const practiceFamilies = families.filter(family => family.id !== "interpret");
    const relatedFamilies = ["practical", "precision", "evidence", "extended"];
    assert.equal(practiceFamilies.filter(family => !relatedFamilies.includes(family.id))
      .reduce((total, family) => total + family.tasks.length, 0), 56);
    assert.equal(practiceFamilies.filter(family => relatedFamilies.includes(family.id))
      .reduce((total, family) => total + family.tasks.length, 0), 14);
    const bank = await page.evaluate(() =>
      window.ALevelDrawingBank.bank.map((x) => ({
        id: x.id,
        defects: x.defects,
        criterion: x.criterion,
        scope: x.scope,
      })),
    );
    assert.equal(bank.length, 18);
    assert.equal(new Set(bank.map((x) => x.id)).size, 18);
    const beginGuided = async family => {
      const scope = family.id === "regulation" ? page.locator(".al-regulation-original") : page;
      if (family.scroll) {
        // A one-page lesson has no key-idea screen, stepper or skip: every section is on the
        // page and appears once the question above is answered or skipped.
        assert.equal(await scope.locator(".al-journey-stage > .al-model > h2").innerText(), family.scrollHeading);
        for (const name of ["Key idea", "Next step", "Previous step", "Skip the worked example", "Start step by step"])
          assert.equal(await scope.getByRole("button", { name, exact: true }).count(), 0, name + " is not on a one-page lesson");
        assert.equal(await scope.locator(".al-scroll-section").count(), family.model.length);
        assert.equal(await scope.locator(".al-scroll-finish:visible").count(), 0, "the way on waits for the last section");
        while (!(await scope.locator(".al-scroll-finish").isVisible())) await scope.locator(".al-scroll-skip:visible").first().click();
        assert.equal(await scope.locator(".al-scroll-section:visible .al-step-check").count(), family.checks.filter(Boolean).length);
        if (family.id === "dihybrid") {
          assert.match(await scope.locator(".al-scroll-section").nth(1).getByRole("img").getAttribute("aria-label"), /genotype is RrYy/);
          // The full 16-box square is not drawn for the learner: the check is the build-it square.
          assert.equal(await page.locator("table.gen-table.gen-two").count(), 1);
          assert.equal(await page.locator("table.gen-table .gen-pick").count(), 8);
          const testCross = scope.locator("figure.kc-visual").filter({hasText: "A dihybrid test cross"});
          assert(await testCross.isVisible());
          assert.match(await testCross.getByRole("img").getAttribute("aria-label"), /1 to 1 to 1 to 1/);
        }
        await scope.getByRole("button", { name: family.scrollFinish, exact: true }).press("Enter");
      } else {
      assert.equal(await scope.locator(".al-journey-stage > .al-key > h2").innerText(), "Key idea");
      assert.equal(await scope.locator(".al-journey-stage .al-stages").count(), 0);
      if (["regulation", "calvin", "osmosis", "hardy"].includes(family.id))
        assert.equal(await scope.locator(".al-key .al-guided-visual figure.kc-visual").count(), ["regulation", "osmosis"].includes(family.id) ? 2 : 1);
      await scope.getByRole("button", { name: family.checks ? "Start step by step" : "See worked example", exact: true }).press("Enter");
      assert.equal(await scope.locator(".al-journey-stage > .al-model > h2").innerText(), family.checks ? "Step by step" : "Worked example");
      assert(await scope.getByRole("button", { name: "Key idea", exact: true }).isVisible());
      assert(await scope.getByRole("button", { name: family.checks ? "Go straight to questions" : "Skip the worked example", exact: true }).isVisible());
      const art = scope.locator(".al-model-visual");
      // Step-by-step lessons open with a check of earlier learning that has no figure.
      const figureCount = i => family.stepFigures && family.stepFigures[i] == null ? 0 : 1;
      if (family.checks) {
        assert.equal(await scope.locator(".al-model .al-step-check").count(), 1);
        assert.equal(await scope.locator(".al-model .al-step-check .al-task-prompt").innerText(), family.checks[0].prompt);
        // Input then check: a likely slip gets targeted feedback, the right answer is accepted,
        // and Next step becomes the main action only once the question is answered.
        const card = scope.locator(".al-model .al-step-check");
        const nextStep = scope.getByRole("button", { name: "Next step", exact: true });
        assert.equal(await nextStep.evaluate(el => el.classList.contains("primary")), false);
        const first = family.checks[0];
        let expected;
        if (first.kind === "choice") {
          const wrong = first.answer === 0 ? 1 : 0;
          await card.locator(`input[type="radio"][value="${wrong}"]`).check();
          expected = first.options[wrong][1];
        } else {
          const slip = Object.keys(first.numberFeedback)[0];
          await card.getByRole("textbox").fill(slip);
          expected = first.numberFeedback[slip];
        }
        await card.getByRole("button", { name: "Check", exact: true }).click();
        assert.match(await card.locator(".al-feedback").innerText(), new RegExp(expected.slice(0, 20).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
        if (first.kind === "choice") await card.locator(`input[type="radio"][value="${first.answer}"]`).check();
        else await card.getByRole("textbox").fill(String(first.answer));
        await card.getByRole("button", { name: "Try again", exact: true }).click();
        assert.equal(await card.locator('.al-feedback[data-kind="correct"]').count(), 1);
        assert.equal(await nextStep.evaluate(el => el.classList.contains("primary")), true);
      }
      if (["regulation", "calvin", "osmosis", "hardy"].includes(family.id))
        assert.equal(await art.locator("figure.kc-visual").count(), figureCount(0));
      if (family.id === "calvin") {
        const supply = art.locator("figure.kc-visual").filter({hasText: "From light-dependent reactions to the cycle"});
        assert.match(await supply.getByRole("img").getAttribute("aria-label"), /ATP and reduced NADP.*Calvin cycle in the stroma/i);
      }
      if (family.id === "regulation") {
        const access = art.locator("figure.kc-visual").filter({hasText: "Access and transcription"});
        assert.match(await access.getByRole("img").getAttribute("aria-label"), /packed chromatin.*factor.*polymerase.*RNA/i);
      }
      for (let i = 1; i < family.model.length; i++) {
        await scope.getByRole("button", { name: "Next step", exact: true }).click();
        if (["regulation", "calvin", "hardy"].includes(family.id))
          assert.equal(await art.locator("figure.kc-visual").count(), figureCount(i));
        // Osmosis steps use the membrane diagrams (figures 0–1) or the calibration graph (2–3).
        if (family.id === "osmosis") {
          const chosen = family.stepFigures[i];
          if (chosen === 0 || chosen === 1) assert(await art.locator("figure.kc-visual").count() >= 1);
          if (chosen >= 2) assert.equal(await art.locator("figure.al-science-plot").count(), 1);
          if (chosen == null) assert.equal(await art.locator("figure").count(), 0);
        }
        if (family.id === "pressures" && [1, 3, 4, 5].includes(i)) {
          const crossover = {1:"B", 3:"C", 4:"D", 5:"E"}[i];
          assert.equal(await art.locator(".al-crossover-current").getAttribute("data-crossover"), crossover);
          assert.equal(await art.locator(".al-trace-current").count(), 2);
        }
        if (family.id === "countercurrent" && i === 1)
          assert.equal(await art.locator("td.al-highlight-cell").count(), 2);
        if (family.id === "countercurrent" && i === 2)
          assert.equal(await art.locator("td.al-highlight-cell").count(), 8);
        if (family.id === "causal" && i === 3)
          assert.equal(await art.locator(".al-causal-focus").count(), 1);
        if (family.id === "causal" && i === 5)
          assert(await art.getByText("Postsynaptic neurone", {exact:true}).first().isVisible());
      }
      await scope.getByRole("button", { name: family.checks ? "Go to the questions" : "Try with support", exact: true }).press("Enter");
      }
      assert.equal(await scope.locator(".al-journey-stage > .al-practice > h2").innerText(), "With support");
      assert.equal(await scope.locator(".al-practice .al-controls .primary:visible").count(), 1);
      assert.equal(await scope.locator(".al-practice-help").getAttribute("open"), null);
      const openingFocus = scope.locator(".al-stimulus-heading, .al-task-prompt").first();
      assert(await openingFocus.evaluate(el => el === document.activeElement), "Focus the evidence first, or the task when there is no evidence");
      assert.equal(await scope.locator(".al-model:visible").count(), 0);
      if (["regulation", "calvin", "osmosis", "hardy"].includes(family.id))
        assert.equal(await scope.locator(".al-practice .al-guided-visual").count(), 0);
    };
    for (const family of practiceFamilies) {
      await page.goto(base + "/alevel/#exam-" + family.id);
      await page
        .getByRole("heading", { name: family.title, exact: true })
        .waitFor();
      if (family.id === "regulation") {
        assert.equal(await page.locator(".al-gene-expression").count(), 1);
        assert.equal(await page.locator(".al-regulation-original").count(), 1);
      }
      const scope = family.id === "regulation" ? page.locator(".al-regulation-original") : page;
      await beginGuided(family);
      for (let i = 0; i < family.tasks.length; i++) {
        const q = family.tasks[i],
          form = scope.locator(".al-teaching form");
        if (q.stimulus) {
          const stimulus = scope.locator(".al-task-stimulus");
          const normaliseStimulus = text => text.replace(/\s+/g, " ").trim().replace(/\.$/, "");
          assert.equal(normaliseStimulus(await stimulus.locator(":scope > p").first().innerText()), normaliseStimulus(q.stimulus));
          const label = q.examQuestion ? "Exam-style question to analyse" : "Evidence to analyse";
          assert(await stimulus.getByRole("heading", { name: label, exact: true }).isVisible());
          assert(await scope.getByRole("heading", { name: "Your task", exact: true }).isVisible());
          assert.deepEqual(await scope.locator(".al-task-prompt > p").allTextContents(), [q.instruction].flat());
          assert.equal(await form.getAttribute("aria-labelledby"), "al-current-question");
        }
        if (q.kind === "number")
          await form.locator("input[name=number]").fill(String(q.answer));
        if (q.kind === "choice")
          await form
            .getByRole("radio", { name: q.options[q.answer], exact: true })
            .check();
        if (q.kind === "multi")
          for (const a of q.answer)
            await form
              .getByRole("checkbox", { name: q.options[a], exact: true })
              .check();
        if (q.kind === "group") {
          const selects = form.locator("select");
          const correction = family.id === "points";
          for (let j = 0; j < q.items.length; j++) {
            const pick = correction && j === q.items.length - 1 ? (q.items[j][1] + 1) % q.groups.length : q.items[j][1];
            await selects.nth(j).selectOption(String(pick));
          }
          if (correction) {
            await form.getByRole("button", { name: "Check", exact: true }).click();
            await page.reload();
            assert.equal(await form.locator('select[aria-invalid="true"]').count(), 1);
            assert.equal(await form.locator("select:disabled").count(), q.items.length - 1);
            await selects.last().selectOption(String(q.items.at(-1)[1]));
          }
        }
        if (q.kind === "writing")
          await form
            .getByRole("textbox")
            .fill(
              "A scientific explanation to compare with the listed causal points.",
            );
        await form
          .getByRole("button", {
            name:
              q.kind === "writing"
                ? "Compare with the checklist"
                : q.kind === "group" && family.id === "points" ? "Try again" : "Check",
            exact: true,
          })
          .click();
        if (q.kind === "writing") {
          for (let j = 0; j < q.points.length; j++)
            await form.locator('input[name="criterion-' + j + '"][value="included"]').check();
          await form.getByRole("button", { name: "Finish review" }).click();
        }
        await form
          .getByRole("button", {
            name:
              i === family.tasks.length - 1 ? "Review progress" : "Next task",
            exact: true,
          })
          .waitFor();
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 3,
          ),
          family.id + " overflows",
        );
        if (i < family.tasks.length - 1)
          await form
            .getByRole("button", { name: "Next task", exact: true })
            .click();
      }
    }
    // A hint remains support after reload. A correction is separate from an independent answer.
    await page.evaluate(() =>
      localStorage.removeItem("keystone.alevel.exam-skills.v1"),
    );
    await page.goto(base + "/alevel/#exam-hardy");
    await beginGuided(families.find(family => family.id === "hardy"));
    await page.locator(".al-practice-help > summary").click();
    await page
      .getByRole("button", { name: "Hint", exact: true })
      .click();
    await page.getByRole("textbox").fill("0.4");
    await page.reload();
    assert.equal(await page.getByRole("textbox").inputValue(), "0.4");
    await page
      .getByRole("button", { name: "Check", exact: true })
      .click();
    await page.getByRole("button", { name: "Next task", exact: true }).click();
    await page.getByRole("textbox").fill("0.2");
    await page
      .getByRole("button", { name: "Check", exact: true })
      .click();
    await page.getByRole("textbox").fill("0.32");
    await page
      .getByRole("button", { name: "Try again", exact: true })
      .click();
    const outcomes = await page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("keystone.alevel.exam-skills.v1")).hardy
          .outcomes,
    );
    assert.deepEqual(outcomes, { 0: "guided", 1: "corrected" });
    const key = "keystone.alevel.exam-skills.v1";
    const saved = id => page.evaluate(([key, id]) => JSON.parse(localStorage.getItem(key))[id], [key, id]);
    const positive = page.locator(".al-practice [role=status] [data-learning-feedback]");
    assert.equal(await positive.getAttribute("data-learning-feedback"), "corrected");
    assert.equal(await positive.getAttribute("data-feedback-animate"), "");
    await page.reload();
    assert.equal(await positive.getAttribute("data-learning-feedback"), "corrected");
    assert.equal(await positive.getAttribute("data-feedback-animate"), null);
    assert(await page.getByRole("button", { name: "Next task", exact: true }).isVisible());

    await page.goto(base + "/alevel/#exam-mechanisms");
    const mechanisms = families.find(family => family.id === "mechanisms");
    await beginGuided(mechanisms);
    const shuffledPositions = new Set();
    for (let i = 0; i < mechanisms.tasks.length - 1; i++) {
      const q = mechanisms.tasks[i];
      const options = page.locator(".al-practice input[type=radio]");
      shuffledPositions.add((await options.evaluateAll(inputs => inputs.map(input => +input.value))).indexOf(q.answer));
      await page.getByRole("radio", { name: q.options[q.answer], exact: true }).check();
      await page.getByRole("button", { name: "Check", exact: true }).click();
      assert.equal(await positive.getAttribute("data-learning-feedback"), "correct");
      assert.equal(await positive.getAttribute("data-feedback-animate"), "");
      if (i === 0) {
        await page.locator(".al-practice-help > summary").click();
        await page.getByRole("link", { name: "Review diffusion distance", exact: true }).click();
        await page.getByRole("heading", { name: "Simple and facilitated diffusion", exact: true }).waitFor();
        await page.getByRole("link", { name: /Return to your question/ }).press("Enter");
        assert.equal(await positive.getAttribute("data-learning-feedback"), "correct");
        assert.equal(await positive.getAttribute("data-feedback-animate"), null);
        assert(await page.getByRole("button", { name: "Next task", exact: true }).isVisible());
      }
      if (i === 1) {
        const before = await saved("mechanisms");
        await page.reload();
        assert(await page.getByRole("radio", { name: q.options[q.answer], exact: true }).isChecked());
        assert.equal(await page.getByRole("button", { name: "Check", exact: true }).count(), 0);
        await page.locator(".al-practice form").evaluate(form => form.requestSubmit());
        assert.deepEqual(await saved("mechanisms"), before);
        assert.equal(await positive.getAttribute("data-feedback-animate"), null);
        assert.equal(before.outcomes[i], "independent");
      }
      await page.getByRole("button", { name: "Next task", exact: true }).click();
    }
    assert(shuffledPositions.size > 1);

    const written = mechanisms.tasks.at(-1);
    const writingIndex = mechanisms.tasks.length - 1;
    const form = page.locator(".al-practice form");
    await form.getByRole("textbox").fill("Acetylcholine binds to the receptors for longer.");
    await form.getByRole("button", { name: "Compare with the checklist" }).click();
    assert.equal((await saved("mechanisms")).outcomes[writingIndex], undefined);
    await form.locator('input[name="criterion-0"][value="revise"]').check();
    const revised = "Less acetylcholine is hydrolysed, so it can bind to receptors for longer.";
    await form.getByRole("textbox").fill(revised);
    await page.reload();
    assert.equal(await form.getByRole("textbox").inputValue(), revised);
    await form.getByText("Read your first draft", { exact: true }).click();
    assert(await form.getByText("Acetylcholine binds to the receptors for longer.", { exact: true }).isVisible());
    assert(await form.locator('input[name="criterion-0"][value="revise"]').isChecked());
    for (let j = 1; j < written.points.length; j++)
      await form.locator('input[name="criterion-' + j + '"][value="included"]').check();
    await form.getByRole("button", { name: "Finish review" }).click();
    assert.equal((await saved("mechanisms")).outcomes[writingIndex], "self-reviewed");
    assert.equal(await positive.count(), 0);
    await page.reload();
    assert(await form.getByRole("button", { name: "Review progress" }).isVisible());
    await form.getByRole("button", { name: "Review progress" }).click();
    const completion = page.locator('.al-practice [data-learning-feedback="complete"]');
    assert.equal(await completion.innerText(), "Practice set complete");
    assert.equal(await completion.getAttribute("data-feedback-animate"), "");
    await page.reload();
    assert.equal(await completion.getAttribute("data-feedback-animate"), null);
    assert.match(await page.locator(".al-outcomes").innerText(), /4 · Correct/);
    assert.match(await page.locator(".al-outcomes").innerText(), /1 · Written response self-reviewed/);
    assert(await page.getByRole("button", { name: "Retry questions I needed help with" }).isVisible());
    await page.getByText("Review the completed questions", { exact: true }).click();
    assert(await page.getByText(revised, { exact: true }).isVisible());
    await page.evaluate(key => { const state = JSON.parse(localStorage.getItem(key)); delete state.dihybrid; localStorage.setItem(key, JSON.stringify(state)); }, key);
    await page.goto(base + "/alevel/#catchup-a7-dihybrid");
    await page.getByRole("heading", { name: /Dihybrid/, level: 1 }).waitFor();
    // The one-page lesson has no skip, so open the independent questions from saved progress.
    await page.evaluate(key => { const state = JSON.parse(localStorage.getItem(key) || "{}"); state.dihybrid = { phase: "practice", queue: [1, 2], index: 1 }; localStorage.setItem(key, JSON.stringify(state)); }, key);
    await page.reload();
    await page.locator(".al-journey-stage > .al-practice > h2").waitFor();
    assert.equal(await page.locator(".al-journey-stage > .al-practice > h2").innerText(), "Your turn");
    assert.match(await page.locator(".al-practice").innerText(), /In a test cross AaBb × aabb, what proportion of the offspring is expected to be aabb/);
    await page.locator(".al-practice input").first().fill("9");
    await page.getByText("Show an example", { exact: true }).press("Enter");
    await page.locator(".al-review-example .al-model").waitFor();
    assert.equal(await page.locator(".al-practice input").first().inputValue(), "9");
    const crossReview = page.locator(".al-review-example");
    // The review shows the same one-page lesson: skip questions until the test cross appears.
    while (!(await crossReview.getByRole("heading", { name: "One more cross", exact: true }).isVisible()))
      await crossReview.locator(".al-scroll-skip:visible").first().click();
    const reviewTestCross = crossReview.locator("figure.kc-visual").filter({hasText: "A dihybrid test cross"});
    assert(await reviewTestCross.isVisible());
    await crossReview.locator(":scope > summary").press("Enter");
    assert.equal(await reviewTestCross.isVisible(), false);
    assert.equal(await page.locator(".al-model:visible").count(), 0);
    assert.equal(await page.locator(".al-practice input").first().inputValue(), "9");
    // The guided explanation remains available beside the same worked step in review,
    // but is not exposed in the independent question unless the learner opens it.
    await page.evaluate(key => { const state = JSON.parse(localStorage.getItem(key)); delete state.calvin; localStorage.setItem(key, JSON.stringify(state)); }, key);
    await page.goto(base + "/alevel/#catchup-a5-calvin");
    await page.getByRole("button", {name: "Skip the worked example", exact: true}).click();
    const calvinReview = page.locator(".al-review-example");
    assert.equal(await calvinReview.locator(".al-model-visual").count(), 0);
    await page.locator(".al-practice-help > summary").click();
    await calvinReview.locator(":scope > summary").click();
    const calvinArt = calvinReview.locator(".al-model-visual");
    await calvinArt.waitFor();
    const supplyReview = calvinArt.locator("figure.kc-visual").filter({hasText: "From light-dependent reactions to the cycle"});
    assert(await supplyReview.isVisible());
    assert.match(await supplyReview.getByRole("img").getAttribute("aria-label"), /ATP and reduced NADP.*Calvin cycle in the stroma/i);
    await calvinReview.getByRole("button", {name: "Next step", exact: true}).click();
    assert.equal(await supplyReview.count(), 0);
    assert(await calvinArt.locator("figure.kc-visual").isVisible());
    await calvinReview.locator(":scope > summary").click();
    assert.equal(await calvinArt.isVisible(), false);
    await calvinReview.locator(":scope > summary").click();
    assert(await calvinArt.locator("figure.kc-visual").isVisible());
    await page.evaluate(key => { const state = JSON.parse(localStorage.getItem(key)); delete state.regulation; localStorage.setItem(key, JSON.stringify(state)); }, key);
    await page.goto(base + "/alevel/#catchup-a8-epigen");
    await page.getByRole("button", {name: "Skip the worked example", exact: true}).click();
    const regulationReview = page.locator(".al-review-example");
    assert.equal(await regulationReview.locator(".al-model-visual").count(), 0);
    await page.locator(".al-practice-help > summary").click();
    await regulationReview.locator(":scope > summary").click();
    const regulationArt = regulationReview.locator(".al-model-visual");
    await regulationArt.waitFor();
    assert(await regulationArt.locator("figure.kc-visual").filter({hasText: "Access and transcription"}).isVisible());
    await regulationReview.locator(":scope > summary").click();
    assert.equal(await regulationArt.isVisible(), false);
    await page.goto(base + "/alevel/");
    assert.equal(await page.getByRole("link", { name: "Exam Skills", exact: true }).count(), 1);
    const finder = page.locator("[data-topic-finder]");
    for (const [query, route] of [
      ["scientific drawing", "exam-drawings"], ["mark schemes", "exam-points"], ["cardiac pressure", "catchup-a3-heart"],
      ["heart valves", "catchup-a3-heart"], ["disinhibition", "exam-causal"], ["enzyme inhibition", "exam-causal"],
      ["unfamiliar context", "exam-causal"], ["causal reasoning", "exam-causal"], ["dihybrid cross", "catchup-a7-dihybrid"],
      ["hardy-weinberg", "catchup-a7-hardy"], ["water potential", "theory-a2-osmosis"], ["countercurrent exchange", "catchup-a3-fish"],
    ]) {
      await finder.getByRole("searchbox").fill(query);
      assert.equal(await finder.locator('a[href="#' + route + '"]').count(), 1, query);
    }
    await finder.getByRole("searchbox").fill("dihybrid cross");
    assert(await finder.getByRole("link", { name: /^Practise/ }).first().isVisible());
    // Every original drawing appears in the rotating short sets and accepts its authored category combination.
    const seen = new Set();
    for (let round = 0; round < bank.length; round++) {
      if (round % 6 === 0) {
        await page.goto(base + "/alevel/#exam-drawings");
        await page
          .getByRole("button", { name: "Start a six-drawing set", exact: true })
          .click();
      }
      const set = Math.floor(round / 6),
        offset = round % 6,
        currentId = await page.evaluate(([n,i]) => window.ALevelDrawingBank.setFor(n)[i].id,[set,offset]),
        item = bank.find(candidate => candidate.id === currentId);
      seen.add(item.id);
      const comparison = page.locator(".al-drawing-comparison");
      if (round === 0) {
        assert.equal(await comparison.locator("figure:visible").count(), 1);
        await comparison.getByRole("button", { name: "Candidate drawing", exact: true }).press("Enter");
        // Drawings fit the screen and are zoomed by the student: there is no enlarge control.
        assert.equal(await comparison.getByRole("button", { name: /enlarge/i }).count(), 0);
        assert(await comparison.locator("svg:visible").first().evaluate(svg => svg.getBoundingClientRect().right <= innerWidth + 1), "Drawing should fit the screen width");
      }
      assert.equal(await comparison.locator("[data-defect-overlay]").count(), 0);
      const focused=item.scope==="focused";
      assert.equal(await page.getByRole("radio",{name:"Accept",exact:true}).count(),focused?0:1);
      const judgement=page.locator(".al-drawing-judgement");
      if(focused)assert.match(await judgement.locator(".al-drawing-criteria").innerText(),/verified (?:size information|length calibration)/);
      const choices=focused?["Features match","Features need correction"]:["Accept","Reject"];
      await page
        .getByRole("radio", {
          name: choices[Number(item.defects.length>0)],
          exact: true,
        })
        .check();
      if(focused && item.defects.length){
        const options=await judgement.getByRole("checkbox").evaluateAll(checks=>checks.map(box=>Number(box.value)));
        assert.deepEqual(options,[2,3],"privet assesses tissue detail and proportions");
      }
      for (const defect of item.defects)
        await page
          .getByRole("checkbox", {
            name: await page.evaluate(
              (i) => window.ALevelDrawingBank.categories[i],
              defect,
            ),
            exact: true,
          })
          .check();
      await page
        .getByRole("button", { name: "Check judgement", exact: true })
        .click();
      await page
        .getByRole("button", { name: offset === 5 ? "Review progress" : "Next drawing", exact: true })
        .waitFor();
      assert.equal(await judgement.getByRole("status").locator("[data-learning-feedback]").getAttribute("data-learning-feedback"), "correct");
      if (item.defects.length) assert(await comparison.locator("[data-defect-overlay]").first().isVisible());
      if (round === 1) {
        await page.reload();
        assert(await page.getByRole("button", { name: offset === 5 ? "Review progress" : "Next drawing", exact: true }).isVisible());
      }
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 3,
        ),
      );
      await page
        .getByRole("button", { name: offset === 5 ? "Review progress" : "Next drawing", exact: true })
        .click();
    }
    assert.equal(seen.size, 18);
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of [
        "#exam",
        "#exam-drawings",
        "#exam-causal",
        "#exam-evidence",
        "#exam-practical",
        "#catchup-a2-osmosis",
        "#catchup-a7-dihybrid",
      ]) {
        await page.goto(base + "/alevel/" + route);
        await page.addScriptTag({ content: axe.source });
        const violations = await page.evaluate(async () => {
          const r = await window.axe.run({
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
            },
          });
          return r.violations.map((x) => ({
            id: x.id,
            impact: x.impact,
            nodes: x.nodes.map((y) => y.target),
          }));
        });
        assert.deepEqual(
          violations,
          [],
          route + " " + width + "px accessibility",
        );
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 3,
          ),
          route + " width " + width,
        );
      }
    }
    await page.setViewportSize({ width: 320, height: 780 });
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    await page.evaluate(key => { const snapshot = JSON.parse(localStorage.getItem(key)); delete snapshot.pressures; localStorage.setItem(key, JSON.stringify(snapshot)); }, key);
    await page.goto(base + "/alevel/#exam-pressures");
    await page.getByRole("button", { name: "See worked example" }).press("Enter");
    // The opening step now explains valve mechanics; the graph begins at step two.
    await page.getByRole("button", { name: "Next step", exact: true }).press("Enter");
    const fontSize = await page.locator(".al-model-visual svg text").first().evaluate(label =>
      label.getScreenCTM().a * parseFloat(getComputedStyle(label).fontSize));
    assert(fontSize >= 14, "Graph text is too small at 320px");
    assert.equal(await page.getByRole("button", { name: /enlarge/i }).count(), 0, "Graphs have no enlarge control");
    assert(await page.locator(".al-model-visual svg").first().evaluate(svg => svg.getBoundingClientRect().right <= innerWidth + 1), "Graph should fit the screen width");
    await page.addScriptTag({ content: axe.source });
    assert.deepEqual(await page.evaluate(async () => (await window.axe.run({
      runOnly: ["color-contrast", "aria-valid-attr-value"]
    })).violations.map(x => x.id)), []);
    await page.addStyleTag({ content: "html{font-size:200%} .al-journey-stage p,.al-journey-stage .btn{font-size:1rem!important}" });
    const reflow = await page.evaluate(async () => {
      await document.fonts.ready;
      const width = document.documentElement.scrollWidth;
      const offenders = [...document.querySelectorAll("body *")].filter(element =>
        element.clientWidth > 1 && (element.scrollWidth > element.clientWidth + 3 ||
          element.getBoundingClientRect().right > innerWidth + 3))
        .slice(0, 15).map(element => [element.tagName, element.className, element.clientWidth, element.scrollWidth]);
      return { width, viewport: innerWidth, offenders };
    });
    assert(reflow.width <= reflow.viewport + 3, "Enlarged text caused page overflow: " + JSON.stringify(reflow));
    // Return to the valve model so zoomed keyboard navigation enters crossing B.
    await page.getByRole("button", { name: "Previous step", exact: true }).press("Enter");
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setPageScaleFactor", {pageScaleFactor: 2});
    assert.equal(await page.evaluate(() => visualViewport.scale), 2);
    await page.getByRole("button", { name: "Next step", exact: true }).press("Enter");
    assert.equal(await page.locator(".al-crossover-current").getAttribute("data-crossover"), "B");
    await cdp.send("Emulation.setPageScaleFactor", {pageScaleFactor: 1});
    await cdp.detach();

    // Old saved sets keep accepted outcomes without needing a new-style result record.
    await page.evaluate(key => {
      const snapshot = JSON.parse(localStorage.getItem(key));
      snapshot.osmosis = {
        index: 1, outcomes: { 0: "guided", 1: "independent" },
        responses: { 0: [0], 1: "−500" }, attempts: { 0: 1, 1: 1 }, hints: {},
      };
      localStorage.setItem(key, JSON.stringify(snapshot));
    }, key);
    await page.goto(base + "/alevel/#exam-osmosis");
    const old = await saved("osmosis");
    assert.equal(await page.locator(".al-practice input[name=number]").inputValue(), "−500");
    assert.equal(await positive.getAttribute("data-learning-feedback"), "correct");
    await page.reload();
    assert(await page.getByRole("button", { name: "Next task", exact: true }).isVisible());
    await page.locator(".al-practice form").evaluate(form => form.requestSubmit());
    assert.deepEqual(await saved("osmosis"), old);

    await page.getByRole("button", { name: "Next task", exact: true }).click();
    await page.locator(".al-practice-help > summary").click();
    await page.getByRole("button", { name: "Show answer", exact: true }).press("Enter");
    assert.match(await page.locator(".al-practice [role=status]").innerText(), /Explanation revealed/);
    await page.getByRole("button", { name: "Next task", exact: true }).click();
    const last = page.locator(".al-practice form");
    await last.getByRole("textbox").fill("Water moves into the tissue cells by osmosis.");
    await last.getByRole("button", { name: "Compare with the checklist" }).press("Enter");
    for (const input of await last.locator('input[value="included"]').all()) await input.check();
    await last.getByRole("button", { name: "Finish review" }).press("Enter");
    await last.getByRole("button", { name: "Review progress" }).press("Enter");
    assert.match(await page.locator(".al-outcomes").innerText(), /1 · Still needs practice/);
    await page.getByRole("button", { name: "Retry questions I needed help with" }).press("Enter");
    assert.equal((await saved("osmosis")).outcomes[1], "independent");
    assert.equal((await saved("osmosis")).outcomes[2], undefined);
    await page.evaluate(key => {
      const state = JSON.parse(localStorage.getItem(key));
      delete state.evidence;
      localStorage.setItem(key, JSON.stringify(state));
    }, key);
    const feedback = page.locator(".al-practice [role=status]");

    await page.goto(base + "/alevel/#exam-evidence");
    await page.getByRole("button", { name: "Skip the worked example" }).click();
    await page.getByRole("textbox", { name: "Your answer (%)" }).fill("33.3");
    await page.getByRole("button", { name: "Check" }).click();
    assert.match(await feedback.innerText(), /wrong denominator/);
    await page.getByRole("textbox", { name: "Your answer (%)" }).fill("25");
    await page.getByRole("button", { name: "Try again" }).press("Enter");
    assert.equal(await positive.getAttribute("data-learning-feedback"), "corrected");
    assert.equal((await saved("evidence")).outcomes[1], "corrected");

    await page.clock.install();
    await page.goto(base + "/alevel/#lesson-a2-mitosis");
    const originalQuestion = page.locator("#qf fieldset.q > legend").first();
    const originalPrompt = await originalQuestion.innerText();
    assert(await page.locator("#hint").isDisabled());
    await page.clock.fastForward(10000);
    await page.locator("#hint").click();
    assert(await page.locator("#hintbox").isVisible());
    await page.getByRole("button", { name: "Show answer", exact: true }).click();
    assert(await page.locator("#hint").isHidden());
    await page.clock.resume();
    const offer = page.locator("#qf #fb button.al-question-skill");
    await offer.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Understand the question" });
    await dialog.waitFor();
    assert(await dialog.getByRole("heading", { name: "Understand the question" }).evaluate(el => el === document.activeElement));
    await dialog.getByRole("button", { name: "Close skill lesson" }).press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await originalQuestion.innerText(), originalPrompt);
    assert(await offer.evaluate(el => el === document.activeElement));
    assert(await page.getByRole("button", { name: /Continue|Quick check/ }).first().isVisible());
    await page.goto(base + "/alevel/?check=batch17#exam");
    await checkExistingRoutes(browser, base);
    assert.deepEqual(errors, []);
    console.log(
      "A-level exam skills: seven question-interpretation sequences, 66 other authored tasks, 18 drawing judgements, saved support state and responsive accessibility passed.",
    );
  } finally {
    await page.close();
  }
}
