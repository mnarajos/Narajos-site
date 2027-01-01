/* F172 gene therapy was one long page. This shares its teaching and questions out between three
   shorter lessons. Question ids are unchanged. Loads after the f172 flow files. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons;
  const base = L && L["f172/a4"];
  if (!base || !base.flow) return;
  const all = base.flow;
  const nameOf = item => item.type === "input" ? "input:" + item.key : item.type + ":" + item.id;
  const take = names => names.map(name => all.find(item => nameOf(item) === name)).filter(Boolean);
  const write = (id, prompt, points, explanation, hint, reteach) =>
    ({ type: "ask", id, heading: "Try it yourself", q: { prompt, points, explanation, hints: [hint], reteach } });
  const lesson = (goal, takeHome, flow) => Object.assign({}, base, { goal, takeHome, flow });
  L["f172/a4.delivery"] = lesson("Compare ways of delivering a gene, and explain which changes can be inherited.",
    ["A vector carries a gene into cells. Changed viruses are often used.", "Ex vivo cells are treated outside the body. In vivo and in situ cells are treated inside it.", "A change to somatic cells is not inherited. A change to germline cells can be."],
    take(["input:vectors", "input:delivery", "ask:exvivo", "input:germline"]).concat(write("delivery-write",
      "Explain why viruses are often used as vectors, and why a virus must be changed first.",
      ["Viruses naturally enter cells and deliver genetic material.", "The virus is changed so that it does not cause disease."],
      "A virus can carry a gene into cells, but it must not make the patient ill.",
      "What do viruses do to cells naturally?",
      "Read the section on carrying a gene into cells.")));
  L["f172/a4.delivery"].reviseQuestions = [...(L["f172/a4.delivery"].reviseQuestions || []), "f172-r-future-consent"];
  L["f172/a4.engineering"] = lesson("Compare genetic engineering with gene therapy, and describe CRISPR.",
    ["Genetic engineering can move a gene into another organism to make a product.", "Gene therapy changes gene activity in the patient’s own cells.", "CRISPR cuts DNA at a chosen place, but it can also cut at the wrong place."],
    take(["input:engineering", "ask:engineer", "input:crispr", "ask:crispr-cut"]).concat(write("engineering-write",
      "Describe how CRISPR can change a gene, and give one risk.",
      ["A guide molecule finds the chosen sequence and an enzyme cuts the DNA there.", "The cell repairs the cut, and this can change the gene.", "Risk: the enzyme can cut at the wrong place (an off-target effect)."],
      "CRISPR cuts DNA at a chosen place. The repair can change the gene, but cuts in the wrong place are a risk.",
      "Say what finds the place, what cuts and what repairs.",
      "Read the section on CRISPR.")));
  base.goal = "Describe four ways gene therapy can correct a genetic defect.";
  base.takeHome = ["Gene therapy can replace a defective gene, turn it off, or turn on a healthy gene.", "It can also train the immune system to recognise diseased cells.", "Enough target cells must receive the gene and use it."];
  base.flow = take(["ask:pre", "input:methods", "set:methods", "input:ways", "ask:turn-off", "input:worked", "set:recap", "ask:apply"]);

  // Each short lesson's Revise set holds only the questions on what it teaches.
  const HOME = {"methods": "a4", "ways": "a4", "worked": "a4", "vectors": "a4.delivery", "delivery": "a4.delivery", "germline": "a4.delivery", "engineering": "a4.engineering", "crispr": "a4.engineering"};
  const OLDER = {"ls-f172-a4-challenge": "a4.delivery", "f172-therapy": "a4", "f172-engineering": "a4.engineering"};
  const taught = new Set();
  (window.KeystoneHumanChallenges?.questions || []).forEach(q => {
    if (q.unit !== "f172") return;
    const from = /^f172\/a4#([\w-]+)$/.exec(q.source || "");
    const home = from ? HOME[from[1]] : OLDER[q.id];
    if (home) { q.catchup = home; taught.add(home); }
  });
  taught.forEach(id => { L["f172/" + id].practice = false; });
})();
