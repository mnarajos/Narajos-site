/* F175 Conception and pregnancy was one very long page. This shares its existing teaching and questions
   out between three shorter lessons. Contraception has its own lesson (f175/1.4), so it is no longer
   repeated here. Question ids are unchanged. Loads after the f175 flow files. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons;
  const base = L && L["f175/a1"];
  if (!base || !base.flow) return;
  const all = base.flow;
  const nameOf = item => item.type === "input" ? "input:" + item.key : item.type + ":" + item.id;
  const take = names => names.map(name => all.find(item => nameOf(item) === name)).filter(Boolean);
  const write = (id, prompt, points, explanation, hint, reteach) =>
    ({ type: "ask", id, heading: "Try it yourself", q: { prompt, points, explanation, hints: [hint], reteach } });
  const lesson = (goal, takeHome, flow) => Object.assign({}, base, { goal, takeHome, flow });

  L["f175/a1.cycle"] = lesson("Explain how FSH, LH and progesterone control the cycle, and when fertilisation is possible.",
    ["FSH helps a follicle to grow. A surge of LH triggers ovulation.",
      "Progesterone from the corpus luteum maintains the lining of the uterus.",
      "Sperm can survive for several days, so the fertile window starts before ovulation."],
    take(["input:hormones", "set:hormones", "input:cycle", "ask:x-progesterone", "ask:fertile-window"]).concat(write("cycle-write",
      "Explain why there can be no fertilisation in a cycle without an LH surge.",
      ["The LH surge triggers ovulation.", "Without ovulation there is no released oocyte for a sperm to fertilise."],
      "No LH surge means no ovulation, so there is no released oocyte.",
      "What does LH trigger?", "Read the section on FSH, LH and release.")));
  L["f175/a1.fertilisation"] = lesson("Describe fertilisation and the early stages of development.",
    ["The cortical reaction helps to stop more sperm entering the oocyte.",
      "Each gamete gives 23 chromosomes, so the zygote has 46.",
      "The zygote divides as it moves along the oviduct. It becomes a blastocyst, which can implant in the lining of the uterus (the endometrium)."],
    take(["input:fusion", "ask:x-cortical", "ask:apply"]));
  base.goal = "Trace the routes of the sperm and oocyte, and explain where they can meet.";
  base.takeHome = ["Sperm travel from the epididymis along the vas deferens and leave through the urethra in semen. The oocyte moves from the ovary into an oviduct.",
    "Cilia and muscular contractions move the oocyte along the oviduct.",
    "Fertilisation usually takes place in an oviduct. The gametes must be in the same one."];
  base.flow = take(["ask:pre", "input:routes", "set:routes", "input:meeting", "set:meeting"]).concat(write("routes-write",
    "Describe the route of the oocyte from the ovary to the place where it usually meets a sperm.",
    ["The oocyte is released from the ovary and helped into the oviduct by fimbriae.", "Cilia and muscular contractions move it along the oviduct, to the ampulla."],
    "The oocyte is received by the fimbriae and moved along the oviduct to the ampulla.",
    "Start at the ovary and name each part it reaches.", "Read the section on the two routes."));

  // Each short lesson's Revise set holds only the questions on what it teaches.
  const HOME = { routes: "a1", meeting: "a1", hormones: "a1.cycle", cycle: "a1.cycle", fusion: "a1.fertilisation" };
  const OLDER = { "f175-w1": "a1", "f175-transport": "a1", "f175-diagram-oviduct": "a1", "f175-ovulation": "a1.cycle",
    "f175-hormones": "a1.cycle", "f175-early": "a1.fertilisation", "ls-f175-a1-challenge": "a1.fertilisation" };
  const taught = new Set();
  (window.KeystoneHumanChallenges?.questions || []).forEach(q => {
    if (q.unit !== "f175") return;
    const from = /^f175\/a1#([\w-]+)$/.exec(q.source || "");
    const home = from ? HOME[from[1]] : OLDER[q.id];
    if (home) { q.catchup = home; taught.add(home); }
  });
  taught.forEach(id => { L["f175/" + id].practice = false; });
})();
