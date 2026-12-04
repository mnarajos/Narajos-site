import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {curriculum, motionLessons} from "../public/assets/ks3-lessons.js";
import {ks3Scaffolds} from "../public/assets/school-catchup-ks3-scaffolds.js";
import {year9} from "../public/assets/school-catchup-year9.js";

export async function checkCatchupScaffolds(browser, base) {
  const page = await browser.newPage({viewport: {width: 320, height: 780}, hasTouch: true, isMobile: true});
  const errors = [];
  page.on("pageerror", error => errors.push(page.url() + ": " + error.message));
  const journey = page.locator(".school-journey");
  const check = journey.getByRole("button", {name: "Check", exact: true});
  const dialog = journey.getByRole("dialog");
  const choose = async (answer, next = "Continue") => {
    await dialog.getByRole("radio", {name: answer, exact: true}).check();
    await dialog.getByRole("button", {name: "Check answer", exact: true}).press("Enter");
    await dialog.getByRole("status").locator('[data-learning-feedback="correct"]').waitFor();
    await dialog.getByRole("button", {name: next, exact: true}).press("Enter");
  };
  const narrow = async (scope, id) => assert(await scope.evaluate(node => node.scrollWidth <= node.clientWidth + 3), `${id} overflows`);
  try {
    for (const [year, count] of [[7, 12], [8, 13], [9, 12]]) {
      await page.goto(`${base}/science-catch-up/?year=${year}`);
      const lessons = page.locator(year < 9 ? ".school-topic-link" : ".school-concept-list a");
      await lessons.first().waitFor();
      const urls = await lessons.evaluateAll(items => items.map(item => item.href));
      assert.equal(urls.length, count, `Year ${year} lesson count`);
      assert.equal(new Set(urls).size, count, `Year ${year} has duplicate lesson links`);
      for (const url of urls) {
        await page.goto(url);
        const routedMotion = /topic=(?:journey-speed|balanced-moments|forces|work-done|energy-transfers|electricity|light-and-sound)(?:&|$)/.test(url);
        if (routedMotion) {
          // These lessons now open their teaching route instead of the legacy
          // modal journey. Exercise their direct Revise question as well.
          await page.getByRole("navigation", {name: "Learning routes"}).getByRole("link", {name: "Learn", exact: true}).waitFor();
          const teaching = page.locator(".ks3-explanation");
          assert(await teaching.isVisible(), `${url}: Learn explanation`);
          assert(await teaching.locator("figure").count(), `${url}: Learn figure`);
          await narrow(teaching, `${url} teaching`);
          const practice = page.locator(".school-lesson-extras");
          await practice.getByText("More practice", {exact: true}).click();
          const id = new URL(url).searchParams.get("topic");
          const guidedChecks = practice.locator("[data-ks3-guided-practice]");
          const expectedGuides = (ks3Scaffolds[id] || []).filter(step => step.guide).length;
          assert.equal(await guidedChecks.count(), expectedGuides, `${url}: authored guided questions`);
          if (expectedGuides) {
            const guided = guidedChecks.first();
            assert(await guided.locator(".school-guided-prompt").isVisible(), `${url}: guided cue`);
            if (id === "balanced-moments") assert(await guided.getByRole("img", {name: /12 N acts down/}).isVisible(), `${url}: guided seesaw`);
            await guided.locator("button[data-correct]").click();
            await guided.getByRole("button", {name: "Check", exact: true}).click();
            assert.equal(await guided.locator('[data-learning-feedback="correct"]').count(), 1, `${url}: guided answer checked`);
          }
          const originalCheck = practice.locator(".ks3-checks [data-catchup-check]").first();
          assert(await originalCheck.getByRole("button", {name: "Check", exact: true}).isVisible(), `${url}: existing practice check`);
          const written = practice.locator("[data-ks3-transfer]");
          const draft = written.getByRole("textbox", {name: "Your answer"});
          assert(await draft.isVisible(), `${url}: written practice`);
          await draft.fill("My practice draft");
          await written.getByText("Compare your answer", {exact: true}).click();
          assert(await written.locator("details[open] p").last().isVisible(), `${url}: model comparison`);
          await page.reload();
          await page.locator(".school-lesson-extras").getByText("More practice", {exact: true}).click();
          assert.equal(await page.locator("[data-ks3-transfer]").getByRole("textbox", {name: "Your answer"}).inputValue(), "My practice draft", `${url}: practice draft survives reload`);
          await page.evaluate(({year, id}) => localStorage.removeItem(`narajos.catchup.v1.${year}.${id}.practice`), {year, id});
          await page.getByRole("navigation", {name: "Learning routes"}).getByRole("link", {name: "Revise", exact: true}).click();
          const question = page.locator(".school-check-inline");
          assert(await question.getByRole("radio").count(), `${url}: Revise choices`);
          assert(await question.getByRole("button", {name: "Check", exact: true}).isVisible(), `${url}: Revise check`);
          await narrow(question, url);
          continue;
        }
        const pilot = /\/ks3\/lesson\/\?topic=(?:fair-tests|states-of-matter|health-and-lifestyle|periodic-table)(?:&|$)|\/ks3\/(?:cells|particles)\//.test(url);
        if (!pilot) await page.locator(".school-opening-hook").waitFor();
        await page.locator("#catchup-evidence").waitFor();
        if (url.includes("topic=periodic-table")) {
          const grid = page.locator(".catchup-periodic").first();
          const cells = await grid.locator(":scope > span").evaluateAll(elements => elements.map(element => ({
            symbol: element.dataset.symbol,
            atomicNumber: Number(element.dataset.atomicNumber),
            seven: element.classList.contains("catchup-group-seven"),
            row: Number(getComputedStyle(element).gridRowStart),
            column: Number(getComputedStyle(element).gridColumnStart),
            iupacGroup: Number(element.dataset.iupacGroup),
            one: element.classList.contains("catchup-group-one"),
            zero: element.classList.contains("catchup-group-zero")
          })));
          const positions = {H:[1,1],He:[1,18],Li:[2,1],Be:[2,2],B:[2,13],C:[2,14],N:[2,15],O:[2,16],F:[2,17],Ne:[2,18],Na:[3,1],Mg:[3,2],Al:[3,13],Si:[3,14],P:[3,15],S:[3,16],Cl:[3,17],Ar:[3,18],K:[4,1],Ca:[4,2]};
          assert.equal(cells.length, 118, "The diagram shows all 118 elements");
          assert.deepEqual(cells.map(c => c.atomicNumber).sort((a,b) => a-b), Array.from({length:118}, (_,i) => i+1));
          for (const [symbol, expected] of Object.entries(positions)) {
            const cell = cells.find(item => item.symbol === symbol);
            assert(cell, `${symbol} is present`);
            assert.deepEqual([cell.row, cell.iupacGroup], expected, `${symbol} period and IUPAC group`);
            assert.equal(cell.column, symbol === "H" ? 9 : expected[1], `${symbol}: displayed column`);
            assert.equal(cell.one, ["Li", "Na", "K"].includes(symbol), `${symbol}: Group 1 highlighting`);
            assert.equal(cell.zero, ["He", "Ne", "Ar"].includes(symbol), `${symbol}: Group 0 highlighting`);
          }
          assert.match(await grid.locator("..").locator("..").innerText(), /Hydrogen is shown separately.*not an alkali metal/);
          assert(await grid.getByText("H", {exact: true}).isVisible());
          assert(await grid.getByText("He", {exact: true}).isVisible());
        }
        if (pilot) {
          const teaching = page.locator(".ks3-lesson");
          const firstCheck = teaching.locator("[data-catchup-check]").first();
          assert(await firstCheck.isVisible(), `${url}: inline check`);
          const wrong = firstCheck.locator('button[data-feedback]:not([data-correct])').first();
          const wrongText = await wrong.innerText(), expectedFeedback = await wrong.getAttribute("data-feedback");
          await wrong.focus(); await page.keyboard.press("Enter");
          await firstCheck.getByRole("button", {name: "Check", exact: true}).press("Enter");
          assert.equal((await firstCheck.locator(".ks3-feedback").innerText()).trim(), expectedFeedback.trim(), `${url}: specific feedback`);
          await page.reload();
          assert.equal(await firstCheck.getByRole("radio", {name: wrongText, exact: true}).getAttribute("aria-checked"), "true", `${url}: response survives reload`);
          assert.equal((await firstCheck.locator(".ks3-feedback").innerText()).trim(), expectedFeedback.trim(), `${url}: feedback survives reload`);
          await narrow(teaching, `${url} teaching`);
          await page.getByRole("navigation", {name: "Learning routes"}).getByRole("link", {name: "Revise", exact: true}).click();
          const question = page.locator(".school-check-inline");
          assert(await question.getByRole("radio").count(), `${url}: direct Revise choices`);
          const reviseChoice = question.getByRole("radio").first();
          const reviseValue = await reviseChoice.getAttribute("value");
          await reviseChoice.check();
          await question.getByRole("button", {name: "Reteach", exact: true}).click();
          await page.getByRole("button", {name: "Return to question", exact: true}).first().click();
          assert.equal(await question.locator('input[name="answer"]:checked').getAttribute("value"), reviseValue, `${url}: Reteach restores the response`);
          await narrow(question, `${url} Revise`);
          continue;
        }
        await check.press("Enter");
        await dialog.getByRole("radio").first().waitFor();
        for (const image of await dialog.locator("img").all()) {
          await image.evaluate(node => node.decode());
          assert((await image.getAttribute("alt"))?.trim(), `${url} is missing a diagram description`);
        }
        await narrow(dialog, url);
        assert(!(await dialog.getByRole("button", {name: "Lesson notes", exact: true}).count()));
        await page.keyboard.press("Escape");
        await dialog.waitFor({state: "hidden"});
        assert(await journey.getByRole("button", {name: "Resume check"}).evaluate(button => document.activeElement === button));
      }
    }

    // These teaching-stage mappings must stay adjacent to their notes when a
    // learner resumes a later step, not just on the opening evidence panel.
    for (const [year, id] of [[9, "cell-structures"], [9, "osmosis"], [9, "active-transport"], [9, "mitosis"]]) {
      for (let step = 0; step < 3; step++) {
        await page.evaluate(({year, id, step}) => localStorage.setItem(`narajos.catchup.v1.${year}.${id}`, JSON.stringify({step})), {year, id, step});
        const route = year === 7 ? `/ks3/lesson/?topic=${id}&guided=1` : `/science-catch-up/lesson/?topic=${id}`;
        await page.goto(base + route);
        const notes = journey.locator(".school-step-notes");
        await notes.waitFor();
        assert(await notes.locator("figure").count(), `${id} step ${step + 1} is missing a figure`);
        for (const image of await notes.locator("img, svg[role=img]").all()) {
          assert((await image.getAttribute("alt") || await image.getAttribute("aria-label"))?.trim(), `${id} step ${step + 1} lacks a text alternative`);
        }
        await narrow(notes, `${id} step ${step + 1}`);
      }
      await page.evaluate(({year, id}) => localStorage.removeItem(`narajos.catchup.v1.${year}.${id}`), {year, id});
    }

    // Both force diagrams must stay with their respective questions. The
    // learner starts moving; equal forces do not imply that they stop.
    await page.goto(base + "/ks3/lesson/?topic=forces&guided=1&route=revise&task=1");
    const forceQuestion = page.locator(".school-check-inline");
    assert(await forceQuestion.getByRole("img", {name: /40 newton force acts left and a 40 newton force acts right/}).isVisible());
    assert.equal(await forceQuestion.getByText("40 N", {exact: true}).count(), 2);
    await narrow(forceQuestion, "Balanced forces check");
    await forceQuestion.getByRole("radio", {name: "It stays the same.", exact: true}).check();
    await forceQuestion.getByRole("button", {name: "Check", exact: true}).click();
    assert.match(await forceQuestion.locator(".school-check-feedback").innerText(), /equal|same speed/i);
    await forceQuestion.getByRole("button", {name: "Continue", exact: true}).click();
    assert(await forceQuestion.getByRole("img", {name: /40 newton force acts left and a 20 newton force acts right/}).isVisible());
    await forceQuestion.getByRole("button", {name: "Hint", exact: true}).click();
    assert.match(await forceQuestion.innerText(), /40 N|larger|subtract/i);
    await forceQuestion.getByRole("radio", {name: "The cyclist slows down.", exact: true}).check();
    await forceQuestion.getByRole("button", {name: "Check", exact: true}).click();
    await forceQuestion.getByRole("button", {name: "Continue", exact: true}).click();
    await forceQuestion.getByRole("radio", {name: "It speeds up. The resultant force is 40 N to the right.", exact: true}).check();
    await forceQuestion.getByRole("button", {name: "Check", exact: true}).click();
    assert(await forceQuestion.getByRole("button", {name: "Return to KS3 topics", exact: true}).isVisible());

    await page.goto(base + "/ks3/lesson/?topic=balanced-moments&guided=1");
    const momentsWorked = page.locator(".school-worked-example");
    assert(await momentsWorked.getByText(/10 N × 2 m|10 × 2 = 20 N m/).isVisible());
    await page.getByRole("navigation", {name: "Learning routes"}).getByRole("link", {name: "Revise", exact: true}).click();
    const momentsQuestion = page.locator(".school-check-inline");
    for (const [answer, next] of [["The same distance from the pivot", "Continue"], ["2 m from the pivot", "Continue"], ["Yes. Both moments are 40 N m in opposite directions.", "Return to KS3 topics"]]) {
      if (answer === "2 m from the pivot") assert(await momentsQuestion.getByRole("img", {name: /12 N acts down/}).isVisible());
      await momentsQuestion.getByRole("radio", {name: answer, exact: true}).check();
      await momentsQuestion.getByRole("button", {name: "Check", exact: true}).click();
      await momentsQuestion.locator('[data-learning-feedback="correct"]').waitFor();
      assert(await momentsQuestion.getByRole("button", {name: next, exact: true}).isVisible());
      if (next === "Continue") await momentsQuestion.getByRole("button", {name: next, exact: true}).click();
    }

    const reopen = journey.getByRole("button", {name: "Resume check", exact: true});
    await page.goto(base + "/science-catch-up/lesson/?topic=atomic-number");
    assert(await journey.getByText(/\+11 from the protons and −10/).isVisible());
    assert(await journey.getByRole("region", {name: "Isotope and ion comparisons"}).isVisible());
    await reopen.press("Enter");
    assert(await dialog.getByRole("table", {name: "Three sodium examples"}).isVisible());
    await choose("11 protons");
    await check.press("Enter");
    await choose("−1");
    await check.press("Enter");
    await choose("A magnesium ion with charge +2", "Finish guided checks");
    const completionLinks = async pairs => {
      await journey.locator(".school-completion").waitFor();
      const links = journey.locator(".school-completion").getByRole("link", {name: /^Revise:/});
      assert.equal(await links.count(), pairs.length);
      for (const [name, href] of pairs) {
        assert.equal(await journey.locator(".school-completion").getByRole("link", {name, exact: true}).getAttribute("href"), href);
      }
    };
    await completionLinks([
      ["Revise: Protons, neutrons, and electrons", "/gcse/#lesson-c1-particles"],
      ["Revise: Isotopes and relative atomic mass", "/gcse/#lesson-c1-isotopes"]
    ]);

    await page.goto(base + "/science-catch-up/lesson/?topic=energy-transfer");
    await reopen.press("Enter");
    await choose("A, because its power is higher.");
    assert(await journey.getByText("Calculate efficiency", {exact: true}).isVisible());
    assert(await journey.getByRole("img", {name: /A lamp receives 120 joules/}).isVisible());
    await check.press("Enter");
    await choose("40%");
    await check.press("Enter");
    await choose("35%, because 70 ÷ 200 = 0.35", "Finish guided checks");
    const powerProgress = await page.evaluate(() => JSON.parse(localStorage.getItem("narajos.catchup.v1.9.energy-transfer")));
    assert.deepEqual(Object.values(powerProgress.outcomes), ["supported", "supported", "independent"]);
    await completionLinks([
      ["Revise: Power", "/gcse/#lesson-p1-power"],
      ["Revise: Efficiency", "/gcse/#lesson-p1-efficiency"]
    ]);
    // Revisit each direct Year 9 completion, including the two lessons whose
    // checks are exercised elsewhere, and verify the exact linked sets.
    for (const [id, pairs] of [
      ["atomic-number", [["Revise: Protons, neutrons, and electrons", "/gcse/#lesson-c1-particles"], ["Revise: Isotopes and relative atomic mass", "/gcse/#lesson-c1-isotopes"]]],
      ["periodic-table", [["Revise: The periodic table", "/gcse/#lesson-c1-ptable"]]],
      ["energy-stores", [["Revise: Energy stores and systems", "/gcse/#lesson-p1-stores"], ["Revise: Conservation and dissipation of energy", "/gcse/#lesson-p1-conserve"]]],
      ["energy-transfer", [["Revise: Power", "/gcse/#lesson-p1-power"], ["Revise: Efficiency", "/gcse/#lesson-p1-efficiency"]]]
    ]) {
      await page.evaluate(id => localStorage.setItem(`narajos.catchup.v1.9.${id}`, JSON.stringify({step: 99, done: true})), id);
      await page.goto(base + "/science-catch-up/lesson/?topic=" + id);
      await completionLinks(pairs);
    }
    for (const [id, name] of [["space", /Earth spins on its axis/], ["electricity", /A cell, closed switch and wire coil/], ["acids-and-alkalis", /On a pH scale/]]) {
      await page.goto(base + "/ks3/lesson/?topic=" + id + "&guided=1");
      const explanation = page.locator(".ks3-explanation");
      assert(await explanation.getByRole("img", {name}).isVisible(), id + " is missing its explanation figure");
      await narrow(explanation, id + " explanation");
    }
    // A complete electromagnet needs both cell terminals connected and the
    // circuit wire joined to the winding, without a wire bypassing the coil.
    await page.goto(base + "/ks3/lesson/?topic=electricity&guided=1");
    const magnet = page.locator(".ks3-explanation figure").filter({hasText: "An electromagnet in a complete circuit"});
    const conductor = await magnet.locator("svg").evaluate(svg => {
      const wire = svg.querySelector('[data-role="circuit-wire"]');
      const coil = svg.querySelector('[data-role="coil-wire"]');
      const on = (path, x, y) => path?.isPointInStroke(new DOMPoint(x, y)) ?? false;
      return {
        cellConnected: on(wire, 100, 47) && on(wire, 111, 47),
        coilConnected: on(wire, 130, 119) && on(coil, 130, 119) && on(wire, 225, 119) && on(coil, 225, 119),
        bypass: on(wire, 178, 119),
        coilCurvesAroundCore: on(coil, 138, 102.5) && on(coil, 154, 135.5)
      };
    });
    assert.deepEqual(conductor, {cellConnected: true, coilConnected: true, bypass: false, coilCurvesAroundCore: true});
    // The deployed Poppins font is wider than the fallback used offline.
    // Test the real label pair with the same licensed font fixture as GCSE.
    const poppins = readFileSync(new URL("./fixtures/poppins/Poppins-700-latin.woff2", import.meta.url)).toString("base64");
    const labelsOverlap = await magnet.locator("svg").evaluate(async (svg, data) => {
      const bytes = Uint8Array.from(atob(data), character => character.charCodeAt(0));
      const font = new FontFace("ElectromagnetAuditPoppins", bytes, {weight: "700"});
      document.fonts.add(await font.load());
      const labels = [...svg.querySelectorAll("text")].filter(label => ["Cell", "Closed switch"].includes(label.textContent));
      if (labels.length !== 2) return true;
      labels.forEach(label => label.style.setProperty("font-family", '"ElectromagnetAuditPoppins", sans-serif', "important"));
      const [a, b] = labels.map(label => label.getBBox());
      return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    }, poppins);
    assert.equal(labelsOverlap, false, "electromagnet cell and switch labels must remain distinct in Poppins");

    // The active-transport comparison must remain readable and follow the
    // learner into the gut example, without leaking into independent checks.
    const activeKey = "narajos.catchup.v1.9.active-transport";
    for (const width of [320, 1280]) {
      await page.setViewportSize({width, height: 780});
      await page.goto(base + "/science-catch-up/lesson/?topic=active-transport&year=9");
      for (const step of [0, 1, 2, 3]) {
        await page.evaluate(({activeKey, step}) => localStorage.setItem(activeKey, JSON.stringify({step})), {activeKey, step});
        await page.reload();
        const notes = journey.locator(".school-current-stage .school-step-notes");
        if (step === 0) {
          assert.equal(await notes.getByRole("img", {name: /carrier moves them.*against the concentration gradient/}).count(), 1);
          assert.match(await notes.innerText(), /Carrier protein[\s\S]*energy from respiration/);
          if (width === 320) {
            const smallLabels = await notes.locator("svg").evaluateAll(svgs => svgs.flatMap(svg => {
              const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
              return [...svg.querySelectorAll("text")].filter(label => parseFloat(getComputedStyle(label).fontSize) * scale < 13.8).map(label => label.textContent);
            }));
            assert.deepEqual(smallLabels, [], "active-transport comparison labels must be readable on a phone");
          }
        }
        if (step === 1) assert.match(await notes.innerText(), /Across the cell membrane/);
        if (step === 2) assert.match(await notes.innerText(), /Gut lumen[\s\S]*Carrier protein/);
        if (step === 3) assert.equal(await notes.getByRole("img", {name: /carrier moves them/}).count(), 0);
        assert.deepEqual(await page.evaluate(key => JSON.parse(localStorage.getItem(key)), activeKey), {step},
          "opening or restoring a visual must not record understanding");
        await narrow(journey, `active transport step ${step + 1} at ${width}px`);
      }
      await page.evaluate(key => localStorage.removeItem(key), activeKey);
    }
    await page.setViewportSize({width: 320, height: 780});
    await page.goto(base + "/ks3/particles/");
    const gas = page.locator(".ks3-lesson");
    await gas.getByText("Explore the model further", {exact: true}).click();
    await gas.getByRole("button", {name: "Explore freely"}).click();
    await gas.getByLabel("Number of gas particles").selectOption("28");
    assert.equal(await gas.locator("[data-gas-pressure-value]").textContent(), "2.0×");
    assert.match(await gas.locator("#gas-result").textContent(), /2\.0 times the starting 14-particle box/);
    await gas.getByLabel("Number of gas particles").selectOption("7");
    await gas.getByRole("radio", {name: "Warmer gas"}).check();
    assert.equal(await gas.locator("[data-gas-pressure-value]").textContent(), "0.9×");
    assert.match(await gas.locator("#gas-result").textContent(), /0\.9 times the starting 14-particle box/);
    await page.evaluate(() => localStorage.setItem("narajos.catchup.v1.7.forces", JSON.stringify({step: 1})));
    await page.goto(base + "/ks3/lesson/?topic=forces&guided=1");
    const forceWorked = page.locator(".school-worked-example");
    assert(await forceWorked.getByRole("img", {name: /35 newton force acts right and a 25 newton force acts left/}).isVisible());
    await page.evaluate(() => localStorage.removeItem("narajos.catchup.v1.7.forces"));
    await page.evaluate(() => localStorage.removeItem("narajos.catchup.v1.8.balanced-moments"));
    await page.goto(base + "/ks3/lesson/?topic=balanced-moments&guided=1");
    const seesawWorked = page.locator(".school-worked-example");
    assert(await seesawWorked.getByRole("img", {name: /10 N acts down on the left at 2 m.*10 N acts down on the right at 3 m/}).isVisible());

    // Discover every authored worked block, including visual mappings applied
    // by the KS3 scaffold adapter. Opening evidence and a question reference
    // do not count: the figure must be inside the current worked explanation.
    const workedBlocks = [];
    for (const [id, source] of Object.entries(ks3Scaffolds)) {
      const year = [7, 8].find(value => [...curriculum[value], ...(value === 8 ? motionLessons : [])].some(lesson => lesson.id === id));
      for (const [step, item] of source.entries()) if (item.worked) {
        assert(year, `No catalogue year for ${id}`);
        workedBlocks.push({year, id, step, example: item.worked});
      }
    }
    for (const [id, lesson] of Object.entries(year9)) {
      for (const [step, item] of lesson.steps.entries()) if (item.worked) {
        workedBlocks.push({year: 9, id, step, example: item.worked});
      }
    }
    for (const width of [320, 1280]) {
      await page.setViewportSize({width, height: 780});
      for (const {year, id, step, example} of workedBlocks) {
        const key = `narajos.catchup.v1.${year}.${id}`;
        await page.evaluate(({key, step}) => localStorage.setItem(key, JSON.stringify({step})), {key, step});
        const route = year === 9 ? `/science-catch-up/lesson/?topic=${id}` : `/ks3/lesson/?topic=${id}&guided=1`;
        await page.goto(base + route);
        const worked = page.locator(["balanced-moments", "forces", "work-done", "energy-transfers", "electricity", "light-and-sound"].includes(id) ? ".school-worked-example" : ".school-current-stage > .school-worked-example")
          .filter({has: page.getByRole("heading", {name: example.title, exact: true})});
        await worked.getByRole("heading", {name: example.title, exact: true}).waitFor();
        assert.equal(await worked.locator(":scope > ol > li").count(), example.lines.length, `${id}/${step}: worked lines`);
        const images = worked.locator('img, svg[role="img"], [role="img"]');
        const bars = worked.locator(".ks3-bar-rows > div");
        assert(await images.count() || await bars.count() >= 2, `${id}/${step}: missing adjacent worked figure`);
        for (const bar of await bars.all()) assert((await bar.innerText()).trim(), `${id}/${step}: bar needs a text value`);
        for (const image of await images.all()) {
          assert((await image.getAttribute("alt") || await image.getAttribute("aria-label"))?.trim(), `${id}/${step}: missing text alternative`);
          if (await image.evaluate(node => node.tagName === "IMG")) {
            assert(await image.evaluate(async node => { await node.decode(); return node.naturalWidth > 0; }), `${id}/${step}: image did not load`);
          }
        }
        await narrow(worked, `${id}/${step} worked example at ${width}px`);
        await page.evaluate(key => localStorage.removeItem(key), key);
      }
    }
    // KS3 reopens its original notes or completed question feedback, rather
    // than copying a worked example into an assessment dialog. Verify both
    // a catalogue route and a Year 9 route at phone and desktop widths.
    for (const width of [320, 1280]) {
      await page.setViewportSize({width, height: 780});
      for (const {year, id, route, workedLine} of [
        {year: 7, id: "the-body", route: "/ks3/lesson/?topic=the-body&guided=1", workedLine: "At the lung, oxygen diffuses from the air sac into nearby blood."},
        {year: 9, id: "energy-transfer", route: "/science-catch-up/lesson/?topic=energy-transfer", workedLine: "A transfers 100 J each second."}
      ]) {
        const key = `narajos.catchup.v1.${year}.${id}`;
        await page.evaluate(key => localStorage.setItem(key, JSON.stringify({step: 1, outcomes: {0: "supported"}})), key);
        await page.goto(base + route);
        await journey.getByRole("button", {name: "Lesson notes", exact: true}).click();
        const notes = page.locator("#catchup-evidence");
        assert(await notes.isVisible());
        assert.equal(await notes.locator(".school-worked-example").count(), 0, `${id}: KS3 notes must not copy a worked example without its figure`);
        const review = journey.locator("details").filter({hasText: "Review answers"});
        await review.locator("summary").click();
        await review.getByRole("button", {name: "Check 1", exact: true}).click();
        assert(await dialog.isVisible());
        assert(!(await dialog.innerText()).includes(workedLine), `${id}: answer review is not a text-only worked example`);
        assert.equal(await dialog.locator(".school-worked-example").count(), 0);
        await dialog.getByRole("button", {name: "Close review"}).click();
        await page.evaluate(key => localStorage.setItem(key, JSON.stringify({step: 2, outcomes: {0: "supported", 1: "supported"}})), key);
        await page.reload();
        assert(!(await notes.isVisible()), `${id}: opening evidence remains hidden for the independent check`);
        await journey.getByRole("button", {name: "Check", exact: true}).click();
        assert(await dialog.isVisible());
        assert.equal(await dialog.locator(".school-worked-example").count(), 0, `${id}: independent check must not expose worked content`);
        assert.equal(await dialog.getByRole("button", {name: "Revisit the worked example"}).count(), 0);
        assert(!(await dialog.innerText()).includes(workedLine));
        await page.keyboard.press("Escape");
        await page.evaluate(key => localStorage.removeItem(key), key);
      }
    }
    await page.setViewportSize({width: 320, height: 780});
    assert.deepEqual(errors, [], "JavaScript errors in Year 7–9 catch-up");
  } finally {
    await page.close();
  }
  console.log("Year 7–9: 37 lesson entries, checks, worked examples, guided practice, independent follow-up and draft persistence passed.");
}
