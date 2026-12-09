// Generated photographs for GCSE catch-up steps. No credit line; a caption only where the photo needs one.
// Each entry adds one photograph under the teaching text of a step, after any figure already attached.
function figure(file, alt, caption) {
  const el = document.createElement("figure");
  el.className = "catchup-picture";
  const img = document.createElement("img");
  img.className = "catchup-photo";
  img.src = "/assets/clinical-photos/" + file + ".webp";
  img.width = 800;
  img.height = 800;
  img.alt = alt;
  img.loading = "lazy";
  el.append(img);
  if (caption) {
    const cap = document.createElement("figcaption");
    cap.append(document.createElement("span"));
    cap.firstChild.textContent = caption;
    el.append(cap);
  }
  return el;
}

const placements = [
  ["greenhouse", 0, "greenhouse-bottles",
    "Two clear plastic bottles stand on a windowsill beside a lit desk lamp. The left bottle has a lid and a thermometer inside it. The right bottle is open.",
    "A model: a closed bottle with a thermometer and an open bottle under the same lamp. A closed bottle also stops warm air escaping, so this is not an exact model of greenhouse gases."],
  ["potable-water", 1, "sedimentation-tank",
    "A large circular concrete tank holds water that is cloudy and grey on the left and darker and clearer on the right. A walkway with a rotating arm crosses part of the tank.",
    "A circular settling tank at a treatment works: suspended solids sink and clearer water flows off the top."],
  ["parallel-circuits", 2, "series-circuit-meters",
    "A battery pack, two lit lamps in holders and two multimeters stand on a black bench, joined by red and black leads.",
    "Two lamps in series with two meters."],
  ["circuit-resistance", 0, "lamp-ammeter-voltmeter",
    "A power supply, an analogue meter marked A, an analogue meter marked V and a lit lamp in a holder stand on a grey bench, joined by red and black leads.",
    "A bench set-up with a power supply, an ammeter, a voltmeter and a lamp."]
];

export function addGeneratedPhotos(gcseCatchup) {
  for (const [id, index, file, alt, caption] of placements) {
    const step = gcseCatchup[id]?.steps?.[index];
    if (!step) continue;
    const previous = step.visual;
    step.visual = () => {
      const group = document.createElement("div");
      const earlier = previous ? previous() : null;
      if (earlier) group.append(earlier);
      group.append(figure(file, alt, caption));
      return group;
    };
  }
}
