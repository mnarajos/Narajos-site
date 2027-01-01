import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// F170 1.1.1 alternates input and questions on one page. Sets show one
// question at a time and never lengthen the page.
export async function checkHumanSequencePilot(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(`${base}/human-biology/#catchup/f170/1.1.1`);
    await page.locator(".hb-sequence").waitFor();
    assert.equal(await page.locator("details.hb-prerequisite, [data-hb-stage]").count(), 0, "no staged layout or disclosure for prior knowledge");
    assert.equal(await page.getByText(/Question \d+ of \d+/).count(), 0, "no question counters");
    assert.equal(await page.getByRole("button", { name: "Review the key ideas" }).count(), 0);
    assert.equal(await page.locator("summary", { hasText: "Review the key ideas" }).count(), 0, "the recap disclosure is gone");
    const headings = await page.locator(".hb-sequence h2:not(.hb-contents h2)").allInnerTexts(); // the contents list heading is not a lesson section
    // The prior-understanding check comes first; Take home messages follow the final practice (learning-and-ui-standards.md, Opening and End).
    assert.deepEqual(headings.slice(0, 3), ["Check your prior understanding", "Red blood cells", "Recognise a white blood cell"]);
    assert(headings.indexOf("Take home messages") > headings.indexOf("Try it yourself"), "take home messages come after the final practice");
    // Each question has the shared four controls.
    const first = page.locator('[data-hb-seq-card]').first();
    for (const name of ["Check", "Hint"]) assert.equal(await first.getByRole("button", { name, exact: true }).count(), 1, name);
    assert.equal(await first.getByRole("button", { name: "Reteach", exact: true }).count(), 1, "Reteach sits with Check and Hint");
    await first.getByRole("button", { name: "Reteach", exact: true }).click();
    assert(await first.locator(".hb-seq-reteach").isVisible(), "Reteach opens its panel");
    // Wrong answer then right answer.
    await first.getByLabel(/thin centre shortens the diffusion distance/).check();
    await first.getByRole("button", { name: "Check", exact: true }).click();
    assert.equal(await first.locator('[data-learning-feedback="correct"]').count(), 1);
    // A set shows one question at a time.
    const set = page.locator("[data-hb-seq-set]").first();
    assert.equal(await set.locator("[data-hb-seq-card]:not([hidden])").count(), 1);
    const trace = page.locator("[data-hb-seq-set]").filter({ hasText: "Apply what you know about red cells" });
    const before = await page.evaluate(() => document.documentElement.scrollHeight);
    assert.equal(await trace.locator("[data-hb-seq-card]:not([hidden])").count(), 1);
    const card = trace.locator("[data-hb-seq-card]").first();
    await card.getByRole("button", { name: "Hint", exact: true }).click();
    assert.equal(await card.locator(".hb-hints li").count(), 1);
    await card.getByLabel("Oxygen has further to diffuse to the haemoglobin, so uptake and release slow.").check();
    await card.getByRole("button", { name: "Check", exact: true }).click();
    await card.getByRole("button", { name: "Next question" }).click();
    assert.equal(await trace.locator("[data-hb-seq-card]:not([hidden])").count(), 1);
    assert.ok(Math.abs((await page.evaluate(() => document.documentElement.scrollHeight)) - before) < 400, "advancing swaps the frame instead of growing the page");
    // Progress is kept after reload.
    await page.reload();
    await page.locator(".hb-sequence").waitFor();
    assert.equal(await page.locator('[data-hb-seq-card]').first().locator('[data-learning-feedback="correct"]').count(), 1);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
}

// Saved answers keep their place when a lesson is revised. Answers to questions that were kept still show;
// answers saved against questions that were replaced are ignored, so they never attach to different options.
export async function checkHumanSequenceSavedAnswers(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const saved = {
    "f170/1.1.1": {
      "q4-0": { selected: 2, solved: true },
      "q4-1": { selected: 1, solved: true },
      "q5-0": { selected: 1, solved: true },
      q6: { draft: "My saved written response", attempted: true, solved: true },
      "q7-0": { selected: 1, solved: true },
      "q7-1": { selected: 0, solved: true }
    }
  };
  await page.addInitScript(value => localStorage.setItem("narajos-human-sequence-v1", JSON.stringify(value)), saved);
  try {
    await page.goto(`${base}/human-biology/#catchup/f170/1.1.1`);
    await page.locator(".hb-sequence").waitFor();
    const visible = set => set.locator("[data-hb-seq-card]:not([hidden])");
    const white = page.locator('[data-hb-seq-card="white-large"]');
    assert.match(await white.innerText(), /too large for any white cell/, "the replaced white cell question starts unanswered");
    assert.equal(await white.locator('[data-learning-feedback="correct"]').count(), 0, "the replaced white cell question shows no inherited result");
    assert.equal(await page.locator('[data-hb-seq-card="q4-0"] [data-learning-feedback="correct"]').count(), 1, "the kept nucleus-shape answer still shows");
    const oxygen = page.locator("[data-hb-seq-set]").filter({ hasText: "Apply what you know about red cells" });
    assert.equal(await visible(oxygen).count(), 1);
    assert.match(await visible(oxygen).innerText(), /spherical instead of biconcave/i, "an old answer does not attach to the new first oxygen question");
    assert.equal(await oxygen.locator('[data-learning-feedback="correct"]').count(), 0, "no oxygen question shows an inherited result");
    const written = page.locator('[data-hb-seq-card="q6"]');
    assert.equal(await written.locator("textarea").inputValue(), "My saved written response");
    assert.equal(await written.getByText("Compare with the model").count(), 1, "the saved written response still shows");
    const recap = page.locator("[data-hb-seq-set]").filter({ hasText: "Check the lesson" });
    assert.match(await visible(recap).innerText(), /cannot divide once they are mature/i, "the recap resumes after its kept, saved answers");
    assert.equal(await page.locator('[data-hb-seq-card="recap-monocyte"] [data-learning-feedback="correct"]').count(), 0, "the monocyte question, now beside the white cell table, starts unanswered");
    assert.equal(await page.locator('[data-hb-seq-card="stem-quiescent"]:not([hidden])').count(), 1, "stem cell questions start unanswered");
    const back = await oxygen.locator("a[data-hb-seq-back]").first().getAttribute("href");
    assert.equal(back, "#hb-seq-input-red", "oxygen Reteach returns to Red blood cells");
    assert.equal(await page.locator(back).innerText(), "Red blood cells");
  } finally { await page.close(); }
}

// A figure that would give the answer away appears with the feedback, not beside the question.
export async function checkHumanSequenceFeedbackFigures(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  try {
    await page.goto(`${base}/human-biology/#catchup/f170/1.1.1`);
    await page.locator(".hb-sequence").waitFor();
    for (const [id, label] of [["oxygen-shape", /Oxygen has further to diffuse/], ["oxygen-nucleus", /About two thirds as much/]]) {
      const earlier = page.locator(`[data-hb-seq-card="${id}"]`);
      await earlier.getByLabel(label).check();
      await earlier.getByRole("button", { name: "Check", exact: true }).click();
      await earlier.getByRole("button", { name: "Next question" }).click();
    }
    const card = page.locator('[data-hb-seq-card="oxygen-causes"]');
    assert.equal(await card.locator("img").count(), 0, "no figure beside the question");
    await card.getByLabel(/Y: a longer diffusion distance/).check();
    await card.getByRole("button", { name: "Check", exact: true }).click();
    assert.equal(await card.locator("img").count(), 0, "a wrong answer does not reveal the figures");
    await card.getByLabel(/Y: difficulty passing through narrow capillaries\./).check();
    await card.getByRole("button", { name: "Check", exact: true }).click();
    assert.equal(await card.locator('[data-learning-feedback="correct"]').count(), 1);
    assert.equal(await card.locator(".hb-feedback img").count(), 2, "the capacity and flexibility figures appear with the feedback");
  } finally { await page.close(); }
}

// Every one-page lesson follows the question-writing rules that can be checked by machine: at least three options,
// an explanation for every wrong option, no explanation on the right one, and a correct answer that is not routinely
// the longest. Whether a question is at the right level still needs a teacher.
export async function checkHumanSequenceQuality(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(`${base}/human-biology/`);
    await page.waitForFunction(() => window.KeystoneHumanLessons);
    const lessons = await page.evaluate(() => Object.entries(window.KeystoneHumanLessons).filter(([, lesson]) => lesson.flow).map(([key, lesson]) => {
      const questions = lesson.flow.flatMap(item => item.type === "set" ? item.qs : item.q ? [item.q] : []);
      return { key, questions: questions.filter(q => q.options).map(q => ({ prompt: q.prompt, answer: q.answer, options: q.options })) };
    }));
    assert(lessons.length >= 2, "one-page lessons are registered");
    for (const { key, questions } of lessons) {
      let longest = 0;
      for (const q of questions) {
        assert(q.options.length >= 3, `${key}: "${q.prompt}" needs at least three options`);
        q.options.forEach((option, index) => {
          if (index === q.answer) assert.equal(option[1], "", `${key}: the right option of "${q.prompt}" carries no wrong-answer explanation`);
          else assert(option[1] && option[1].length > 20, `${key}: wrong option "${option[0]}" needs its own explanation`);
        });
        const lengths = q.options.map(option => option[0].length);
        const longestWrong = Math.max(...lengths.filter((_, index) => index !== q.answer));
        if (lengths[q.answer] >= longestWrong * 1.2) longest += 1;
      }
      assert(longest / questions.length <= 0.25, `${key}: the correct option is at least 20% longer than every wrong option in ${longest} of ${questions.length} questions`);
    }
  } finally { await page.close(); }
}

// F170 1.1.3 uses the same one-page layout: teaching in four chunks with recall questions,
// a traced worked example as questions, a written response and a recap set.
export async function checkHumanSequence113(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(`${base}/human-biology/#catchup/f170/1.1.3`);
    await page.locator(".hb-sequence").waitFor();
    assert.equal(await page.locator("[data-hb-stage], details.hb-prerequisite").count(), 0, "no staged layout");
    assert.equal(await page.getByText(/Question \d+ of \d+/).count(), 0);
    assert.equal(await page.locator("summary", { hasText: "Review the key ideas" }).count(), 0);
    const reading = await page.locator(".hb-seq-input h2").allInnerTexts();
    assert.deepEqual(reading, ["The nucleus and nucleolus", "Mitochondria", "Find the cristae in a micrograph", "Rough and smooth ER, and ribosomes", "The Golgi and lysosomes"]);
    assert.equal(await page.locator(".hb-seq-input img").count(), 7, "every teaching diagram is still shown, with the cristae micrograph and drawing");
    const trace = page.locator("[data-hb-seq-set]").filter({ hasText: "trace a secreted enzyme" });
    assert.equal(await trace.locator("[data-hb-seq-card]:not([hidden])").count(), 1);
    assert.equal(await trace.locator("[data-hb-seq-card]").count(), 4, "the Golgi recall and the three traced questions share one frame");
    assert.equal(await trace.locator("img").count(), 2, "the structure and route questions have a figure; the energy question does not");
    const recall = trace.locator('[data-hb-seq-card="golgi"]');
    await recall.getByLabel("It modifies and sorts the protein.").check();
    await recall.getByRole("button", { name: "Check", exact: true }).click();
    await recall.getByRole("button", { name: "Next question" }).click();
    const first = trace.locator('[data-hb-seq-card="trace-structure"]');
    await first.getByRole("button", { name: "Hint", exact: true }).click();
    assert.equal(await first.locator(".hb-hints li").count(), 1);
    await first.getByLabel(/More attached ribosomes mean more polypeptide/).check();
    await first.getByRole("button", { name: "Check", exact: true }).click();
    assert.equal(await first.locator('[data-learning-feedback="correct"]').count(), 1);
    const apply = page.locator('[data-hb-seq-card="apply"]');
    await apply.locator("textarea").fill("Sorting out of the Golgi is impaired.");
    await apply.getByRole("button", { name: "Check", exact: true }).click();
    assert.equal(await apply.getByText("Compare with the model").count(), 1);
    await page.reload();
    await page.locator(".hb-sequence").waitFor();
    assert.equal(await page.locator('[data-hb-seq-card="apply"] textarea').inputValue(), "Sorting out of the Golgi is impaired.");
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
}

// The written question comes after the multiple-choice recap, and phones let the header scroll away.
export async function checkHumanSequenceLayout(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    for (const route of ["f170/1.1.1", "f170/1.1.3"]) {
      await page.goto(`${base}/human-biology/#catchup/${route}`);
      await page.locator(".hb-sequence").waitFor();
      const order = await page.locator("[data-hb-seq-card]").evaluateAll(cards => cards.map(card => card.querySelector("textarea") ? "written" : "choice"));
      assert.equal(order.at(-1), "written", `${route}: the written question comes last`);
      assert.equal(order.indexOf("written"), order.length - 1, `${route}: only one written question, after every multiple-choice question`);
    }
    // The page uses smooth scrolling, so jump instantly and wait for the position to settle.
    await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, 2000); });
    await page.waitForFunction(() => scrollY >= 1900);
    assert(await page.locator("header.top").evaluate(el => el.getBoundingClientRect().bottom <= 0), "the header scrolls away on a phone");
  } finally { await page.close(); }
}

// Every one-page lesson: the cards are exactly the questions the lesson defines, each can be answered
// correctly in order (the written question last), and every Reteach link goes to teaching on the page.
export async function checkHumanSequenceWalkthrough(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(`${base}/human-biology/`);
    await page.waitForFunction(() => window.KeystoneHumanLessons && window.KeystoneHumanSequence);
    const keys = await page.evaluate(() => Object.entries(window.KeystoneHumanLessons).filter(([, lesson]) => lesson.flow).map(([key]) => key));
    for (const required of ["f170/1.1.1", "f170/1.1.2", "f170/1.1.3", "f170/1.1.5", "f170/1.2.1"]) assert(keys.includes(required), `${required} is a one-page lesson`);
    for (const key of keys) {
      await page.goto(`${base}/human-biology/#catchup/${key}`);
      await page.evaluate(() => localStorage.removeItem("narajos-human-sequence-v1"));
      await page.reload();
      await page.locator(".hb-sequence").waitFor();
      const plan = await page.evaluate(key => window.KeystoneHumanLessons[key].flow.flatMap((item, at) => {
        if (item.type === "input") return [];
        const base = item.id || "q" + at;
        return (item.type === "set" ? item.qs : [item.q]).map((q, i) => ({
          id: item.type === "set" ? (q.id || base + "-" + i) : base,
          written: !Array.isArray(q.options),
          answer: q.answer
        }));
      }), key);
      const ids = await page.locator("[data-hb-seq-card]").evaluateAll(forms => forms.map(form => form.dataset.hbSeqCard));
      assert.deepEqual(ids, plan.map(step => step.id), `${key}: the cards are the lesson's questions`);
      assert.equal(new Set(ids).size, ids.length, `${key}: question ids are unique`);
      const writtenSteps = plan.filter(step => step.written);
      const minimumWritten = ["f171/1.2.1.movement", "f171/2.2", "f175/2.1"].includes(key) ? 2 : 1;
      const disuseApplication = key === "f170/1.1.1.muscle" ? 1 : 0;
      if (disuseApplication) assert(writtenSteps.some(step => step.id === "grip-after-disuse"), "Keep the independent grip explanation");
      assert(writtenSteps.length >= minimumWritten + disuseApplication, `${key}: retain the existing written applications`);
      if (key === "f175/2.1") assert(writtenSteps.some(step => step.id === "booking-support-reason"), "Keep the booking follow-up explanation");
      if (key === "f171/2.2") assert(writtenSteps.some(step => step.id === "crohn-care-episode"), "Keep the independent care-episode application");
      assert(plan.at(-1).written, `${key}: the written question is last`);
      assert.equal(await page.getByText(/Question \d+ of \d+/).count(), 0, `${key}: no question counter`);
      const missing = await page.locator("a[data-hb-seq-back]").evaluateAll(links => links.filter(link => !document.getElementById(link.getAttribute("href").slice(1))).length);
      assert.equal(missing, 0, `${key}: every Reteach link goes to teaching on this page`);
      for (const step of plan) {
        const card = page.locator(`[data-hb-seq-card="${step.id}"]`);
        if (step.written) {
          await card.locator("textarea").fill(`A written answer for ${key}/${step.id} to compare with the model.`);
          await card.getByRole("button", { name: "Check", exact: true }).click();
          assert.equal(await card.getByText("Compare with the model").count(), 1, `${key}/${step.id}: the model answer is offered`);
        } else {
          await card.locator(`input[type="radio"][value="${step.answer}"]`).check();
          await card.getByRole("button", { name: "Check", exact: true }).click();
          assert.equal(await card.locator('[data-learning-feedback="correct"]').count(), 1, `${key}/${step.id}: the correct option is accepted`);
          const next = card.getByRole("button", { name: "Next question" });
          if (await next.isVisible()) await next.click();
        }
      }
      await page.reload();
      await page.locator(".hb-sequence").waitFor();
      for (const step of writtenSteps) {
        const restored = page.locator(`[data-hb-seq-card="${step.id}"]`);
        assert.equal(await restored.locator("textarea").inputValue(), `A written answer for ${key}/${step.id} to compare with the model.`, `${key}/${step.id}: its own draft survives reload`);
        assert.equal(await restored.getByText("Compare with the model").count(), 1, `${key}/${step.id}: review state survives reload`);
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${key}: no horizontal overflow at 390px`);
      // Every teaching figure loads and has a description.
      for (const image of await page.locator(".hb-sequence img").all()) {
        if (!(await image.isVisible())) continue;
        await image.scrollIntoViewIfNeeded();
        assert(await image.evaluate(async el => { await el.decode(); return el.naturalWidth > 0 && el.alt.length > 20; }), `${key}: figure loads with alt text`);
      }
    }
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
}

// The lessons converted in the second batch keep their teaching figures and the questions share frames.
export async function checkHumanSequenceBatchTwo(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const expected = {
    "f170/1.1.2": {
      headings: ["Scale bars", "Magnification and resolution", "Preparing specimens for light microscopy", "Light and electron micrographs", "Cell fractionation", "Separating components by centrifugation"],
      sets: [3, 3, 3, 2, 3, 2], images: 10, allowAdditionalTeaching: true
    },
    "f170/1.1.5": {
      headings: ["Interphase and chromosomes", "Mitosis", "Cytokinesis, and cells that cannot divide"],
      sets: [2, 2, 2, 2], images: 7
    },
    "f170/1.2.1": {
      headings: ["Levels of organisation", "Tracing damage upwards"],
      sets: [4], images: 2
    }
  };
  try {
    for (const [key, shape] of Object.entries(expected)) {
      await page.goto(`${base}/human-biology/#catchup/${key}`);
      await page.reload();
      await page.locator(".hb-sequence").waitFor();
      assert.equal(await page.locator("[data-hb-stage], details.hb-prerequisite:not(:has(a))").count(), 0, `${key}: no staged layout`);
      const headings = await page.locator(".hb-seq-input h2").allInnerTexts();
      if (shape.allowAdditionalTeaching) {
        // Keep the microscopy baseline in order; new instrument teaching is valid.
        // checkHumanCatchup also verifies every baseline image's exact placement.
        assert(headings.every(heading => heading.trim()), `${key}: non-empty teaching headings`);
        assert.equal(new Set(headings).size, headings.length, `${key}: unique teaching headings`);
        let previous = -1;
        for (const heading of shape.headings) {
          const index = headings.indexOf(heading);
          assert(index > previous, `${key}: retain teaching order for ${heading}`);
          previous = index;
        }
      } else assert.deepEqual(headings, shape.headings, `${key}: teaching headings`);
      assert.deepEqual(await page.locator("[data-hb-seq-set]").evaluateAll(sets => sets.map(set => set.querySelectorAll("[data-hb-seq-card]").length)), shape.sets, `${key}: questions per frame`);
      const images = page.locator(".hb-sequence img");
      if (shape.allowAdditionalTeaching) {
        assert(await images.count() >= shape.images, `${key}: baseline figure count is retained`);
        for (const image of await images.all()) {
          await image.scrollIntoViewIfNeeded();
          assert(await image.evaluate(async el => { await el.decode(); return el.naturalWidth > 0 && el.alt.trim().length > 20; }), `${key}: every figure loads with a description`);
        }
      } else assert.equal(await images.count(), shape.images, `${key}: teaching figures are kept`);
      assert.equal(await page.locator("[data-hb-seq-card]:not([hidden])").count() > 0, true);
    }
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
}
