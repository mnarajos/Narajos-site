// Flashcard "My topics": a student must tick at least one topic before new cards are offered.
// Checks of other things tick every topic first with this function, passed to addInitScript.
// It runs inside the page, so it must not use anything from outside itself.
export function tickAllFlashcardTopics() {
  const range = (prefix, n) => Array.from({ length: n }, (_, i) => prefix + (i + 1));
  const sets = {
    "narajos-alevel-flashcard-topics-v1": [...range("a", 8), "where", "ions", "confused", "proteins", "enzymes", "hormones", "msw"],
    "narajos-gcse-flashcard-topics-v1": [...range("b", 7), ...range("c", 10), ...range("p", 7)],
    "narajos-human-biology-flashcard-topics-v1": [...range("area-", 4), ...range("f171-a", 5)]
  };
  try { for (const [key, ids] of Object.entries(sets)) if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({ v: 1, ids })); } catch (error) { /* storage blocked in this test */ }
}
