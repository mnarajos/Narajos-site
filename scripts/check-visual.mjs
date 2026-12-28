import {checkTeachingArticle} from "./check-teaching-article.mjs";
import {checkLearningNavigation} from "./check-learning-navigation.mjs";
import {checkHumanAssessment} from "./check-human-assessment.mjs";
import {checkHumanReliability} from "./check-human-reliability.mjs";
import {checkHumanCatchup} from "./check-human-catchup.mjs";
import {checkHumanMembranePilot} from "./check-human-membrane-pilot.mjs";
import {checkHumanSequencePilot, checkHumanSequenceSavedAnswers, checkHumanSequence113, checkHumanSequenceLayout, checkHumanSequenceFeedbackFigures, checkHumanSequenceQuality, checkHumanSequenceWalkthrough, checkHumanSequenceBatchTwo} from "./check-human-sequence-pilot.mjs";
import {checkALevelExam} from "./check-alevel-exam.mjs";
import {checkGCSECatchup} from "./check-gcse-catchup.mjs";
import {checkGCSEPhotosynthesisPilot} from "./check-gcse-photosynthesis-pilot.mjs";
import {checkCompactCatchupFigures} from "./check-catchup-compact-figures.mjs";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import axe from "axe-core";
import { servePublic } from "./browser-test-site.mjs";

const browser = await chromium.launch();
const { server, base } = await servePublic();
const pages = [
  "/", "/about/", "/teaching-for-lasting-learning/", "/science-catch-up/?year=9", "/science-catch-up/lesson/?topic=osmosis",
  "/ks3/", "/gcse/", "/alevel/#catchup-a1-enzfactors", "/human-biology/",
  "/human-biology/#challenge/f171", "/human-biology/#challenge/f175",
  "/human-biology/#catchup/f171/4.2.1",
  "/teacher/", "/teaching/focused-writing/ks3/", "/teaching/focused-writing/order/",
  "/teaching/simulations/enzyme-kinetics/?activity=gcse"
];

try {
  await checkGCSEPhotosynthesisPilot(browser,base);
  await checkHumanMembranePilot(browser,base);
  await checkHumanSequencePilot(browser,base);
  await checkHumanSequenceSavedAnswers(browser,base);
  await checkHumanSequence113(browser,base);
  await checkHumanSequenceLayout(browser,base);
  await checkHumanSequenceFeedbackFigures(browser,base);
  await checkHumanSequenceQuality(browser,base);
  await checkHumanSequenceWalkthrough(browser,base);
  await checkHumanSequenceBatchTwo(browser,base);
  await checkTeachingArticle(browser,base,{audit:axe.source});
  await checkCompactCatchupFigures(browser,base);
  await checkLearningNavigation(browser,base);
  await checkALevelExam(browser,base);
  await checkGCSECatchup(browser,base);
  await checkHumanCatchup(browser,base);
  await checkHumanAssessment(browser,base);
  await checkHumanReliability(browser,base,{touch:true,audit:axe.source});
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "light" });
  const measurements = [];
  for (const path of pages) {
    await page.goto(base + path);
    await page.evaluate(() => document.fonts.ready);
    await page.addScriptTag({ content: axe.source });
    const check = await page.evaluate(async () => {
      const result = await window.axe.run({
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] }
      });
      return result.violations.map(rule => ({
        id: rule.id, impact: rule.impact, nodes: rule.nodes.map(node => node.target)
      }));
    });
    measurements.push({ path, violations: check });
  }
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto(base + "/teacher/");
  await page.addScriptTag({ content: axe.source });
  const dark = await page.evaluate(async () => {
    const result = await window.axe.run({ runOnly: ["color-contrast"] });
    return result.violations.map(rule => ({ id: rule.id, impact: rule.impact, nodes: rule.nodes.map(node => node.target) }));
  });
  measurements.push({ path: "/teacher/ (dark)", violations: dark });
  console.log("Accessibility findings " + JSON.stringify(measurements));
  const serious = measurements.flatMap(page => page.violations.filter(rule => rule.impact === "serious" || rule.impact === "critical"));
  assert.deepEqual(serious, [], "Repair serious findings in the sampled pages");
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });

  for (const [width, height] of [[320, 700], [375, 620], [390, 844], [640, 512], [768, 1024], [1280, 800]]) {
    await page.setViewportSize({ width, height });
    for (const path of ["/", "/about/", "/science-catch-up/lesson/?topic=osmosis", "/teacher/", "/teaching/focused-writing/ks3/"]) {
      await page.goto(base + path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(overflow <= 3, path + " overflows at " + width + "px by " + overflow + "px");
    }
  }

  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto(base + "/");
  const support = page.getByRole("region", { name: "Support the development of these resources" });
  assert.equal(await support.getByRole("link", { name: "Support on Ko-fi" }).getAttribute("href"), "/support/");
  assert.match(await support.locator("p").textContent(), /Contributions are neither requested nor accepted from students\.$/);
  for (const [name, route] of [["KS3 Science", "/ks3/"], ["Combined Science", "/gcse/?course=combined"], ["Triple Science", "/gcse/?course=triple"], ["AQA A-level Biology", "/alevel/"], ["OCR Biology A, in development", "/ocr-biology-a/"], ["Cambridge OCR AAQ Human Biology", "/human-biology/"]]) {
    const card = page.locator(".home-courses").getByRole("link", { name, exact: true });
    assert.equal(await card.getAttribute("href"), route);
    assert(await card.isVisible(), name + " course entrance is not visible");
  }
  assert.equal(await page.getByRole("heading", { name: "Models and simulations", exact: true }).count(), 1);
  assert.equal(await page.getByRole("heading", { name: "Teaching tools", exact: true }).count(), 1);
  assert.deepEqual(await page.locator(".home-option--sim .home-links a").evaluateAll(links => links.map(a => a.pathname)), ["/teaching/simulations/", "/teaching/enzyme-investigations/"]);
  assert.deepEqual(await page.locator(".home-option--questions .home-links a").evaluateAll(links => links.map(a => a.pathname)), ["/teacher/", "/teaching/focused-writing/"]);
  assert.equal(await page.getByRole("link", { name: /Put digestive enzymes to the test/ }).count(), 1);
  // The tool sections have no description line; their links are the text a visitor reads.
  assert(await page.locator(".home-option--sim .home-links a").first().evaluate(a => parseFloat(getComputedStyle(a).fontSize) >= 16));
  await page.goto(base + "/ks3/");
  const year7 = page.locator("#year-7 summary");
  assert(await year7.isVisible());
  await year7.focus();
  await page.keyboard.press("Enter");
  assert(await page.locator('#year-7 [data-ks3-year="7"] a').first().isVisible());

  await page.goto(base + "/teaching/focused-writing/order/");
  const paragraphOrder = page.locator('[data-writing-order="sandstone"]');
  await paragraphOrder.getByRole("button",{name:/^Sand grains settled/}).click();
  await paragraphOrder.locator("[data-order-position]").first().getByRole("button").click();
  assert(await paragraphOrder.getByRole("button",{name:/Topic sentence.*Selected/}).isVisible());
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
  await page.addScriptTag({ content: axe.source });
  const pickerIssues = await page.evaluate(async () => {
    const result = await window.axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } });
    return result.violations.map(rule => rule.id);
  });
  assert.deepEqual(pickerIssues, [], "Accessibility findings while a sentence is selected");

  async function scanState(name) {
    await page.addScriptTag({content:axe.source});
    const violations=await page.evaluate(async () => (await window.axe.run({
      runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa","wcag22aa"]}
    })).violations.map(rule=>({id:rule.id,nodes:rule.nodes.map(node=>node.target)})));
    assert.deepEqual(violations,[],name);
  }
  await page.goto(base+"/ks3/lesson/?topic=separating-techniques");
  await page.getByText("More practice (optional)",{exact:true}).tap();
  const diagram=page.locator('diagram-practice[topic="filtration"] .dp-question').first();
  await diagram.locator(":scope > summary").tap();
  assert.equal(await diagram.getByRole("button",{name:"Enlarge diagram"}).count(),0,"Diagrams fit the page and are not enlarged in a dialog");
  await scanState("Open diagram question");
  await page.goto(base+"/teaching/focused-writing/gcse/");
  await page.getByRole("button",{name:"Write my response"}).tap();
  await page.locator("#gcse-paragraph").fill("Water entered by osmosis.");
  await page.getByRole("button",{name:"Check my paragraph"}).tap();
  await scanState("Paragraph feedback");
  await page.evaluate(()=>localStorage.setItem("narajos.catchup.v1.10.amylase-endpoint",JSON.stringify({step:2,done:true})));
  await page.goto(base+"/science-catch-up/lesson/?topic=amylase-endpoint&year=10");
  await page.getByRole("spinbutton").fill("25");
  await page.locator(".school-transfer").getByRole("button",{name:"Check",exact:true}).tap();
  await scanState("Independent calculation after feedback");

  await page.goto(base + "/teaching/");
  assert.equal(await page.locator('main a[href="/support/"]').count(), 1);
  await page.goto(base + "/teaching/focused-writing/ks3/");
  await page.addStyleTag({ content: "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}" });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3), "Writing text spacing caused page overflow");
  const answer = page.locator('[data-writing-exercise="dye"] textarea').first();
  await page.setViewportSize({ width: 375, height: 390 });
  await answer.fill("Faster particle movement.");
  const field = await answer.boundingBox();
  assert(field && field.y + field.height > 0 && field.y < 390, "Writing input leaves the short viewport");

  for (const [width, height] of [[320, 700], [375, 560], [390, 844], [667, 375], [844, 390], [768, 1024]]) {
    await page.setViewportSize({ width, height });
    await page.goto(base + "/teaching/simulations/enzyme-kinetics/?activity=gcse");
    const controls = page.getByRole("group", { name: "Simulation controls" });
    const start = controls.getByRole("button", { name: "Start", exact: true });
    await start.tap();
    await controls.getByRole("button", { name: "Pause", exact: true }).tap();
    const graph = page.locator("#graph-readout > summary");
    await graph.tap();
    const visible = await controls.boundingBox();
    assert(visible && visible.y >= -1 && visible.y + visible.height <= height + 1, "Simulation controls move out of view");
    assert((await graph.boundingBox()).height >= 43, "Graph disclosure has a small touch target");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 3), "Simulation page overflow at " + width);
  }
  console.log("Responsive, short-viewport, touch, and adjusted text-spacing checks passed.");
} finally {
  await browser.close();
  await new Promise(done => server.close(done));
}
