/* OCR F170 2.1.3. Connect a structural defect to the route of blood. */
(function () {
  "use strict";
  const key = "f170/2.1.3.defects";
  const lesson = {
    title: "How does a heart defect change the route of blood?",
    goal: "Distinguish atrial and ventricular septal defects from faulty valves, then use pressure to explain a consequence.",
    practice: "2.1.3",
    revision: 1,
    explain: ["Follow a red blood cell returning from the lungs. It enters the left atrium, moves through a valve to the left ventricle and is pumped into the aorta. The septum separates the right and left sides of the heart. Valves open and close as pressures change, helping blood move forwards."],
    takeHome: [
      "An atrial septal defect connects the atria. A ventricular septal defect connects the ventricles.",
      "With a sizeable ventricular opening after birth, higher left-sided pressure can send extra blood towards the lungs and increase the heart’s workload.",
      "A narrowed valve restricts forward flow. A valve that fails to close tightly allows blood to flow back when the pressure difference reverses."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "wall", heading: "Which chambers does the opening connect?", paragraphs: [
      ...lesson.explain,
      "A hole in the wall between the two receiving chambers is an atrial septal defect (ASD). A hole between the two pumping chambers is a ventricular septal defect (VSD). The chamber names locate the defect. Its size and the pressures on either side influence its effect.",
      "Take care with the name. OCR’s specification calls a VSD a ‘ventral septal defect’. This is a mistake: ventral means ‘on the front side’. The hole is between the ventricles, so write ‘ventricular septal defect’."
    ]},
    {type: "input", key: "pressure", heading: "Why can more blood reach the lungs?", paragraphs: [
      "Imagine a sizeable VSD after birth. During contraction, pressure in the left ventricle is higher than in the right. Some blood passes through the opening into the right ventricle. It then goes to the lungs again instead of going straight to the body.",
      "Blood moving from the left side of the heart to the right side through a hole like this is called a left-to-right shunt. It increases pulmonary blood flow, which means more blood flows through the lungs.",
      "Extra flow through the lungs returns to the left side. The heart must handle this extra volume. Breathlessness or fatigue can result when the defect is large. A small defect may produce few symptoms."
    ]},
    {type: "ask", id: "chambers", q: kit.choice("chambers", "Locate", "A scan shows blood crossing from the left atrium to the right atrium. Which structure has the abnormal opening?", 1, [
      ["The wall between the ventricles.", "Both ends of the observed flow are in the receiving chambers."],
      ["The wall between the atria.", ""],
      ["The valve between the left atrium and left ventricle.", "That valve connects chambers on the same side."]
    ], "The flow crosses the atrial septum. The locations of its start and end identify the opening.", ["Trace the start and end of the observed flow."], "Return to the two receiving chambers.")},
    {type: "input", key: "valve", heading: "How does a faulty valve change flow?", paragraphs: [
      "A narrowed valve may fail to open fully. The chamber behind it must generate more pressure to move blood through the smaller opening. A leaking valve has a different effect: blood can return through a gap when the valve should be closed.",
      "For example, if the valve between the left ventricle and aorta leaks, some blood returns from the aorta as the ventricle relaxes. Part of the next contraction pumps blood that has already passed through once."
    ], figures: [{src:"/human-biology/valve-repair.svg",width:280,height:604,compact:true,alt:"A section through the whole heart, showing all four chambers, drawn twice while the ventricles relax. Before repair, the leaflets of the valve between the left ventricle and the aorta leave a gap, and some blood flows back from the aorta into the ventricle. After repair, the leaflets meet and no blood flows back.",caption:"Find the gap between the leaflets in the first drawing. Blood flows back through it from the aorta as the ventricles relax, even though the walls between the chambers are intact."}]},
    {type: "ask", id: "leak", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "During left ventricular contraction, a scan shows some blood moving into the left atrium. The atrial and ventricular septa are intact. Identify the fault that fits, explain the direction of flow and predict an effect on blood delivered to the aorta for the same volume leaving the ventricle.",
      ["The valve between the left atrium and ventricle does not seal fully.", "During contraction ventricular pressure exceeds atrial pressure, so blood can flow back through the gap.", "Some of the ejected volume goes to the atrium, leaving less to reach the aorta."],
      "A leak in the left atrioventricular (mitral) valve fits the scan. When the left ventricle contracts, its higher pressure drives some blood through the poorly closed valve into the atrium. If the same total volume leaves the ventricle, a smaller proportion goes forwards to the aorta.",
      ["Which structure normally closes between these two chambers during ventricular contraction?"]
    )}
  ]);
})();
