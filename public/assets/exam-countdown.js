(() => {
  "use strict";

  // AQA 7402, May/June 2027 final timetable (v1.2).
  // https://www.aqa.org.uk/files/f8837da9-1846-4e7f-89a3-fb265c42f2e5/0ada6c345d4c272c8a4a42e48a5986983bfb0d56.pdf
  const alevel = [
    ["p1", "Paper 1", "2027-06-07"],
    ["p2", "Paper 2", "2027-06-14"],
    ["p3", "Paper 3", "2027-06-18"],
  ];
  // AQA Combined Science: Trilogy 8464, May/June 2027 (v1.3). Both tiers share dates.
  // https://www.aqa.org.uk/files/449f89fe-eb10-43c4-9f7f-d94906b16007/7e84a1d0831354cf3946b90ad0ce80bc06741ef0.pdf
  const gcse = [
    ["b1", "Biology Paper 1", "2027-05-11"],
    ["c1", "Chemistry Paper 1", "2027-05-17"],
    ["p1", "Physics Paper 1", "2027-05-25"],
    ["b2", "Biology Paper 2", "2027-06-10"],
    ["c2", "Chemistry Paper 2", "2027-06-15"],
    ["p2", "Physics Paper 2", "2027-06-18"],
  ];
  // OCR Cambridge Advanced National Human Biology, H049/H149, final timetables.
  // https://www.ocr.org.uk/Images/758153-january-2027-final-exam-timetable-cambridge-advanced-nationals.pdf
  // https://www.ocr.org.uk/Images/758620-june-2027-final-exam-timetable-cambridge-advanced-nationals.pdf
  const humanSeries = [
    [["f170", "F170", "2027-01-08"], ["f171", "F171", "2027-01-13"]],
    [["f170", "F170", "2027-05-17"], ["f171", "F171", "2027-05-27"]],
  ];

  const ukDay = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit",
  });
  const examDate = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC", weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
  const mounted = new Set();
  let refreshTimer;
  let nextId = 0;
  let activeDate;
  let closeTimer;

  function refresh() {
    const [day, month, year] = ukDay.format(new Date()).split("/");
    const today = [year, month, day].join("-");
    for (const countdown of mounted) countdown.update(today);
  }

  function closeDate() {
    clearTimeout(closeTimer);
    if (!activeDate) return;
    const { date, button, trigger } = activeDate;
    date.hidden = true;
    date.classList.remove("exam-countdown-date-row");
    trigger.append(date);
    activeDate.pinned = false;
    button.setAttribute("aria-expanded", "false");
    activeDate = undefined;
  }

  function showDate(item) {
    clearTimeout(closeTimer);
    if (activeDate === item) return;
    closeDate();
    activeDate = item;
    const { date, button, group } = item;
    date.hidden = false;
    button.setAttribute("aria-expanded", "true");
    const popup = date.getBoundingClientRect();
    const coversTimer = Array.from(group.querySelectorAll(".exam-countdown-item")).some(other => {
      if (other.contains(button)) return false;
      const bounds = other.getBoundingClientRect();
      return popup.left < bounds.right && popup.right > bounds.left
        && popup.top < bounds.bottom && popup.bottom > bounds.top;
    });
    if (coversTimer || popup.right > document.documentElement.clientWidth - 8) {
      date.classList.add("exam-countdown-date-row");
      group.append(date);
    }
  }

  function paperMarkup([paper, name, iso], today, showName, course) {
    const remaining = (Date.parse(iso) - Date.parse(today)) / 86400000;
    const weeks = Math.floor(remaining / 7);
    const days = remaining % 7;
    const weeksLabel = weeks === 1 ? "week" : "weeks";
    const daysLabel = days === 1 ? "day" : "days";
    const id = "exam-countdown-date-" + ++nextId;
    const unit = (value, label) => '<span class="exam-countdown-unit" aria-hidden="true"><b>'
      + String(value).padStart(2, "0") + '</b><small>' + label + '</small></span>';
    const science = course === "gcse" ? ' data-science="' + paper[0] + '"' : "";
    return '<div class="exam-countdown-item"' + science + '>'
      + (showName ? '<span class="exam-countdown-name">' + name + '</span>' : "")
      + '<span class="exam-countdown-trigger"><button type="button" class="exam-countdown-clock"'
      + ' aria-expanded="false" aria-controls="' + id + '" aria-describedby="' + id + '" aria-label="' + name + ', '
      + weeks + ' ' + weeksLabel + ' and ' + days + ' ' + daysLabel + ' remaining. Show exam date">'
      + unit(weeks, weeksLabel) + unit(days, daysLabel)
      + '<span class="exam-countdown-caption" aria-hidden="true">remaining</span></button>'
      + '<time hidden class="exam-countdown-date" id="' + id + '" datetime="' + iso + '">'
      + examDate.format(new Date(iso)) + '</time></span></div>';
  }

  class ExamCountdown extends HTMLElement {
    connectedCallback() {
      mounted.add(this);
      refresh();
      refreshTimer ??= setInterval(refresh, 15000);
    }

    disconnectedCallback() {
      if (activeDate?.group === this) closeDate();
      mounted.delete(this);
      if (!mounted.size) {
        clearInterval(refreshTimer);
        refreshTimer = undefined;
      }
    }

    update(today) {
      if (this.today === today) return;
      this.today = today;
      if (activeDate?.group === this) closeDate();

      const { course, paper, subject } = this.dataset;
      const exams = course === "alevel" ? alevel : course === "gcse" ? gcse
        : humanSeries.find(series => series.some(([, , date]) => date >= today)) ?? [];
      let next = exams.filter(([id, , date]) => date >= today
        && (!paper || paper === id) && (!subject || id.startsWith(subject)));
      if (!paper && course === "gcse") {
        next = ["b", "c", "p"].map(code => next.find(([id]) => id.startsWith(code))).filter(Boolean);
      }

      this.innerHTML = next.map(exam => paperMarkup(exam, today, !paper, course)).join("");
      this.hidden = next.length === 0;
      for (const trigger of this.querySelectorAll(".exam-countdown-trigger")) {
        const button = trigger.querySelector("button");
        const date = trigger.querySelector("time");
        const item = { group: this, trigger, button, date, pinned: false };
        trigger.addEventListener("pointerenter", event => {
          if (event.pointerType === "mouse") showDate(item);
        });
        trigger.addEventListener("pointerleave", () => {
          if (activeDate === item && !item.pinned && !button.matches(":focus-visible")) {
            closeTimer = setTimeout(closeDate, 200);
          }
        });
        date.addEventListener("pointerenter", () => clearTimeout(closeTimer));
        date.addEventListener("pointerleave", () => {
          if (activeDate === item && !item.pinned && !button.matches(":focus-visible")) closeDate();
        });
        button.addEventListener("focus", () => {
          if (button.matches(":focus-visible")) showDate(item);
        });
        button.addEventListener("blur", () => {
          if (activeDate === item) closeDate();
        });
        button.addEventListener("click", () => {
          if (activeDate === item && item.pinned) closeDate();
          else {
            item.pinned = true;
            showDate(item);
          }
        });
      }
    }
  }

  document.addEventListener("click", event => {
    if (activeDate && !event.target.closest(".exam-countdown-trigger, .exam-countdown-date")) closeDate();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeDate();
  });
  window.addEventListener("resize", closeDate);
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
  customElements.define("exam-countdown", ExamCountdown);
})();
