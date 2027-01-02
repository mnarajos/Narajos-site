/* Looping animations (see /assets/lesson-animation.js) in the A-level Learn pages.
 * Each one sits directly above the still figure of the same note group, stacked.
 * The still figures stay: they are removed only when the teacher decides the
 * animation covers them completely. Key: topic/concept/note group.
 */
(function () {
 "use strict";
 const placements = {
  // Above "Two routes down a concentration gradient" and "A carrier changes shape".
  "a2/diffusion/0": ["membrane-simple-diffusion", "membrane-channel-protein", "membrane-glucose-carrier"],
  // Above "Glucose absorption in the ileum" in the Key idea of Active transport and co-transport
  // ("key": a step-by-step lesson's Key idea figure), and above "Sodium–glucose co-transport" (Absorption in the ileum).
  "a2/active/key": ["membrane-cotransport-ileum"],
  // "step2": above the still figure in the lesson step "How the carrier works" (steps count from 0).
  "a2/active/step2": ["membrane-active-transport"],
  // Above "Sodium–glucose co-transport" and "Micelles deliver lipid products": co-transport, then micelles.
  "a3/absorption/0": ["membrane-cotransport-ileum", "micelle-lipid-absorption"],
  // Above "Lipid absorption into a lacteal".
  "a3/absorption/1": ["lipid-absorption-lacteal"],
  // Above "Lipid and protein digestion".
  "a3/digestion/1": ["lipid-digestion-micelle-formation"],
  // Above "Phospholipids in water".
  "a1/lipids/1": ["lipid-structures-in-water"],
  // In "Review key knowledge" (collapsed) above "Net water movement across a membrane".
  // The visible Learn steps carry the U-tube animation (exam-skills.js, osmosis-theory-pilot.js).
  "a2/osmosis/1": ["osmosis-red-blood-cells-ks5", "osmosis-plant-cells-ks5"],
  // Above "Follow the osmosis chain".
  "a2/osmchain/1": ["osmosis-plant-cells-ks5"],
  // After the numbered explanation, above "Maintaining the resting potential": the overview first, then the pump in detail.
  "a6/resting/1": ["axon-resting-potential", "membrane-sodium-potassium-pump"],
  // Above "An action potential over time": one place on the membrane, then positive feedback and the action potential moving along.
  "a6/actionpot/0": ["axon-voltage-gated-channels", "axon-action-potential-propagation"],
  // After the numbered explanation, above "Conduction along a myelinated axon": both axons side by side, then why.
  "a6/speed/0": ["axon-conduction-side-by-side", "axon-myelin-insulation"],
  // Above "The refractory region and impulse direction": one direction and the maximum frequency, then why (one place on the membrane).
  "a6/speed/1": ["axon-refractory-period", "axon-refractory-mechanism", "beyond-spec:sodium-channel-inactivation"],
  // Above "Calcium triggers transmitter release" (the synapse lesson has named note groups; see index.html).
  "a6/synapse/0": ["synapse-calcium-channels"],
  // Above "Induced fit at the active site".
  "a1/enzymes/1": ["enzyme-binding"],
  // The author's own clips (credit "Author's own video"). Tropisms: after the notes on IAA. Species: after the courtship notes.
  "a6/tropisms/1": ["own-seedlings-turning-timelapse"],
  "a6/homeo/0": ["own-thermal-imaging-camera"],
  "a3/insects/1": ["own-locust-on-glass-underside"],
  "a4/species/0": ["own-fallow-deer-rut-new-forest"]
 };
 window.ALevelLessonAnimations = {
  render(topic, concept, group) {
   const names = placements[topic + "/" + concept + "/" + group];
   // "beyond-spec:name" places a closed Beyond Spec disclosure (see /assets/beyond-spec.js) after the animation it extends.
   return names ? names.map(name => name.startsWith("beyond-spec:")
    ? `<beyond-spec resource="${name.slice(12)}"></beyond-spec>`
    : `<lesson-animation resource="${name}"></lesson-animation>`).join("") : "";
  }
 };
})();
