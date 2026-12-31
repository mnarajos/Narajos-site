/* Openly licensed photographs and figures from Wikimedia Commons for the coursework Learn lessons
   (F172 to F175). Each carries the credit and licence its source requires. Files are resized copies in
   /assets/micrographs/. The ultrasound image is cropped to remove the scanner's header text. */
(function () {
  "use strict";
  const commons = "https://commons.wikimedia.org/wiki/File:";
  window.KeystoneCourseworkPhotos = {
    karyotype: {
      src: "/assets/micrographs/hb-karyotype-trisomy21.webp", width: 720, height: 775,
      source: commons + "Down_Syndrome_Karyotype.png", credit: "National Human Genome Research Institute",
      licence: "Public domain", alt: "A karyotype diagram of human chromosomes arranged in numbered pairs from 1 to 22, plus the sex chromosomes. Chromosome 21 has three copies instead of two.",
      caption: "Count the copies of chromosome 21: three instead of two (trisomy 21). A karyotype shows changes in chromosome number."
    },
    coeliac: {
      src: "/assets/micrographs/hb-coeliac-biopsy.webp", width: 720, height: 638,
      source: commons + "Coeliac_path.jpg", credit: "Samir, English Wikipedia",
      licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      alt: "A stained micrograph of small-intestine lining from a person with coeliac disease. The surface folds are short and blunt instead of tall villi, and many small dark immune cells fill the tissue.",
      caption: "Compare with the tall villi in the diagram: here the villi are blunted, so less surface is available for absorption."
    },
    fluorescence: {
      src: "/assets/micrographs/hb-fluorescent-cells.webp", width: 512, height: 512,
      source: commons + "FluorescentCells.jpg", credit: "National Institutes of Health",
      licence: "Public domain", alt: "Cells on a black background. Each nucleus glows blue, a network of fibres glows green and the cell edges glow red.",
      caption: "Each colour is a different label: blue binds DNA in the nucleus, green labels microtubules and red labels actin. Unlabelled parts stay dark."
    },
    gel: {
      src: "/assets/micrographs/hb-gel-electrophoresis.webp", width: 720, height: 540,
      source: commons + "Gel_electrophoresis_2.jpg", credit: "Mnolf",
      licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      alt: "A gel lit with ultraviolet light, showing six vertical lanes of glowing pink DNA bands. The left lane has many evenly spaced bands of known sizes; the other lanes have fewer bands at different positions.",
      caption: "The left lane is a ladder of known fragment sizes. Compare how far each band has moved: bands further from the wells are smaller fragments."
    },
    bloodFilm: {
      src: "/assets/micrographs/hb-blood-film-lymphocyte.webp", width: 700, height: 460,
      source: "https://phil.cdc.gov/Details.aspx?pid=18862", credit: "CDC / Dr. Chandler Ballard, Public Health Image Library",
      licence: "Public domain",
      alt: "A stained blood film seen under a light microscope. Many pale pink red blood cells with lighter centres and no nucleus surround one larger white blood cell with a dark purple nucleus filling most of the cell.",
      caption: "Red cells have no nucleus and a paler centre. The larger cell with a dark round nucleus is a lymphocyte, a white blood cell. A blood film lets a scientist check cell size and shape."
    },
    sperm: {
      src: "/assets/micrographs/hb-sperm-stained.webp", width: 720, height: 540,
      source: commons + "Sperm_stained.JPG", credit: "Bobjgalindo",
      licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      alt: "A pink background with four stained human sperm cells. Each has a purple oval head and a long, very thin tail that trails away across the field.",
      caption: "Human sperm stained for a semen analysis. Each has a head holding the nucleus and one long tail. Technicians check how many sperm there are, how they move and what shape they are."
    },
    rabbitKits: {
      src: "/assets/micrographs/hb-himalayan-kits.webp", width: 720, height: 540,
      source: commons + "Chilled_and_Warm_Himalayan_rabbit_kits.JPG", credit: "SableSteel",
      licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      alt: "Two newborn rabbits held in an open hand. The one on the left has grey-brown patches on its fur. The one on the right is pale pink with no patches.",
      caption: "Two Himalayan rabbit kits. The one on the left was out of the nest at about 21 °C and has dark patches. The one on the right stayed in the nest at about 35 °C and is still pale. The pigment-producing enzyme is temperature-sensitive. Fur colour shows the effect on pigment production."
    },
    bloodTube: {
      src: "/assets/micrographs/hb-blood-tube.webp", width: 720, height: 270,
      source: commons + "Blood_Collection_Tube_01.JPG", credit: "AfroBrazilian",
      licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", changes: "Cropped",
      alt: "A blood collection tube lying on a wooden table. It has an orange cap, a clear upper part, a yellow lower part and a printed label with a reference number, a lot number and an expiry date.",
      caption: "A blood collection tube. The cap colour shows the additive inside. The label gives a reference and lot number and an expiry date. A sample also needs the patient's own details on its label."
    },
    ultrasound: {
      src: "/assets/micrographs/hb-ultrasound-12-weeks.webp", width: 720, height: 434,
      source: commons + "CRL_Crown_rump_length_12_weeks_ecografia_Dr._Wolfgang_Moroder.jpg", credit: "Wolfgang Moroder",
      licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", changes: "Cropped",
      alt: "A black-and-white ultrasound image of a foetus lying on its back at 12 weeks, with a dotted line measuring from the top of the head to the bottom.",
      caption: "A dating scan at about 12 weeks: the crown–rump length (the dotted line) is used to estimate how far the pregnancy has progressed."
    }
  };
})();
