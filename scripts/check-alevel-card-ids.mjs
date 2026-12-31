// A student's A-level progress is saved under an ID made from the card's first published clue and answer.
// Every ID ever published must still belong to a card, however the card is worded now.
// After adding new cards, run: node scripts/check-alevel-card-ids.mjs --add
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8"), list = new URL("fixtures/alevel-card-ids.json", import.meta.url);
const box = { localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, console }; box.window = box; vm.createContext(box);
vm.runInContext(read("public/alevel/flashcard-data.js"), box);
vm.runInContext(read("public/assets/flashcard-runner.js"), box);
const CARDS = vm.runInContext("CARDS", box);
// The runner asks its store about every card, so a store that writes down each ID shows what the page really uses.
function idsOf(cards) {
  const seen = [], engine = { get: id => { seen.push(id); return null; }, due: () => false, secure: id => { seen.push(id); return false; }, stats: ids => { seen.push(...ids); return {}; }, mark: id => seen.push(id) };
  const review = box.KeystoneFlashRunner.create({ CARDS: cards, engine, render() {}, esc: String, fmt: String, guardOn() {} });
  return { review, seen, of: (deck, card) => { seen.length = 0; review.trackExisting(deck, card, true); return seen.at(-1); } };
}
const live = idsOf(CARDS), now = [];
for (const [deck, rows] of Object.entries(CARDS)) for (const card of rows) {
  const was = card[4]?.was;
  if (card[4] !== undefined) assert(Array.isArray(was) && was.length === 2 && was.every(x => typeof x === "string" && x) && (was[0] !== card[0] || was[1] !== card[1]), deck + ": the fifth item must be {was:[first clue, first answer]} on a card that has been reworded: " + card[0]);
  const id = live.of(deck, card); assert(id, deck + ": no ID for " + card[0]); now.push(id);
}
assert.equal(new Set(now).size, now.length, "two cards share an ID, so they would share progress: " + now.filter((id, i) => now.indexOf(id) !== i));
let published = JSON.parse(readFileSync(list, "utf8"));
if (process.argv.includes("--add")) { published = [...new Set([...published, ...now])]; writeFileSync(list, JSON.stringify(published, null, 1) + "\n"); }
const lost = published.filter(id => !now.includes(id));
assert.deepEqual(lost, [], "Progress would be lost on these published cards. Add {was:[first clue, first answer]} to each reworded card.");
assert.deepEqual(now.filter(id => !published.includes(id)), [], "New cards, or a wrong first wording. If the cards are new, run this check with --add.");
// A reworded card keeps its ID, a second rewording too, and a copy without its first wording does not.
const old = ["Old clue", "old answer"], id = idsOf({ d: [old] }).of("d", old), again = ["New clue", "new answer", [], null, { was: old }], lostCard = ["New clue", "new answer"];
assert.equal(idsOf({ d: [again] }).of("d", again), id);
assert.notEqual(idsOf({ d: [lostCard] }).of("d", lostCard), id);
console.log("A-level card IDs: " + now.length + " cards, every published ID kept.");
