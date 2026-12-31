/* OCR F174 §§2.1.1–2.1.2. The food labels are fictional. UK salt limits are sourced in the unit ledger. */
(function () {
  "use strict";
  const key = "f174/2.1.2";
  const lesson = {
    title: "What does a percentage on a food label mean?",
    goal: "Compare foods, portions and daily reference amounts by choosing the denominator that answers the question.",
    practice: false, revision: 1,
    takeHome: [
      "Per 100 g values let you compare foods on the same basis. The amount eaten depends on portion mass.",
      "For percentage by mass, divide nutrient mass by food mass. For a percentage of a daily reference amount, divide nutrient mass by that reference amount.",
      "Dietary reference values apply to groups. The adult reference intake printed on a label is a guide for comparison."
    ],
    explain: [
      "A balanced diet supplies energy and a range of nutrients. Dietary reference values help assess intakes in population groups. Energy needs can differ with activity. Age, sex and life stage also matter: growth requires nutrients to build new tissue, and milk production during lactation uses energy and nutrients.",
      "Different life stages can change the amount of a particular nutrient needed. For example, iron is used to make haemoglobin, so regular menstrual blood loss affects iron requirements. Folate supports rapid cell division during early pregnancy. It does not follow that every reference value increases by the same proportion.",
      "For some vitamins and minerals the evidence is too limited to set a reference nutrient intake. A safe intake is an amount judged sufficient for almost everyone without an appreciable risk of harm. More is not always better: excess vitamin A can accumulate and cause harm.",
      "First ask what the number represents. An intake intended to meet a group's nutrient needs has a different purpose from a recommended maximum. For salt, UK guidance gives a maximum of 5 g per day for children aged 7–10 and 6 g for adults. These are limits, not amounts someone should aim to eat.",
      "Compare those limits using the starting value: the adult limit is ⟦6 − 5|5⟧ × 100% = 20% higher. In the reverse direction the child limit is ⟦6 − 5|6⟧ × 100, about 17% lower. The difference is 1 g in both directions."
    ],
    table: {caption:"Fictional soup label",head:["Quantity","Value"],rows:[["Salt per 100 g of soup","0.60 g"],["Portion mass","180 g"],["Adult reference intake for salt","6 g per day"]]}
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "A 75 g portion of a fictional savoury snack contains 0.90 g of salt. Two students describe the portion as ‘1.2% salt’ and ‘15% of the adult daily reference intake for salt’. Use the 6 g daily reference to show how both figures can be correct. Explain which figure you would use to compare the salt concentration of two snacks.",
    ["Calculate percentage by mass using 75 g as the denominator.", "Calculate the percentage of daily reference intake using 6 g as the denominator.", "Choose the value per equal mass to compare concentrations."],
    "Salt is ⟦0.90|75⟧ × 100% = 1.2% of the snack's mass, equivalent to 1.2 g per 100 g. The portion supplies ⟦0.90|6⟧ × 100% = 15% of the adult daily reference intake for salt. Compare the two snacks per 100 g. Percentages of daily intake per portion can differ just because the portions have different masses.",
    ["Write a unit and a description beside each denominator."]
  );
  kit.finish([
    {type:"input",key:"reference",heading:"Whose reference value is it?",paragraphs:lesson.explain},
    {type:"input",key:"portion",heading:"How much salt is in the portion?",table:true,paragraphs:[
      "The soup contains 0.60 g of salt in every 100 g. A 180 g portion therefore contains 0.60 × ⟦180|100⟧ = 1.08 g of salt. Salt makes up ⟦1.08|180⟧ × 100% = 0.60% of the soup by mass.",
      "Compare the same portion with the daily reference instead: ⟦1.08|6⟧ × 100% = 18%. The soup's composition has stayed the same. Only the comparison changed. A front-of-pack traffic light gives a high, medium or low classification for a named nutrient; read the words and quantities alongside it."
    ]},
    {type:"ask",id:"portion-change",q:kit.choice("portion-change","Interpret","Someone eats two identical portions of the soup. Which percentage doubles?",1,[
      ["The percentage of the soup’s mass that is salt.","Both the food mass and salt mass double, so their ratio stays the same."],
      ["The percentage of the adult daily salt reference supplied.",""],
      ["Both the daily reference percentage and the percentage by mass.","The amount eaten changes while the concentration stays the same."]
    ],"Two portions provide 2.16 g of salt, or 36% of the 6 g reference. The soup still contains 0.60 g of salt per 100 g.",["Which denominator stays fixed when a second portion is added?"],"Return to the soup comparison.")},
    {type:"ask",id:"choose-denominator",heading:"Try it yourself",q:apply}
  ]);
})();
