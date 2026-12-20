import { buildChallenge } from "./ks3-challenge.js";

// Each Challenge is built around one of the author's own clips. The text is
// written for Year 7 to 9. Ideas to look for are matched against what the
// student writes with simple word patterns, so every idea lists several
// ways of saying it and the feedback only ever invites more, it never marks.

const SVG = "http://www.w3.org/2000/svg";
const svg = (tag, attrs = {}, parent) => {
  const node = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, String(value));
  parent?.append(node);
  return node;
};

// Light through a raindrop, drawn from Snell's law with the colour spread
// exaggerated so the two colours can be told apart. Each finished sentence
// reveals the next stage.
function raindropFigure() {
  const centre = [170, 135], radius = 100, incidence = 59 * Math.PI / 180;
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const unit = v => { const length = Math.hypot(...v); return [v[0] / length, v[1] / length]; };
  const refract = (d, normal, eta) => {
    const cosi = -dot(normal, d), sin2t = eta * eta * (1 - cosi * cosi);
    const k = eta * cosi - Math.sqrt(1 - sin2t);
    return unit([eta * d[0] + k * normal[0], eta * d[1] + k * normal[1]]);
  };
  const chord = (point, d) => {
    const offset = [point[0] - centre[0], point[1] - centre[1]];
    return add(point, d, -2 * dot(offset, d));
  };
  function path(n) {
    const entry = [centre[0] - radius * Math.cos(incidence), centre[1] - radius * Math.sin(incidence)];
    const outward = unit([entry[0] - centre[0], entry[1] - centre[1]]);
    const inside = refract([1, 0], outward, 1 / n);
    const back = chord(entry, inside);
    const normalBack = unit([back[0] - centre[0], back[1] - centre[1]]);
    const reflected = unit([inside[0] - 2 * dot(inside, normalBack) * normalBack[0], inside[1] - 2 * dot(inside, normalBack) * normalBack[1]]);
    const exit = chord(back, reflected);
    const normalExit = unit([centre[0] - exit[0], centre[1] - exit[1]]);
    const out = refract(reflected, normalExit, n);
    return { entry, back, exit, out };
  }
  const white = path(1.34), red = path(1.31), violet = path(1.38);
  const figure = document.createElement("figure");
  figure.className = "ks3c-figure";
  const picture = svg("svg", { viewBox: "0 0 340 335", role: "img" });
  svg("circle", { cx: centre[0], cy: centre[1], r: radius, fill: "#e8f3f8", stroke: "#4a6d7c", "stroke-width": 3 }, picture);
  const marker = (id, colour) => {
    const defs = svg("defs", {}, picture);
    const m = svg("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, defs);
    svg("path", { d: "M0 0 L10 5 L0 10 z", fill: colour }, m);
  };
  const uid = "ks3c-arrow-" + Math.random().toString(36).slice(2, 7);
  marker(uid + "w", "#b36b00"); marker(uid + "r", "#c62828"); marker(uid + "v", "#6a1b9a");
  const line = (a, b, colour, marked, parent) => svg("line", {
    x1: a[0].toFixed(1), y1: a[1].toFixed(1), x2: b[0].toFixed(1), y2: b[1].toFixed(1),
    stroke: colour.stroke, "stroke-width": 3, "stroke-linecap": "round", ...(marked ? { "marker-end": "url(#" + uid + colour.id + ")" } : {})
  }, parent);
  const amber = { stroke: "#b36b00", id: "w" }, redStyle = { stroke: "#c62828", id: "r" }, violetStyle = { stroke: "#6a1b9a", id: "v" };
  const stages = [1, 2, 3, 4].map(() => svg("g", {}, picture));
  const sun = svg("g", {}, picture);
  line([20, white.entry[1]], white.entry, amber, true, sun);
  const sunText = svg("text", { x: 20, y: white.entry[1] - 10, "font-size": 15, fill: "#24343b" }, sun);
  sunText.textContent = "Sunlight";
  line(white.entry, white.back, amber, true, stages[0]);
  line(red.entry, red.back, redStyle, false, stages[1]);
  line(violet.entry, violet.back, violetStyle, false, stages[1]);
  line(red.back, red.exit, redStyle, false, stages[2]);
  line(violet.back, violet.exit, violetStyle, false, stages[2]);
  const reach = 85;
  line(red.exit, add(red.exit, red.out, reach), redStyle, true, stages[3]);
  line(violet.exit, add(violet.exit, violet.out, reach), violetStyle, true, stages[3]);
  const tagRed = svg("text", { x: add(red.exit, red.out, reach)[0] - 4, y: add(red.exit, red.out, reach)[1] + 18, "font-size": 15, fill: "#c62828", "text-anchor": "end" }, stages[3]);
  tagRed.textContent = "red";
  const tagViolet = svg("text", { x: add(violet.exit, violet.out, reach)[0] - 4, y: add(violet.exit, violet.out, reach)[1] + 18, "font-size": 15, fill: "#6a1b9a", "text-anchor": "end" }, stages[3]);
  tagViolet.textContent = "violet";
  const caption = document.createElement("figcaption");
  caption.textContent = "Light passing through a raindrop. The colour spread is exaggerated so that you can see it. The diagram builds as you finish each sentence.";
  figure.append(picture, caption);
  const descriptions = [
    "A raindrop with a ray of sunlight arriving from the left.",
    "Sunlight enters the top of the raindrop and bends towards the back of the drop.",
    "Inside the drop, red light and violet light have bent by different amounts, so they have started to spread apart.",
    "The red and violet light reflect off the back of the drop.",
    "The red and violet light leave the drop and bend again. The colours are now spread further apart."
  ];
  return {
    element: figure,
    setStage(count) {
      stages.forEach((group, index) => { group.style.display = index < count ? "" : "none"; });
      stages[0].style.display = count === 1 ? "" : "none";
      picture.setAttribute("aria-label", descriptions[Math.min(count, 4)]);
    }
  };
}

const diver = {
  id: "diver",
  title: "Why does the sachet sink when the bottle is squeezed?",
  intro: "In this clip a hand squeezes a bottle of water. Inside it floats a small sauce sachet with a bubble of air trapped in it. Your job is to build the explanation, one step at a time.",
  finish: "You have explained a Cartesian diver. The key idea is that squeezing raises the pressure, the pressure shrinks the air bubble, and a smaller bubble makes the whole sachet denser than the water around it.",
  steps: [
    {
      kind: "predict", heading: "Predict", minutes: 3, clip: "own-cartesian-diver-bottle",
      prompt: "The bottle is full of water and closed with its lid. The sachet floats near the top. A hand is about to squeeze the sides of the bottle. What will the sachet do? Choose, then watch the clip.",
      options: [
        { label: "It will sink.", feedback: "You predicted that the sachet will sink. Watch the clip and see." },
        { label: "It will rise.", feedback: "You predicted that the sachet will rise. Watch the clip and see." },
        { label: "It will stay where it is.", feedback: "You predicted that nothing will happen. Watch the clip and see." }
      ],
      setOk: true, // sink, rise or stay is a complete set of predictions
      after: "The sachet sinks when the bottle is squeezed and rises again when the hand lets go. Now build the explanation."
    },
    {
      kind: "order", heading: "Build the chain of causes", minutes: 7,
      prompt: "Each step causes the next. Tap the card that happens first, then the one that happens next, and so on until the chain is complete.",
      cards: [
        "The hand squeezes the bottle, so there is less space for the water and the air inside it.",
        "The pressure inside the bottle increases.",
        "The higher pressure squeezes the bubble of air in the sachet, so the bubble gets smaller.",
        "Water is pushed into the sachet to take the place of the air.",
        "The sachet now has more water in it and less air, so its average density is greater.",
        "The sachet is denser than the water around it, so it sinks."
      ],
      shuffle: [3, 5, 1, 4, 0, 2],
      hints: [
        "That is not where it starts. What does the hand do first?",
        "Think about the space inside the bottle. What happens to the pressure when the space gets smaller?",
        "The pressure acts on the bubble of air in the sachet. What does it do to the bubble?",
        "The bubble is now smaller. What takes the place of the air that has gone?",
        "Think about what is now inside the sachet. What has changed about its density?",
        "Nearly done. How does the sachet's density compare with the water around it?"
      ],
      success: "That is the whole chain. Each step causes the next one."
    },
    {
      kind: "sentences", heading: "Explain the key link", minutes: 8,
      prompt: "The chain ends with the sachet being denser than the water. Write the sentence that links the bubble to the sinking. Say what happens to the bubble, what happens inside the sachet, and why that makes it sink.",
      items: [{
        label: "Your key sentence",
        starter: "The sachet sinks because ",
        ideas: [
          { label: "the air bubble gets smaller (it is squeezed by the higher pressure)", patterns: ["bubble.{0,40}(smaller|compress|squash|squeez|shrink|less space)", "(air|bubble).{0,40}(smaller|compress|squash|squeez|shrink)", "(compress|squash|squeez|shrink).{0,30}(air|bubble)"] },
          { label: "water goes into the sachet", patterns: ["water.{0,30}(push|forc|goes?|enters?|flows?|moves?|squeez|fills?|in(?:to|side))", "(more|extra) water", "takes? in water"] },
          { label: "its average density is greater than the water around it", patterns: ["dens.{0,60}(than|greater|higher|more|bigger)", "(greater|higher|more|bigger).{0,25}dens", "denser"] }
        ],
        flags: [{
          patterns: ["heavier|weighs more|more weight"],
          unless: ["dens"],
          tip: "Heavier is part of it, because water does go into the sachet. But its volume gets smaller at the same time. Which word puts mass and volume together?"
        }],
        model: "The sachet sinks because the higher pressure squeezes the air bubble so it gets smaller and water is pushed in, which makes the sachet's average density greater than the density of the water around it."
      }]
    },
    {
      kind: "join", heading: "Join it into a short answer", minutes: 2,
      prompt: "Now write a short answer to the question at the top: why does the sachet sink when the bottle is squeezed? You can copy and change your sentence.",
      frame: [
        ["Answer first", "Say what happens and give the main reason."],
        ["Steps in order", "Use the chain you built. Words such as so, because and this means link the steps."],
        ["Link back", "Finish by saying what this shows about pressure and density."]
      ],
      notes: {
        title: "Your chain, in order",
        lines: () => [
          "The hand squeezes the bottle.", "The pressure inside the bottle increases.", "The air bubble in the sachet gets smaller.",
          "Water is pushed into the sachet.", "The sachet's average density increases.", "It is denser than the water, so it sinks."
        ]
      },
      starter: ctx => (ctx.all.steps[2]?.sentences?.[0] || "").trim() + " ",
      checks: [
        { label: "the pressure increases when the bottle is squeezed", patterns: ["pressure.{0,40}(increas|rise|higher|greater|goes up)", "(increas|rise|higher|greater).{0,20}pressure"] },
        { label: "the air bubble gets smaller", patterns: ["(bubble|air).{0,40}(smaller|compress|squash|squeez|shrink)"] },
        { label: "density, compared with the water around it", patterns: ["dens.{0,60}(than|greater|higher|more)", "denser"] },
        { label: "a linking word such as so, because or this means", patterns: ["\\b(so|because|therefore|this means|which means|as a result)\\b"] }
      ],
      model: "Squeezing the bottle makes the pressure inside it increase. This higher pressure squeezes the bubble of air in the sachet, so the bubble gets smaller and water is pushed in. The sachet now has more water and less air, so its average density is greater than the density of the water around it. This is why it sinks. When the hand lets go, the pressure falls, the bubble grows again, and the sachet rises."
    },
    {
      kind: "twist", heading: "What if…?", minutes: 5,
      prompt: "Use the same ideas on a changed bottle.",
      questions: [{
        prompt: "The bottle is only half full of water, and there is air above the water. You squeeze it in the same way. Why does the sachet sink less easily?",
        options: [
          { label: "Some of your squeeze compresses the air at the top, so the pressure inside rises less and the bubble in the sachet gets smaller by less.", correct: true, feedback: "Correct. Air can be compressed easily, so some of the squeeze is used up squashing the air at the top. The pressure rises less." },
          { label: "Water cannot be squeezed, so squeezing makes no difference at all.", feedback: "Not quite. The squeeze still raises the pressure, which is what shrinks the bubble. The air at the top changes how much it rises." },
          { label: "The air at the top makes the sachet lighter, so it floats.", feedback: "Not quite. The air at the top is not inside the sachet. Think about what happens to a gas when it is squeezed into a smaller space." },
          { label: "The bottle is too light to squeeze when it is half full.", feedback: "Not quite. How heavy the bottle is does not change how you squeeze it. Think about where the squeeze goes." }
        ]
      }]
    }
  ]
};

const rainbow = {
  id: "rainbow",
  title: "How does a raindrop make a rainbow?",
  intro: "This is a rainbow in the spray of a waterfall. A rainbow is made of millions of tiny drops of water. To explain it, follow the light through just one drop.",
  finish: "You have explained a rainbow. The key idea is that each drop bends the light as it enters, reflects it at the back, and bends it again as it leaves, and each colour bends by a different amount.",
  steps: [
    {
      kind: "notice", heading: "Watch and notice", minutes: 3, clip: "own-marmore-falls-rainbow-valley",
      prompt: "Watch the clip. What two things must be there for a rainbow like this to form?",
      options: [
        { label: "Sunlight and tiny drops of water in the air.", feedback: "Yes. Sunlight is a mixture of colours, and the drops of water split it up." },
        { label: "Wind and cloud.", feedback: "Not quite. Rainbows can form with no wind, and the cloud is not needed. Look at the spray in the clip." },
        { label: "Heat and dust.", feedback: "Not quite. Look at the clip again. What is in the air in front of the waterfall, and what is shining on it?" },
        { label: "Sunlight and a flat, shiny surface of water.", feedback: "Not quite. The light is bent and reflected inside the drops themselves, not off a flat surface of water." }
      ]
    },
    {
      kind: "sentences", heading: "Follow the light through one drop", minutes: 14, figure: raindropFigure,
      prompt: "Write one sentence for each stage of the journey. The diagram builds as you go. Your sentences can use your own words.",
      items: [
        {
          label: "Sentence 1: the light goes in",
          starter: "Sunlight enters the raindrop and ",
          ideas: [
            { label: "the light goes into the drop", patterns: ["enter", "goes? into", "hits? the (rain)?drop", "passes? into"] },
            { label: "it bends, or changes direction (refraction)", patterns: ["bend", "refract", "changes? (its )?direction", "turns?"] }
          ],
          model: "Sunlight enters the raindrop and bends, because light changes direction when it passes from air into water. This is called refraction."
        },
        {
          label: "Sentence 2: the colours spread",
          starter: "Each colour of the light ",
          ideas: [
            { label: "different colours bend by different amounts", patterns: ["(different|each|every).{0,40}(amount|bend|refract)", "(red|violet|blue).{0,40}(more|less)", "some colours.{0,30}(more|less)"] },
            { label: "so the colours start to spread out, or separate", patterns: ["spread", "separat", "split", "fan out"] }
          ],
          model: "Sunlight is a mixture of colours, and each colour bends by a different amount, so the colours start to spread out."
        },
        {
          label: "Sentence 3: the light reflects",
          starter: "At the back of the raindrop, the light ",
          ideas: [
            { label: "it reaches the back, or far side, of the drop", patterns: ["back", "far side", "other side", "inside"] },
            { label: "it reflects, or bounces back", patterns: ["reflect", "bounce"] }
          ],
          model: "At the back of the raindrop, the light is reflected, so it travels back towards the front of the drop."
        },
        {
          label: "Sentence 4: the light comes out",
          starter: "When the light leaves the raindrop it ",
          ideas: [
            { label: "it leaves the drop", patterns: ["leav", "comes? out", "exit", "emerg", "goes? out"] },
            { label: "it bends again", patterns: ["bend", "refract", "changes? (its )?direction", "again"] },
            { label: "the colours spread out further, so you see a band of colours", patterns: ["spread", "separat", "split", "band", "rainbow"] }
          ],
          model: "When the light leaves the raindrop it bends again and the colours spread out further, so you see a band of colours from the many drops."
        }
      ]
    },
    {
      kind: "join", heading: "Join it into a short answer", minutes: 3,
      prompt: "Now write a short answer to the question at the top: how does a raindrop make a rainbow? Put your four sentences together and add linking words.",
      frame: [
        ["Answer first", "Say what a raindrop does to sunlight."],
        ["Steps in order", "Go in order: in, spread, reflect, out. Use words such as then, so and because."],
        ["Link back", "Finish by saying why you need both sunlight and drops of water."]
      ],
      notes: null,
      starter: ctx => (ctx.all.steps[1]?.sentences || []).map(text => (text || "").trim()).filter(Boolean).join(" ") + " ",
      checks: [
        { label: "light bends as it enters and leaves the drop (refraction)", patterns: ["bend", "refract"] },
        { label: "each colour bends by a different amount", patterns: ["different.{0,40}(amount|bend|refract)", "(red|violet).{0,40}(more|less)"] },
        { label: "light is reflected at the back of the drop", patterns: ["reflect", "bounce"] },
        { label: "the colours spread out to make a band", patterns: ["spread", "separat", "split", "band"] },
        { label: "a linking word such as so, because or then", patterns: ["\\b(so|because|then|therefore|this means|which means)\\b"] }
      ],
      model: "A rainbow forms when sunlight passes through raindrops. The light enters a drop and bends, and each colour bends by a different amount, so the colours start to spread out. The light is then reflected from the back of the drop and bends again as it leaves, so the colours spread out further. Millions of drops together make a band of colours in the sky. This is why you need both sunlight and drops of water to see a rainbow."
    },
    {
      kind: "twist", heading: "What if…?", minutes: 5,
      prompt: "Now use your explanation to work out where and when you can see a rainbow.",
      questions: [
        {
          prompt: "You are standing with your back to the Sun. Where would you look to see a rainbow?",
          options: [
            { label: "Towards the Sun.", feedback: "Not quite. The light is reflected back from the drops towards the Sun's direction, so the Sun has to be behind you, not in front." },
            { label: "Away from the Sun, in the direction your shadow points, where there are drops of water in the air.", correct: true, feedback: "Correct. The Sun is behind you and the drops are in front of you. The light enters each drop, is reflected at the back and returns towards you." },
            { label: "Straight up above your head.", feedback: "Not quite. A rainbow appears in the part of the sky opposite the Sun, in front of you, not above your head." },
            { label: "To one side, at right angles to the Sun.", feedback: "Not quite. The rainbow is in the part of the sky opposite the Sun, not off to the side." }
          ]
        },
        {
          prompt: "Why do we not see rainbows in the middle of a summer day in the UK?",
          options: [
            { label: "There are no drops of water in the air in summer.", feedback: "Not quite. There can be rain or spray in summer. Think about where the Sun is in the sky." },
            { label: "The Sun is too high in the sky, so the rainbow would be below the horizon.", correct: true, feedback: "Correct. A rainbow is centred on the point opposite the Sun, and it is about 42° wide from there. When the Sun is higher than about 42°, the rainbow is below the horizon. You can see more of one early or late in the day." },
            { label: "Sunlight is too weak in the middle of the day.", feedback: "Not quite. Sunlight is strongest at midday. Think about the position of the Sun, not its strength." },
            { label: "It is always too cloudy in summer.", feedback: "Not quite. Rainbows need sunshine and drops of water at the same time, and that can happen in summer. The problem at midday is where the Sun is in the sky." }
          ]
        }
      ]
    }
  ]
};

const registry = { particles: diver, "light-and-sound": rainbow };

export const hasChallenge = lessonId => Boolean(registry[lessonId]);
export const challengeFor = lessonId => registry[lessonId] ? buildChallenge(registry[lessonId]) : null;
