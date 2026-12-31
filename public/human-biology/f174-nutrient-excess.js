/* OCR F174 §2.2.3. Fictional cases for underpinning knowledge. */
(function () {
  "use strict";
  const key = "f174/2.2.3";
  const lesson = {
    title: "How can a nutrient build up in the body?",
    goal: "Distinguish a persistent energy surplus from a reduced ability to process one amino acid.",
    practice: false, revision: 1,
    explain: [
      "Over time, when energy intake exceeds energy use, the body can store some of the surplus as fat. A rise in body fat can increase the risk of insulin resistance. Muscle and other tissues then respond less effectively to insulin. If insulin production cannot compensate, blood glucose can stay high, as in type 2 diabetes.",
      "If blood glucose rises high enough, glucose can enter the urine. More water leaves with it, so a person may urinate more and feel thirsty.",
      "Fat can also accumulate within liver cells. Fatty liver disease can have few early symptoms. A high salt intake can contribute to raised blood pressure. Persistently high blood pressure is called hypertension. A person may feel well, so repeated blood pressure readings are useful. Neither condition can be diagnosed from a person’s appearance or a description of one meal."
    ],
    takeHome: [
      "A persistent energy surplus can increase fat storage and the risk of metabolic disease.",
      "In PKU, reduced enzyme activity can allow one amino acid to accumulate even when energy intake matches energy use.",
      "Risk, symptoms and diagnosis are different. A symptom or diet history alone cannot establish the cause."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type:"input",key:"energy",heading:"Why does the balance over time matter?",paragraphs:lesson.explain},
    {type:"input",key:"artery",heading:"How could an artery change affect activity?",paragraphs:[
      "Raised blood levels of LDL cholesterol can contribute to plaque formation in coronary artery walls. A narrowed artery may carry enough blood at rest, but during exercise it may supply too little oxygen to the heart muscle. This can cause chest pain on exertion. Coronary disease has several risk factors, and chest pain has several possible causes."
    ]},
    {type:"input",key:"pku",heading:"Why can phenylalanine accumulate without excess energy intake?",paragraphs:[
      "Phenylalanine is an essential amino acid supplied by dietary protein. Normally an enzyme converts some phenylalanine to tyrosine. In phenylketonuria (PKU), inherited low activity of that enzyme slows conversion. Phenylalanine can accumulate and harm the developing brain.",
      "Imagine two children eating meals with the same energy and phenylalanine content. If one child converts phenylalanine more slowly, its concentration can rise more in that child. Management balances the phenylalanine needed for growth against the amount the child can process."
    ]},
    {type:"ask",id:"explain-energy",q:kit.choice("explain-energy","Interpret","A person’s liver contains excess fat. Which further finding most directly supports the proposed mechanism of persistent energy surplus?",1,[
      ["One recent meal was high in fat.","A meal does not establish the person’s usual energy balance."],
      ["Energy intake exceeded use for months.",""],
      ["They report chest pain when walking uphill.","Chest pain does not measure energy balance or identify the cause of fat in the liver."]
    ],"The long-term comparison supports a contribution from surplus energy. Other causes of fatty liver are possible.",["Which observation compares both sides of the balance over time?"],"Revisit the explanation of energy storage.")},
    {type:"ask",id:"compare-build-up",heading:"Try it yourself",q:window.KeystoneHumanTeaching.written(
      "A child with PKU has raised blood phenylalanine despite a diet that supplies the energy they use. An adult has gained body fat and their muscle cells respond less to insulin. Explain why the first finding can occur in energy balance and how the adult’s changed insulin response could affect blood glucose after a meal.",
      ["Link low enzyme activity to slower phenylalanine conversion.", "Distinguish processing one amino acid from overall energy balance.", "Link a weaker insulin response to reduced glucose uptake and qualify the prediction."],
      "The child converts phenylalanine to tyrosine more slowly. Phenylalanine supplied by dietary protein can build up even when total energy intake matches use. In the adult, muscle cells may take up less glucose in response to insulin after a meal. If extra insulin secretion cannot compensate, glucose can remain elevated for longer.",
      ["Follow a different substance in each person. Which step limits its removal from the blood?"]
    )}
  ]);
})();
