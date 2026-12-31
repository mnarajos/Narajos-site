/* F170 section 3.1.2, physiological monitoring and non-invasive technology. */
(function () {
  "use strict";
  const key = "f170/3.1.2.monitoring";
  const lesson = {
    title: "What can a glucose monitor tell us?",
    goal: "Compare a single blood measurement with a sensor record and judge the evidence for a new monitoring method.",
    practice: "3.1.2",
    revision: 1,
    explain: ["A finger-prick meter uses a drop of capillary blood on a test strip. It gives a glucose reading for that moment. Two checks several hours apart can miss a rise and fall between them. Frequent checks also mean repeated skin punctures."],
    takeHome: [
      "A finger-prick reading samples blood at one moment. Frequent sensor readings can reveal a trend between those moments.",
      "Many continuous monitors use a small sensor beneath the skin. They measure glucose in tissue fluid, which can lag behind changing blood glucose.",
      "A fully non-invasive device would leave the skin intact. Its accuracy across the intended range needs testing against a suitable reference."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "samples", heading: "Where does the reading come from?", paragraphs: [
      ...lesson.explain,
      "Many continuous glucose monitors have a fine sensor under the skin. Glucose moves between blood and the fluid around tissue cells. When blood glucose changes rapidly, the tissue-fluid reading may follow later. A sensor can reduce the need for finger pricks while still piercing the skin."
    ]},
    {type: "input", key: "trends", heading: "What can measurements between checks reveal?", paragraphs: [
      "In a fictional record, finger-prick readings at 10 am and noon are both 5.4 mmol/L. The tissue-fluid sensor record rises to 8.1 mmol/L between those times and falls again. Equal blood readings at the endpoints cannot show whether glucose stayed steady throughout.",
      "The sensor recorded a rise and fall, but its peak value and timing may differ from the peak in blood. A gap in the record would also leave that part of the trend unknown."
    ]},
    {type: "ask", id: "lag", q: kit.choice("lag", "Interpret", "Soon after blood glucose begins to fall rapidly, the tissue-fluid sensor gives a higher value than a finger-prick meter. Which explanation fits?", 1, [
      ["A finger-prick result is the mean since the previous check.", "It samples blood at the time the drop is taken."],
      ["The change in blood may have reached the tissue fluid later.", ""],
      ["The sensor measured the blood more recently than the meter.", "The sensor in this example samples tissue fluid."]
    ], "A lag during a fall could leave the sensor reading higher for a time. One comparison cannot establish a permanent error in either device.", ["Compare the two sample sites."], "Return to where each reading comes from.")},
    {type: "input", key: "validation", heading: "What would justify using a fully non-invasive monitor?", paragraphs: [
      "Imagine a proposed device that estimates glucose by shining light through intact skin. Avoiding punctures could make repeated monitoring more comfortable. Regular, reliable readings could help a diabetes team review patterns and the effect of management.",
      "Convenience does not establish accuracy. Compare its estimates with reference blood measurements taken at the same times, including low and high glucose and periods of rapid change. A device that misses a low value could give false reassurance."
    ]},
    {type: "ask", id: "evidence", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "Volunteers find a new skin-surface monitor comfortable. Its readings agree with a reference blood test when glucose is steady near the middle of the range. Evaluate the claim that it can reliably warn users of falling glucose.",
      ["Comfort is a potential advantage for frequent use.", "Agreement in the tested range provides limited evidence. It does not establish accuracy or timing during a fall.", "Compare timed readings during falls into the low range and check whether warnings arrive while they are useful."],
      "The volunteers’ experience supports a comfort benefit. Agreement at steady glucose supports accuracy only under the tested conditions. To assess a warning, compare the monitor and reference readings during a fall, checking whether low values are detected in time. Other justified comparisons addressing missed or false warnings are valid.",
      ["Which condition did the volunteers test? Which condition matters for the warning?"]
    )}
  ]);
})();
