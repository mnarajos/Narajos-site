/* OCR F175 §4.2. Outcome figures and patient examples are fictional. The dated funding example uses North East London’s April 2023 policy. */
(function () {
  "use strict";
  const key = "f175/4.2";
  const lesson = {
    title: "What does a fertility treatment success rate measure?",
    goal: "Choose a denominator for a specific question and explain why a group rate cannot predict one person’s outcome.",
    practice: "4.2", revision: 1,
    takeHome: [
      "Before comparing success rates, check the outcome counted (such as live births), who was included and the time period.",
      "A rate per transfer leaves out cycles that did not reach transfer. It can be higher than the rate per cycle started, even when the number of births is the same.",
      "A success rate describes a group. It cannot predict what will happen for one person, and being eligible for treatment does not mean it will work."
    ],
    explain: [
      "A fertility service can record pregnancies, live births or other outcomes. A pregnancy does not always result in a live birth. Two percentages describing different outcomes can therefore differ even if they use the same denominator.",
      "For this fictional comparison, each started cycle is followed to its end. Each can lead to at most one transfer and one delivery. A cycle counts once if it results in a live birth. All three counts in the table come from this one group of cycles."
    ],
    table: {caption:"One fictional group of treatment cycles",head:["What was recorded","Count"],rows:[["Cycles started","60"],["Cycles reaching transfer","48"],["Cycles resulting in a live birth","12"]]}
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "Two fictional services follow every started cycle to its end, with at most one transfer per cycle. Service A records 10 live-birth cycles from 50 starts and 40 transfers. Service B records 12 from 60 starts and 36 transfers. A leaflet says B gives everyone a better chance of a live birth. Evaluate the claim from the viewpoint of someone about to start a cycle.",
    ["Use cycles started as the denominator for someone about to start.", "Compare rates using matching outcomes and explain how the per-transfer figures can differ.", "Qualify the inference about an individual or a clinic’s effectiveness."],
    "A records ⟦10|50⟧ = 20% per start, and B records ⟦12|60⟧ = 20% per start. B has a higher rate among cycles that reached transfer, about 33% compared with A’s 25%. That comparison excludes cycles that stopped earlier. The per-start results give no evidence of an advantage for B in these groups. Differences in patient characteristics, such as age, and chance also limit what the figures can say about one person.",
    ["Which cycles does the leaflet’s audience still have ahead of them? What would be left out by counting only transfers?"]
  );
  kit.finish([
    {type:"input",key:"measure",heading:"Which cycles are being counted?",paragraphs:lesson.explain},
    {type:"input",key:"worked",heading:"Why can the same births give two percentages?",table:true,paragraphs:[
      "For a person asking about all cycles started, the observed rate is ⟦12|60⟧ × 100% = 20%. For someone asking about the group that reached transfer, it is ⟦12|48⟧ × 100% = 25%. The twelve outcomes are the same. The second denominator leaves out twelve cycles that never reached transfer.",
      "A service may have eligibility criteria for offering treatment. Meeting them allows a person to be considered; it does not place that person in the group that will have a live birth. When using real figures, check the published definition, age group and reporting period."
    ]},
    {type:"ask",id:"next-data",q:kit.choice("next-data","Interpret","Another report gives pregnancies per transfer. What would you need to compare it with the worked example’s live births per start?",2,[
      ["The total number of pregnancies in both groups.","Pregnancies and live births are different outcomes."],
      ["The number of transfers and the year of publication.","A transfer count still leaves out cycles that did not reach transfer."],
      ["Live-birth cycles and all starts for comparable follow-up.",""]
    ],"Match both the outcome and the denominator, and allow comparable time for outcomes to be recorded.",["What event goes on top and what group goes underneath?"],"Revisit the two rates calculated from the table.")},
    {type:"input",key:"funding-policy",heading:"How do you apply a local funding rule?",paragraphs:[
      "Start with the policy for the area and date in the case. Find the rule for the patient’s age, then check their treatment history. A limit on funded cycles tells you about access to treatment.",
      "In North East London’s April 2023 policy, someone under 40 who met the other criteria could have up to three full IVF cycles. Previous fresh IVF cycles counted, including privately funded ones. A fictional 37-year-old who had already had one private fresh cycle could therefore have up to two funded cycles under that rule.",
      "The same policy used a different rule at ages 40–42. One full cycle could be funded if the person met the other criteria and had never had IVF. For a case today, check the policy currently in force in the patient’s area."
    ]},
    {type:"input",key:"hfea-rates",heading:"Which HFEA figures answer the same question?",paragraphs:[
      "In the HFEA’s Choose a fertility clinic guide, two measures are births per egg collection and births per embryo transferred. Read the unit carefully. If two embryos are placed in the uterus in one transfer procedure, that is two embryos but one procedure. The worked example above counted procedures.",
      "For a fair comparison, select the same outcome, denominator, age group and reporting period. Look at how many cases contributed and the reliability range alongside the estimate. A small number of extra births can move a small clinic’s percentage considerably. Differences in the people treated can also affect the figures.",
      "To combine groups, add the births and the denominators separately. For example, 4 live-birth cycles from 10 starts and 8 from 30 starts give 12 from 40 starts, or 30%. Simply averaging the two percentages would give the smaller group too much weight."
    ]},
    {type:"ask",id:"embryo-count",q:kit.choice("embryo-count","Interpret","In a fictional report, 18 procedures each transferred one embryo and 2 procedures each transferred two. Four births were recorded. What is the birth rate per embryo transferred, to the nearest whole percent?",1,[
      ["20%","Four divided by 20 uses the number of procedures."],
      ["18%",""],
      ["22%","Four divided by 18 leaves out all the embryos transferred in the two remaining procedures."]
    ],"The denominator is 18 + (2 × 2) = 22 embryos. Four births divided by 22 embryos gives about 18%. Per procedure, the same four births would give ⟦4|20⟧ = 20%.",["Count embryos in both groups before you divide."],"Revisit the difference between an embryo and a transfer procedure.")},
    {type:"ask",id:"service-claim",heading:"Try it yourself",q:apply}
  ]);
})();
