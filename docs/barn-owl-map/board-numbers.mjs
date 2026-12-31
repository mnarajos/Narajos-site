// Reproduces the figures in docs/barn-owl-map/README.md, section 6 ("What tuning the prototype showed").
// It takes the model out of prototype.html, so it tests exactly what the prototype runs.
// Run: node docs/barn-owl-map/board-numbers.mjs        (about one minute; no browser, no network)
//      add --every-board to judge every possible round 1 board (about four minutes)
//      add --land-b for the probe of a different land, with both barns in the south-west corner (about one minute)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const html = readFileSync(fileURLToPath(new URL('./prototype.html', import.meta.url)), 'utf8');
const block = html.match(/<script>\n([\s\S]*?)\/\* ={10,} the game/);
if (!block) throw new Error('The model was not found in prototype.html');
const { runOnce, chanceEnv, typicalRun, RANGE, BARNS, idx } = new Function(block[1].replace('window.__model = ', 'return '))();

const RUNS = 1000, FIRST_SEED = 400, MEADOW = 20;
const land = (cells) => { const rough = Array(25).fill(1); for (const c of cells) rough[c] += MEADOW; return rough; };
// The last year's pairs in each of 1,000 runs with different luck
function chances(meadows, boxes = []) {
  const last = [];
  for (let i = 0; i < RUNS; i++) { const seed = FIRST_SEED + i; last.push(runOnce({ rough: land(meadows), sites: BARNS.concat(boxes), env: chanceEnv(seed) }, seed).pairs[9]); }
  const pc = (test) => Math.round(100 * last.filter(test).length / RUNS);
  return { p2: pc((x) => x >= 2), p3: pc((x) => x >= 3), p4: pc((x) => x >= 4), none: pc((x) => x === 0), middle: [...last].sort((a, b) => a - b)[RUNS / 2 - 1] };
}
// A small fixed random number generator, so that everyone gets the same "random" boards
let state = 2026; const random = () => (state = (state * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const pick = (pool, k) => { const left = [...pool], out = []; while (out.length < k) out.push(left.splice(Math.floor(random() * left.length), 1)[0]); return out; };
const pad = (s, n) => String(s).padEnd(n), num = (x) => String(x).padStart(3);

const all = [...Array(25).keys()];
const inReach = all.filter((c) => BARNS.some((s) => RANGE[s].includes(c)));
console.log(`Squares within 2 km of a barn: ${inReach.length} of 25. Too far: ${all.filter((c) => !inReach.includes(c)).join(', ')} (0 is the north-west corner, 24 the south-east).`);

console.log('\nRound 1 (two barns, no nest boxes): chance of 2 or more pairs after 10 years');
const fixed = [6, 18, 12, 10];
for (const [label, cells] of [['no meadows', []], ['1 meadow in reach', [6]], ['2 in reach', [6, 18]], ['3 in reach', [6, 18, 12]], ['4 in reach', fixed],
  ['6 in reach', fixed.concat([idx(4, 1), idx(1, 3)])], ['4 too far (north edge)', [0, 2, 3, 4]], ['2 in reach and 2 too far', [6, 18, 0, 4]], ['1 in reach and 3 too far', [6, 0, 3, 4]]]) {
  const r = chances(cells); console.log(`  ${pad(label, 28)} 2 or more pairs ${num(r.p2)}%   no pairs left ${num(r.none)}%   middle run ${r.middle}`);
}
{ const p2 = []; for (let k = 0; k < 300; k++) p2.push(chances(pick(inReach, 4)).p2); p2.sort((a, b) => a - b);
  console.log(`  300 random boards of 4 meadows, all in reach: from ${p2[0]}% to ${p2[299]}%, middle ${p2[149]}%`); }

console.log('\nRound 2 (meadows fixed on squares 6, 18, 12 and 10; goal 4 pairs): chance of 4 or more pairs after 10 years');
for (const [label, meadows, boxes] of [
  ['no pieces placed', [], []],
  ['5 new meadows, no boxes', [idx(4, 1), idx(1, 3), idx(3, 0), idx(1, 0), idx(4, 3)], []],
  ['4 boxes spread, each within 2 km of a meadow', [], [idx(4, 0), idx(1, 3), idx(4, 4), idx(1, 0)]],
  ['4 boxes beside the barns', [], [idx(2, 2), idx(3, 2), idx(2, 0), idx(3, 4)]],
  ['4 boxes along the north edge', [], [idx(0, 0), idx(0, 2), idx(0, 3), idx(0, 4)]],
  ['4 boxes in the north-east corner', [], [idx(0, 3), idx(0, 4), idx(1, 4), idx(1, 3)]],
  ['2 boxes in the north-east corner, 2 meadows beside them', [idx(0, 3), idx(1, 4)], [idx(0, 4), idx(1, 3)]],
  ['2 boxes in the north-east corner, 2 meadows in the south-west', [idx(4, 0), idx(3, 0)], [idx(0, 4), idx(1, 3)]]]) {
  const r = chances(fixed.concat(meadows), boxes); console.log(`  ${pad(label, 62)} 4 or more pairs ${num(r.p4)}%   3 or more ${num(r.p3)}%   middle run ${r.middle}`);
}

console.log('\nBoards placed at random, judged as the prototype judges them (the run nearest the middle of 100)');
const BOARDS = 300;
{ let met = 0; for (let b = 0; b < BOARDS; b++) if (typicalRun(land(pick(all, 4)), BARNS).typ.last >= 2) met++;
  console.log(`  round 1, 4 meadows anywhere: goal met on ${met} of ${BOARDS} boards`); }
const boxSquares = all.filter((c) => !BARNS.includes(c)), freeSquares = all.filter((c) => !fixed.includes(c));
for (let k = 0; k <= 5; k++) { let met = 0;
  for (let b = 0; b < BOARDS; b++) { const boxes = pick(boxSquares, k), meadows = pick(freeSquares, 5 - k); if (typicalRun(land(fixed.concat(meadows)), BARNS.concat(boxes)).typ.last >= 4) met++; }
  console.log(`  round 2, ${k} nest boxes and ${5 - k} meadows anywhere: goal met on ${met} of ${BOARDS} boards`); }

// Round 3 is not in the prototype, whose copy of the model has no road. These rows use the model in the live page.
console.log('\nRound 3, not in the prototype (the live page\'s model; a road along the north edge; 6 meadows and 4 nest boxes)');
{ const page = readFileSync(fileURLToPath(new URL('../../public/teaching/simulations/barn-owls/index.html', import.meta.url)), 'utf8');
  const model = page.match(/\/\* ={10,} the model ={10,}[\s\S]*?(?=\/\* ={10,} artwork)/);
  if (!model) throw new Error('The model was not found in the live page');
  const live = new Function('window', model[0] + '\nreturn { runOnce, chanceEnv };')({});
  const meadows = fixed.concat([idx(4, 1), idx(1, 3)]);
  for (const [label, boxes] of [['boxes in the two rows nearest the road', [idx(0, 0), idx(0, 2), idx(0, 4), idx(1, 1)]], ['boxes in the second and third rows', [idx(1, 0), idx(1, 3), idx(2, 3), idx(2, 4)]], ['boxes in the two rows furthest from the road', [idx(4, 0), idx(4, 2), idx(4, 4), idx(3, 1)]]]) {
    const last = [], road = [];
    for (let i = 0; i < RUNS; i++) { const seed = FIRST_SEED + i, o = live.runOnce({ rough: land(meadows), sites: BARNS.concat(boxes), road: true, screened: false, env: live.chanceEnv(seed), imm: 0.8 }, seed); last.push(o.pairs[9]); road.push(o.road.reduce((a, b) => a + b, 0)); }
    console.log(`  ${pad(label, 46)} 4 or more pairs ${num(Math.round(100 * last.filter((x) => x >= 4).length / RUNS))}%   owls killed on the road in the middle run ${num([...road].sort((a, b) => a - b)[RUNS / 2 - 1])}`);
  } }

// With --every-board: every round 1 board of 0 to 4 meadows (15,276 boards), judged as the prototype judges them. About four minutes.
if (process.argv.includes('--every-board')) {
  console.log('\nEvery round 1 board, by the number of meadows within reach of a barn: boards that meet the goal');
  const tally = new Map();
  const visit = (cells, from, left) => { if (left === 0) return;
    for (let c = from; c < 25; c++) { const board = cells.concat(c), key = `${board.length} placed, ${board.filter((x) => inReach.includes(x)).length} in reach`;
      const t = tally.get(key) || [0, 0]; t[1]++; if (typicalRun(land(board), BARNS).typ.last >= 2) t[0]++; tally.set(key, t); visit(board, c + 1, left - 1); } };
  visit([], 0, 4);
  for (const key of [...tally.keys()].sort()) console.log(`  ${pad(key, 22)} ${String(tally.get(key)[0]).padStart(5)} of ${String(tally.get(key)[1]).padStart(5)}`);
}

// With --land-b: the same rules on a different land. Both barns stand side by side in the south-west corner,
// so most of the map is too far from them until a nest box is put up. Does the place of a piece then decide the result?
if (process.argv.includes('--land-b')) {
  const barns = [idx(4, 0), idx(4, 1)], reach = all.filter((c) => barns.some((s) => RANGE[s].includes(c)));
  const lastPairs = (meadows, boxes, n, first) => { const out = []; for (let i = 0; i < n; i++) { const seed = first + i; out.push(runOnce({ rough: land(meadows), sites: barns.concat(boxes), start: barns, env: chanceEnv(seed) }, seed).pairs[9]); } return out; };
  const share = (a, k) => Math.round(100 * a.filter((x) => x >= k).length / a.length);
  const middle = (meadows, boxes) => [...lastPairs(meadows, boxes, 100, FIRST_SEED)].sort((a, b) => a - b)[49];   // as the prototype judges a board
  console.log(`\nLand B: barns on squares ${barns.join(' and ')}. Squares within 2 km of a barn: ${reach.length} of 25.`);
  console.log('Round 1 on land B (4 meadows; goal 2 pairs)');
  console.log(`  no meadows: 2 or more pairs in ${share(lastPairs([], [], RUNS, FIRST_SEED), 2)}% of runs; 4 meadows in reach: ${share(lastPairs([idx(3, 0), idx(3, 1), idx(3, 2), idx(4, 2)], [], RUNS, FIRST_SEED), 2)}%; 4 meadows too far: ${share(lastPairs([idx(0, 3), idx(0, 4), idx(1, 4), idx(1, 3)], [], RUNS, FIRST_SEED), 2)}%`);
  { let met = 0; const B = 400; for (let b = 0; b < B; b++) if (middle(pick(all, 4), []) >= 2) met++; console.log(`  4 meadows anywhere: goal met on ${met} of ${B} random boards`); }
  const near = [idx(3, 0), idx(3, 2)], farMeadows = [idx(0, 3), idx(0, 4), idx(1, 4), idx(1, 3)], meadows = near.concat(farMeadows);
  console.log('Round 2 on land B (2 meadows by the barns, 4 in the north-east that no barn can reach; nest boxes to place; goal 4 pairs)');
  for (const [label, boxes] of [['no boxes', []], ['3 boxes beside the barns', [idx(3, 0), idx(3, 1), idx(4, 2)]], ['3 boxes in the middle of the map', [idx(2, 2), idx(2, 1), idx(1, 2)]],
    ['3 boxes in the north-east, by the far meadows', [idx(0, 3), idx(1, 4), idx(1, 3)]], ['2 boxes in the north-east', [idx(0, 3), idx(1, 4)]], ['2 boxes beside the barns', [idx(3, 0), idx(3, 1)]]]) {
    const r = lastPairs(meadows, boxes, RUNS, FIRST_SEED); console.log(`  ${pad(label, 46)} 4 or more pairs ${num(share(r, 4))}%   3 or more ${num(share(r, 3))}%   middle run ${middle(meadows, boxes)}`); }
  for (const k of [2, 3]) { let met = 0; const B = 400; for (let b = 0; b < B; b++) if (middle(meadows, pick(all.filter((c) => !barns.includes(c)), k)) >= 4) met++; console.log(`  ${k} boxes anywhere: goal met on ${met} of ${B} random boards`); }
}
