/* F175 assisted reproduction held two ideas on one page. This shares its existing teaching and questions
   between two shorter lessons. Question ids are unchanged. Loads after the f175 flow files. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons;
  const base = L && L["f175/a4"];
  if (!base || !base.flow) return;
  const all = base.flow;
  const nameOf = item => item.type === "input" ? "input:" + item.key : item.type + ":" + item.id;
  const take = names => names.map(name => all.find(item => nameOf(item) === name)).filter(Boolean);
  const write = (id, prompt, points, explanation, hint, reteach) =>
    ({ type: "ask", id, heading: "Try it yourself", q: { prompt, points, explanation, hints: [hint], reteach } });
  const lesson = (goal, takeHome, flow) => Object.assign({}, base, { goal, takeHome, flow });
  // The "compare" section becomes two: the methods, then how treatment is judged and regulated.
  const compare = all.find(item => nameOf(item) === "input:compare");
  if (!compare) return;
  const paragraphs = compare.paragraphs;
  compare.paragraphs = paragraphs.slice(0, 1);
  all.splice(all.indexOf(compare) + 1, 0,
    { type: "input", key: "rules", heading: "Success rates and regulation", paragraphs: paragraphs.slice(1) });
  L["f175/a4.compare"] = lesson("Compare IUI, IVF and ICSI, and describe how treatment is regulated.",
    ["In IUI, sperm are placed in the uterus. Fertilisation can then occur in an oviduct.", "In IVF and ICSI, fertilisation happens outside the body.", "The HFEA licenses clinics in the UK, and written consent is needed."],
    take(["input:compare", "ask:x-iui", "input:rules", "ask:x-denominator"]).concat(write("compare-write",
      "Describe one similarity and one difference between conventional IVF and IVF with ICSI.",
      ["Similarity: in both, fertilisation happens outside the body.", "Difference: in conventional IVF, sperm are mixed with oocytes. In ICSI, one sperm is injected into an oocyte."],
      "Both take place outside the body, but the sperm reaches the oocyte in a different way.",
      "Where does fertilisation happen? How does the sperm get in?",
      "Read the section that compares the three methods.")));
  base.reviseQuestions = [...(base.reviseQuestions || []), "f175-r-development-methods"];
  base.goal = "Describe IVF and ICSI, and explain what embryo transfer does.";
  base.takeHome = ["In IVF, fertilisation happens outside the body.", "ICSI is a form of IVF in which one sperm is injected into an oocyte.", "An embryo placed in the uterus must still implant, and it may not."];
  base.flow = take(["ask:pre", "input:methods", "set:methods", "input:transfer", "set:transfer", "ask:apply"]);

  // Each short lesson's Revise set holds only the questions on what it teaches.
  const HOME = {"methods": "a4", "transfer": "a4", "compare": "a4.compare"};
  const OLDER = {"ls-f175-a4-challenge": "a4.compare", "f175-ivf": "a4", "f175-treatment-types": "a4.compare"};
  const taught = new Set();
  (window.KeystoneHumanChallenges?.questions || []).forEach(q => {
    if (q.unit !== "f175") return;
    const from = /^f175\/a4#([\w-]+)$/.exec(q.source || "");
    const home = from ? HOME[from[1]] : OLDER[q.id];
    if (home) { q.catchup = home; taught.add(home); }
  });
  taught.forEach(id => { L["f175/" + id].practice = false; });
})();
