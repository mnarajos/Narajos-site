/* OCR F174 §4.2.1. Reference data and source are documented in the F174 curriculum ledger. */
(function () {
  "use strict";
  const key = "f174/4.2.1";
  const lesson = {
    title: "Reading a child’s growth chart",
    goal: "Read a weight for age, compare a series of measurements and explain what the pattern can tell you.",
    practice: false,
    revision: 1,
    takeHome: [
      "Choose the chart for the measurement, age and sex. The axes give the age and measured value.",
      "A percentile describes position in the reference distribution. The 50th percentile is the median.",
      "Repeated measurements reveal a growth pattern. Consider measurement quality, other growth measures and the child’s history when interpreting it."
    ],
    explain: [
      "Weight normally changes with age. A weight in kilograms on its own gives little information about how a child is growing. On a weight-for-age chart, find age across the bottom and weight up the side. Locate where they meet, then compare that point with the labelled curves.",
      "The 15th percentile is the weight at or below which about 15 in 100 girls of that age fall in the reference distribution. It does not mean a child has gained 15% of her birth weight. Children can grow healthily along different centiles."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const chart = {
    src: "/human-biology/f174-growth-reference.svg", width: 342, height: 246, compact: true,
    alt: "At six months the 15th, 50th and 85th percentile weights are 6.4, 7.3 and 8.3 kg. At twelve months they are 7.9, 8.9 and 10.2 kg. The child weighs 7.3 kg at six months, 7.7 at nine and 7.9 at twelve.",
    caption: "Curves show selected WHO weight-for-age percentiles for girls. Black dots represent three visits for one fictional child. The vertical scale begins at 6 kg."
  };
  const independent = window.KeystoneHumanTeaching.written(
    "A second girl weighs 6.4 kg at six months and 7.9 kg at twelve months. Use the curves to compare her growth with that of the child shown by the dots. Explain why their shared weight at twelve months is insufficient to judge their growth.",
    ["Use the same age and reference curves for both girls.", "Compare each child’s change in weight and relative position.", "Explain why a single measurement cannot show the earlier pattern or its cause."],
    "Both girls gained weight. The second girl was near the 15th percentile at both visits, gaining 1.5 kg. The child shown by the dots gained 0.6 kg and moved from around the 50th to the 15th percentile. Their final weights match, but their growth histories differ. The figures alone do not show whether either child has a nutritional problem.",
    ["At which curve did each girl start? At which did she finish?"]
  );
  independent.diagrams = [chart];
  kit.finish([
    {type: "input", key: "axes", heading: "What does a percentile curve show?", paragraphs: lesson.explain},
    {type: "input", key: "worked", heading: "Can weight rise while a percentile falls?", figures: [chart], paragraphs: [
      "Start at the left-hand dot. At six months, 7.3 kg lies on the 50th percentile curve. By twelve months the child weighs 7.9 kg, near the 15th percentile. She gained 0.6 kg, while her position relative to the reference fell.",
      "A change in position can flag a need to check the measurements and look more closely. An incorrect age or an inaccurate weight can shift a point. Repeat measurements, length and recent feeding or illness can help a clinician interpret the pattern."
    ]},
    {type: "ask", id: "single-visit", q: kit.choice("single-visit", "Interpret", "A child’s first recorded weight lies near the 15th percentile. What can you conclude from this visit?", 0, [
      ["Her weight is below the median for girls her age.", ""],
      ["Her weight has increased more slowly since birth.", "A growth rate requires measurements at different times."],
      ["Her food intake is too low to support normal growth.", "Weight for age alone does not measure intake or identify a cause."]
    ], "The point gives her position on this chart at this age. Earlier measurements would be needed to describe a change.", ["What quantity does each axis show?"], "Review how an age and a weight locate one point.")},
    {type: "ask", id: "compare-visits", heading: "Try it yourself", q: independent}
  ]);
})();
