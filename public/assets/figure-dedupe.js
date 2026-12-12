// Some lessons drew the same diagram more than once (in the opening model,
// beside the key idea and in a worked example). Keep the first copy and
// replace later identical copies with a short pointer back to it. Diagrams
// that differ in any label, value or state are kept.
const figureSelector = "figure, .catchup-picture, .ks3-diagram, .ks3-illustration";
function figureSignature(figure) {
  const copy = figure.cloneNode(true);
  copy.querySelectorAll("button, [role=status], .ks3-model-report, .ks3-model-controls").forEach(node => node.remove());
  return copy.innerHTML.replace(/\s(id|class|style|aria-[a-z]+|role|tabindex|data-[a-z-]+)="[^"]*"/g, "").replace(/\s+/g, " ").replace(/> </g, "><");
}
// A repeated diagram inside a step-through model goes with its buttons.
function unitFor(figure, first) {
  const widget = figure.closest(".catchup-model");
  return widget && !widget.contains(first) ? widget : figure;
}
export function removeRepeatedFigures(model) {
  const seen = new Map();
  const figures = [...model.querySelectorAll(figureSelector)]
    .filter(figure => !figure.parentElement.closest(figureSelector) && !figure.closest("[data-catchup-check]"));
  for (const figure of figures) {
    // Already removed along with a repeated model that contained it.
    if (!figure.isConnected) continue;
    const signature = figureSignature(figure);
    const first = seen.get(signature);
    if (!first) { seen.set(signature, figure); continue; }
    // A repeated photo in an optional disclosure needs no pointer.
    const disclosure = figure.closest("details");
    if (disclosure && disclosure !== first.closest("details") && disclosure.querySelectorAll(figureSelector).length === 1) {
      disclosure.remove();
      continue;
    }
    // Point back when the example depends on the picture, or when the first
    // copy is in a model that can be switched to show something else.
    const state = first.closest(".ks3-explore")?.querySelector(".ks3-model-button")?.textContent;
    if (!state && !figure.closest(".school-worked-example")) { unitFor(figure, first).remove(); continue; }
    // Name every diagram the pointer stands in for (a model can hold several).
    const unit = unitFor(figure, first);
    const titleOf = item => {
      const caption = item.querySelector("figcaption");
      return (caption?.querySelector("strong")?.textContent || caption?.firstChild?.textContent || "").trim();
    };
    const title = (unit === figure ? [first] : [...unit.querySelectorAll(figureSelector)].filter(item => !item.closest("details")))
      .map(titleOf).filter(Boolean).join(" and ");
    // Two neighbouring copies (such as before and after) share one pointer.
    const previous = figure.previousElementSibling;
    if (previous?.matches(".ks3-figure-ref") && previous.dataset.state === (state || "")) {
      previous.dataset.titles += "|" + title;
      const titles = previous.dataset.titles.split("|").filter(Boolean);
      previous.textContent = "See the diagrams above (" + titles.join(" and ") + ")" + (state ? ", with “" + state + "” selected." : ".");
      unitFor(figure, first).remove();
      continue;
    }
    const note = document.createElement("p");
    note.className = "ks3-figure-ref";
    note.dataset.state = state || "";
    note.dataset.titles = title;
    note.textContent = (title.includes(" and ") ? "See the diagrams above" : "See the diagram above") + (title ? " (" + title + ")" : "") + (state ? ", with “" + state + "” selected." : ".");
    unit.replaceWith(note);
  }
}

