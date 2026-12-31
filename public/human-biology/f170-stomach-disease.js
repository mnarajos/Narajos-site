/* OCR F170 §2.1.3: link a change in stomach tissue to its effects. */
(function () {
  "use strict";
  const key = "f170/2.1.3.stomach";
  const lesson = {
    title: "How can an ulcer or a tumour affect the stomach?",
    goal: "Use the tissue change and its location to explain bleeding or impaired emptying.",
    practice: "2.1.3", revision: 1,
    explain: [
      "The stomach wall contains muscle that mixes food with gastric juice. Acid in the juice helps provide the conditions for protein digestion. A layer of mucus containing bicarbonate helps protect the lining from acid.",
      "A gastric ulcer is an open sore extending into the stomach wall. When protection of the lining is disrupted, acid and digestive enzymes can injure exposed tissue. The injury may cause pain. If it reaches a blood vessel, blood can escape into the stomach."
    ],
    takeHome: [
      "An ulcer is a loss of tissue at the lining. Damage to a blood vessel beneath it can cause bleeding.",
      "In stomach cancer, abnormal cells divide and can invade surrounding tissue. A growth near the outlet can obstruct the passage of food.",
      "Both conditions can bleed. A symptom alone cannot establish which tissue change caused it."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "lining", heading: "Why can a sore in the lining bleed?", paragraphs: lesson.explain},
    {type: "input", key: "outlet", heading: "Why does the location of a growth matter?", paragraphs: [
      "In stomach cancer, abnormal cells divide and can invade neighbouring tissue. A tumour near the outlet may narrow the passage into the duodenum. Even when the stomach muscles contract, food may leave more slowly, so the person may feel full after eating only a little.",
      "For example, if a report describes an ulcer reaching a small vessel but an open outlet, the vessel damage explains bleeding. It gives no evidence that food is trapped. A tumour can also damage vessels. Its surface can break down and form an ulcer. Seeing a sore describes the surface; examining a tissue sample can reveal cancer cells."
    ]},
    {type: "ask", id: "evidence", q: kit.choice("evidence", "Interpret", "Which finding most directly supports a physical obstruction to stomach emptying?", 1, [
      ["Blood in the stomach contents.", "Blood suggests bleeding and does not locate a blockage."],
      ["A growth narrows the opening into the duodenum.", ""],
      ["The person reports upper abdominal pain.", "Pain alone does not show which part of the stomach is affected."]
    ], "Food normally leaves through this opening. Narrowing reduces the space through which it can pass.", ["Where must the food pass next?"], "Review the route from stomach to duodenum.")},
    {type: "ask", id: "compare-findings", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "Patient A has a stomach ulcer that repeatedly bleeds. Patient B has a tumour narrowing the stomach outlet and often feels full after a small meal. Explain how each tissue change could produce its effect. Why would finding blood in a third patient’s stomach be insufficient to identify the cause?",
      ["Connect the ulcer to damage to a vessel.", "Connect the narrowed outlet to slower passage of food.", "Give a reason why bleeding alone cannot distinguish the conditions."],
      "In A, an ulcer can expose and damage a vessel beneath the lining, allowing blood to enter the stomach. In B, the growth leaves a smaller opening into the duodenum. Food can remain in the stomach for longer, which can contribute to fullness. A tumour can also damage vessels, so blood alone does not identify an ulcer.",
      ["For each patient, name the structure affected and follow what normally moves through it."]
    )}
  ]);
})();
