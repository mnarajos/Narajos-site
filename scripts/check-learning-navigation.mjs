import assert from "node:assert/strict";

export async function checkLearningNavigation(browser, base) {
  const errors = [];
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "reduce" });
  page.on("pageerror", error => errors.push(error.message));
  const main = page.locator("main");
  const app = base + "/human-biology/";
  const go = route => page.goto(app + "#" + route);
  const overview = page.getByRole("link", { name: "Overview", exact: true });
  const find = page.getByRole("link", { name: "Find a topic", exact: true });
  const search = page.getByRole("searchbox", { name: "Topic or keyword" });
  const results = main.getByRole("list", { name: "Topic results" });
  const stay = page.getByRole("button", { name: "Keep going" });
  const leave = page.getByRole("button", { name: "Leave activity", exact: true });
  const routes = [
    ["f170", "Fundamentals of human biology"], ["f171", "Health and disease"],
    ["f172", "Genetics"], ["f173", "Biomedical techniques"], ["f174", "Nutrition and metabolism"],
    ["f175", "Human reproduction"], ["f176", "The brain"], ["f177", "Drug development"]
  ];

  try {
    await go("home");
    assert.equal(await main.locator(".hb-unit-list a").count(), 8);
    assert.equal(await main.getByRole("heading", { name: "Continue learning" }).count(), 0);
    for (const [unit, title] of routes) {
      await main.locator('.hb-unit-list [href="#challenge/' + unit + '"]').tap();
      await main.getByRole("heading", { name: title, level: 1, exact: true }).waitFor();
      const exam = unit === "f170" || unit === "f171";
      // Unit overview: step 1 topics, step 2 whole-unit practice; the route tabs appear once a route is chosen.
      const learningRoutes = main.getByRole("navigation", { name: "Learning routes" });
      assert.equal(await learningRoutes.count(), 0);
      assert(await main.getByRole("heading", { name: /Start with a topic/ }).isVisible());
      assert((await main.locator('.hb-unit-topics a[href^="#unit/' + unit + '/"]').count()) > 0);
      // Whole-unit practice is one Mixed questions button; lesson-level Revise and Challenge are on each lesson row and its tabs.
      const pills = main.locator(".hb-practice-pills");
      const mixed = pills.locator('a[href="#challenge/' + unit + "/" + (exam ? "unit-revise" : "all") + '"]');
      assert.equal(await mixed.count(), 1, unit + " Mixed questions button");
      assert.equal((await mixed.innerText()).trim(), "Mixed questions");
      assert.equal(await pills.locator('a[href*="route="]').count(), 0, unit + " has no unit-level Revise or Challenge buttons");
      const more = main.locator(".hb-more-practice");
      const moreLinks = await more.getByRole("link").count();
      assert(exam ? moreLinks >= 1 : moreLinks === 0, unit + " practice list");
      for (const gone of ["Quick mix", "Fix mistakes", "Exam-style focus", "Explanation practice"]) assert.equal(await main.getByRole("link", { name: gone, exact: true }).count(), 0, gone);
      if (exam) {
        const flashcards = main.getByRole("link", { name: "Flashcards", exact: true });
        const skills = main.getByRole("link", { name: "Skills Practice", exact: true });
        assert.equal(await flashcards.count(), 1);
        assert.equal(await skills.count(), 1);
        assert(await flashcards.isVisible());
        assert(await skills.isVisible());
        assert.equal(await more.getByRole("link", { name: "Flashcards", exact: true }).count(), 0);
        assert.equal(await more.getByRole("link", { name: "Skills Practice", exact: true }).count(), 0);
      }
      assert.equal(await main.getByRole("link", { name: "Open simulation", exact: true }).count(), unit === "f175" ? 1 : 0);
      await overview.press("Enter");
    }
    await page.getByRole("link", { name: "Units", exact: true }).press("Enter");
    await page.waitForFunction(() => document.activeElement.id === "hb-units");
    await find.press("Enter");
    await page.waitForFunction(() => document.activeElement.matches("[data-topic-finder] input"));
    await page.getByRole("searchbox", { name: "Topic or keyword" }).fill("FSH");
    assert.equal(await page.locator("[data-finder-chips] button").count(), 9);
    for (const [term, target] of [
      ["FSH", "f175/a1"], ["ovulation", "f175/a1"], ["immunity", "f171/a3"], ["antibody", "f171/a3"],
      ["microscopy", "f170/1.1.2"], ["chromatography", "f173/a3"], ["glucose", "f170/3.1.1"],
      ["synapse", "f176/a2"], ["EEG", "f176/a5"], ["clinical trials", "f177/a2"]
    ]) {
      await search.fill(term);
      assert.equal(await results.locator('a[href="#catchup/' + target + '"]').count(), 1, term);
    }
    await search.fill("no scientific match here");
    await main.getByRole("status").filter({ hasText: "No matching topics" }).waitFor();
    await page.goBack();
    await page.waitForURL("**/#units");
    await page.goForward();
    await page.waitForURL("**/#find");

    await search.fill("screening");
    await results.locator('a[href="#catchup/f171/4.2.1"]').press("Enter");
    // 4.2.1 is a one-page lesson that offers the practice route after the teaching.
    await main.locator(".hb-sequence").waitFor({ state: "visible" });
    assert.equal(await main.locator("[data-hb-model-step]").count(), 0);
    await main.getByRole("link", { name: "Build understanding", exact: true }).press("Enter");
    await main.locator(".k-question-paper").waitFor();
    const route = new URL(page.url()).hash;
    const question = await main.locator("h1").textContent();
    // Saved work: Back leaves the question set straight away, with no box.
    await page.goBack();
    await page.waitForURL("**/#catchup/f171/4.2.1");
    await main.getByRole("heading", { name: "Interpreting screening and diagnostic results" }).waitFor();
    await page.goForward();
    await main.locator(".k-question-paper").waitFor();
    assert.equal(await main.locator("h1").textContent(), question);
    await overview.press("Enter");
    await main.getByRole("heading", { name: "Continue learning" }).waitFor();
    await main.getByRole("link", { name: /Resume F171/ }).press("Enter");
    await main.locator(".k-question-paper").waitFor();
    assert.equal(await main.locator("h1").textContent(), question);

    await go("home"); // Accept the same guard for a direct address change.
    // Saved written drafts: use a lesson that still has the step-by-step layout. One-page lessons keep their
    // answers in their own saved record, which the sequence checks cover.
    const stagedKey = await page.evaluate(() => Object.entries(window.KeystoneHumanLessons).find(([key, lesson]) =>
      !lesson.flow && lesson.apply?.points && !lesson.commonSupportPilot && !key.endsWith("/a1"))?.[0]);
    const written = main.locator('[data-hb-stage="independent"]');
    const draft = "A systemic medicine can reach disease at several sites.";
    let hasDraft = false;
    if (stagedKey) {
      await go("catchup/" + stagedKey);
      const skip = main.locator("[data-hb-model-step]").getByRole("button", { name: "Skip to independent practice" });
      hasDraft = (await skip.count()) > 0;
    }
    if (hasDraft) {
      await main.locator("[data-hb-model-step]").getByRole("button", { name: "Skip to independent practice" }).press("Enter");
      await written.waitFor({ state: "visible" });
      await written.getByRole("textbox").fill(draft);
      await overview.press("Enter");
    }
    await go("cards/f171");
    await main.getByRole("heading", { name: "Recall the biology" }).waitFor();
    await main.locator("#typed").fill("A saved recall attempt");
    await overview.press("Enter");
    const saved = main.getByRole("region", { name: "Continue learning" });
    await saved.getByText("Other saved activities", { exact: true }).press("Enter");
    assert.equal(await saved.getByRole("link").count(), hasDraft ? 3 : 2);
    assert(await saved.getByRole("link", { name: /F171 Flashcards/ }).isVisible());
    if (hasDraft) {
      await saved.getByRole("link", { name: /Your turn.*Resume/ }).press("Enter");
      assert.equal(await written.getByRole("textbox").inputValue(), draft);
      await page.reload();
      assert(await written.getByRole("textbox").isVisible());
      assert.equal(await written.getByRole("textbox").inputValue(), draft);
    }

    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await go("home");
      const bar = page.getByRole("navigation", { name: "Human Biology app navigation" });
      assert(await bar.evaluate(nav => nav.scrollWidth <= nav.clientWidth + 1));
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
      for (const control of await bar.getByRole("link").all()) assert((await control.boundingBox()).height >= 44);
      if (width === 320) {
        const text = await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
        assert(await bar.evaluate(nav => nav.scrollWidth <= nav.clientWidth + 1));
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
        await text.evaluate(style => style.remove());
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + "/science-catch-up/");
    await search.fill("osmosis");
    const school = main.getByRole("link", { name: /^Open lesson:.*osmosis/i }).first();
    await school.press("Enter");
    await page.locator("[data-catchup-check] .ks3-choices button[data-correct]").first().press("Enter");
    await page.locator("[data-catchup-check] .ks3-check-button").first().press("Enter");
    await page.locator(".ks3-feedback").first().waitFor();
    const schoolLesson = new URL(page.url());
    await page.goto(base + "/science-catch-up/");
    const schoolResume = main.getByRole("region", { name: "Continue learning" });
    assert.match(await schoolResume.textContent(), /Step \d/);
    await schoolResume.getByRole("link", { name: "Resume", exact: true }).press("Enter");
    await page.waitForURL(url => url.searchParams.get("topic") === schoolLesson.searchParams.get("topic"));
    await page.locator("[data-catchup-check]").first().waitFor();

    for (const [path, name, term] of [
      ["/alevel/", "A-level Biology revision home", "osmosis"],
      ["/gcse/", "GCSE revision home", "amylase"]
    ]) {
      await page.goto(base + path);
      await main.getByRole("heading", { name: "Find a topic", exact: true }).waitFor();
      await search.fill(term);
      assert((await results.getByRole("link").count()) > 0);
      const appHome = page.getByRole("link", { name, exact: true });
      await appHome.focus();
      assert.equal(await appHome.evaluate(link => getComputedStyle(link).outlineStyle), "solid");
      assert.equal(await page.getByRole("link", { name: "Narajos homepage" }).getAttribute("href"), "/");
    }
    assert.deepEqual(errors, []);
    console.log("Learning navigation passed across Human Biology, AQA Biology, GCSE and school Catch-up.");
  } finally {
    await page.close();
  }
}
