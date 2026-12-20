/* OCR F173 §2.1: calibrate eyepiece units and use them to measure specimens. */
(function () {
  "use strict";
  const key = "f173/2.1.calibration";
  const lesson = {
    title: "Measuring cells with an eyepiece graticule",
    goal: "Calibrate the eyepiece scale for one objective lens and use it to find a cell width in micrometres.",
    practice: "a2",
    takeHome: [
      "The stage micrometer supplies a known length. Count intervals between two pairs of aligned marks.",
      "Divide the known length by the number of eyepiece divisions to find the length of one division.",
      "Multiply the specimen span in divisions by that length. Recalibrate when you change the objective lens."
    ],
    revision: 1,
    explain: [
      "An eyepiece graticule is a scale seen through the eyepiece. Its divisions stay the same apparent width when the objective lens changes, but the image of the specimen changes size. To interpret a division, first find the length it represents at that objective.",
      "Place a stage micrometer on the stage. Its divisions have known lengths. Focus the scales, line up one mark on each, then find another pair that coincide. Count the intervals between the aligned marks on each scale. Using two endpoints avoids assuming the zero marks coincide."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const apply = window.KeystoneHumanTeaching.written(
    "At a different objective, 40 eyepiece divisions span 10 stage intervals of 10 µm each. A cell spans 14 eyepiece divisions. Calculate its width and explain why the earlier calibration cannot be reused.",
    ["The known span is 10 × 10 = 100 µm.", "Each eyepiece division represents 100 ÷ 40 = 2.5 µm, giving 14 × 2.5 = 35 µm.", "Changing the objective changes the specimen length represented by one eyepiece division."],
    "The 40 eyepiece divisions cover 100 µm, so each represents 2.5 µm with this objective. The cell is 35 µm wide. The earlier factor describes a different objective and would give the wrong width.",
    ["Find the known length first. What fraction of it does the cell occupy?"]
  );
  kit.finish([
    {type: "input", key: "scales", heading: "Which scale gives a known length?", paragraphs: lesson.explain},
    {type: "input", key: "worked", heading: "From aligned marks to a cell width", paragraphs: [
      "At one objective, eyepiece marks 5 and 25 line up with stage marks 2 and 8. Each stage interval is 10 µm. The known span is (8 − 2) × 10 = 60 µm. That length covers 25 − 5 = 20 eyepiece divisions, so one eyepiece division represents 60 ÷ 20 = 3 µm.",
      "Replace the stage micrometer with the specimen, keeping the same objective. A cell extending from eyepiece mark 10 to mark 17 covers seven intervals. Its width is 7 × 3 = 21 µm."
    ]},
    {type: "ask", id: "intervals", q: kit.choice("intervals", "Measure", "Using that same objective, a cell extends from eyepiece mark 4 to mark 12. What is its width?", 1, [
      ["36 µm", "Twelve is the end reading. Subtract the start reading before converting."],
      ["24 µm", ""],
      ["27 µm", "Nine marks bound eight intervals. Measure the distance between the endpoints."]
    ], "The width is (12 − 4) × 3 = 24 µm.", ["Find the number of intervals across the cell."], "Revisit the cell measured between marks 10 and 17.")},
    {type: "ask", id: "new-objective", heading: "Try it yourself", q: apply}
  ]);
})();
