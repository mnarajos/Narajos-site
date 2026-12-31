/* OCR F170 3.1.2: interpret core temperature and explain signs of heat imbalance. */
(function () {
  "use strict";
  const key = "f170/3.1.2.temperature";
  const lesson = {
    title: "What does a change in core temperature tell us?",
    goal: "Use core temperature readings and heat transfer to explain differences between hypothermia and hyperthermia.",
    revision: 1,
    practice: "3.1.2",
    explain: ["Core temperature is the temperature of the deeper tissues and organs. It normally stays close to 37 °C. Skin temperature can change substantially as blood flow or the surroundings change, even while the core remains close to normal."],
    takeHome: [
      "Core temperature falls when the body loses heat faster than it produces it.",
      "Core temperature rises when heat production and heat gain together exceed heat loss.",
      "Repeated core readings show the direction of change. Skin temperature or a symptom alone can be misleading."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "cold", heading: "Why can someone shiver and still cool down?", paragraphs: [
      ...lesson.explain,
      "In cold conditions, narrowing of the blood vessels supplying the skin (vasoconstriction) reduces blood flow near the surface and so reduces heat loss. Shivering increases heat production through repeated muscle contractions. If heat loss still exceeds heat production, core temperature falls. Below 35 °C this is hypothermia. As cooling impairs nerve and muscle function, coordination and thinking can deteriorate."
    ]},
    {type: "input", key: "heat", heading: "Why can someone sweat and still overheat?", paragraphs: [
      "Working muscles release heat. Widening of the blood vessels supplying the skin (vasodilation) increases blood flow near the surface and can help transfer heat to cooler surroundings. Sweat removes heat when it evaporates. In humid air sweat evaporates more slowly. If heat gain and production exceed heat loss, core temperature rises. This is hyperthermia when the rise takes the core above its normal range.",
      "Sweating and a rapid pulse may accompany overheating. Severe overheating can disturb brain function and cause confusion. Confusion can therefore occur at either extreme. A core reading helps distinguish them."
    ]},
    {type: "input", key: "monitor", heading: "How do repeated readings help?", paragraphs: [
      "In a fictional observation, a person leaving cold water has cold hands and is shivering. Core readings taken by the same method fall from 35.4 °C to 34.7 °C. The second reading is below 35 °C. Shivering is producing heat, but the fall shows that over this interval more heat was lost than gained.",
      "A skin thermometer is convenient, but wind or sweat can alter its reading. A measurement that reflects deeper tissue temperature gives better evidence about the organs. The site and technique matter when comparing readings. A trend shows whether the core is warming or cooling, while the cause needs context."
    ]},
    {type: "ask", id: "core", q: kit.choice("core", "Interpret", "A cyclist has cool skin after riding into the wind. Which measurement would best show whether the body's deeper tissues have cooled?", 2, [
      ["The air temperature recorded throughout the ride.", "Air temperature affects heat transfer but does not measure the body."],
      ["The skin temperature of the cyclist's other arm.", "Both readings are surface measurements influenced by wind."],
      ["A core reading taken with a suitable probe.", ""]
    ], "A measurement that reflects the core can distinguish surface cooling from a fall in the temperature of deeper tissues.", ["Which measurement samples the quantity in the question?"], "Review the difference between skin and core readings.")},
    {type: "ask", id: "humidity", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "During exercise in humid air, a runner is sweating heavily. Core temperature rises from 37.2 °C to 38.4 °C. Explain how both observations can occur together and what the readings show about heat balance.",
      ["Contracting muscles produce heat.", "High humidity limits evaporation, so sweat on the skin may remove little heat.", "The rise shows that heat production and gain exceeded heat loss over the interval."],
      "Muscle activity adds heat to the body. Sweat carries heat away when it evaporates, and humid air slows evaporation. The rise of 1.2 °C shows that the runner accumulated heat during the observation. The amount of visible sweat alone cannot tell us how much heat escaped.",
      ["Which change of state removes heat from the skin?"]
    )}
  ]);
})();
