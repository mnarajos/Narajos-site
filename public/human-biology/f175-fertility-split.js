/* F175 causes of reduced fertility held two ideas on one page. This shares its existing teaching and
   questions between two shorter lessons. Question ids are unchanged. Loads after the f175 flow files. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons;
  const base = L && L["f175/a3"];
  if (!base || !base.flow) return;
  const all = base.flow;
  const nameOf = item => item.type === "input" ? "input:" + item.key : item.type + ":" + item.id;
  const take = names => names.map(name => all.find(item => nameOf(item) === name)).filter(Boolean);
  const write = (id, prompt, points, explanation, hint, reteach) =>
    ({ type: "ask", id, heading: "Try it yourself", q: { prompt, points, explanation, hints: [hint], reteach } });
  const lesson = (goal, takeHome, flow) => Object.assign({}, base, { goal, takeHome, flow });
  // The one long "causes" section becomes two: the causes, then the history and tests.
  const causes = all.find(item => nameOf(item) === "input:causes");
  if (!causes) return;
  const paragraphs = causes.paragraphs;
  causes.paragraphs = paragraphs.slice(0, 1).concat(
    "An autoimmune condition can affect fertility if the immune system damages ovarian tissue. Follicles may then fail to mature, so ovulation can become irregular or stop. Having an autoimmune condition alone does not show that the ovaries are affected."
  );
  causes.heading = "Causes of infertility";
  const tests = { type: "input", key: "investigations", heading: "History and tests", paragraphs: paragraphs.slice(1) };
  all.splice(all.indexOf(causes) + 1, 0, tests);
  L["f175/a3.investigations"] = lesson("Describe common causes of infertility and how a clinic investigates them.",
    ["Causes include low sperm count, anovulation, blocked oviducts, endometriosis and fibroids.", "A history comes first. Tests then look at each step.", "Low progesterone can suggest that ovulation has not happened, but timing matters."],
    take(["input:causes", "input:investigations", "input:semen-report", "input:male-hormones", "ask:x-progesterone-test", "ask:progesterone-timing"]).concat(write("investigations-write",
      "Explain why a fertility clinic may use more than one kind of test.",
      ["Infertility can be caused by a problem at different steps.", "Each test gives information about only some of these steps."],
      "Different tests look at different steps, so one test rarely explains everything.",
      "Think of the different steps that can be affected.",
      "Read the section on history and tests.")));
  base.goal = "Link a problem with fertility to the step it affects.";
  base.takeHome = ["Fertility can be affected at different steps: making gametes, ovulation, gamete transport, fertilisation or implantation.", "In anovulation no oocyte is released.", "Blocked oviducts can stop the sperm and oocyte from meeting."];
  base.flow = take(["ask:pre", "input:steps", "set:steps", "input:blocked", "set:blocked", "ask:apply"]);

  // Each short lesson's Revise set holds only the questions on what it teaches.
  const HOME = {"steps": "a3", "blocked": "a3", "causes": "a3.investigations", "semen-report": "a3.investigations", "male-hormones": "a3.investigations", "progesterone-timing": "a3.investigations"};
  const OLDER = {"ls-f175-a3-challenge": "a3.investigations"};
  const taught = new Set();
  (window.KeystoneHumanChallenges?.questions || []).forEach(q => {
    if (q.unit !== "f175") return;
    const from = /^f175\/a3#([\w-]+)$/.exec(q.source || "");
    const home = from ? HOME[from[1]] : OLDER[q.id];
    if (home) { q.catchup = home; taught.add(home); }
  });
  taught.forEach(id => { L["f175/" + id].practice = false; });
})();
