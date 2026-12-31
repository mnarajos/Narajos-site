/* F170 3.1.2: consequences of low and high glucose and longer-term management. */
(function () {
  "use strict";
  const key = "f170/3.1.2.effects";
  const lesson = {
    title: "Why do changes in blood glucose produce different symptoms?",
    goal: "Link low and high blood glucose to their effects, then explain how management can reduce long-term risk.",
    practice: "3.1.2",
    revision: 1,
    explain: ["Cells use glucose in respiration. The brain normally depends heavily on a continuous glucose supply from the blood. If blood glucose falls too far (hypoglycaemia), someone may find it hard to concentrate or become confused. The body's response to a fall can also cause sweating and shaking."],
    takeHome: [
      "Low blood glucose can impair brain function. Sweating and shaking can accompany the body's response to the fall.",
      "When blood glucose is sufficiently high, some glucose stays in the urine and more water is lost. Frequent urination and thirst can follow.",
      "Managing glucose and cardiovascular risk over time can reduce the chance of complications. Type 1 diabetes requires insulin replacement."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const movement = {src:"/human-biology/f170-glucose-movement.svg",width:300,height:418,compact:true,
    alt:"Glucose moves into a cell by facilitated diffusion through a carrier protein. A high glucose concentration outside lowers the water potential, so water leaves the cell by osmosis.",
    caption:"Cells need glucose for respiration. A very high concentration outside cells also draws water out of them."};
  kit.finish([
    {type: "input", key: "low", heading: "Why might someone with low glucose feel confused?", figures: [movement], paragraphs: [
      ...lesson.explain,
      "For example, muscles can take up more glucose during activity. In a person using insulin, a change in activity or food intake can shift the balance between glucose entering and leaving the blood. A glucose measurement helps interpret symptoms that can also have other causes."
    ]},
    {type: "input", key: "high", heading: "Why can high glucose cause thirst?", paragraphs: [
      "When blood glucose is high (hyperglycaemia), the kidneys filter more glucose. Above a certain level they cannot reabsorb it all. Glucose remaining in the kidney tubules holds water in the fluid by osmosis, so a larger volume of urine leaves the body.",
      "Imagine someone who passes unusually large volumes of urine and then feels thirsty. Loss of water provides the link between those observations. A high reading supports this explanation, although neither symptom alone identifies diabetes or its type."
    ]},
    {type: "ask", id: "water", q: kit.choice("water", "Explain", "A person has high blood glucose and glucose is detected in their urine. Which change links these findings to increased thirst?", 1, [
      ["More water returns from the tubules to the blood.", "Returning more water would limit the loss in urine."],
      ["More water stays in the tubules and leaves in the urine.", ""],
      ["More glucose leaves the body through sweat.", "The finding concerns glucose in urine. Follow the effect of glucose inside the tubules."]
    ], "Glucose left in the tubules limits water reabsorption. Losing more water in the urine contributes to thirst.", ["Follow the water from the tubule to the bladder."], "Revisit the example of frequent urination.")},
    {type: "input", key: "risk", heading: "How does management change longer-term risk?", paragraphs: [
      "Repeated or prolonged high blood glucose can damage blood vessels, including those supplying the retina and those in the kidneys. Reducing exposure to high glucose over time helps lower the risk of damage. One reading cannot show a person's long-term exposure.",
      "With type 1 diabetes, insulin replacement supplies the hormone that the body lacks. Planning food and activity alongside insulin and glucose monitoring helps manage changes in glucose. Activity cannot replace the missing insulin.",
      "With type 2 diabetes, regular activity can improve how tissues respond to insulin. Dietary changes and weight management, where appropriate, can also improve glucose control. Some people need medication, including insulin. In both types, avoiding smoking helps reduce cardiovascular risk."
    ]},
    {type: "ask", id: "compare", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "Two people start taking regular walks. One has type 1 diabetes and uses insulin. The other has type 2 diabetes and is resistant to insulin. Explain how activity can affect glucose management in each case and why one improved reading cannot establish their future risk of eye disease.",
      ["Active muscles can take up more glucose. In type 1 diabetes, food, activity and insulin need to be considered together and insulin is still needed.", "Regular activity can improve insulin sensitivity in type 2 diabetes.", "Retinal damage is associated with exposure over time. One improved value gives no glucose history or direct evidence of retinal health."],
      "Walking increases glucose use by muscles. For the person with type 1 diabetes, activity changes glucose needs while insulin replacement remains essential. In type 2 diabetes, regular activity can make tissues more responsive to insulin. Better glucose control over time can reduce the risk of retinal damage. A single reading only samples one moment.",
      ["Connect each person's underlying mechanism to the effect of activity. What period of time does the reading describe?"]
    )}
  ]);
})();
