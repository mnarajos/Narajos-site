/* F172 genetic testing was one long page. This shares its existing teaching and questions out between
   three shorter lessons. Question ids are unchanged. Loads after the f172 flow files. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons;
  const base = L && L["f172/a3"];
  if (!base || !base.flow) return;
  const all = base.flow;
  const nameOf = item => item.type === "input" ? "input:" + item.key : item.type + ":" + item.id;
  const take = names => names.map(name => all.find(item => nameOf(item) === name)).filter(Boolean);
  const write = (id, prompt, points, explanation, hint, reteach) =>
    ({ type: "ask", id, heading: "Try it yourself", q: { prompt, points, explanation, hints: [hint], reteach } });
  const lesson = (goal, takeHome, flow) => Object.assign({}, base, { goal, takeHome, flow });
  L["f172/a3.types"] = lesson("Choose a type of genetic test, and describe testing before birth and in newborns.",
    ["A karyotype shows the number and structure of chromosomes.", "A screening test estimates a chance. A diagnostic test can confirm or rule out a condition.", "Newborn screening looks for selected conditions where early treatment prevents harm."],
    take(["input:kinds", "ask:choose-test", "input:timing", "ask:screen"]).concat(write("types-write",
      "Explain the difference between a screening test and a diagnostic test.",
      ["A screening test estimates the chance of a condition.", "A diagnostic test can confirm or rule out the condition."],
      "Screening gives a chance. A diagnostic test gives an answer about whether the condition is present.",
      "Which one only estimates a chance?",
      "Read the section on testing before birth and in newborns.")));
  L["f172/a3.counselling"] = lesson("Explain how genetic counselling, consent and confidentiality support a person having a test.",
    ["A counsellor gives information and support. The person decides what to do.", "Genetic results are confidential and are shared only with consent.", "Stored genetic data raise concerns about privacy and discrimination."],
    take(["input:consent", "set:consent", "input:privacy", "ask:sister-risk", "input:database", "ask:apply"]));
  base.goal = "Explain what one genetic test result shows and what it does not.";
  base.takeHome = ["Some genetic tests look for selected variants. Others survey larger regions.", "Finding a variant does not always show what effect it will have on health.", "Not detecting one variant does not rule out others that were not tested."];
  base.flow = take(["ask:pre", "input:tests", "set:tests", "input:worked", "set:recap"]).concat(write("result-write",
    "A test for variant A is negative. Explain why this does not rule out every variant.",
    ["The test looked only for variant A.", "Another variant outside the test could still be present."],
    "A test can only report on what it looks for.",
    "What did the test look for?",
    "Read the section on a test for one variant."));

  // Each short lesson's Revise set holds only the questions on what it teaches.
  const HOME = {"tests": "a3", "worked": "a3", "kinds": "a3.types", "timing": "a3.types", "consent": "a3.counselling", "privacy": "a3.counselling", "database": "a3.counselling"};
  const OLDER = {"ls-f172-a3-challenge": "a3.counselling"};
  const taught = new Set();
  (window.KeystoneHumanChallenges?.questions || []).forEach(q => {
    if (q.unit !== "f172") return;
    const from = /^f172\/a3#([\w-]+)$/.exec(q.source || "");
    const home = from ? HOME[from[1]] : OLDER[q.id];
    if (home) { q.catchup = home; taught.add(home); }
  });
  taught.forEach(id => { L["f172/" + id].practice = false; });
})();
