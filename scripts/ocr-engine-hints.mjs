// Hint wording adjusted at review (a Hint is a nudge, not the sum). Checks apply
// the same change to pinned source snapshots before comparing.
const H = {
  'fi-read': 'Read both lines halfway along the lamella, then subtract.',
  'fi-area': 'First find the total number of filaments. Gill arches are on both sides.',
  'in-spiracle': 'Find the decrease, then compare it with the starting value.',
  'lu-area': 'Number of alveoli × area of one, then change the unit to m².',
  'he-output': 'Multiply the volume per beat by the beats per minute, then change to dm³.',
  'he-rate': 'How many of these cycles fit into one minute?',
  'hr-ecg': 'Find the time between the two events.',
  've2-pressure': 'The two effects act in opposite directions.',
  'challenge-carry': 'Find the volume if fully saturated, then allow for the percentage saturation.',
  'le-density': 'Density here means the number in each square millimetre.',
  'le-percent': 'Find the decrease, then compare it with the starting value.',
  'challenge-ph-speed': 'Find the distance between A and B, and the time between the peaks in hours.'
};
export function withEngineHints(value) {
  const copy = structuredClone(value);
  const walk = v => {
    if (!v || typeof v !== 'object') return;
    for (const [key, x] of Object.entries(v)) {
      if (H[key] && x && typeof x === 'object' && x.hints) x.hints = [H[key], ...x.hints.slice(1)];
      walk(x);
    }
  };
  walk(copy);
  return copy;
}
