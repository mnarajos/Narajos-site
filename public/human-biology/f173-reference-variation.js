/* OCR F173 §1.3. All measurements and reference limits are fictional teaching data. */
(function () {
  "use strict";
  const key = "f173/1.3";
  const lesson = {
    title: "Which reference values fit this result?",
    goal: "Choose a suitable comparison and distinguish variation within one person from differences between people.",
    practice: false, revision: 1,
    takeHome: [
      "A reference interval describes a specified population measured under specified conditions.",
      "Inter-individual variation is variation between people. Intra-individual variation occurs within one person over time.",
      "Interpret a measurement alongside previous results, the conditions of collection and the clinical question."
    ],
    explain: [
      "A laboratory can measure the same substance in many healthy volunteers to establish a reference interval. An interval containing the middle 95% of the reference results leaves about five in every hundred outside it. A result just beyond a limit can therefore occur in a healthy person.",
      "People differ even when measured in the same way. Age and sex can affect typical values for some measurements. This is inter-individual variation. Values also change within one person. Meals can change blood glucose, and time of day or stress can affect some hormones. These are examples of intra-individual variation."
    ],
    table: {caption:"Fictional laboratory report. All measurements use the same method and units.",head:["Comparison group for enzyme E","Middle 95% (units/L)"],rows:[["Children aged 10–12","60–140"],["Adults aged 25–40","30–85"]]}
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "A patient's blood glucose was 4.9 mmol/L before breakfast on Monday and 6.6 mmol/L after breakfast on Thursday. A student uses a fasting reference interval for both and concludes that the patient's glucose control has worsened. Evaluate this comparison and suggest one way to obtain more comparable evidence.",
    ["Identify a difference in collection conditions.", "Explain why that difference could change glucose within the same person.", "Suggest a comparison that matches the conditions and qualify the conclusion."],
    "Only the first sample was taken before eating. Digestion and absorption after breakfast can raise blood glucose, so applying a fasting interval to the second sample could mislead. Comparing repeat samples under similar fasting conditions, using the same method, would make a change easier to interpret. The two values alone cannot establish deterioration.",
    ["Which condition does the reference interval assume? What changed between the visits?"]
  );
  kit.finish([
    {type:"input",key:"variation",heading:"Why can healthy values differ?",paragraphs:lesson.explain},
    {type:"input",key:"groups",heading:"Which row should the laboratory use?",table:true,paragraphs:[
      "An 11-year-old has an enzyme E result of 105 units/L. It exceeds the adult upper limit of 85 but lies inside the interval for children aged 10–12. The adult comparison answers the wrong question.",
      "Using the matched interval shows the value is typical of that reference group. It cannot explain a symptom or rule out every condition. A previous result from the same child could provide a second, different comparison."
    ]},
    {type:"ask",id:"within-person",q:kit.choice("within-person","Interpret","Which comparison gives evidence about variation within one person?",2,[
      ["Morning readings from two adults with similar diets.","These are different people. Matching diets does not make it a within-person comparison."],
      ["A teenager’s reading and the median for adults.","This compares an individual with a different reference population."],
      ["Readings from one adult before and after a meal.",""]
    ],"Repeated observations of the same individual can show change over time. They do not by themselves establish the cause of the change.",["Count how many people supplied the measurements."],"Revisit within-person variation.")},
    {type:"ask",id:"meal-comparison",heading:"Try it yourself",q:apply}
  ]);
})();
