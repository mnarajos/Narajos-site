// Independent Practice: point-by-point self-review. Each "Review answer" holds its model
// points (div.model-points: optional group titles, then lists of short points). This turns
// each point into a tick box and reports one count per question, so the student can
// self-mark quickly. Nothing is marked automatically. Without this script the points
// remain plain lists.
const storeKey = "narajos-alevel-model-points-v2";
let all = {};
try { all = JSON.parse(localStorage.getItem(storeKey)) || {}; } catch { all = {}; }
const save = () => { try { localStorage.setItem(storeKey, JSON.stringify(all)); } catch { /* ticks stay on the open page */ } };

for (const set of document.querySelectorAll("div.model-points[data-model-points]")) {
  const items = [...set.querySelectorAll("li")];
  const ticks = all[set.dataset.modelPoints] ||= items.map(() => false);
  const group = document.createElement("fieldset");
  group.className = "model-points-check";
  const legend = document.createElement("legend");
  legend.textContent = "Mark your answer";
  const guide = document.createElement("p");
  guide.className = "model-points-guide";
  guide.textContent = "Tick each point you made. Different correct wording counts. Underlined words are essential.";
  const result = document.createElement("p");
  result.className = "model-points-result";
  result.setAttribute("role", "status");
  const show = () => { result.textContent = "You ticked " + ticks.filter(Boolean).length + " of " + items.length + ". This is your own review; the site has not marked your writing."; };
  group.append(legend, guide);
  let index = 0;
  for (const child of [...set.children]) {
    if (child.matches("p.model-points-group")) { group.append(child); continue; }
    for (const item of child.querySelectorAll("li")) {
      const at = index++;
      const row = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = Boolean(ticks[at]);
      box.onchange = () => { ticks[at] = box.checked; save(); show(); };
      const text = document.createElement("span");
      text.append(...item.childNodes);
      row.append(box, text);
      group.append(row);
    }
  }
  group.append(result);
  if (ticks.some(Boolean)) show();
  set.replaceWith(group);
}
