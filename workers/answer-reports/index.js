/* Narajos answer reports: one email for each "My answer was right too" press.
 *
 * Privacy by design: the request body holds only the deck, the card, the clue, the expected answer and the word
 * the student typed. This code never reads or stores an IP address, cookie, user agent or referrer, and no
 * identifier is created. Nothing is kept: the only stored value is a per-day counter that caps the emails. */

const ORIGINS = ["https://narajos.com", "https://www.narajos.com"];
const MAX_BODY = 2000, DAILY_CAP = 100;

export function clean(value, max) {
  return String(value ?? "").normalize("NFKC").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}
export function normalise(word) { return clean(word, 80).toLowerCase().replace(/[^a-z0-9+\- ]/g, ""); }

export function validate(body) {
  if (!body || typeof body !== "object" || body.v !== 1) return null;
  const deck = clean(body.deck, 24), id = clean(body.id, 60), clue = clean(body.clue, 300), answer = clean(body.answer, 120), typed = clean(body.typed, 80);
  if (!/^[a-z0-9-]{1,24}$/.test(deck) || !/^[a-z0-9-]{1,24}:[a-z0-9]{1,16}$/.test(id) || !id.startsWith(deck + ":")) return null;
  if (!clue || !answer || !typed || !normalise(typed)) return null;
  return { deck, id, clue, answer, typed };
}

export async function handleReport(request, env, send, now = new Date()) {
  const url = new URL(request.url);
  if (url.pathname !== "/api/answer-reports") return new Response(null, { status: 404 });
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { allow: "POST" } });
  const origin = request.headers.get("origin");
  if (!origin || !ORIGINS.includes(origin)) return new Response(null, { status: 403 });
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY) return new Response(null, { status: 413 });
  let text;
  try { text = await request.text(); } catch { return new Response(null, { status: 400 }); }
  if (text.length > MAX_BODY) return new Response(null, { status: 413 });
  let body;
  try { body = JSON.parse(text); } catch { return new Response(null, { status: 400 }); }
  const report = validate(body);
  if (!report) return new Response(null, { status: 400 });
  const day = now.toISOString().slice(0, 10), capKey = "meta:day:" + day;
  const used = Number(await env.REPORTS.get(capKey)) || 0;
  if (used >= DAILY_CAP) return new Response(null, { status: 429 });
  await env.REPORTS.put(capKey, String(used + 1), { expirationTtl: 60 * 60 * 48 });
  const date = now.toISOString().slice(0, 10);
  try {
    await send(env.FROM, env.TO, mime({ from: env.FROM, to: env.TO, subject: `Answer request: "${report.typed}" for ${report.answer}`, text: buildMessage(report, date), date: now }));
  } catch { return new Response(null, { status: 502 }); }
  return new Response(null, { status: 204 });
}

export function buildMessage(r, date) {
  return [`A student asked for this answer to be accepted (${date}).`, "", `Expected: ${r.answer}`, `Typed:    ${r.typed}`, `Clue:     ${r.clue}`, `Card:     ${r.id}`, "",
    "Nothing about the student is collected."].join("\n");
}

export function mime({ from, to, subject, text, date }) {
  const enc = (s) => /^[\x20-\x7e]*$/.test(s) ? s : "=?UTF-8?B?" + btoa(unescape(encodeURIComponent(s))) + "?=";
  return ["From: Narajos reports <" + from + ">", "To: " + to, "Subject: " + enc(subject), "Date: " + date.toUTCString(),
    "Message-ID: <" + date.getTime() + "." + Math.random().toString(36).slice(2) + "@" + from.split("@")[1] + ">", "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", btoa(unescape(encodeURIComponent(text))).replace(/(.{76})/g, "$1\r\n")].join("\r\n");
}

export default {
  async fetch(request, env) {
    const { EmailMessage } = await import("cloudflare:email");
    return handleReport(request, env, (from, to, raw) => env.EMAIL.send(new EmailMessage(from, to, raw)));
  }
};
