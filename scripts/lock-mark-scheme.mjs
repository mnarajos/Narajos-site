// Locks or unlocks a teachers' mark scheme. The readable file must never be committed.
//   NARAJOS_MS_PASSWORD=... node scripts/lock-mark-scheme.mjs lock /tmp/scheme.json public/.../mark-scheme.locked.json
//   NARAJOS_MS_PASSWORD=... node scripts/lock-mark-scheme.mjs unlock public/.../mark-scheme.locked.json /tmp/scheme.json
import { readFile, writeFile } from 'node:fs/promises';
import { webcrypto as crypto } from 'node:crypto';

export const ITERATIONS = 600000;
// The page does the same: capitals, spaces and hyphens in the password do not matter.
const tidy = password => password.toLowerCase().replace(/[\s-]/g, '');
const b64 = bytes => Buffer.from(bytes).toString('base64');
const un64 = text => new Uint8Array(Buffer.from(text, 'base64'));

async function key(password, salt, iterations) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(tidy(password)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
export async function lock(text, password, iterations = ITERATIONS) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(password, salt, iterations), new TextEncoder().encode(text));
  return { iterations, salt: b64(salt), iv: b64(iv), data: b64(data) };
}
export async function unlock(box, password) {
  const out = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un64(box.iv) }, await key(password, un64(box.salt), box.iterations), un64(box.data));
  return new TextDecoder().decode(out);
}

if (process.argv[1]?.endsWith('lock-mark-scheme.mjs')) {
  const [mode, from, to] = process.argv.slice(2), password = process.env.NARAJOS_MS_PASSWORD;
  if (!['lock', 'unlock'].includes(mode) || !from || !to || !password) throw Error('Usage: NARAJOS_MS_PASSWORD=... node scripts/lock-mark-scheme.mjs lock|unlock FROM TO');
  const input = await readFile(from, 'utf8');
  await writeFile(to, mode === 'lock' ? JSON.stringify(await lock(JSON.stringify(JSON.parse(input)), password)) + '\n' : await unlock(JSON.parse(input), password));
}
