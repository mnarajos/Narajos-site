/* F174 sections 1.1 and 1.2: compare nutrients in the food actually eaten. */
(function () {
  "use strict";
  const key = "f174/1.2.processing";
  const lesson = {
    title: "How can preparation change the nutrients in a portion?",
    goal: "Explain how processing and storage can change the amount eaten, and compare a whole portion with a value per 100 g.",
    revision: 1, practice: "a1",
    explain: ["Follow the nutrient through preparation. Peeling an apple removes some fibre and micronutrients with the skin. If fat drains away from meat during cooking and the drippings are discarded, less fat remains in the portion. The outcome depends on which parts are eaten."],
    takeHome: [
      "Peeling and discarding cooking liquid can remove nutrients. The effect depends on the food, nutrient and parts eaten.",
      "Freezing can slow nutrient losses during storage. Defrosting can release liquid containing soluble nutrients. Canning can preserve food while changing some vitamin levels.",
      "A value per 100 g can change when water is gained or lost. Use the mass actually eaten to compare total nutrient amounts."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "where", heading: "Where did the nutrient go?", paragraphs: [
      ...lesson.explain,
      "Some water-soluble vitamins pass from vegetables into boiling water. Eating that liquid in a soup retains some of what left the vegetables. Heat can also destroy some vitamin C. Minerals are elements: cooking heat does not destroy them, but they can leave in discarded liquid."
    ]},
    {type: "input", key: "storage", heading: "Does storing a food remove all its nutrients?", paragraphs: [
      "Freezing slows changes during storage. If thawed fruit releases juice, discarding the juice can remove some sugars and water-soluble vitamins. Eating the fruit with the juice gives a different result. Freezing alone does not remove all its carbohydrate.",
      "Canning uses heat, which can reduce some heat-sensitive vitamins. Canned beans still supply protein and minerals. Compare drained beans with drained beans when reading two labels. Salt added to a packing liquid can also change the sodium content."
    ]},
    {type: "input", key: "portion", heading: "How can less protein per 100 g mean the same amount per portion?", paragraphs: [
      "Suppose 50 g of dry pasta contains 6 g of protein. It absorbs water and weighs 150 g after cooking. Assume the whole portion is eaten and no protein is lost. The whole cooked portion still provides 6 g.",
      "Per 100 g cooked, that is ⟦6|150⟧ × 100 = 4 g. The dry pasta contained ⟦6|50⟧ × 100 = 12 g per 100 g. Added water explains the smaller value per 100 g."
    ]},
    {type: "ask", id: "water", q: kit.choice("water", "Compare", "A cooked portion weighs 200 g and the label gives 3 g protein per 100 g. How much protein is in the whole portion?", 1, [
      ["3 g", "That is the amount in half this portion."],
      ["6 g", ""],
      ["1.5 g", "The portion weighs twice the reference mass, so multiply by two."]
    ], "⟦200|100⟧ × 3 = 6 g. Check the mass to which the label value refers.", ["How many 100 g amounts will be eaten?"], "Return to the pasta example.")},
    {type: "ask", id: "soup", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "Two cooks boil equal portions of the same vegetables in equal volumes of water for the same time. One serves the vegetables with the cooking water as soup. The other drains them. Compare the mineral intake if each whole serving is eaten. Could the soup be assumed to retain all the original vitamin C?",
      ["Both servings start with the same minerals. Some may move into the water.", "Eating the liquid can retain minerals that would be lost on draining.", "Some vitamin C can be destroyed during heating. Including the liquid alone does not establish complete retention."],
      "If minerals pass into the water, the soup supplies those minerals as well as the ones left in the vegetables. The drained serving loses the portion in the discarded water. Soup may retain dissolved vitamin C too, but heating can reduce the amount, so complete retention cannot be assumed.",
      ["Distinguish transfer into water from destruction by heat."]
    )}
  ]);
})();
