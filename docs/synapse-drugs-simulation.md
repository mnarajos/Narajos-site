# Drug effects at a synapse simulation

Page: `/alevel/synapse-drugs/` (AQA 7402, 3.6.2.2). Model: `public/assets/synapse-drugs.js`; controls: `public/assets/step-model.js`. Check: `node scripts/check-synapse-drugs-simulation.mjs`.

AQA asks students to use information provided to predict and explain the effects of drugs. It does not ask them to recall names, so the drugs are called A, B and C.

| Step | What the drug does | What changes |
| --- | --- | --- |
| 1 No drug | | One action potential |
| 2 Drug A | Blocks calcium ion channels | Fewer calcium ions enter, fewer vesicles fuse, less acetylcholine released; threshold not reached |
| 3 Drug B | Inhibits acetylcholinesterase | Acetylcholine stays bound for longer; more sodium ions enter; more action potentials |
| 4 Drug C | Binds to receptors without opening the channels | Less acetylcholine binds; fewer sodium ions enter; threshold not reached |

Each drug acts on only some of the channels, enzymes or receptors, so that "fewer" and "less" can be seen. A dashed line shows the graph with no drug for comparison. Learn has no questions; Test yourself gives the information about each drug and asks for its effect.

## Evidence for the wording

- June 2023 Paper 2 (a calcium channel blocker, 5 marks): "fewer" or "less" is needed at each step (maximum 4 marks without it); calcium ions enter the synaptic knob, not the synapse.
- June 2022 Paper 2 (an acetylcholinesterase inhibitor, 3 marks): less acetylcholine broken down; more binds to receptors, or it stays attached for longer; then depolarisation or action potentials.
- "Active site" is rejected for a receptor (June 2018 and older mark schemes).
- These points were read from mark scheme collections and a tutor's summary of the examiners' reports.

## Limits (also on the page)

Simplified and not to scale. Potentials are typical values. If the membrane stays depolarised for a long time, new action potentials can stop; the model shows only the early effect. Not covered: drugs that mimic a neurotransmitter, drugs at inhibitory synapses, and the neuromuscular junction.
