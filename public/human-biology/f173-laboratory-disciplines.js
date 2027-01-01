/* OCR F173 §§1.1.1–1.1.2. Fictional clinical examples for underpinning knowledge. */
(function () {
  "use strict";
  const key = "f173/1.1.2";
  const lesson = {
    title: "Why can one patient need several laboratory disciplines?",
    goal: "Choose complementary laboratory findings and explain what each adds to the clinical picture.",
    practice: false, revision: 1,
    takeHome: [
      "Start with the clinical question. The specimen alone does not determine which discipline examines it.",
      "Qualitative findings describe a feature or category. Quantitative findings measure an amount, count or concentration.",
      "Laboratory findings help a clinician investigate a cause or monitor change. Interpret the findings together with the patient’s history."
    ],
    explain: [
      "A patient reports tiredness. A biomedical scientist in haematology measures haemoglobin concentration in blood. A low result supports anaemia. Looking at a stained blood film can add a description of cell shape or size. The concentration is quantitative; a description such as ‘many unusually small red cells’ is qualitative.",
      "Clinical chemistry measures substances in body fluids. Serum ferritin gives evidence about iron stores. Low haemoglobin together with low ferritin supports iron deficiency as a cause of anaemia. Low haemoglobin alone does not identify the cause. The clinician uses the history and other findings to investigate why iron stores are low."
    ],
    table: {caption:"Match the question to the evidence needed",head:["Discipline","Example of evidence"],rows:[
      ["Cytology and cytopathology","Cytology studies cells. Cytopathology uses changes in sampled cells to investigate disease."],
      ["Histopathology","A tissue section can show whether its normal layers or boundaries are disrupted."],
      ["Immunology","Antibodies can persist after an immune response. A positive result alone may not tell the clinician when the response occurred."],
      ["Transfusion science","Blood grouping and compatibility testing help select suitable blood for a recipient."],
      ["Medical microbiology and virology","Medical microbiology investigates infections. Virology specialises in evidence of viral infection."]
    ]}
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "After blood loss, a clinician wants to know how far a patient's haemoglobin concentration has fallen. If a transfusion is needed, the team must also choose compatible blood. Which two laboratory disciplines could help? Explain what each contributes and why the first result cannot answer the second question.",
    ["Connect haematology to the haemoglobin measurement.", "Connect transfusion science to blood group and compatibility.", "Distinguish evidence about a concentration from evidence about which blood is suitable."],
    "Haematology can measure haemoglobin concentration and compare it with the earlier result. That gives evidence about the change following blood loss. Transfusion science checks the recipient’s blood group and compatibility with donor blood. The haemoglobin concentration gives no information about compatibility. The clinician considers the measurements and the patient’s condition when deciding what care is needed.",
    ["Which question needs a numerical comparison over time? Which needs a compatibility result?"]
  );
  kit.finish([
    {type:"input",key:"anaemia",heading:"What does each result add?",paragraphs:lesson.explain},
    {type:"input",key:"questions",heading:"What else can a laboratory investigate?",table:true,paragraphs:[
      "Different disciplines can use the same kind of specimen. A tube of blood might be used to investigate blood cells, dissolved substances or an immune response. The request tells the laboratory which question needs answering.",
      "Diagnosis investigates a possible condition. Monitoring compares results over time, for example haemoglobin concentration before and after treatment. In research, scientists might compare a new measurement method with an established one to see whether they give consistent results on the same samples."
    ]},
    {type:"ask",id:"evidence-type",q:kit.choice("evidence-type","Interpret","A report describes small red cells and gives a haemoglobin concentration of 94 g/L. Which statement correctly distinguishes the two findings?",1,[
      ["Both are quantitative because the laboratory produced them.","A laboratory can describe a feature without giving a numerical measurement."],
      ["The description is qualitative; the concentration is quantitative.",""],
      ["Both are qualitative because they describe the same blood sample.","A concentration is a measured quantity with units."]
    ],"Classify the reported finding. Cell size could also be measured numerically, but this particular report describes the appearance in words.",["Which finding includes a measured amount and units?"],"Review the two kinds of finding in the anaemia example.")},
    {type:"ask",id:"complementary-evidence",heading:"Try it yourself",q:apply}
  ]);
})();
