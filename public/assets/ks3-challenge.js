// KS3 Challenge engine. A Challenge is a short, guided explanation task built
// around one of the author's own clips. It is a sequence of steps; each step
// appears automatically when the one before it is finished, because it uses
// what the student has just done. Nothing is put behind a "show" button except
// what would spoil the thinking if it were seen first (a prediction's outcome
// and a model sentence). Those appear as a result of the student's own action.
//
// Step kinds: "predict" (choose, then watch), "notice" (watch, then choose),
// "order" (build a cause-and-effect chain), "sentences" (build the explanation
// one sentence at a time), "join" (join the sentences into a short answer),
// "twist" (apply the idea to a changed situation).
const el = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
const normalise = text => text.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
const matches = (patterns, text) => patterns.some(pattern => new RegExp(pattern, "i").test(text));
let counter = 0;

function loadAssets() {
  for (const href of ["/assets/ks3-challenge.css", "/assets/lesson-animation.css"]) {
    if (!document.querySelector('link[href="' + href + '"]')) {
      const link = el("link");
      link.rel = "stylesheet"; link.href = href;
      document.head.append(link);
    }
  }
  if (!customElements.get("lesson-animation")) import("./lesson-animation.js").catch(() => {});
}

function clipFor(name) {
  const clip = el("lesson-animation");
  clip.setAttribute("resource", name);
  return clip;
}

function status(text = "") {
  const node = el("p", text, "ks3c-status");
  node.setAttribute("role", "status");
  return node;
}

function choices(options, onChoose, name) {
  const list = el("ul", "", "ks3-choices");
  list.setAttribute("aria-label", name);
  const buttons = options.map(option => {
    const item = el("li"), button = el("button", option.label);
    button.type = "button"; button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => onChoose(option, button, buttons));
    item.append(button); list.append(item);
    return button;
  });
  return { list, buttons };
}

const kinds = {
  predict(config, host, ctx) { return choiceStep(config, host, ctx, false); },
  notice(config, host, ctx) { return choiceStep(config, host, ctx, true); },

  order(config, host, ctx) {
    const done = () => ctx.complete();
    host.append(el("p", config.prompt));
    const chain = el("ol", "", "ks3c-chain");
    const pool = el("ul", "", "ks3c-pool");
    pool.setAttribute("aria-label", "Cards still to place");
    const message = status();
    const placed = ctx.state.placed ||= [];
    const slotFor = index => {
      const item = el("li");
      item.dataset.slot = String(index);
      return item;
    };
    const slots = config.cards.map((_, index) => chain.appendChild(slotFor(index)));
    const order = config.shuffle || config.cards.map((_, index) => index);
    const buttons = order.map(index => {
      const item = el("li"), button = el("button", config.cards[index], "ks3c-card");
      button.type = "button"; button.dataset.card = String(index);
      button.addEventListener("click", () => place(index, button, item));
      item.append(button); pool.append(item);
      return [index, button, item];
    });
    function fill(index, text) {
      slots[index].replaceChildren(el("span", text, "ks3c-placed"));
      slots[index].dataset.filled = "";
    }
    function place(card, button, item) {
      const next = placed.length;
      if (card === next) {
        placed.push(card); fill(next, config.cards[card]);
        item.hidden = true; ctx.save();
        message.textContent = placed.length === config.cards.length ? config.success : "Yes. Step " + (next + 1) + " is in place.";
        if (placed.length === config.cards.length) done();
      } else {
        const hint = config.hints?.[next] || "Not that one yet. What happens straight after the last step in your chain?";
        message.textContent = hint;
        ctx.mistakes += 1;
      }
    }
    for (const card of placed) {
      const entry = buttons.find(([index]) => index === card);
      fill(card, config.cards[card]); entry[2].hidden = true;
    }
    if (placed.length === config.cards.length) message.textContent = config.success;
    const label = el("p", "Your chain", "ks3c-label"), cardsLabel = el("p", "Cards to place. Tap the one that happens next.", "ks3c-label");
    host.append(label, chain, cardsLabel, pool, message);
    return { done: placed.length === config.cards.length };
  },

  sentences(config, host, ctx) {
    host.append(el("p", config.prompt));
    let figure = null;
    if (config.figure) {
      host.classList.add("ks3c-with-figure");
      figure = config.figure();
      host.append(figure.element);
    }
    const sentences = ctx.state.sentences ||= config.items.map(() => "");
    const checked = ctx.state.checked ||= config.items.map(() => false);
    const sections = config.items.map((item, index) => {
      const section = el("section", "", "ks3c-sentence");
      const id = "ks3c-" + (++counter);
      const heading = el("h4", item.label);
      const field = el("textarea"); field.id = id; field.rows = 3; field.maxLength = 500;
      field.setAttribute("aria-label", item.label);
      field.value = sentences[index] || item.starter;
      const check = el("button", "Check my sentence", "school-primary ks3c-check"); check.type = "button";
      const message = status();
      const results = el("ul", "", "ks3c-ideas"); results.hidden = true;
      const model = el("p", "", "ks3c-model"); model.hidden = true;
      section.append(heading, el("p", "Start your sentence like this, then finish it in your own words.", "ks3c-starter-note"), field, check, message, results, model);
      field.addEventListener("input", () => {
        sentences[index] = field.value; ctx.save();
        if (!results.hidden) message.textContent = "Your sentence has changed. Check it again when you are ready.";
      });
      const run = () => {
        const text = normalise(field.value);
        const start = normalise(item.starter);
        const own = (text.startsWith(start) ? text.slice(start.length) : text).trim();
        if (own.split(" ").filter(Boolean).length < 2) {
          message.textContent = "Finish the sentence first, then check it.";
          field.focus(); return false;
        }
        const found = item.ideas.map(idea => matches(idea.patterns, text));
        const flag = (item.flags || []).find(candidate => matches(candidate.patterns, text) && !(candidate.unless && matches(candidate.unless, text)));
        results.replaceChildren(...item.ideas.map((idea, i) => {
          const row = el("li", "", found[i] ? "ks3c-found" : "ks3c-missing");
          row.append(el("strong", found[i] ? "Your sentence says: " : "Try to say: "), document.createTextNode(idea.label));
          return row;
        }));
        results.hidden = false;
        const all = found.every(Boolean);
        message.textContent = flag ? flag.tip
          : all ? "Your sentence includes every idea we were looking for."
          : found.some(Boolean) ? "Good start. Add the missing idea if you can, then compare with the model sentence."
          : "Not yet. Read the ideas below, then try again or compare with the model sentence.";
        model.replaceChildren(el("strong", "A model sentence: "), document.createTextNode(item.model));
        model.hidden = false;
        checked[index] = true; ctx.save();
        figure?.setStage(checked.filter(Boolean).length);
        showNext();
        return true;
      };
      check.addEventListener("click", run);
      return { section, run, field, message, results, model };
    });
    function showNext() {
      let allDone = true;
      sections.forEach((entry, index) => {
        entry.section.hidden = index > 0 && !checked[index - 1];
        if (!checked[index]) allDone = false;
      });
      if (allDone) ctx.complete();
    }
    host.append(...sections.map(entry => entry.section));
    sections.forEach((entry, index) => {
      if (checked[index]) {
        const text = normalise(entry.field.value);
        const found = config.items[index].ideas.map(idea => matches(idea.patterns, text));
        entry.results.replaceChildren(...config.items[index].ideas.map((idea, i) => {
          const row = el("li", "", found[i] ? "ks3c-found" : "ks3c-missing");
          row.append(el("strong", found[i] ? "Your sentence says: " : "Try to say: "), document.createTextNode(idea.label));
          return row;
        }));
        entry.results.hidden = false;
        entry.model.replaceChildren(el("strong", "A model sentence: "), document.createTextNode(config.items[index].model));
        entry.model.hidden = false;
      }
    });
    figure?.setStage(checked.filter(Boolean).length);
    showNext();
  },

  join(config, host, ctx) {
    host.append(el("p", config.prompt));
    const frame = el("dl", "", "ks3c-frame");
    for (const [term, text] of config.frame) frame.append(el("dt", term), el("dd", text));
    host.append(frame);
    if (config.notes) {
      host.append(el("p", config.notes.title, "ks3c-label"));
      const list = el("ol", "", "ks3c-notes");
      for (const note of config.notes.lines(ctx)) list.append(el("li", note));
      host.append(list);
    }
    const id = "ks3c-" + (++counter);
    const field = el("textarea"); field.id = id; field.rows = 7; field.maxLength = 1200;
    field.setAttribute("aria-label", "Your short answer");
    const draft = ctx.state.join;
    field.value = draft ?? config.starter(ctx);
    field.addEventListener("input", () => { ctx.state.join = field.value; ctx.save(); });
    const check = el("button", "Check my answer", "school-primary ks3c-check"); check.type = "button";
    const message = status();
    const results = el("ul", "", "ks3c-ideas"); results.hidden = true;
    const model = el("p", "", "ks3c-model"); model.hidden = true;
    host.append(field, check, message, results, model);
    const render = () => {
      const text = normalise(field.value);
      const found = config.checks.map(item => matches(item.patterns, text));
      results.replaceChildren(...config.checks.map((item, i) => {
        const row = el("li", "", found[i] ? "ks3c-found" : "ks3c-missing");
        row.append(el("strong", found[i] ? "Your answer has: " : "Try to include: "), document.createTextNode(item.label));
        return row;
      }));
      results.hidden = false;
      message.textContent = found.every(Boolean) ? "Your answer covers every part of the explanation." : "Read the list below. Add anything you have missed, then compare with the model answer.";
      model.replaceChildren(el("strong", "A model answer: "), document.createTextNode(config.model));
      model.hidden = false;
    };
    check.addEventListener("click", () => {
      if (normalise(field.value).length < 40) { message.textContent = "Write a few sentences before you check."; field.focus(); return; }
      render(); ctx.complete();
    });
    // The student's sentences are written after this step is built, so fill it in when it appears.
    ctx.onShow = () => { if (ctx.state.join === undefined) field.value = config.starter(ctx); };
    if (ctx.all.done[ctx.index]) render();
  },

  twist(config, host, ctx) {
    host.append(el("p", config.prompt));
    const answered = ctx.state.twist ||= {};
    const holders = config.questions.map((question, index) => {
      const section = el("section", "", "ks3c-twist");
      section.append(el("h4", question.prompt));
      const message = status();
      const { list } = choices(question.options, (option, button, buttons) => {
        buttons.forEach(other => other.setAttribute("aria-pressed", String(other === button)));
        message.textContent = option.feedback;
        if (option.correct) { answered[index] = true; ctx.save(); buttons.forEach(other => { other.disabled = true; }); check(); }
      }, question.prompt);
      section.append(list, message);
      if (answered[index]) {
        const right = question.options.find(option => option.correct);
        list.querySelectorAll("button").forEach(button => {
          button.disabled = true;
          button.setAttribute("aria-pressed", String(button.textContent === right.label));
        });
        message.textContent = right.feedback;
      }
      return section;
    });
    function check() { if (config.questions.every((_, index) => answered[index])) ctx.complete(); }
    host.append(...holders);
    check();
  }
};

function choiceStep(config, host, ctx, clipFirst) {
  host.append(el("p", config.prompt));
  const clipHost = el("div", "", "ks3c-clip");
  const message = status();
  const after = el("p", "", "ks3c-after"); after.hidden = true;
  const saved = ctx.state.choice;
  const showClip = () => { if (!clipHost.firstChild && config.clip) clipHost.append(clipFor(config.clip)); };
  if (clipFirst) showClip();
  const { list } = choices(config.options, (option, button, buttons) => {
    if (ctx.state.choice !== undefined) return;
    ctx.state.choice = config.options.indexOf(option); ctx.save();
    lock(button, buttons, option);
    ctx.complete();
  }, config.prompt);
  function lock(button, buttons, option) {
    buttons.forEach(other => { other.setAttribute("aria-pressed", String(other === button)); other.disabled = other !== button; });
    message.textContent = option.feedback;
    after.textContent = config.after || ""; after.hidden = !config.after;
    showClip();
  }
  host.append(list, message, after, clipHost);
  if (saved !== undefined) {
    const buttons = [...list.querySelectorAll("button")];
    lock(buttons[saved], buttons, config.options[saved]);
  }
}

export function buildChallenge(config) {
  loadAssets();
  const key = "narajos.ks3.challenge." + config.id;
  let state = {};
  try { state = JSON.parse(sessionStorage.getItem(key) || "{}") || {}; } catch (_) { state = {}; }
  if (typeof state !== "object" || Array.isArray(state)) state = {};
  state.steps ||= {}; state.done ||= {};
  const save = () => { try { sessionStorage.setItem(key, JSON.stringify(state)); } catch (_) { /* The task still works in memory. */ } };

  const root = el("section", "", "practice-card ks3c");
  root.dataset.ks3Challenge = config.id;
  root.setAttribute("aria-labelledby", "ks3c-title-" + config.id);
  const title = el("h3", config.title); title.id = "ks3c-title-" + config.id;
  const total = config.steps.reduce((sum, step) => sum + step.minutes, 0);
  const progress = status();
  root.append(title, el("p", config.intro), el("p", "About " + total + " minutes. " + config.steps.length + " short steps. Each one appears when you finish the one before.", "ks3c-meta"), progress);
  const finish = el("section", "", "ks3c-finish"); finish.hidden = true;
  const hosts = config.steps.map((step, index) => {
    const section = el("section", "", "ks3c-step");
    section.dataset.step = String(index + 1);
    section.hidden = index > 0 && !state.done[index - 1];
    const heading = el("h4", (index + 1) + ". " + step.heading);
    heading.append(el("span", " · about " + step.minutes + " min", "ks3c-time"));
    section.append(heading);
    return section;
  });
  root.append(...hosts, finish);

  function updateProgress() {
    const doneCount = config.steps.filter((_, index) => state.done[index]).length;
    progress.textContent = doneCount === config.steps.length ? "All " + config.steps.length + " steps finished."
      : "Step " + (doneCount + 1) + " of " + config.steps.length + ".";
    finish.hidden = doneCount !== config.steps.length;
  }
  function buildFinish() {
    finish.replaceChildren(el("h4", "Challenge finished"), el("p", config.finish));
    const copy = el("button", "Copy my work", "school-secondary"); copy.type = "button";
    const message = status(), fallback = el("textarea"); fallback.readOnly = true; fallback.rows = 6; fallback.hidden = true;
    fallback.setAttribute("aria-label", "Your work, ready to copy");
    copy.addEventListener("click", async () => {
      const lines = [config.title];
      const written = [...root.querySelectorAll("textarea")].filter(field => field !== fallback && field.value.trim());
      for (const field of written) lines.push(field.getAttribute("aria-label") + ":\n" + field.value.trim());
      const text = lines.join("\n\n");
      try { await navigator.clipboard.writeText(text); fallback.hidden = true; message.textContent = "Copied. You can paste it where your teacher asks."; }
      catch (_) { fallback.value = text; fallback.hidden = false; fallback.focus(); fallback.select(); message.textContent = "Your work is selected. Copy it with your device's copy command."; }
    });
    finish.append(copy, message, fallback);
  }
  buildFinish();

  const contexts = [];
  config.steps.forEach((step, index) => {
    const stepState = state.steps[index] ||= {};
    const ctx = {
      state: stepState, index, mistakes: 0, all: state,
      save,
      complete() {
        const first = !state.done[index];
        state.done[index] = true; save();
        const next = hosts[index + 1];
        if (next && next.hidden) { next.hidden = false; contexts[index + 1]?.onShow?.(); if (first && typeof next.scrollIntoView === "function") next.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
        updateProgress();
      }
    };
    contexts[index] = ctx;
    kinds[step.kind](step, hosts[index], ctx);
  });
  updateProgress();
  return root;
}
