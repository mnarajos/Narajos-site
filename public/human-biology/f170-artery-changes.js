/* F170 2.1.3. Distinguish a narrowing of the lumen from local widening of an artery. */
(function () {
  "use strict";
  const key = "f170/2.1.3.arteries";
  const lesson = {
    title: "How do narrowing and widening affect an artery?",
    goal: "Use the shape and location of an artery change to explain its possible consequences.",
    practice: "2.1.3", revision: 2,
    explain: ["An artery carries blood away from the heart. Its wall withstands pressure and its lumen is the space through which blood flows. The aorta receives blood from the left ventricle for the body. The pulmonary arteries carry blood from the right side of the heart towards the lungs."],
    takeHome: [
      "An atherosclerotic plaque can narrow an artery’s lumen and limit the blood supply to tissue beyond it.",
      "An aneurysm is a local widening where the artery wall bulges. A weakened wall can rupture.",
      "Identify the vessel from its route. A bulge can occur in the aorta or in a pulmonary artery; its outline alone cannot distinguish them."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type: "input", key: "plaque", heading: "Which part of the artery has changed?", paragraphs: [
      ...lesson.explain,
      "In atherosclerosis, a plaque forms in the artery wall and can project into the lumen. If a coronary artery narrows, it may supply enough oxygen to heart muscle at rest but be unable to meet a rise in demand during exercise. The person may experience chest pain during exertion."
    ], figures: [{src:"/human-biology/artery-plaque-comparison.svg",width:280,height:230,compact:true,alt:"Two schematic artery cross-sections of equal outer diameter. In the second, a plaque inside the artery wall pushes the unbroken inner lining into the lumen, leaving less room for blood to pass.",caption:"The plaque is inside the artery wall, under its lining. Compare the open space inside each artery. The outer diameter alone would miss this narrowing."}]},
    {type: "input", key: "angiogram", heading: "What does a blocked coronary artery look like?", paragraphs: [
      "A coronary angiogram is an X-ray image of the coronary arteries. A dye is put into the blood so that the inside of the arteries shows up. If an artery is blocked, little or no dye passes the blockage, so the artery beyond it does not show.",
      "A stent is a small tube that holds an artery open. In the images below, compare the area beyond the blockage before and after a stent was put in."
    ], figures: [{src:"/assets/catchup-photos/coronary-artery-before-after-stent.webp",width:704,height:1286,
      alt:"Two black and white X-ray images of coronary arteries, which show as dark lines. Image A, before treatment, has a label where one artery is blocked, and the area to its right has almost no vessels showing. Image B, after treatment, has a label at the stent, and long branching vessels now show in that area.",
      caption:"Coronary angiograms (X-ray images) of arteries in one patient's heart. They show where the dye flows. They do not show the plaque or the heart muscle directly.",
      credit:"Case courtesy of Stefan Tigges, rID 179591",licenceName:"CC BY-NC-SA 3.0",adaptation:"Cropped, joined, labelled and converted to WebP",site:"https://radiopaedia.org/",siteName:"Radiopaedia.org",
      source:"https://radiopaedia.org/cases/179591",licence:"https://radiopaedia.org/licence"}]},
    {type: "input", key: "bulge", heading: "Why can a wider artery be dangerous?", paragraphs: [
      "An aneurysm is a local widening of the vessel. A weakened area of wall bulges out under the pressure of blood. An aneurysm may cause no symptoms while intact. If it ruptures, blood escapes from the vessel and severe internal bleeding can follow.",
      "In the figure the vessel is the aorta. A similar local widening in an artery carrying blood from the right ventricle to the lungs would be a pulmonary artery aneurysm. Trace where the blood is going before naming the vessel."
    ], figures: [{src:"/human-biology/f171-aorta-local-widening.svg",width:280,height:335,compact:true,alt:"Two simplified side views of the aorta. One has parallel sides and the other has a local outward bulge.",caption:"A local widening changes the outline of the wall. This view cannot tell us whether or when the wall will rupture."}]},
    {type: "ask", id: "vessel", q: kit.choice("vessel", "Locate", "An image shows a local outward bulge in the artery leading from the right ventricle towards the lungs. Which finding fits?", 1, [
      ["An aortic aneurysm.", "The aorta leaves the left ventricle and supplies the body."],
      ["A pulmonary artery aneurysm.", ""],
      ["A coronary plaque narrowing the lumen.", "The vessel route and the outward bulge both differ from a coronary plaque."]
    ], "The route identifies the pulmonary artery. The outward bulge supports an aneurysm.", ["Use the vessel route and the direction of the wall change."], "Trace blood away from the two ventricles.")},
    {type: "ask", id: "compare", heading: "Try it yourself", q: window.KeystoneHumanTeaching.written(
      "Two findings are reported during an investigation of chest pain on exertion: a plaque narrowing a coronary artery, and an intact outward bulge in the aorta. Explain how the plaque could link to the pain. Explain a different possible consequence of the bulge and one limit of the report.",
      ["Follow the coronary blood supply to the heart muscle.", "A narrowed lumen can limit oxygen delivery when the muscle’s demand increases.", "The bulging wall could rupture and bleed. Its appearance alone cannot establish that rupture will occur or identify the cause of the pain."],
      "The coronary artery supplies the heart muscle. During exertion the muscle needs more oxygen, and restricted flow through the narrowed lumen may cause a shortfall and pain. The aortic bulge poses a different risk: a weakened wall could tear and bleed internally. The report describes an intact bulge; it does not show a rupture or prove which finding caused the pain.",
      ["For the plaque, consider the tissue beyond it. For the bulge, consider the artery wall itself."]
    )}
  ]);
})();
