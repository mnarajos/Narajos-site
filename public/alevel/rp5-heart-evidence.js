(function () {
  "use strict";
  const credit = `<a href="https://ndownloader.figshare.com/files/10205721">Lotta Arborelius, <em>Dissection manual for porcine heart</em></a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>; photograph extracted from page 7.`;
  const photograph = `<figure class="osm-figure"><img src="/assets/required-practicals/rp5-porcine-right-ventricle.jpg" width="650" height="612" alt="Dissected pig heart, opened to show the right ventricle. A gloved finger holds up one cusp of the tricuspid valve. Pale strands and red muscle are visible around the opened chamber."><figcaption>Opened porcine right ventricle; a finger holds one tricuspid valve cusp. ${credit}</figcaption></figure>`;
  const context = `<p>The source identifies this opened chamber as the <strong>right ventricle</strong> and the tissue held up by the finger as a cusp of the tricuspid valve. The cut changes the heart's original arrangement. No scale or pressure measurements are supplied.</p>${photograph}`;
  const teaching = `<p>The atrioventricular valves lie between atria and ventricles. During ventricular contraction, a pressure difference closes them and helps prevent backflow into the atria. Chordae tendineae attach the cusps to papillary muscles and help prevent the cusps inverting into the atria.</p><p>A dissection exposes structures, but the cuts change their positions. A still photograph alone does not show blood flow, pressure or valve movement. Use the source orientation and compare it with intact-heart diagrams.</p>`;
  const tasks = {
    "challenge-observe": {route:"challenge", title:"Observe and infer", intro:context,
      prompt:"Which statement is directly supported by this still photograph and the supplied orientation?", kind:"choice",
      choices:[["cusp","A cusp is being held in an opened right ventricle"],["pressure","The right ventricular pressure is higher than the atrial pressure"],["flow","Blood is flowing through the tricuspid valve"],["measure","The ventricular wall is 12 mm thick"]],answer:"cusp",
      hints:["Separate the supplied identification and visible tissue from quantities or movement not measured here."],
      correct:"The supplied source identifies the held tissue as a tricuspid cusp in the opened right ventricle. A still image gives no pressure, flow or calibrated wall thickness.",
      retry:"Use the supplied orientation and visible structures. A still photograph has no flow, pressure or scale measurement.",
      model:"The source identifies the opened chamber and the held cusp. The photograph alone cannot establish pressure, flow or an absolute thickness.",next:"challenge-function"},
    "challenge-function": {route:"challenge", title:"Connect structure and function", intro:context,
      prompt:"Explain how the tricuspid valve and its supporting structures help maintain one-way flow when the ventricle contracts. Distinguish this explanation from what the photograph directly shows.",kind:"written",
      hints:["Use pressure, valve cusps and their support; a static image cannot show a working valve."],
      criteria:"Explain that a pressure difference closes the atrioventricular valve, limiting backflow to the atrium; explain that chordae and papillary muscles help prevent cusp inversion; identify that the photograph does not show working pressure or flow.",
      model:"As ventricular pressure rises above atrial pressure, the tricuspid cusps close, limiting backflow to the right atrium. Chordae tendineae attached to papillary muscles help prevent the cusps inverting into the atrium. The photograph shows exposed tissue, but does not show the pressure difference or valve movement; these are functional explanations using anatomical knowledge.",next:"challenge-evidence"},
    "challenge-evidence": {route:"challenge",title:"Evaluate a comparison",intro:`${context}<p>A learner says, “The left ventricle must have a thicker wall because the red cut edge on this photograph looks thick.”</p>`,
      prompt:"Evaluate the claim and suggest evidence that would strengthen a comparison between the ventricular walls.",kind:"written",
      hints:["How many chambers are shown and measured? Consider cut angle and what must be compared."],
      criteria:"Recognise that this image is identified as the right ventricle and does not measure both wall thicknesses; propose comparable measurements in identified regions, perpendicular to each wall, with a scale and repeat observations; do not infer the comparison from this image alone.",
      model:"This is the opened right ventricle, not a measured comparison with the left. A cut face can look different with cutting angle, location and deformation. Identify both ventricular walls and measure comparable regions perpendicular to their surfaces with a scale; repeat at stated positions and compare additional hearts where feasible. A single unscaled image cannot establish the difference.",next:"challenge-design"},
    "challenge-design": {route:"challenge",title:"Plan a dissection record",intro:context,
      prompt:"Plan a biological drawing and accompanying notes that would let another student distinguish your observations from your interpretation. Include one limitation of the evidence.",kind:"written",
      hints:["Think about an outline, structures you can identify, source orientation and how to report uncertainty."],
      criteria:"Describe a large clear outline and labels for structures reliably identified in the actual specimen, using straight unambiguous lines; give the view and tissue source; separate visible features from inferred function; identify a limitation such as altered positions after cutting or lack of scale.",
      model:"Make a large, clear single-line outline of the visible chamber and cut faces. Give the specimen and view, then label only structures identified confidently, using straight lines that meet their features. Record what is visible separately from the valve's inferred function. The dissection has changed the original arrangement, and this photograph supplies no scale; a drawing cannot establish a measurement or pressure difference.",next:null},
    "learn-reteach": {route:"learn",title:"Revisit heart structures",intro:teaching,
      prompt:"What can a still photograph of an opened heart directly establish?",kind:"choice",
      choices:[["structure","The visible arrangement of exposed tissue in that prepared specimen"],["flow","The direction and speed of blood flow during contraction"],["pressure","The pressure in each chamber"]],answer:"structure",
      hints:["Which feature is visible without observing a working heart or taking measurements?"],
      correct:"The image records exposed structure in that preparation. Flow and pressure need separate evidence.",retry:"Consider what can be observed in a still, dissected specimen.",model:"A still image shows exposed tissue in the prepared specimen; it does not directly measure pressure or flow.",next:null}
  };
  window.RP5HeartEvidence = window.NarajosLearningPilot.create({
    practicalId:"practical-5",pageHeadingId:"rp5-page-heading",topicHref:"#topic-a3",showTopicLink:false,singleReteach:true,
    storagePrefix:"narajos.rp5-heart-evidence.v1.",tasks,
    routeInfo:{learn:{title:"Learn",description:"Revisit heart structure and observation.",first:"learn-reteach"},challenge:{title:"Challenge",description:"Interpret an unfamiliar dissection view.",first:"challenge-observe"}},
    previousTask:{"challenge-function":"challenge-observe","challenge-evidence":"challenge-function","challenge-design":"challenge-evidence"},
    teaching,targetedTeaching:()=>teaching,reteachTarget:()=>"learn-reteach"
  });
})();
