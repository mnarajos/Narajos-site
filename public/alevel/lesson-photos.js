/* Clinical and laboratory photographs in the A-level Learn pages.
 * Each sits after the figures of the same note group. No visible credit line.
 * Key: topic/concept/note group. Files are in /assets/clinical-photos/.
 */
(function () {
 "use strict";
 const photos = {
  "streak-plate": {
   file: "streak-plate-aseptic", width: 800, height: 800,
   alt: "A scientist in gloves and safety glasses holds a Petri dish with the lid raised slightly and draws a sterile loop across the agar in a four-sector streak pattern. A Bunsen flame burns beside her. Labels name the lid, the loop, the streak pattern, flaming the loop between sectors and the disinfected bench.",
   caption: "Streaking a plate with aseptic technique: the lid is raised only a little and the loop is sterilised between sectors."
  },
  "vaccination-injection": {
   file: "vaccination-injection", width: 640, height: 640,
   alt: "A healthcare worker in blue gloves injects a syringe into the upper arm of a person seen from behind."
  },
  "oral-polio": {
   file: "oral-polio-vaccine", width: 640, height: 640,
   alt: "A health worker drops a vaccine from a dropper into the open mouth of a toddler held by his mother.",
   caption: "A vaccine can be given by injection or as oral drops."
  }
 };
 const placements = {
  "a4/aseptic/0": ["streak-plate"],
  "a2/vaccines/0": ["vaccination-injection", "oral-polio"]
 };
 window.ALevelLessonPhotos = {
  render(topic, concept, group) {
   const names = placements[topic + "/" + concept + "/" + group];
   return names ? names.map(name => {
    const p = photos[name];
    return `<figure class="kc-visual"><div class="kc-visual-art kc-visual-art-compact"><img src="/assets/clinical-photos/${p.file}.webp" width="${p.width}" height="${p.height}" alt="${p.alt}" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></div>${p.caption ? `<figcaption>${p.caption}</figcaption>` : ""}</figure>`;
   }).join("") : "";
  }
 };
})();
