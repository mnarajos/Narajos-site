import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () => { document.querySelector("#legacy-work").open = true; document.querySelector("#resh").parentElement.open = true; });
    const seed = sessionStorage.getItem("rp7-test-seed");
    if (seed) { localStorage.setItem("narajos.ocr-a.biology.chromatography.simulation-v2", seed); sessionStorage.removeItem("rp7-test-seed"); }
  });
  await page.goto(base + "/ocr-biology-a/module2/chromatography/practical/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  assert.match(await page.locator("#tasks").innerText(), /Separating the pigments/);
  await page.locator('[data-act="adv"]').click();
  await page.locator('input[name="l2o"][value="1"]').check();
  await page.locator('input[name="l2r"][value="1"]').check();
  await page.locator("#task-l2").getByRole("button",{name:"Hint",exact:true}).press("Enter");
  assert.match(await page.locator("#task-l2 .hint").innerText(),/solubility.*attraction/);
  await page.locator('[data-act="lock"]').click();
  await page.locator('input[name="cspeed"][value="fast"]').check({ force: true });

  // Animation runs in real time and can slow substantially while another browser job is active.
  async function startTo(front) {
    await page.locator("#cstart").click();
    await page.waitForFunction(n => parseFloat(document.querySelector("#cfront").textContent) >= n, front, { timeout: 45000 });
    await page.locator("#cremove").click();
    await page.waitForFunction(() => document.querySelector("#cstate").textContent === "Removed", null, { timeout: 20000 });
  }
  async function finish(markFront = true, markSpots = true) {
    if (await page.locator("#cmark").isEnabled()) await page.locator(markFront ? "#cmark" : "#cskipfront").click();
    await page.locator(markSpots ? "#cdraw" : "#cskipspots").click();
    await page.waitForFunction(() => document.querySelector("#cstate").textContent === "Finished");
  }
  const stored = () => page.evaluate(() => JSON.parse(localStorage.getItem("narajos.ocr-a.biology.chromatography.simulation-v2")));
  const seed = async value => { await page.evaluate(x => sessionStorage.setItem("rp7-test-seed", JSON.stringify(x)), value); await page.reload(); };
  await startTo(88);
  // This is a self-paced step: no four-second deadline.
  await page.waitForTimeout(4500);
  assert.equal(await page.locator("#cmark").isEnabled(), true);
  await finish();
  let data = await stored();
  const runA = data.cRuns.at(-1);
  assert(runA.front > 0 && runA.spots.some(x => x.visible));
  await page.evaluate(()=>{document.querySelector("#legacy-work").open=false;});
  await page.locator("#rf-answer").waitFor({state:"visible"});
  assert.match(await page.locator("#journey").innerText(),/Rf has no units/);
  await page.locator("#rf-answer").fill("0.5 mm"); await page.locator('[data-journey="check-rf"]').click();
  assert.match(await page.locator("#rf-feedback").innerText(),/Rf has no units/);
  await page.evaluate(()=>{document.querySelector("#legacy-work").open=true;});
  await page.locator("#tasks").waitFor({state:"visible"});
  assert.match(await page.locator("#tasks").innerText(), /Review the feedback/);
  assert.equal(data.state.res.l2, undefined);
  await page.locator('[data-act="revise-prediction"]').click();
  await page.locator('input[name="l2o"][value="0"]').check();
  await page.locator('input[name="l2r"][value="0"]').check();
  await page.locator('[data-act="correct-prediction"]').click();
  data = await stored();
  assert.equal(data.state.res.l2, "sup");

  data.state.adv = { l1: true, l2: true, l3: true, l4: true };
  data.state.sec = 0;
  data.panel = "chr";
  await seed(data);
  const expectedA = runA.spots.find(x => x.p === "cha").d;
  assert.match(await page.locator("#measure-run").innerText(), new RegExp(`run ${runA.id}\\b`));
  assert.match(await page.locator("#task-l5").innerText(), /The unit is given/);
  await page.locator("#in-l5").fill("3 cm"); await page.locator('[data-act="num"]').click();
  assert.match(await page.locator("#task-l5").innerText(), /answer is in mm/);
  await page.locator("#in-l5").fill(String(expectedA));
  await page.locator('[data-act="num"]').click();
  assert.match(await page.locator("#tasks").innerText(), new RegExp(`${expectedA} mm`));
  assert.equal((await stored()).state.res.l5, "sup");
  await startTo(72);
  await finish();
  data = await stored();
  assert.notEqual(data.cRuns.at(-1).id, runA.id);
  assert.match(await page.locator("#current-run").innerText(), new RegExp(`Run ${data.cRuns.at(-1).id}\\b`));
  assert.equal(data.state.evidence["standard-measurement"].id, runA.id);
  assert.match(await page.locator("#measure-run").innerText(), new RegExp(`run ${runA.id}\\b`));
  assert.match(await page.locator("#tasks").innerText(), new RegExp(`${expectedA} mm`));
  await page.reload();
  assert.equal(await page.locator("#in-l5").inputValue(), String(expectedA));
  assert.match(await page.locator("#tasks").innerText(), new RegExp(`${expectedA} mm`));
  assert.match(await page.locator("#measure-run").innerText(), new RegExp(`run ${runA.id}\\b`));
  await page.locator('[data-act="adv"]').click();
  const rfA = Math.round(expectedA / runA.front * 100) / 100;
  assert.match(await page.locator("#task-l6").innerText(), /Rf has no units/);
  await page.locator("#in-l6").fill("0.5 mm"); await page.locator('[data-act="num"]').click();
  assert.match(await page.locator("#task-l6").innerText(), /Rf has no units/);
  await page.locator("#in-l6").fill(String(rfA));
  await page.locator('[data-act="num"]').click();
  assert.match(await page.locator("#tasks").innerText(), /Correct/);
  assert.equal((await stored()).state.res.l6, "sup");
  await page.locator('[data-act="adv"]').click();
  assert.match(await page.locator("#results tbody tr").first().innerText(), /Rf 0\./);
  assert.doesNotMatch(await page.locator("#tasks").innerText(), /recorded as supported/);
  const bDist = runA.spots.find(x => x.p === "chb").d;
  await page.locator("#in-l7").fill(String(Math.round(bDist / runA.front * 100) / 100));
  await page.locator('[data-act="num"]').click();
  assert.equal((await stored()).state.res.l7, "sup");
  await page.locator('[data-act="adv"]').click();
  await page.locator('input[name="l8o"][value="0"]').check();
  await page.locator('input[name="l8r"][value="0"]').check();
  await page.locator("#task-l8").getByRole("button",{name:"Hint",exact:true}).press("Enter");
  assert.match(await page.locator("#task-l8 .hint").innerText(),/both distances.*ratio/);
  await page.locator('[data-act="lock"]').click();
  // Fix the short-run starting condition while paused, then exercise the real
  // removal and marking controls. At the fast speed, waiting for a displayed
  // threshold and then clicking can overshoot enough to separate these spots.
  await page.locator("#cstart").click();
  await page.waitForFunction(() => document.querySelector("#cstate").textContent === "Running");
  await page.locator("#cpause").click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem("narajos.ocr-a.biology.chromatography.simulation-v2")).cr.status === "paused");
  const shortState = await stored();
  const shortFront = 45;
  shortState.cr.t = 18 * (shortFront / 95) ** 2;
  await seed(shortState);
  assert.equal(await page.locator("#cstate").innerText(), "Paused");
  assert.equal(await page.locator("#cfront").innerText(), `${shortFront} mm`);
  await page.locator("#cremove").click();
  await page.waitForFunction(() => document.querySelector("#cstate").textContent === "Removed");
  await finish();
  const shortRun = (await stored()).cRuns.at(-1);
  assert.equal(shortRun.front, shortFront);
  assert.equal(shortRun.overlap, true, "Short run should record overlapping spots");
  assert(shortRun.spots.find(x => x.p === "xan").overlap);
  assert(shortRun.spots.find(x => x.p === "cha").overlap);
  assert.equal(shortRun.spots.find(x => x.p === "car").overlap, undefined);
  assert.match(await page.locator("#tasks").innerText(), /separated carotene spot.*Rf/i);
  assert.match(await page.locator("#results tbody tr").last().innerText(), /Overlapping spots cannot be measured separately/i);
  assert.equal((await stored()).state.res.l8, "sup");

  // Invalid records stay invalid in the apparatus, measured view and miniature.
  await page.locator('[data-sec="1"]').click();
  await startTo(80);
  await finish(false, true);
  assert.match(await page.locator("#cfront").innerText(), /not recorded/i);
  assert.match(await page.locator("#cnote").innerText(), /not marked/i);
  assert.match(await page.locator("#results tbody tr").last().innerText(), /not marked/i);
  assert.match(await page.locator("#measure-run").innerText(), /front unavailable/i);
  await startTo(80);
  await finish(true, false);
  assert.match(await page.locator("#cnote").innerText(), /No spots/);
  assert.equal(await page.locator("#cspots ellipse").count(), 0);
  assert.equal(await page.locator("#results .mstrip").last().locator("ellipse").count(), 0);
  assert.equal(await page.locator("#msvg ellipse").count(), 0);
  assert.match(await page.locator("#results tbody tr").last().innerText(), /no spots recorded/i);
  await page.locator("#cstart").click();
  await page.waitForFunction(() => document.querySelector("#cfront").textContent === "Unavailable", null, { timeout: 45000 });
  await page.locator("#cremove").click();
  await page.waitForFunction(() => document.querySelector("#cstate").textContent === "Removed");
  assert.equal(await page.locator("#cmark").isEnabled(), false);
  await finish(true, true);
  assert.match(await page.locator("#cnote").innerText(), /ran off the top/i);
  assert.match(await page.locator("#results tbody tr").last().innerText(), /not marked/i);
  data = await stored();
  data.state.sec = 0; data.state.adv = { l1: true, l2: true, l3: true, l4: true }; data.state.res = {};
  data.state.evidence = {}; data.cRuns = data.cRuns.slice(-3); data.panel = "chr";
  await seed(data);
  assert.equal(await page.locator("#in-l5").count(), 0);
  assert.match(await page.locator("#tasks").innerText(), /need a standard chromatogram/i);

  // Reload a running experiment and resume its original time and ID.
  await page.locator("#cstart").click();
  await page.waitForFunction(() => document.querySelector("#cstate").textContent === "Running");
  await page.waitForTimeout(700);
  await page.locator("#cpause").click();
  const before = await stored();
  await page.reload();
  assert.equal(await page.locator("#cstate").innerText(), "Paused");
  const restored = await stored();
  assert.equal(restored.cr.id, before.cr.id);
  assert.equal(restored.cr.t, before.cr.t);
  await page.locator("#cstart").click();
  await page.waitForFunction(t => JSON.parse(localStorage.getItem("narajos.ocr-a.biology.chromatography.simulation-v2")).cr.t > t, before.cr.t, { timeout: 10000 });
  const liveRun = await stored();
  await page.reload();
  assert.equal(await page.locator("#cstate").innerText(), "Paused");
  const interrupted = await stored();
  assert.equal(interrupted.cr.id, liveRun.cr.id);
  assert(interrupted.cr.t >= liveRun.cr.t);
  await page.locator("#cstart").click();
  await page.waitForFunction(t => JSON.parse(localStorage.getItem("narajos.ocr-a.biology.chromatography.simulation-v2")).cr.t > t, interrupted.cr.t, { timeout: 10000 });

  // Losing evidence clears its answer and completion together, with a visible notice.
  data = await stored(); data.state.sec = 0; data.state.adv = { l1: true, l2: true, l3: true, l4: true, l5: true };
  data.state.res = { l5: "sup" }; data.state.txt = { "l5:0": "59" }; data.state.evidence = {}; data.cRuns = [runA]; data.panel = "chr";
  await seed(data);
  assert.match(await page.locator("#restore-notice").innerText(), /evidence was unavailable/);
  assert.equal(await page.locator("#in-l5").inputValue(), "");
  assert.equal((await stored()).state.res.l5, undefined);

  // Drafts survive reload and remain editable until the self-check is saved.
  data = await stored(); data.state.sec = 0;
  data.state.adv = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`l${i + 1}`, true]));
  data.state.res = {}; data.state.self = {}; data.state.txt = {}; data.state.evidence = { "standard-measurement": runA }; data.panel = "chr";
  await seed(data);
  await page.locator("#wr-l11").fill("Pigments differ in solubility and attraction to paper.");
  await page.reload();
  assert.match(await page.locator("#wr-l11").inputValue(), /solubility/);
  await page.locator('[data-act="write"]').click();
  assert.match(await page.locator("#tasks").innerText(), /does not establish correctness/);
  await page.locator('[data-self="l11"]').first().check();
  await page.locator("#wr-l11").fill("Pigments differ in solubility and attraction, so they spend different times moving with solvent.");
  assert.equal(await page.locator('[data-self="l11"]').first().isChecked(), false);
  await page.locator('[data-act="selfdone"]').click();

  data = await stored(); data.state.sec = 3; data.state.adv = {}; data.state.res = {}; data.state.vr = {}; data.panel = "task";
  await seed(data);
  assert.match(await page.locator("#tasks").innerText(), /Calculate Rf on a thin-layer plate|Calculate the Rf of spot 2/);
  assert.doesNotMatch(await page.locator("#tasks").innerText(), /then check it against the table|identify the pigment/i);
  await page.locator("#in-a1").fill("0.55"); await page.locator('[data-act="num"]').click();
  assert.match(await page.locator("#tasks").innerText(), /supports chlorophyll a as a possible identification/);
  // Fresh versions must receive their own hint without the earlier catch-up giving away the answer.
  for (const c of [{id:"l4",sec:0,adv:{l1:true,l2:true,l3:true},first:/solvent after the paper/,fresh:/visibility of a spot/,avoid:/pigments break down in light/i},{id:"k3",sec:2,adv:{k1:true,k2:true},first:/pigment positions.*intensities/,fresh:/chromatogram measure/,avoid:/absorption needs separate evidence/i}]) {
    data=await stored();data.state={sec:c.sec,res:{},adv:c.adv,pick:{},vr:{},wr:{},lock:{},hint:{},txt:{},self:{},seen:{},evidence:{},review:{},attempts:{},rt:{}};await seed(data);
    const task=page.locator("#task-"+c.id);await task.locator('input[value="1"]').check();await task.getByRole("button",{name:"Hint",exact:true}).press("Enter");assert.match(await task.locator(".hint").innerText(),c.first);
    await task.locator('[data-act="check"]').click();assert.doesNotMatch(await task.locator(".fb.bad").innerText(),c.avoid);await task.getByRole("button",{name:"Try a fresh question"}).click();assert.match(await task.locator(".hint").innerText(),c.fresh);
  }
  for (const c of [{id:"e5",sec:1,adv:{e1:true,e2:true,e3:true,e4:true},wrong:6,right:[0,1,2,3,4,5]},{id:"a3",sec:3,adv:{a1:true,a2:true},wrong:4,right:[0,1,2,3]}]) {
    data = await stored(); data.state = {sec:c.sec,res:{},adv:c.adv,pick:{},vr:{},wr:{},lock:{},hint:{},txt:{},self:{},seen:{},evidence:{},review:{},attempts:{},rt:{}}; await seed(data);
    const task=page.locator("#task-"+c.id);await task.locator(`input[data-multi="${c.id}"][value="0"]`).check();await task.locator(`input[data-multi="${c.id}"][value="${c.wrong}"]`).check();
    await task.getByRole("button",{name:"Hint",exact:true}).press("Enter");assert(await task.locator(`input[data-multi="${c.id}"][value="0"]`).isChecked());await task.locator('[data-act="multi"]').click();
    assert.match(await task.locator(".fb.bad").innerText(),/Some correct choices are still missing/);assert.match(await task.locator(".fb.bad").innerText(),/Not this one/);assert.doesNotMatch(await page.locator("#announce").innerText(),/Missing:/);
    await task.locator(`input[data-multi="${c.id}"][value="${c.wrong}"]`).uncheck();for(const i of c.right)await task.locator(`input[data-multi="${c.id}"][value="${i}"]`).check();await task.locator('[data-act="multi"]').click();assert.match(await task.innerText(),/Correct/);
  }
  data = await stored(); data.state.sec = 3; data.state.adv = { a1: true, a2: true, a3: true }; data.state.res = {}; data.state.vr = {};
  await seed(data);
  assert.doesNotMatch(await page.locator("#tasks").innerText(), /identify the pigment/i);
  await page.locator("#in-a4").fill("0.45"); await page.locator('[data-act="num"]').click();
  assert.match(await page.locator("#tasks").innerText(), /supports chlorophyll b as a possible identification/);
  // Fresh numerical variants use the same diagram but their own distances and explanations.
  data = await stored(); data.state.adv = {}; data.state.res = {}; data.state.vr = {}; data.state.wr = {};
  await seed(data); await page.locator("#in-a1").fill("0.1"); await page.locator('[data-act="num"]').click();
  await page.locator('[data-act="freshq"]').click();
  assert.match(await page.locator("#tasks").innerText(), /spot 4/);
  assert.match(await page.locator("#p-task svg").getAttribute("aria-label"), /22 mm/);
  await page.locator("#in-a1").fill("0.28"); await page.locator('[data-act="num"]').click();
  assert.match(await page.locator("#tasks .fb.good").innerText(), /22\s*(?:÷\s*)?80\s*=\s*0\.28/);
  data = await stored(); data.state.adv = { a1: true, a2: true, a3: true }; data.state.res = {}; data.state.vr = {}; data.state.wr = {};
  await seed(data); await page.locator("#in-a4").fill("0.1"); await page.locator('[data-act="num"]').click();
  await page.locator('[data-act="freshq"]').click();
  assert.match(await page.locator("#tasks").innerText(), /spot Q/);
  assert.match(await page.locator("#p-task svg").getAttribute("aria-label"), /55/);
  await page.locator("#in-a4").fill("0.65"); await page.locator('[data-act="num"]').click();
  assert.match(await page.locator("#tasks .fb.good").innerText(), /55\s*(?:÷\s*)?84\s*=\s*0\.65/);
  data = await stored(); data.state.adv = { a1: true, a2: true }; data.state.res = {}; data.state.vr = {}; data.state.wr = {};
  await seed(data); assert.match(await page.locator("#p-task svg").getAttribute("aria-label"), /solvent above/);
  assert.equal(await page.locator(".otext").getByText("The solvent is above the starting line", { exact: true }).count(), 1);
  data = await stored(); data.state.sec = 3; data.state.adv = { a1: true, a2: true, a3: true, a4: true }; data.state.res = {}; data.state.vr = {}; data.state.wr = {}; data.state.pick = {};
  await seed(data); await page.locator('input[name="a5:0"][value="0"]').check(); await page.locator('[data-act="check"]').click();
  assert.match(await page.locator("#tasks .fb.good").innerText(), /Poor solubility.*strong retention/i);
  data = await stored(); data.state.sec = 2; data.state.adv = {}; data.state.res = {}; data.state.vr = {}; data.state.wr = {}; data.state.pick = {};
  await seed(data); await page.locator('input[name="k1:0"][value="1"]').check(); await page.locator('[data-act="check"]').click();
  await page.locator('[data-act="freshq"]').click(); await page.locator('input[name="k1:1"][value="3"]').check(); await page.locator('[data-act="check"]').click();
  assert.match(await page.locator("#tasks .fb.bad").innerText(), /twice the spot distance.*not a new observation.*times do not simply double/i);
  data = await stored(); data.state.sec = 1; data.state.adv = { e1: true, e2: true, e3: true }; data.state.res = {}; data.state.vr = {}; data.state.wr = {}; data.state.pick = {};
  await seed(data); await page.locator('input[name="e4:0"][value="1"]').check(); await page.locator('[data-act="check"]').click();
  await page.locator('[data-act="freshq"]').click(); await page.locator('input[name="e4:1"][value="0"]').check(); await page.locator('[data-act="check"]').click();
  assert.match(await page.locator("#tasks .fb.good").innerText(), /spreading can also make spots paler/i);

  // l3 always uses its reference mixture and pigment pair, without losing exploration settings.
  data = await stored(); data.state.sec = 1; data.state.adv = { l1: true, l2: true };
  data.state.res = {}; data.state.vr = {}; data.state.wr = {}; data.state.pick = {}; data.state.seen = {}; data.state.lock = {}; data.panel = "chr";
  await seed(data); await page.locator("#cnew").click();
  await page.locator('input[name="solv"][value="water"]').check({ force: true });
  await page.locator('[data-p="close"]').click();
  await page.locator("#lane0").selectOption("xan"); await page.locator("#lane1").selectOption("cha");
  assert.match(await page.locator("#z-context").innerText(), /exploration.*water/i);
  await page.locator('[data-sec="0"]').click();
  async function checkL3Reference() {
    assert.match(await page.locator("#tasks").innerText(), /chlorophyll b.*carotene/i);
    assert.equal(await page.locator("#lane0").inputValue(), "car");
    assert.equal(await page.locator("#lane1").inputValue(), "chb");
    assert.equal(await page.locator("#lane0").isDisabled(), true);
    assert.equal(await page.locator("#lane1").isDisabled(), true);
    assert.match(await page.locator("#z-context").innerText(), /reference example.*1 propanone : 9 petroleum ether/i);
    await page.waitForFunction(() => document.querySelector("#ztally").textContent.includes("0.95") && document.querySelector("#ztally").textContent.includes("0.45"));
    assert.match(await page.locator("#zsvg").getAttribute("aria-label"), /carotene.*0\.95.*chlorophyll b.*0\.45/i);
    assert.doesNotMatch(await page.locator("#ztally").innerText(), /stays put|water/i);
  }
  await checkL3Reference();
  const particlesBefore = await page.locator("#zsvg circle").evaluateAll(nodes => nodes.map(n => n.getAttribute("cy")));
  await page.waitForTimeout(600);
  const particlesAfter = await page.locator("#zsvg circle").evaluateAll(nodes => nodes.map(n => n.getAttribute("cy")));
  assert.notDeepEqual(particlesAfter, particlesBefore, "Reference particles should animate");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.waitForFunction(() => (document.querySelector("#ztally").textContent.match(/moved \d+% as far/g) || []).length === 2, null, { timeout: 60000 });
  const modelDistances = [...(await page.locator("#ztally").innerText()).matchAll(/moved (\d+)% as far/g)].map(match => +match[1]);
  assert(modelDistances[0] > modelDistances[1], "The reference model should show carotene moving further than chlorophyll b");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload(); await checkL3Reference();
  await page.locator('[data-sec="1"]').click(); await page.locator('[data-p="close"]').click();
  assert.equal(await page.locator("#lane0").inputValue(), "xan");
  assert.equal(await page.locator("#lane1").inputValue(), "cha");
  assert.equal(await page.locator("#lane0").isEnabled(), true);
  assert.match(await page.locator("#z-context").innerText(), /exploration.*water/i);
  await page.locator('[data-sec="0"]').click(); await checkL3Reference();

  // Completing Apply alone does not claim completion of earlier sections.
  data = await stored(); data.state.sec = 3; data.state.adv = { a1: true, a2: true, a3: true, a4: true, a5: true, a6: true, a7: true };
  data.state.res = {}; data.state.vr = {}; data.state.wr = {}; data.state.pick = {};
  await seed(data);
  assert.equal(await page.locator('[data-sec="3"]').getAttribute("aria-current"), "step");
  assert.equal(await page.locator('[data-sec="3"] .tick').count(), 1);
  assert.equal(await page.locator('[data-sec="0"] .tick').count(), 0);
  assert.match(await page.locator("#tasks").innerText(), /Apply: Unfamiliar chromatograms complete/);
  assert.doesNotMatch(await page.locator("#tasks").innerText(), /All sections complete/);

  for (const width of [1200, 320]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(base + "/ocr-biology-a/module2/chromatography/practical/");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `overflow at ${width}`);
  }
  // Option length should not identify the correct answer in any MCQ variant.
  const html = await readFile("public/ocr-biology-a/module2/chromatography/practical/index.html", "utf8");
  const section = html.slice(html.indexOf("const O=(t,fb)"), html.indexOf("// Completed calculations cannot retain"));
  const tasks = new Function('const CSTD={leaf:"sun",solv:"aqa",origin:"pencil",level:"below",spot:"small",lid:true,touch:false};const ALL=()=>SECTIONS.flatMap(s=>s.tasks);' + section + ';return ALL();')();
  for (const id of ["a1", "a4"]) assert.doesNotMatch(tasks.find(t => t.id === id).skill, /identify/i);
  for (const task of tasks.filter(t => t.type === "mcq")) for (const variant of task.v) {
    const lengths = variant.opts.map(o => o.t.length), correct = variant.opts.findIndex(o => o.ok);
    assert(!(lengths[correct] === Math.max(...lengths) && lengths.filter(n => n === lengths[correct]).length === 1), `${task.id}: correct option is uniquely longest`);
  }
  assert.deepEqual(errors, []);
  console.log("OCR chromatography experiment, evidence, prediction, invalid runs, resume, writing and responsive checks passed.");
} finally {
  await browser?.close();
  server.close();
}
