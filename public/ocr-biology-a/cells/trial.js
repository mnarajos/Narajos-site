(() => {
  "use strict";
  const lesson = window.OcrCellLesson;
  const tasks = lesson.tasks;
  const ids = Object.keys(tasks);
  const previousTask = {};
  ids.forEach((id, i) => { if (i) previousTask[id] = ids[i - 1]; });
  const pilot = window.NarajosLearningPilot.create({
    tasks, previousTask, practicalId: "cells", pageHeadingId: "lesson-heading",
    showTopicLink: false, topicHref: location.pathname,
    storagePrefix: `narajos.ocr-a.cells.${lesson.id}.v1.`,
    routeInfo: {learn: {title: "Learn", description: lesson.description, first: ids[0]}},
    teaching: lesson.reteach, reteachTarget: () => ids[0], singleReteach: true
  });
  let unmount = () => {};
  function render() {
    unmount();
    const params = new URLSearchParams(location.hash.split("?")[1] || "");
    unmount = pilot.mount(document.getElementById("lesson"), {route: "learn", task: params.get("task")});
  }
  window.addEventListener("hashchange", render);
  render();
})();
