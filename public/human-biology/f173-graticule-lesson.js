/* OCR F173 §2.1: calibrate eyepiece units and use them to measure specimens. */
(function () {
  "use strict";
  const key = "f173/2.1.calibration";
  const lesson = {
    title: "Measuring cells with an eyepiece graticule",
    goal: "Calibrate the eyepiece scale for one objective lens and use it to find a cell width in micrometres.",
    practice: "a2",
    takeHome: [
      "The stage micrometer supplies a known length. Count along both scales between two pairs of aligned marks.",
      "Divide the known length by the number of eyepiece units to find the length of one eyepiece unit (eyepiece units : µm, simplified to 1 : length).",
      "Multiply the specimen width in eyepiece units by that length. Recalibrate when you change the objective lens."
    ],
    revision: 1,
    explain: [
      "An eyepiece graticule is a scale seen through the eyepiece. Its divisions are called eyepiece units. You may also see “eyepiece divisions”, “graticule divisions” or “epu”; here we always say eyepiece units. They stay the same apparent width when the objective lens changes, but the image of the specimen changes size. To interpret an eyepiece unit, first find the length it represents at that objective.",
      "Place a stage micrometer on the stage. Its stage micrometer divisions have known lengths. Focus the scales, line up one mark on each, then find another pair that coincide. Count the eyepiece units and the stage micrometer divisions between the aligned marks. Using two endpoints avoids assuming the zero marks coincide."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "At a different objective, 40 eyepiece units span 10 stage micrometer divisions of 10 µm each. A cell spans 14 eyepiece units. Calculate its width and explain why the earlier calibration cannot be reused.",
    ["The known span is 10 × 10 = 100 µm.", "Eyepiece units : µm = 40 : 100 = 1 : 2.5, so one eyepiece unit = 2.5 µm, giving 14 × 2.5 = 35 µm.", "Changing the objective changes the specimen length represented by one eyepiece unit."],
    "The 40 eyepiece units cover 100 µm, so each eyepiece unit represents 2.5 µm with this objective. The cell is 35 µm wide. The earlier factor describes a different objective and would give the wrong width.",
    ["Find the known length first. What fraction of it does the cell occupy?"]
  );
  kit.finish([
    {type: "input", key: "scales", heading: "Which scale gives a known length?", paragraphs: lesson.explain},
    {type: "input", key: "worked", heading: "From aligned marks to a cell width",
      figures: [{src: "/human-biology/f173-graticule-worked.svg", width: 320, height: 174, compact: true,
        alt: "Dashed guides join eyepiece mark 5 to stage mark 2 and eyepiece mark 25 to stage mark 8. Each stage division is 10 µm.",
        caption: "Follow the two dashed guides. The distance between them is the same on both scales."}],
      paragraphs: [
        "On the stage scale, marks 2 to 8 span six divisions. Each is 10 µm, so the known length is 60 µm.",
        "On the eyepiece scale, the same length spans 25 − 5 = 20 units. The ratio of eyepiece units to µm is 20 : 60, or 1 : 3. One eyepiece unit represents 3 µm at this objective.",
        "Replace the stage micrometer with the specimen. Keep the objective unchanged. A cell extending from eyepiece mark 10 to mark 17 spans seven units, so it is 7 × 3 = 21 µm wide."
      ]},
    {type: "ask", id: "intervals", q: kit.choice("intervals", "Measure", "Using that same objective, a cell extends from eyepiece mark 4 to mark 12. What is its width?", 1, [
      ["36 µm", "Twelve is the end reading. Subtract the start reading before converting."],
      ["24 µm", ""],
      ["27 µm", "From mark 4 to mark 12 is eight eyepiece units, not nine. Measure the distance between the endpoints."]
    ], "The width is (12 − 4) × 3 = 24 µm.", ["Find the number of eyepiece units across the cell."], "Revisit the cell measured between marks 10 and 17.")},
    {type: "input", key: "reading-range", heading: "How certain is a width found from two readings?", paragraphs: [
      "Suppose each edge of the cell at marks 10 and 17 can be read to within half an eyepiece unit. For this example, take the calibration of 3 µm for each eyepiece unit as exact. The smallest possible span is 16.5 − 10.5 = 6 eyepiece units. The largest is 17.5 − 9.5 = 8 eyepiece units. The width estimate is therefore 21 µm, with a possible range from 18 to 24 µm.",
      "Both edges contribute to the uncertainty in the difference. Repeating an edge reading can reveal scatter and averaging can reduce the effect of random variation. A wrong calibration factor introduces a different error: every converted width is scaled incorrectly, even when repeated readings agree."
    ]},
    {type: "ask", id: "two-edges", q: kit.choice("two-edges", "Interpret", "A different cell spans marks 4 to 12. Each edge reading is within half an eyepiece unit. Take the calibration of 2 µm for each eyepiece unit as exact. Which range is consistent with the readings?", 2, [
      ["15 to 17 µm.", "This allows only half an eyepiece unit for the whole span. Each of the two edges can shift by half an eyepiece unit."],
      ["7 to 9 µm.", "These are the possible numbers of eyepiece units. Convert both limits to micrometres."],
      ["14 to 18 µm.", ""]
    ], "At the shortest span the two edges move towards each other, giving 7 eyepiece units. At the longest they move apart, giving 9. Multiplication by 2 µm for each eyepiece unit gives 14 to 18 µm.", ["First find the smallest and largest possible separations."], "Return to the worked range from two edge readings.")},
    {type: "ask", id: "new-objective", heading: "Try it yourself", q: apply}
  ]);
})();
