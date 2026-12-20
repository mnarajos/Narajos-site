/* OCR F173 section 2.1: use a known chamber volume and dilution to estimate red cell concentration. */
(function () {
  "use strict";
  const key = "f173/2.1.count";
  const lesson = {
    title: "How many red blood cells are in a microlitre?",
    goal: "Use repeat counts, chamber volume and dilution to estimate the concentration of erythrocytes.",
    revision: 1, practice: "a2",
    explain: ["A haemocytometer has a ruled grid beneath a cover glass. The area of a chosen grid region and the depth of the liquid above it are known. The number of erythrocytes (red blood cells) seen there is a count in a known volume. Two equal counts can represent different concentrations if the volumes differ."],
    takeHome: [
      "Grid area multiplied by chamber depth gives the volume represented by a count.",
      "For equal-sized regions, divide the mean count by one region's volume, or divide the total count by their combined volume.",
      "Multiply the diluted concentration by the dilution factor to recover the concentration in the original sample."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  kit.finish([
    {type:"input",key:"region",heading:"Turn a grid count into a concentration",paragraphs:[
      ...lesson.explain,
      "Diluting a crowded sample makes individual cells easier to distinguish. The dilution factor must be known. A 200-fold dilution contains one part original sample in 200 parts total, so a given volume contains about one two-hundredth as many cells as the same volume of the original sample.",
      "Compare counts from several equal-sized regions. Using a consistent boundary rule avoids double-counting cells on shared grid lines. Repeats help account for uneven distribution. A markedly different count is a reason to investigate before excluding it."
    ],figures:[{src:"/human-biology/cell-counting-chamber.svg",width:280,height:300,compact:true,alt:"A ruled grid in top view and a side view showing the depth of liquid beneath the cover glass. The area counted multiplied by the depth gives the sampled volume.",caption:"Use the area and depth together. The drawn cells illustrate the chamber and are separate from the numerical examples."}]},
    {type:"input",key:"worked",heading:"Which volume belongs with the mean?",paragraphs:[
      "Four equal regions of a fictional diluted sample contain 96, 104, 98 and 102 cells. Each region has an area of 0.04 mm² and a depth of 0.10 mm. Each count therefore represents 0.04 × 0.10 = 0.004 mm³.",
      "The mean is (96 + 104 + 98 + 102) ÷ 4 = 100 cells per region. The diluted concentration is 100 ÷ 0.004 = 25,000 cells per mm³. The original sample was diluted 200-fold, so its concentration is 25,000 × 200 = 5,000,000 cells per mm³. One mm³ equals one microlitre (µL), so the numerical value per µL is the same."
    ]},
    {type:"ask",id:"volume",q:kit.choice("volume","Interpret","A student adds the four counts and keeps the total of 400 cells. Which volume should go with that total?",2,[
      ["0.004 mm³, the volume of a single region.","Using all the cells with only one region's volume would give four times the concentration."],
      ["0.001 mm³, one fourth of a region's volume.","Adding counts represents more sample, so the corresponding volumes must also be added."],
      ["0.016 mm³, the volume of all four regions.",""]
    ],"Each of four regions contributes 0.004 mm³. Dividing 400 by 0.016 gives 25,000 cells per mm³, as in the mean method.",["How many regions contributed cells to the total?"],"Revisit the volume that belongs to each count.")},
    {type:"ask",id:"estimate",heading:"Try it yourself",q:window.KeystoneHumanTeaching.written(
      "A second sample was diluted 100-fold. Three equal grid regions contain 88, 96 and 92 red cells. Each region represents 0.002 mm³. Estimate the original concentration in cells per µL. A student says dilution means the final step is to divide by 100. Explain whether that is appropriate.",
      ["The mean is 92 cells per region. The diluted concentration is 92 ÷ 0.002 = 46,000 cells per mm³.", "Multiply by 100 to give 4,600,000 cells per µL in the original sample.", "The same volume of the original sample contains more cells than the diluted sample, so dividing would change the result in the wrong direction."],
      "The count total is 276 cells in 0.006 mm³, equivalent to a mean of 92 in 0.002 mm³. Either gives 46,000 cells per mm³ after dilution. Undoing the dilution gives 46,000 × 100 = 4.6 × 10⁶ cells per µL. The concentration must increase when converting back to the original sample.",
      ["Pair the mean with one region or the total with all three. Which sample is more concentrated?"]
    )}
  ]);
})();
