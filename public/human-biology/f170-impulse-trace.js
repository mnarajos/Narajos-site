/* OCR F170 section 3.2.1: interpret voltage changes without requiring ionic exchange detail. */
(function () {
  "use strict";
  const key = "f170/3.2.1.trace";
  const lesson = {
    title: "How do you read a nerve impulse trace?",
    revision: 1, practice: "3.2.1",
    goal: "Read a membrane potential trace and explain the difference between repolarisation and hyperpolarisation.",
    explain: ["Membrane potential is the voltage inside a neurone relative to the outside. At rest the inside is negative relative to the outside. This separation of charge means the membrane is polarised. A value of −70 mV is an example of a resting potential."],
    takeHome: [
      "Depolarisation takes the membrane potential towards zero from its negative resting value and can carry it above zero.",
      "Repolarisation takes the potential back towards its resting value after the peak.",
      "During hyperpolarisation the inside is more negative than at rest. Compare the reading with the resting level on that trace."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type:"input",key:"voltage",heading:"What does the vertical axis measure?",paragraphs:[
      ...lesson.explain,
      "A recording at one position on an axon follows voltage over time. When depolarisation reaches threshold, an action potential is triggered. The inside rapidly becomes less negative, then briefly positive. The change can trigger an action potential in the next excitable region, transmitting the impulse along the axon."
    ]},
    {type:"input",key:"trace",heading:"Follow one action potential",paragraphs:[
      "Start at the dashed resting level in the graph. The rise from −70 mV to +30 mV is depolarisation. From the peak, the voltage falls back towards −70 mV. That return is repolarisation. At zero the inside and outside are at the same potential, but zero is not the resting level.",
      "The trace then dips to −80 mV. The inside is now 10 mV more negative than at rest. This is hyperpolarisation. A greater change would be needed to reach the same threshold from this lower starting voltage. Finally the trace settles back at the resting level."
    ],figures:[{src:"/human-biology/f170-membrane-potential.svg",width:320,height:242,compact:true,alt:"Membrane potential at one point over four milliseconds. It starts at −70 mV, peaks at +30 mV, falls to −80 mV and returns to −70 mV. A dashed line marks the starting level.",caption:"Illustrative readings at one point on an axon. Read time from left to right."}]},
    {type:"ask",id:"baseline",q:kit.choice("baseline","Interpret","The voltage is falling after the peak. It passes −20 mV on its way back to a resting level of −70 mV. Which description fits this point?",1,[
      ["Hyperpolarisation, because the reading is below zero.","Compare the reading with rest. −20 mV is still above −70 mV."],
      ["Repolarisation, because the reading is moving towards rest.",""],
      ["Depolarisation, because the reading is still above rest.","Direction matters. The voltage is falling from its peak."]
    ],"At −20 mV the voltage is moving back towards its resting level. It has not fallen below that level.",["Use both the direction of change and the starting voltage."],"Trace the falling section from the peak.")},
    {type:"ask",id:"different-rest",heading:"Try it yourself",q:window.KeystoneHumanTeaching.written(
      "Two recordings reach −72 mV after their peaks. Axon A was resting at −65 mV. Axon B was resting at −75 mV. A student labels both points hyperpolarisation. Judge each label, using the readings.",
      ["A is 7 mV more negative than its resting level, which supports hyperpolarisation.","B is 3 mV less negative than its resting level. Its reading does not show hyperpolarisation.","Use each axon's own resting level as the reference."],
      "A has passed below its resting level, from −65 mV to −72 mV, so the label fits. B at −72 mV is still above its resting level of −75 mV. If it is falling from its peak it is repolarising at that point. A negative voltage alone does not establish hyperpolarisation.",
      ["Where is −72 mV relative to each resting level?"]
    )}
  ]);
})();
