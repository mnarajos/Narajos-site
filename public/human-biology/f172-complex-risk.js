/* OCR F172 §2.3.3. Fictional family and cohort data. */
(function () {
  "use strict";
  const key = "f172/2.3.3";
  const lesson = {
    title: "Why can a condition run in families without a simple inheritance pattern?",
    goal: "Explain genetic predisposition and interpret evidence about risk for a group.",
    practice: false, revision: 1,
    explain: [
      "In a single-gene pedigree, a dominant or recessive model can help you predict which relatives may inherit a particular allele. For a complex condition such as type 2 diabetes, variants at many genes contribute to risk. This is called polygenic inheritance.",
      "Genetic predisposition means an inherited tendency that increases the chance of developing a condition. Relatives share some variants and may also share aspects of their environment, such as access to food or opportunities for physical activity. They can have different outcomes even within one family."
    ],
    takeHome: [
      "Many genes and environmental influences contribute to a complex condition.",
      "An inherited predisposition increases risk. It does not determine an individual’s outcome.",
      "A pedigree can show clustering. A group comparison can estimate risk. Neither alone identifies which factor caused an individual case."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "inheritance", heading: "What do affected relatives have in common?", paragraphs: lesson.explain},
    {type: "input", key: "family", heading: "What can a family history tell us?", paragraphs: [
      "Consider two sisters. Their father has type 2 diabetes, and one sister develops it. A second affected generation might resemble a dominant pedigree. But there is no single diabetes allele being tracked here. The sisters can inherit different combinations of variants and have different exposures. This family history cannot justify a one-in-two prediction for a child.",
      "Someone with an increased risk may reduce it through regular physical activity, which can help body cells respond to insulin. This can change risk even though inherited variants stay the same. It gives no guarantee that the condition will be prevented."
    ]},
    {type: "ask", id: "predisposition", q: kit.choice("predisposition", "Interpret", "Two brothers both have a parent with type 2 diabetes. One develops it. Which explanation fits?", 1, [
      ["The unaffected brother cannot carry any variants that increase risk.", "A person can carry risk variants and remain unaffected."],
      ["Both may carry risk variants, and the combination of influences can differ.", ""],
      ["Having an affected parent gives each brother a one-in-two chance of developing it.", "That prediction would require a specific single-gene model and parental genotypes."]
    ], "A shared family history does not fix the combination of variants or exposures for either brother.", ["Think about the difference between a tendency and a certain outcome."], "Revisit the example of the two sisters.")},
    {type: "input", key: "groups", heading: "How can groups of different sizes be compared?", paragraphs: [
      "In a fictional study, 8 of 40 people in one group and 6 of 60 in another developed a condition during the same period. Everyone started without the condition and completed follow-up.",
      "Compare proportions: 8 ÷ 40 = 20% and 6 ÷ 60 = 10%. The first group had twice the observed risk. The difference was 10 percentage points. Neither calculation explains what caused the difference."
    ]},
    {type: "ask", id: "risk-comparison", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "In a fictional study, all participants start without type 2 diabetes and are followed for ten years. It develops in 18 of 100 people with an affected parent and 12 of 200 people without an affected parent. Compare the risks. A student says the difference must be inherited and anyone in the first group will eventually develop diabetes. Evaluate both claims.",
      ["Compare the two proportions using their own denominators.", "Explain why the study cannot separate inherited variants from shared environments.", "Distinguish the observed group risk from a prediction for one person."],
      "Over ten years the risks were 18% and 6%, so the observed risk was three times as high in the group with an affected parent. Inherited combinations of variants could contribute. Families can also share environmental influences, and the study did not separate those effects. Most people in the first group did not develop diabetes during follow-up. These data cannot predict any one person’s lifetime outcome.",
      ["What fraction of each group developed diabetes? What else besides genes might relatives share?"]
    )}
  ]);
})();
