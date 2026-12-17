// Independent Practice: point-by-point self-review. Each "Review answer" holds its model
// answer as a list of points (ul.model-points). This turns the list into tick boxes with a
// count, so the student can record which points their written answer made. Nothing is
// marked automatically. Without this script the points remain a plain list.
const storeKey = "narajos-alevel-model-points-v1";
let all = {};
try { all = JSON.parse(localStorage.getItem(storeKey)) || {}; } catch { all = {}; }
const save = () => { try { localStorage.setItem(storeKey, JSON.stringify(all)); } catch { /* ticks stay on the open page */ } };

for (const list of document.querySelectorAll("ul.model-points[data-model-points]")) {
  const points = [...list.children].map(item => item.textContent);
  const ticks = all[list.dataset.modelPoints] ||= points.map(() => false);
  const group = document.createElement("fieldset");
  group.className = "model-points-check";
  const legend = document.createElement("legend");
  legend.textContent = "Compare your answer with the model points";
  const guide = document.createElement("p");
  guide.textContent = "Tick each point that your answer makes. The same idea in different correct wording counts.";
  const result = document.createElement("p");
  result.className = "model-points-result";
  result.setAttribute("role", "status");
  const show = () => { result.textContent = "You ticked " + ticks.filter(Boolean).length + " of " + points.length + " points. This is your own review; the site has not marked your writing."; };
  group.append(legend, guide);
  points.forEach((point, index) => {
    const row = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = Boolean(ticks[index]);
    box.onchange = () => { ticks[index] = box.checked; save(); show(); };
    row.append(box, document.createTextNode(point));
    group.append(row);
  });
  group.append(result);
  if (ticks.some(Boolean)) show();
  list.replaceWith(group);
}
