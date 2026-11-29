import { identifyCatchupYear, mountJourney } from "./school-catchup-journey.js";
import { createWritingPractice, year9Writing } from "./school-catchup-writing.js";
import { year9 } from "./school-catchup-year9.js";
import { year9OpeningSupplement, year9Visual } from "./school-catchup-visuals.js";
import { gcseCatchup } from "./gcse-catchup-data.js";
import { gcseVisual } from "./gcse-catchup-visuals.js";
import { readableGcseFigure } from "./gcse-more-step-visuals.js";

const params = new URLSearchParams(location.search);
const id = params.get("topic");
if (Object.hasOwn(year9, id) || Object.hasOwn(gcseCatchup, id)) {
  const senior = Object.hasOwn(gcseCatchup, id);
  const lesson = senior ? gcseCatchup[id] : year9[id];
  const back = senior && params.get("year") === "11" && [ "B5", "C4" ].includes(lesson.code) ? 11 : lesson.year;
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  const canonical = new URL(canonicalLink.href);
  canonical.searchParams.set("topic", id);
  if (senior && id !== "salt-electrolysis") canonical.searchParams.set("year", lesson.year);
  canonicalLink.href = canonical.href;
  const breadcrumb = document.querySelector(".school-breadcrumb");
  breadcrumb.href = id === "salt-electrolysis" ? "/gcse/#topic-c4" : "/science-catch-up/?year=" + back;
  breadcrumb.textContent = id === "salt-electrolysis" ? "← GCSE Chemistry · C4" : "← Year " + back + " topics";
  document.querySelector("[data-lesson-breadcrumb]").textContent = lesson.title;
  identifyCatchupYear(back);
  const host = document.querySelector("[data-catchup-lesson]");
  const model = document.createElement("section");
  model.className = "practice-card ks3-lesson";
  model.id = "catchup-evidence";
  const heading = document.querySelector("h1");
  heading.textContent = lesson.title;
  document.title = lesson.code + " · " + lesson.title + " | Narajos";
  const code = document.createElement("p");
  code.className = "school-code";
  code.textContent = lesson.code;
  heading.before(code);
  const title = document.createElement("h2");
  title.textContent = "Catch-up notes";
  const notice = document.createElement("p");
  notice.textContent = lesson.notice;
  const idea = document.createElement("p");
  const label = document.createElement("strong");
  label.textContent = "The key idea. ";
  idea.append(label, lesson.idea);
  model.append(title, notice);
  const visual = senior ? readableGcseFigure(() => gcseVisual(lesson.visual)) : year9Visual(id);
  if (visual) model.append(visual);
  if (!senior && lesson.visual) {
    const [caption, columns, rows] = lesson.visual;
    const box = document.createElement("div");
    box.className = "writing-data";
    const table = document.createElement("table");
    table.className = "school-lesson-table";
    table.createCaption().textContent = caption;
    const headings = table.createTHead().insertRow();
    for (const text of columns) {
      const column = document.createElement("th");
      column.scope = "col";
      column.textContent = text;
      headings.append(column);
    }
    const body = table.createTBody();
    for (const row of rows) {
      const tr = body.insertRow();
      for (const text of row) tr.insertCell().textContent = text;
    }
    box.append(table);
    if (visual && id !== "cell-structures" && id !== "gas-exchange") {
      const tableView = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "Read the table";
      tableView.append(summary, box);
      model.append(tableView);
    } else model.append(box);
  }
  model.append(idea);
  if (!senior) {
    const supplemental = year9OpeningSupplement(id);
    if (supplemental) model.append(supplemental);
  }
  const earlier = lesson.earlier ? [lesson.earlier[0], "/science-catch-up/lesson/?topic=" + lesson.earlier[1]] : {
    osmosis: ["States of matter", "/ks3/lesson/?topic=states-of-matter&guided=1"],
    "active-transport": ["Osmosis and partially permeable membranes", "/science-catch-up/lesson/?topic=osmosis"],
    "gas-exchange": ["How blood carries oxygen to the muscles", "/ks3/lesson/?topic=the-body&guided=1"],
    "ionic-conduction": ["Atomic number, isotopes and ions", "/science-catch-up/lesson/?topic=atomic-number"]
  }[id];
  if (earlier) {
    const prerequisite = document.createElement("details");
    const summary = document.createElement("summary");
    const link = document.createElement("a");
    summary.textContent = "Revisit an earlier idea";
    [link.textContent, link.href] = earlier;
    prerequisite.append(summary, link);
    model.append(prerequisite);
  }
  if (lesson.higher) {
    const extension = document.createElement("details");
    const summary = document.createElement("summary");
    const detail = document.createElement("p");
    if (Array.isArray(lesson.higher)) {
      const [label, prompt, answer] = lesson.higher;
      summary.textContent = label;
      detail.textContent = prompt;
      const worked = document.createElement("details");
      const reveal = document.createElement("summary");
      reveal.textContent = "Check your reasoning";
      const reasoning = document.createElement("p");
      reasoning.textContent = answer;
      worked.append(reveal);
      // Question-specific diagrams can reveal the answer, so keep them with
      // the optional reasoning, never alongside the unanswered prompt.
      if (lesson.higherVisual) worked.append(lesson.higherVisual());
      worked.append(reasoning);
      extension.append(summary, detail, worked);
    } else {
      summary.textContent = "Higher Tier";
      detail.textContent = lesson.higher.replace(/^Higher Tier · /, "");
      extension.append(summary);
      if (lesson.higherVisual) extension.append(lesson.higherVisual());
      extension.append(detail);
    }
    model.append(extension);
  }
  host.replaceChildren(model);
  if (!senior && year9Writing[id]) {
    const extra = document.createElement("details");
    extra.className = "school-lesson-extras";
    const summary = document.createElement("summary");
    summary.textContent = "Practise writing a short explanation";
    extra.append(summary, createWritingPractice("9." + id, year9Writing[id]));
    host.append(extra);
  }
  mountJourney(model, model, {...lesson, id});
}
