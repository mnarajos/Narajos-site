// Coordinate all dictionary and Word help writes to the shared collection.
export const key = 'narajos-dictionary-cards-v1';
export function read() {
  const raw = localStorage.getItem(key);
  const data = raw ? JSON.parse(raw) : {version: 1, cards: []};
  if (!data || data.version !== 1 || !Array.isArray(data.cards) || !data.cards.every(c => c && typeof c.id === 'string' && typeof c.course === 'string')) throw new Error('Invalid saved flashcards');
  return data.cards;
}
export async function change(edit) {
  if (!navigator.locks || !navigator.locks.request) throw new Error('Coordinated storage unavailable');
  return navigator.locks.request(key, () => {
    const latest = read();
    const result = edit(latest);
    if (result !== false) localStorage.setItem(key, JSON.stringify({version: 1, cards: latest}));
    return {cards: latest, changed: result !== false};
  });
}
