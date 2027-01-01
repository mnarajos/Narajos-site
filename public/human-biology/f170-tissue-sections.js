/* OCR F170 2.1.3. Source, licence and accessible description accompany each teaching image. */
(function () {
  "use strict";
  const key = "f170/2.1.3.sections";
  const photos = {
    heartReference: {
      "src": "/assets/micrographs/hb-cardiac-muscle-reference.webp",
      "width": 900,
      "height": 507,
      "credit": "Berkshire Community College Bioscience Image Library",
      "licence": "CC0",
      "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Muscle_Tissue_Cardiac_Muscle_(27187637567).jpg",
      "alt": "Long bands of tissue run across the field alongside one another, separated by narrow gaps.",
      "caption": "Cardiac muscle reference slide. Follow the repeated bands across the field.",
      "creditDisclosure": true
    },
    heartFibrosis: {
      "src": "/assets/micrographs/hb-cardiac-fibrosis-close.webp",
      "width": 840,
      "height": 800,
      "credit": "Mikael Häggström",
      "licence": "CC0",
      "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Histopathology_of_interstitial_fibrosis_of_chronic_ischemic_heart_disease.jpg",
      "alt": "A stained section of heart wall. On the right, rounded dark pink cells are packed closely together. On the left and above them is a wide pale pink area of fine fibres.",
      "changes": "Cropped, enlarged and converted to WebP",
      "caption": "Heart muscle with a lot of fibrous tissue. The muscle cells are dark and rounded. The fibrous tissue is pale and wavy.",
      "creditDisclosure": true
    },
    lungReference: {
      "src": "/assets/micrographs/hb-normal-lung-bronchiole.webp",
      "width": 900,
      "height": 612,
      "credit": "Yale Rosen",
      "licence": "CC BY-SA 2.0",
      "licenceUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Normal_lung_(5414785258).jpg",
      "alt": "A folded airway opening with a continuous wall lies near the centre. Around it, numerous smaller spaces are separated by much thinner partitions.",
      "caption": "Normal lung section. The central bronchiole has a thicker wall than the alveoli around it.",
      "creditDisclosure": true
    },
    lungComparison: {
      "src": "/assets/micrographs/hb-lung-emphysema-comparison.webp",
      "width": 900,
      "height": 542,
      "credit": "Nephron",
      "licence": "CC BY-SA 3.0",
      "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Emphysema_low_mag.jpg",
      "alt": "The left part of the tissue field contains several broad open spaces with relatively few dividing walls. Toward the right, numerous smaller spaces have more dividing walls.",
      "caption": "Two regions of the same lung section. Compare the network of walls inside each region.",
      "creditDisclosure": true
    }
  };
  const lesson = {
    title: "What can heart and lung sections tell us?",
    goal: "Describe a visible tissue change and use it to explain a possible effect on organ function.",
    practice: "2.1.3", revision: 1,
    explain: ["A tissue section is a thin slice. A long muscle fibre can look like a band if the slice runs along it or a small profile if the slice cuts across it. Stains also change how structures look. Compare the arrangement of tissue before interpreting a difference in colour or shape."],
    takeHome: [
      "Look for tissue boundaries, the arrangement of fibres and the spaces between structures.",
      "Use the normal job of the tissue to explain a possible effect of an observed change.",
      "A single field shows a small part of an organ. Its appearance alone cannot measure the performance of the whole organ."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const lungTask = window.KeystoneHumanTeaching.written(
    "Compare the air spaces and partitions on the left and right of this field. Explain how the difference could affect oxygen transfer, then identify one conclusion about the person that this image alone cannot establish.",
    ["On the left, several larger spaces have fewer internal partitions. Many smaller divided spaces remain on the right.", "Loss of partitions removes some of the surface across which oxygen can diffuse into blood.", "The section alone cannot establish the person's blood oxygen level, symptoms or how much of the whole lung is affected."],
    "The left has larger joined spaces and fewer walls than the relatively preserved region on the right. Loss of walls in emphysema reduces the surface available for gas exchange. This could reduce oxygen transfer under comparable conditions. The image shows neither the person's oxygen level nor the extent of damage elsewhere. Other justified limits are valid.",
    ["Imagine tracing the walls that air touches in each part of the image."]
  );
  lungTask.photo = photos.lungComparison;
  kit.finish([
    {type:"input", key:"reference", heading:"How does the direction of a slice affect what you see?", paragraphs:lesson.explain, photos:[photos.heartReference]},
    {type:"input", key:"fibrous", heading:"What changes between bundles of heart muscle?", paragraphs:[
      "In the healthy section, the bands of muscle lie close together. In this section, there are wide areas of fibrous tissue between the bundles of muscle. Fibrous tissue is a type of connective tissue, like the tissue in a scar.","To spot fibrous tissue, look for fine, wavy fibres with few cells between them. The muscle cells are darker and packed closely together.","The healthy section was cut along the muscle cells, so they look like long bands. This section was cut across the cells, so each one looks like a small rounded shape.",
      "Heart muscle contracts to pump blood. Fibrous tissue does not contract like muscle, and a lot of it makes the wall of the heart stiffer. So the heart may fill with less blood. The section shows the structure of the tissue. It cannot show how much blood the heart pumps in a minute."
    ],photos:[photos.heartFibrosis],afterTable:[{src:"/human-biology/f170-heart-fibrosis.svg",width:320,height:373,compact:true,alt:"Drawing of the section above. Rounded heart muscle cells are packed closely together. A wide area of fibrous tissue, drawn as fine wavy lines, lies beside them.",caption:"A drawing of the same section. The muscle cells are cut across."}]},
    {type:"ask",id:"observation",q:kit.choice("observation","Distinguish","Which statement is a direct observation from the affected heart section?",1,[
      ["The left ventricle pumps less blood each minute.","Cardiac output needs a functional measurement."],
      ["There is fibrous tissue between the bundles of muscle.",""],
      ["The person becomes breathless during exercise.","A symptom needs separate evidence about the person."]
    ],"You can see the fibrous tissue in the image. Other tests are needed to show how the heart works and how the person feels.",["Which statement could you check by pointing to the image?"],"Revisit the affected heart section.")},
    {type:"input",key:"alveoli",heading:"Which spaces in a lung section take part in gas exchange?",paragraphs:[
      "Find the thick-walled bronchiole in the reference section and then look beyond its wall. Thin partitions surround many air spaces. These are alveoli. Their walls provide a large surface, close to capillary blood, across which oxygen can diffuse.",
      "Use the next image to compare two regions in one field. They are shown at the same magnification. The separate reference image was taken under different conditions, so apparent sizes on the two images cannot be compared directly."
    ],photos:[photos.lungReference]},
    {type:"ask",id:"lung-field",heading:"Try it yourself",q:lungTask}
  ]);
})();
