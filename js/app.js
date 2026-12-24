import { MEMBERS, PASSCODE_SHA256, TEST_MODE, FAMILY_NAME } from "./config.js";
import { keyOf, dateOf, addDays, dayNumber, chapterFor, prevChapter, chaptersBetween, mysteriesFor, fmtLong, fmtShort, fmtDay, adventWeek, adventStart, feastFor, colorOf } from "./calendar.js";
import { MYSTERIES } from "./content/mysteries.js";
import { verseFor } from "./content/verses.js";
import { yearVerse } from "./content/verses-year.js";
import { SAINTS, SAINT_CHOICES, saintOf, dailyItem } from "./content/saints.js";
import { IMAGES } from "./content/images.js";
import { mascotSVG, setSeasonRobe } from "./mascot.js";
import { openStore, storage } from "./store.js";

// ───────────────────────────────────────────── helpers
const $ = (s, el = document) => el.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const K = { me: "advent-rosary:me", unlocked: "advent-rosary:unlocked", date: "advent-rosary:test-date", seen: "advent-rosary:seen:", remind: "advent-rosary:remind:", novena: "advent-rosary:novena:" };
const memberById = Object.fromEntries(MEMBERS.map((m) => [m.id, m]));
const nameOf = (id) => memberById[id]?.name || id;
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
const nowHM = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
const fmtTime = (hm) => { if (!hm) return ""; let [h, m] = hm.split(":").map(Number); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${h}:${String(m).padStart(2, "0")} ${ap}`; };
const ago = (iso) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now"; if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} hr ago`;
  return fmtShort(keyOf(new Date(iso)));
};
const pick = (arr, n) => arr[((n % arr.length) + arr.length) % arr.length];

function today() {
  const o = TEST_MODE && storage.get(K.date);
  if (o) return dateOf(o);
  return new Date();
}

let store, S, me;
const ui = { justLogged: null };

// ───────────────────────────────────────────── season maths
// The app started with Advent 2026; nothing before it is shown.
const FIRST_DAY = keyOf(adventStart(2026));
// The chapter (season, or month of Ordinary Time) that today belongs to.
// Advent is the family chapter; the rest of the year everyone prays at their own pace.
function season() {
  const t = today(), tk = keyOf(t);
  const ch = chapterFor(tk), prev = prevChapter(ch);
  const idx = ch.days.indexOf(tk);
  return { t, tk, ch, prev, days: ch.days, idx, family: ch.family, phase: "during" };
}
const saintIdOf = (id) => S.members[id]?.saint || "angel";
const logsOf = (id) => S.members[id]?.logs || {};
const lastWeek = (sz) => Array.from({ length: 7 }, (_, i) => keyOf(addDays(sz.t, i - 7))).filter((d) => d >= FIRST_DAY);
// Days that can still be made up: any past day of the family chapter (Advent);
// outside Advent, the last 7 days, plus all of Advent during its first week afterwards.
function makeupWindow(sz) {
  if (sz.family) return sz.days.filter((d) => d < sz.tk);
  const set = new Set(lastWeek(sz));
  if (sz.prev.family && sz.idx < 7) sz.prev.days.forEach((d) => set.add(d));
  return [...set].filter((d) => d < sz.tk).sort();
}
const pastDays = makeupWindow;
const missedOf = (id, sz) => makeupWindow(sz).filter((d) => !logsOf(id)[d]);
const familyDone = (d) => MEMBERS.every((m) => logsOf(m.id)[d]);
// Days in a row, counting back from today (or yesterday, if today isn't prayed yet), across seasons.
function streakOf(id, sz) {
  const L = logsOf(id); let n = 0;
  let d = L[sz.tk] ? sz.tk : keyOf(addDays(dateOf(sz.tk), -1));
  while (L[d] && (!sz.family || sz.days.includes(d))) { n++; d = keyOf(addDays(dateOf(d), -1)); }
  return n;
}
function longestStreak(id) {
  const ks = Object.keys(logsOf(id)).sort(); let best = 0, run = 0, prev = null;
  for (const k of ks) { run = prev && keyOf(addDays(dateOf(prev), 1)) === k ? run + 1 : 1; best = Math.max(best, run); prev = k; }
  return best;
}
const countIn = (id, days) => days.filter((d) => logsOf(id)[d]).length;

// Puzzle pictures for each chapter.
// Advent: the family nativity, and each person's saint painting.
// Other chapters: one painting for the season, the same for everyone.
const SEASON_ART = { christmas: "fam-christmas", winter: "fam-winter", lent: "fam-lent", easter: "fam-easter", 6: "fam-jun", 7: "fam-jul", 8: "fam-aug", 9: "fam-sep", 10: "fam-oct", 11: "fam-nov" };
const POOL = Object.keys(IMAGES).filter((k) => k.startsWith("pool-")).sort();
const have = (k) => k && IMAGES[k] ? k : null;
function familyArt(ch) { return have(["nativity", "fam-nativity2"][(ch.year - 2026) % 2]) || "nativity"; }
function personalArt(ch, id) {
  if (ch.kind === "advent") return saintIdOf(id);
  const k = ch.year === 2026 ? SEASON_ART[ch.month || ch.kind] : null;
  if (have(k)) return k;
  // Later years (or a missing picture): a painting from the pool, a different one each chapter.
  if (POOL.length) return POOL[(((ch.year - 2027) * 11 + ch.index) % POOL.length + POOL.length) % POOL.length];
  // Otherwise another saint's painting from the Advent puzzles, a different one each chapter (never your own).
  const own = saintIdOf(id), list = ["angel", "joseph", "michael", "teresa", "joan", "cecilia", "gemma", "christina", "vitus"].filter((k) => k !== own && IMAGES[k]);
  return list[((ch.year - 2026) * 11 + ch.index) % list.length];
}
const artName = (key) => (IMAGES[key] || IMAGES.angel).credit;
const TITLES = { advent: "Advent Rosary", christmas: "Christmas Rosary", winter: "Daily Rosary", lent: "Lenten Rosary", easter: "Easter Rosary", ordinary: "Daily Rosary" };
const titleOf = (sz) => TITLES[sz.ch.kind];
// Patron saints' feast days (month-day).
const FEAST_MD = { michael: "09-29", vitus: "06-15", gemma: "04-11", rafqa: "03-23", teresa: "10-15", therese: "10-01", joseph: "03-19", joan: "05-30", cecilia: "11-22", christina: "07-24", angel: "10-02" };
const isMyFeast = (sz) => FEAST_MD[saintIdOf(me)] === sz.tk.slice(5);
function familyStreak(sz) {
  let n = 0; let d = familyDone(sz.tk) ? sz.tk : keyOf(addDays(dateOf(sz.tk), -1));
  while (sz.days.includes(d) && familyDone(d)) { n++; d = keyOf(addDays(dateOf(d), -1)); }
  return n;
}

// ───────────────────────────────────────────── art: wreath, icons, puzzle
function wreath(lit, cls = "wreath") {
  const cols = ["#7a3fb5", "#7a3fb5", "#e57aa6", "#7a3fb5"];
  const xs = [34, 62, 98, 126], hs = [40, 46, 46, 40];
  const order = [0, 1, 2, 3]; // week 1 lights candle 0, week 3 is rose (index 2)
  const candle = (i) => {
    const x = xs[i], h = hs[i], y = 92 - h, on = order.indexOf(i) < lit;
    return `<rect x="${x - 7}" y="${y}" width="14" height="${h}" rx="3" fill="${cols[i]}"/>
      <rect x="${x - 7}" y="${y}" width="4" height="${h}" rx="2" fill="#fff" opacity=".15"/>
      <path d="M${x} ${y} v-5" stroke="#3b2a1a" stroke-width="1.5"/>
      ${on ? `<g class="flame"><ellipse cx="${x}" cy="${y - 11}" rx="6" ry="10" fill="#ffd97a" opacity=".35"/><path d="M${x} ${y - 20} C${x + 6} ${y - 11} ${x + 4} ${y - 5} ${x} ${y - 4} C${x - 4} ${y - 5} ${x - 6} ${y - 11} ${x} ${y - 20} Z" fill="#ffd97a"/><path d="M${x} ${y - 14} C${x + 2.5} ${y - 9} ${x + 2} ${y - 6} ${x} ${y - 6} C${x - 2} ${y - 6} ${x - 2.5} ${y - 9} ${x} ${y - 14} Z" fill="#fff6d8"/></g>` : ""}`;
  };
  const leaves = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2, x = 80 + Math.cos(a) * 66, y = 104 + Math.sin(a) * 18;
    return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="6" transform="rotate(${((a * 180) / Math.PI + 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${i % 2 ? "#2f6b45" : "#3d8456"}"/>`;
  }).join("");
  const berries = [20, 52, 88, 118, 146].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 118 : 112}" r="4" fill="#c8323f"/>`).join("");
  // back candles (1,2) drawn before the front of the wreath
  return `<svg class="${cls}" viewBox="0 0 160 136" aria-label="Advent wreath, ${lit} candle${lit === 1 ? "" : "s"} lit">
    <ellipse cx="80" cy="104" rx="72" ry="22" fill="#1e3d2a"/>${candle(1)}${candle(2)}${leaves}${candle(0)}${candle(3)}${berries}</svg>`;
}

// Christmas: the whole wreath lit, with the white Christ candle in the middle.
function christmasWreath(cls = "wreath") {
  const svg = wreath(4, cls);
  const x = 80, y = 34;
  const christ = `<rect x="${x - 8}" y="${y}" width="16" height="54" rx="3" fill="#f6efe2"/><path d="M${x} ${y} v-5" stroke="#3b2a1a" stroke-width="1.5"/>
    <g class="flame"><ellipse cx="${x}" cy="${y - 12}" rx="7" ry="11" fill="#ffd97a" opacity=".35"/><path d="M${x} ${y - 22} C${x + 7} ${y - 12} ${x + 5} ${y - 5} ${x} ${y - 4} C${x - 5} ${y - 5} ${x - 7} ${y - 12} ${x} ${y - 22} Z" fill="#ffd97a"/></g>`;
  return svg.replace(/(<ellipse cx="80" cy="104" rx="72" ry="22" fill="#1e3d2a"\/>)/, `$1${christ}`);
}
// Outside Advent and Christmas: one candle in the colour of the season (the Easter candle in Eastertide).
const HUES = { violet: "#7a3fb5", rose: "#e57aa6", white: "#f6efe2", green: "#3c8d5a", red: "#c0392b" };
function seasonCandle(color, paschal, cls = "wreath") {
  const x = 80, y = 26, h = 84, c = HUES[color] || HUES.white;
  return `<svg class="${cls}" viewBox="0 0 160 136" aria-label="Candle">
    <ellipse cx="80" cy="116" rx="34" ry="9" fill="#3a2a52"/><rect x="${x - 12}" y="${y}" width="24" height="${h}" rx="4" fill="${c}"/>
    <rect x="${x - 12}" y="${y}" width="6" height="${h}" rx="3" fill="#fff" opacity=".15"/>
    ${paschal ? `<path d="M${x} ${y + 22} v34 M${x - 10} ${y + 34} h20" stroke="#c0392b" stroke-width="4"/><text x="${x}" y="${y + 18}" font-size="10" text-anchor="middle" fill="#c0392b" font-weight="700">A Ω</text>` : ""}
    <path d="M${x} ${y} v-5" stroke="#3b2a1a" stroke-width="1.5"/>
    <g class="flame"><ellipse cx="${x}" cy="${y - 12}" rx="7" ry="11" fill="#ffd97a" opacity=".35"/><path d="M${x} ${y - 22} C${x + 7} ${y - 12} ${x + 5} ${y - 5} ${x} ${y - 4} C${x - 5} ${y - 5} ${x - 7} ${y - 12} ${x} ${y - 22} Z" fill="#ffd97a"/><path d="M${x} ${y - 15} C${x + 2.5} ${y - 10} ${x + 2} ${y - 7} ${x} ${y - 7} C${x - 2} ${y - 7} ${x - 2.5} ${y - 10} ${x} ${y - 15} Z" fill="#fff6d8"/></g></svg>`;
}
function seasonArt(sz, cls) {
  if (sz.ch.kind === "advent") return wreath(adventWeek(sz.tk, sz.days), cls);
  if (sz.ch.kind === "christmas") return christmasWreath(cls);
  return seasonCandle(colorOf(sz.tk), sz.ch.kind === "easter", cls);
}

const ICONS = {
  today: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="9" width="6" height="12" rx="1.5"/><path d="M12 3c2 2.5 2 4 0 5c-2-1-2-2.5 0-5z" fill="currentColor"/></svg>`,
  family: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20c.5-4 3-6 5.5-6s5 2 5.5 6M14 19.5c.4-3 2-4.5 3.5-4.5s3.5 1.5 4 4.5"/></svg>`,
  puzzles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H4v-4a2 2 0 1 0 0-4z"/></svg>`,
  saints: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><ellipse cx="12" cy="4.5" rx="5" ry="1.8"/><circle cx="12" cy="11" r="3.5"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/></svg>`,
  me: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>`,
};

// Lay out N pieces in rows; extra pieces go to the middle rows.
// Up to 30 pieces: 4 or 5 rows (Advent). Longer seasons: rows that keep pieces roughly square.
function puzzleLayout(n, last, aspect = 1) {
  const rows = n < 16 ? 4 : n <= 30 ? 5 : Math.max(5, Math.min(9, Math.round(Math.sqrt(n / aspect))));
  const counts = Array(rows).fill(Math.floor(n / rows));
  const mid = (rows - 1) / 2;
  const pref = rows === 5 ? [2, 1, 3, 0, 4] : rows === 4 ? [1, 2, 0, 3] : [...Array(rows).keys()].sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid) || a - b);
  for (let i = 0; i < n % rows; i++) counts[pref[i]]++;
  const tiles = [];
  counts.forEach((c, r) => { for (let i = 0; i < c; i++) tiles.push({ r, c: i, n: c, rows }); });
  // Fixed shuffled order; the centre piece is always revealed last (Christmas Eve).
  // last = [row, col] as fractions of the picture (where the important part is); default is the centre.
  const [fy, fx] = last || [0.5, 0.5];
  const lr = Math.min(rows - 1, Math.floor(fy * rows));
  const centre = tiles.findIndex((t) => t.r === lr && t.c === Math.min(t.n - 1, Math.floor(fx * t.n)));
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rest = tiles.map((_, i) => i).filter((i) => i !== centre);
  for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
  return { tiles, order: [...rest, centre] }; // order[dayIndex] = tile index
}

// state(dayIndex) → "on" | "gap" | "off"
function puzzleHTML(imgKey, n, state, { newDay = -1, clickable = false, label = "" } = {}) {
  const im = IMAGES[imgKey] || IMAGES.angel;
  const { tiles, order } = puzzleLayout(n, im.last, im.w / im.h);
  const dayOfTile = []; order.forEach((t, d) => (dayOfTile[t] = d));
  const cells = tiles.map((t, i) => {
    const d = dayOfTile[i], st = state(d);
    const pos = `${t.n === 1 ? 0 : (t.c / (t.n - 1)) * 100}% ${(t.r / (t.rows - 1)) * 100}%`;
    const style = `left:${(t.c / t.n) * 100}%;top:${(t.r / t.rows) * 100}%;width:${100 / t.n + 0.05}%;height:${100 / t.rows + 0.05}%;` +
      (st === "on" ? `background-image:url('${im.src}');background-size:${t.n * 100}% ${t.rows * 100}%;background-position:${pos};` : "");
    return `<div class="tile ${st === "on" ? "on" : "off"} ${st === "gap" ? "gap" : ""} ${d === newDay ? "new" : ""}" style="${style}">
      ${st !== "on" ? `<span>${d + 1}</span>` : ""}${clickable ? `<button data-piece="${d}" aria-label="Day ${d + 1}"></button>` : ""}</div>`;
  }).join("");
  const portrait = im.w < im.h;
  return `<div class="puzzle ${portrait ? "portrait" : ""}" role="img" aria-label="${esc(label)}" style="aspect-ratio:${im.w}/${im.h}">${cells}</div>`;
}

// ───────────────────────────────────────────── mascot speech
const SEASON_LINES = {
  christmas: ["Merry Christmas! The Word became flesh. Let's sit with Him a while.", "Christmas is twelve days and more. Keep celebrating with a rosary!", "The shepherds came running. Let's come to Him too."],
  winter: ["Ordinary Time isn't ordinary: it's where faith grows, one day at a time.", "Small, steady prayers make a strong soul. Ready for today's?"],
  lent: ["Forty days with Jesus in the desert. Let's walk them together.", "Lent is for coming home. One decade at a time.", "Your rosary is a gift you can give Him every day of Lent."],
  easter: ["Alleluia! He is risen! Let's pray with Easter joy.", "Fifty days of Easter: the Church's longest party. Join in with a rosary!"],
  ordinary: ["Ordinary Time isn't ordinary: it's where faith grows, one day at a time.", "Mary kept all these things in her heart. Let's ponder them with her.", "A rosary a day, wherever life takes you."],
};
function speech(sz) {
  const sid = saintIdOf(me), s = saintOf(sid);
  const L = logsOf(me), missed = missedOf(me, sz), done = !!L[sz.tk];
  if (isMyFeast(sz)) return { mood: "cheer", text: `It's my feast day! Thank you for praying with me all year, ${nameOf(me)}. Let's celebrate with a rosary.` };
  if (missed.length && !done) return { mood: "worried", text: `You have ${missed.length} day${missed.length > 1 ? "s" : ""} to make up. Pray ${fmtShort(missed[0])}'s ${MYSTERIES[mysteriesFor(missed[0])].name.split(" ")[0]} Mysteries as well as today's to fill the gap.` };
  if (sz.family) {
    const waiting = MEMBERS.filter((m) => !logsOf(m.id)[sz.tk]).map((m) => m.name);
    if (!done) return { mood: "happy", text: pick(s.voice, sz.idx) };
    if (!waiting.length) return { mood: "cheer", text: `Everyone prayed today! The family earned a nativity piece. Well done, ${nameOf(me)}.` };
    if (missed.length) return { mood: "happy", text: `Today's done! You still have ${missed.length} make-up day${missed.length > 1 ? "s" : ""} below. Every one you finish fills a gap in the family puzzle.` };
    return { mood: "happy", text: `You're done for today! Still waiting on ${waiting.join(", ").replace(/, ([^,]*)$/, " and $1")}. Send a nudge?` };
  }
  if (!done && sz.idx === 0) return { mood: "cheer", text: `A new chapter begins: ${sz.ch.name}. There's a new puzzle waiting for you!` };
  if (!done) return { mood: "happy", text: sz.idx % 2 ? pick(SEASON_LINES[sz.ch.kind], Math.floor(sz.idx / 2)) : pick(s.voice, Math.floor(sz.idx / 2)) };
  const st = streakOf(me, sz);
  if (countIn(me, sz.days) === sz.days.length) return { mood: "cheer", text: `You finished the ${sz.ch.short} puzzle! Every single day. I'm so proud of you.` };
  if (missed.length) return { mood: "happy", text: `Today's done! You can still make up ${missed.length} day${missed.length > 1 ? "s" : ""} from this past week below.` };
  return { mood: st >= 7 ? "cheer" : "happy", text: st > 1 ? `Done for today: that's ${st} days in a row! See you tomorrow.` : `You're done for today! See you tomorrow.` };
}

// ───────────────────────────────────────────── views
function topBar(sz) {
  const s = saintOf(saintIdOf(me));
  const sub = sz.ch.kind === "advent" ? `Day ${sz.idx + 1} of ${sz.days.length} · Week ${adventWeek(sz.tk, sz.days)}` : `${sz.ch.short} · Day ${sz.idx + 1} of ${sz.days.length}`;
  return `<header class="top">${seasonArt(sz)}
    <div class="ttl"><h1>${titleOf(sz)}</h1><div>${sub}</div></div>
    <a class="me-btn" href="#me" aria-label="Your profile"><span class="face">${mascotSVG(s.mascot, "happy", 40)}</span><b>${esc(nameOf(me))}</b></a></header>`;
}

function inbox(sz) {
  if (!sz.family) return "";
  const seen = storage.get(K.seen + me) || "";
  const items = [
    ...S.nudges.filter((n) => n.to === me && n.at > seen).map((n) => ({ at: n.at, text: `<b>${esc(nameOf(n.from))}</b> sent you a nudge: “${esc(n.text)}”` })),
    ...S.cheers.filter((c) => c.to === me && c.at > seen).map((c) => ({ at: c.at, text: `<b>${esc(nameOf(c.from))}</b> cheered your rosary for ${fmtShort(c.day)}.` })),
  ].sort((a, b) => b.at.localeCompare(a.at));
  // Someone said they prayed with me on a day I haven't logged.
  const invites = [];
  for (const m of MEMBERS) if (m.id !== me) for (const [d, e] of Object.entries(logsOf(m.id)))
    if (sz.days.includes(d) && d <= sz.tk && (e.with || []).includes(me) && !logsOf(me)[d]) invites.push({ from: m.id, d, e });
  if (!items.length && !invites.length) return "";
  return `${invites.map((v) => `<div class="note"><div style="flex:1"><b>${esc(nameOf(v.from))}</b> says you prayed together ${v.d === sz.tk ? "today" : `on ${fmtShort(v.d)}`}${v.e.time ? ` at ${fmtTime(v.e.time)}` : ""}.</div>
      <button class="btn sm gold" data-log="${v.d}" data-prefill="${v.from}">Log mine</button></div>`).join("")}
    ${items.length ? `<div class="note"><div style="flex:1">${items.slice(0, 4).map((i) => `<div>${i.text}</div>`).join("")}</div><button class="btn sm" data-act="seen">Got it</button></div>` : ""}`;
}

// The week after Advent: a look back at the family nativity.
function adventRecap(sz) {
  if (sz.family || !sz.prev.family || sz.idx >= 7) return "";
  const p = sz.prev, fam = p.days.filter(familyDone).length, mine = countIn(me, p.days);
  return `<section class="card"><h3>${esc(p.name)} is complete</h3>
    <p class="small">Together your family placed <b>${fam}</b> of ${p.days.length} nativity pieces, and you prayed <b>${mine}</b> of ${p.days.length} days. ${missedOf(me, sz).some((d) => p.days.includes(d)) ? "You can still make up Advent days this week." : ""}</p>
    <a href="#puzzles" class="small">See it on your trophy shelf</a></section>`;
}

function verseOf(sz) {
  const k = sz.ch.kind;
  if (k === "advent") return verseFor(sz.idx, sz.days.length);
  if (k === "christmas" || k === "lent" || k === "easter") return yearVerse(k, sz.idx);
  return yearVerse("ordinary", dayNumber(sz.tk));
}

function lentCard(sz) {
  if (sz.ch.kind !== "lent") return "";
  const promise = (S.members[me].lent || {})[sz.ch.id] || "";
  const kept = sz.days.filter((d) => logsOf(me)[d]?.kept).length;
  return `<section class="card"><div class="eyebrow">Your Lenten promise</div>
    ${promise ? `<p style="font-size:18px">${esc(promise)}</p><p class="small muted">Kept on ${kept} day${kept === 1 ? "" : "s"} so far. Tick it off when you log your rosary.</p>
      <button class="link small" data-act="lentedit">Change it</button>`
    : `<p class="small muted">Something to give up or take on for Lent: a sacrifice, a kindness, a habit. Only you can see it.</p>
      <div class="row"><input type="text" id="lentin" maxlength="120" placeholder="e.g. No sweets, or a call to Grandma each week" style="flex:1"><button class="btn sm gold" data-act="lentsave">Save</button></div>`}</section>`;
}

function intentionsCard() {
  const open = (S.members[me].intentions || []).filter((x) => !x.answered);
  if (!open.length) return "";
  return `<section class="card"><div class="eyebrow">Remember in your rosary</div><ul class="facts">${open.slice(0, 4).map((x) => `<li>${esc(x.text)}</li>`).join("")}</ul>
    <a href="#me" class="small">Your intentions</a></section>`;
}

function viewToday(sz) {
  const key = sz.tk, ms = MYSTERIES[mysteriesFor(key)], log = logsOf(me)[key];
  const feast = feastFor(key), verse = verseOf(sz);
  const sid = saintIdOf(me), s = saintOf(sid), item = dailyItem(sid, sz.ch.kind === "advent" ? sz.idx : dayNumber(key));
  const missed = missedOf(me, sz);
  return `${hero(sz)}${inbox(sz)}
  <section class="card glow">
    <div class="daynum">${fmtLong(key)}</div>
    ${feast ? `<span class="feast">${esc(feast)}</span>` : ""}${isMyFeast(sz) ? `<span class="feast">Feast of ${esc(s.name)}, your patron!</span>` : ""}
    <div class="myst-head"><span class="myst-dot" style="color:${ms.color};background:${ms.color}"></span><h2>${ms.name}</h2></div>
    <p class="muted small">${ms.about}</p>
    ${mysteryList(ms)}
    <div style="margin-top:16px">${log ? doneBox(log) : `<button class="btn gold big" data-log="${key}">I prayed my rosary today</button>`}</div>
  </section>
  ${missed.length ? `<section class="card"><h3>Make-up days</h3>
    <p class="muted small">${sz.family ? "Pray that day's mysteries (in addition to today's) to fill your gap and help the family puzzle." : "Missed a day this past week? Pray that day's mysteries (in addition to today's) to fill the gap in your puzzle."}</p>
    ${missed.map((d) => `<div class="row between" style="padding:8px 0;border-top:1px solid var(--line)"><div><b>${fmtShort(d)}</b><div class="muted small">${MYSTERIES[mysteriesFor(d)].name}</div></div>
      <button class="btn sm" data-log="${d}">I prayed these</button></div>`).join("")}</section>` : ""}
  ${adventRecap(sz)}${lentCard(sz)}
  ${sz.family ? `<section class="card"><div class="row between"><h3>Family today</h3><a href="#family" class="small">See the board</a></div>
    <div class="fam" style="margin-top:12px">${MEMBERS.map((m) => famPerson(m, key)).join("")}</div></section>` : ""}
  ${intentionsCard()}
  <section class="card"><div class="eyebrow">Today's verse</div><blockquote>${esc(verse.text)}</blockquote><div class="cite">${esc(verse.ref)} · Douay-Rheims</div></section>
  <section class="card"><div class="row" style="gap:12px;align-items:flex-start">
      <div style="width:64px;flex:none">${mascotSVG(s.mascot, "calm", 64)}</div>
      <div style="flex:1"><div class="eyebrow">${item.type === "quote" ? "A word from" : "Did you know?"} · ${esc(s.short)}</div>
      ${item.type === "quote" ? `<blockquote style="font-size:20px">${esc(item.text)}</blockquote><div class="cite">${esc(item.src)}${item.attributed ? " (attributed)" : ""}</div>` : `<p>${esc(item.text)}</p>`}
      <a href="#saint-${sid}" class="small">Read ${esc(s.short)}'s story, miracles, and prayers</a></div></div></section>`;
}

function hero(sz) {
  const sp = speech(sz), s = saintOf(saintIdOf(me));
  return `${topBar(sz)}<div class="hero">
    <div class="bubble"><span class="who">${esc(s.short)}</span>${esc(sp.text)}</div>
    <div class="stage">${mascotSVG(s.mascot, sp.mood, 150)}</div></div>`;
}

function mysteryList(ms) {
  return ms.list.map((m, i) => `<details class="myst"><summary><span class="n">${i + 1}</span><span class="t">${m.title}</span><span class="f">${m.fruit}</span></summary>
    <div class="body"><div class="ref">${m.ref} · Fruit: ${m.fruit}</div><p>${m.text}</p></div></details>`).join("");
}

function doneBox(log) {
  const bits = [log.time && fmtTime(log.time), log.where, (log.with || []).length || log.others ? `with ${[...(log.with || []).map(nameOf), log.others].filter(Boolean).join(", ")}` : "alone"].filter(Boolean);
  return `<div class="done-box"><div class="check">✓</div><div style="flex:1"><b>Prayed${log.late ? " (made up)" : ""}</b><div class="small muted">${esc(bits.join(" · "))}</div></div>
    <button class="link small" data-unlog="${log.day}">Undo</button></div>`;
}

function famPerson(m, key) {
  const done = !!logsOf(m.id)[key], s = saintOf(saintIdOf(m.id));
  const action = m.id === me ? "" : done
    ? `<button class="btn" data-cheer="${m.id}" data-day="${key}">Cheer</button>`
    : `<button class="btn" data-nudge="${m.id}">Nudge</button>`;
  return `<div class="p ${done ? "done" : ""}"><div class="av">${mascotSVG(s.mascot, done ? "happy" : "calm", 60)}</div>
    <div>${esc(m.name)}</div><div class="st">${done ? "Prayed" : "Not yet"}</div>${action}</div>`;
}

function viewFamily(sz) {
  const shown = sz.days;
  const famPieces = sz.days.filter((d) => d <= sz.tk && familyDone(d)).length;
  const todayCount = MEMBERS.filter((m) => logsOf(m.id)[sz.tk]).length;
  const head = shown.map((d, i) => `<th class="${d === sz.tk ? "today" : ""}">${dateOf(d).getDate()}</th>`).join("");
  const rows = MEMBERS.map((m) => {
    const L = logsOf(m.id);
    return `<tr><td class="name">${esc(m.name)}</td>${shown.map((d) => {
      const e = L[d]; const c = e ? (e.late ? "late" : "ok") : d < sz.tk ? "miss" : d === sz.tk ? "now" : "";
      return `<td><span class="cell ${c}" title="${esc(m.name)} · ${fmtShort(d)}${e ? " · prayed" : ""}"></span></td>`;
    }).join("")}</tr>`;
  }).join("");
  const feed = feedItems(sz).slice(0, 40);
  return `${topBar(sz)}
  <section class="card glow"><h2>Family board</h2>
    <div class="stats" style="margin-top:12px">
      <div class="stat"><b>${todayCount}/${MEMBERS.length}</b><span>prayed today</span></div>
      <div class="stat"><b>${famPieces}</b><span>nativity pieces</span></div>
      <div class="stat"><b>${familyStreak(sz)}</b><span>days in a row, all of us</span></div></div></section>
  <section class="card"><h3>Who prayed when</h3>
    <div class="tracker" style="margin-top:10px"><table><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table></div>
    <div class="legend"><span><i style="background:var(--ok)"></i>On the day</span><span><i style="background:var(--late)"></i>Made up later</span><span><i style="border:2px dashed var(--miss)"></i>Missing</span><span><i style="border:2px solid var(--gold)"></i>Today</span></div></section>
  <section class="card"><h3>Everyone</h3>${MEMBERS.map((m) => {
    const s = saintOf(saintIdOf(m.id)), n = countIn(m.id, sz.days), miss = missedOf(m.id, sz).length;
    return `<div class="row" style="padding:10px 0;border-top:1px solid var(--line);flex-wrap:nowrap">
      <div style="width:44px;flex:none">${mascotSVG(s.mascot, "happy", 44)}</div>
      <div style="flex:1"><b>${esc(m.name)}</b> <span class="muted small">· ${esc(s.short)}</span>
      <div class="small muted">${n} prayed · ${streakOf(m.id, sz)}-day streak${miss ? ` · <span style="color:var(--miss)">${miss} to make up</span>` : ""}</div></div>
      ${m.id !== me && !logsOf(m.id)[sz.tk] ? `<button class="btn sm" data-nudge="${m.id}">Nudge</button>` : ""}</div>`;
  }).join("")}</section>
  <section class="card"><h3>Activity</h3>${feed.length ? `<ul class="feed">${feed.map((f) => `<li><span class="ic">${mascotSVG(saintOf(saintIdOf(f.who)).mascot, "happy", 38)}</span><div style="flex:1">${f.html}<div class="when">${ago(f.at)}</div></div></li>`).join("")}</ul>` : `<p class="muted">Nothing yet. Be the first to pray today!</p>`}</section>`;
}

function feedItems(sz) {
  const out = [];
  for (const m of MEMBERS) for (const [d, e] of Object.entries(logsOf(m.id))) {
    if (!sz.days.includes(d) || e.backfill) continue;
    const ms = MYSTERIES[mysteriesFor(d)].name;
    const w = [...(e.with || []).map(nameOf), e.others].filter(Boolean);
    out.push({ at: e.loggedAt, who: m.id, html: `<b>${esc(m.name)}</b> ${e.late ? `made up ${fmtShort(d)}:` : "prayed the"} ${ms}${e.time ? ` at ${fmtTime(e.time)}` : ""}${e.where ? `, ${esc(e.where.toLowerCase())}` : ""}${w.length ? `, with ${esc(w.join(", "))}` : ""}.` });
  }
  for (const n of S.nudges) out.push({ at: n.at, who: n.from, html: `<b>${esc(nameOf(n.from))}</b> nudged ${esc(nameOf(n.to))}: “${esc(n.text)}”` });
  for (const c of S.cheers) out.push({ at: c.at, who: c.from, html: `<b>${esc(nameOf(c.from))}</b> cheered ${esc(nameOf(c.to))}'s rosary.` });
  return out.sort((a, b) => b.at.localeCompare(a.at));
}

function viewPuzzles(sz) {
  const n = sz.days.length, ch = sz.ch;
  const famState = (d) => { const k = sz.days[d]; if (familyDone(k)) return "on"; return k < sz.tk ? "gap" : "off"; };
  const pState = (id) => (d) => { const k = sz.days[d]; if (logsOf(id)[k]) return "on"; return k < sz.tk ? "gap" : "off"; };
  const fam = sz.days.filter(familyDone).length;
  const myArt = personalArt(ch, me), mine = countIn(me, sz.days);
  const all = Object.keys(logsOf(me)).length;
  const famBlock = sz.family ? `<section class="card glow"><div class="row between"><h2>The family nativity</h2><b style="color:var(--gold2)">${fam} / ${n}</b></div>
    <p class="muted small">A piece appears on each day all ${MEMBERS.length} of you pray. Pink squares are gaps: tap one to see who still needs to make it up.</p>
    ${puzzleHTML(familyArt(ch), n, famState, { clickable: true, label: "Family nativity puzzle" })}
    <div id="gapinfo" class="small" style="margin-top:10px;min-height:22px"></div>
    <p class="tiny muted">${fam === n ? esc(artName(familyArt(ch))) : "Finish the puzzle to find out which painting it is."}</p></section>` : "";
  const myBlock = `<section class="card ${sz.family ? "" : "glow"}"><div class="row between"><h2>${sz.family ? `Your puzzle: ${esc(saintOf(saintIdOf(me)).short)}` : `Your ${esc(ch.short)} puzzle`}</h2><b style="color:var(--gold2)">${mine} / ${n}</b></div>
    <p class="muted small">One piece for every rosary you pray${sz.family ? "" : ` from ${fmtDay(ch.start)} to ${fmtDay(ch.end)}`}. Make-up days fill in your gaps.</p>
    ${puzzleHTML(myArt, n, pState(me), { label: "Your puzzle" })}
    <p class="tiny muted">${mine === n ? esc(artName(myArt)) : "The painting stays a surprise until the last piece."}</p></section>`;
  const stats = sz.family ? "" : `<section class="card"><h3>Your rosary</h3><div class="stats" style="margin-top:12px">
      <div class="stat"><b>${streakOf(me, sz)}</b><span>days in a row</span></div>
      <div class="stat"><b>${longestStreak(me)}</b><span>longest streak</span></div>
      <div class="stat"><b>${all}</b><span>rosaries in all</span></div></div>
    <div class="dots" style="margin-top:14px">${sz.days.map((d) => { const e = logsOf(me)[d]; const c = e ? (e.late ? "late" : "ok") : d < sz.tk ? "miss" : d === sz.tk ? "now" : ""; return `<span class="cell ${c}" title="${fmtShort(d)}"></span>`; }).join("")}</div>
    <div class="legend"><span><i style="background:var(--ok)"></i>On the day</span><span><i style="background:var(--late)"></i>Made up</span><span><i style="border:2px dashed var(--miss)"></i>Missed</span></div></section>`;
  const others = sz.family ? `<section class="card"><h3>Everyone's puzzles</h3><div class="thumbs" style="margin-top:10px">${MEMBERS.filter((m) => m.id !== me).map((m) => {
    const c = countIn(m.id, sz.days);
    return `<div class="t">${puzzleHTML(personalArt(ch, m.id), n, pState(m.id), { label: `${m.name}'s puzzle` })}<div class="l">${esc(m.name)} <span class="muted">${c}/${n}</span></div></div>`;
  }).join("")}</div></section>` : "";
  return `${topBar(sz)}${famBlock}${sz.family ? myBlock + others : stats + myBlock}${trophies(sz)}`;
}

// Finished seasons: every past chapter's puzzles, newest first.
function trophies(sz) {
  if (sz.tk <= FIRST_DAY) return "";
  const past = chaptersBetween(FIRST_DAY, keyOf(addDays(dateOf(sz.ch.start), -1))).reverse();
  const items = [];
  for (const c of past) {
    const st = (pred) => (d) => (pred(c.days[d]) ? "on" : "gap");
    const mine = countIn(me, c.days);
    if (c.family) {
      const f = c.days.filter(familyDone).length;
      items.push(`<div class="t">${puzzleHTML(familyArt(c), c.days.length, st(familyDone), { label: `${c.name} family puzzle` })}<div class="l">${esc(c.name)}: family <span class="muted">${f}/${c.days.length}</span></div><div class="tiny muted">${esc(artName(familyArt(c)))}</div></div>`);
    }
    if (mine || c.family) items.push(`<div class="t">${puzzleHTML(personalArt(c, me), c.days.length, st((k) => logsOf(me)[k]), { label: `${c.name}, your puzzle` })}<div class="l">${esc(c.name)}${c.family ? ": yours" : ""} <span class="muted">${mine}/${c.days.length}</span></div><div class="tiny muted">${esc(artName(personalArt(c, me)))}</div></div>`);
  }
  if (!items.length) return "";
  return `<section class="card"><h3>Trophy shelf</h3><p class="small muted">Your puzzles from past seasons, with the name of each painting.</p><div class="thumbs" style="margin-top:10px">${items.join("")}</div></section>`;
}

function viewSaints(sz) {
  const fam = MEMBERS.map((m) => ({ m, id: saintIdOf(m.id) }));
  const others = SAINT_CHOICES.filter((id) => !fam.some((f) => f.id === id));
  const row = (id, sub) => { const s = saintOf(id); return `<a class="saint-row" href="#saint-${id}"><span class="mini">${mascotSVG(s.mascot, "happy", 58)}</span><span style="flex:1"><b>${esc(s.name)}</b><span>${esc(sub)}</span></span></a>`; };
  return `${topBar(sz)}<section class="card glow"><h2>Our patron saints</h2><p class="muted small">Story, miracles, patronages, facts, and a prayer and novena for each.</p></section>
    <div class="saint-list">${fam.map(({ m, id }) => row(id, `${m.name}'s ${id === "angel" ? "mascot (no saint picked yet)" : "patron"} · ${saintOf(id).tagline}`)).join("")}</div>
    <h3 style="margin:24px 0 10px">More saints to choose from</h3>
    <div class="saint-list">${others.map((id) => row(id, saintOf(id).tagline)).join("")}</div>`;
}

function viewSaint(sz, id) {
  const s = SAINTS[id]; if (!s) return viewSaints(sz);
  const who = MEMBERS.filter((m) => saintIdOf(m.id) === id).map((m) => m.name);
  const nkey = K.novena + me + ":" + id; let nov = []; try { nov = JSON.parse(storage.get(nkey)) || []; } catch {}
  return `${topBar(sz)}
  <section class="card glow"><div class="portrait"><div>
      <div class="eyebrow">${who.length ? `Patron of ${esc(who.join(" & "))}` : "Patron saint"}</div>
      <h1 style="font-size:clamp(28px,6vw,38px)">${esc(s.name)}</h1><p class="muted">${esc(s.tagline)}</p>
      <div class="small"><b>Feast:</b> ${esc(s.feast)}</div><div class="small"><b>Lived:</b> ${esc(s.lived)}</div>
      ${MEMBERS.some((m) => m.id === me) && saintIdOf(me) !== id && id !== "angel" ? `<button class="btn sm" style="margin-top:10px" data-choose="${id}">Make ${esc(s.short)} my patron</button>` : ""}
    </div><div class="pm">${mascotSVG(s.mascot, "happy", 120)}</div></div>
    <nav class="toc" style="margin-top:12px"><a href="#saint-${id}" data-jump="story">Story</a><a href="#saint-${id}" data-jump="miracles">Miracles</a><a href="#saint-${id}" data-jump="patron">Patronage</a><a href="#saint-${id}" data-jump="facts">Cool facts</a><a href="#saint-${id}" data-jump="prayer">Prayer</a><a href="#saint-${id}" data-jump="novena">Novena</a></nav></section>
  <section class="card" id="j-story"><h2>Story</h2>${s.story.map((p) => `<p>${esc(p)}</p>`).join("")}
    <p class="small muted" style="margin-top:14px">${esc(s.short)}'s painting is hidden in a puzzle. Pray your rosaries to reveal it, one piece at a time.</p></section>
  <section class="card" id="j-miracles"><h2>Miracles and wonders</h2><p class="small muted">Stories marked “legend” come down to us through tradition and can't be verified historically.</p>
    ${s.miracles.map((m) => `<div class="miracle"><h3>${esc(m.title)}${m.legend ? `<span class="tag">legend</span>` : ""}</h3><p>${esc(m.text)}</p></div>`).join("")}</section>
  <section class="card" id="j-patron"><h2>Patron of</h2><ul class="chips">${s.patronage.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></section>
  <section class="card" id="j-facts"><h2>Cool facts</h2><ul class="facts">${s.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
    <h3 style="margin-top:18px">In their words</h3>${s.quotes.map((q) => `<blockquote style="font-size:20px">${esc(q.text)}</blockquote><div class="cite" style="margin-bottom:12px">${esc(q.src)}${q.attributed ? " (attributed)" : ""}</div>`).join("")}</section>
  <section class="card" id="j-prayer"><h2>${esc(s.prayer.title)}</h2><p class="small muted">${s.prayer.composed ? "Written for this app in the traditional style." : esc(s.prayer.source || "Traditional")}</p><div class="prayer">${esc(s.prayer.text)}</div></section>
  <section class="card" id="j-novena"><h2>${esc(s.novena.title)}</h2>
    <p class="small"><b>When:</b> ${esc(s.novena.when)}</p><p class="small"><b>How:</b> ${esc(s.novena.how)}</p>
    <div class="prayer">${esc(s.novena.text)}</div>${s.novena.composed ? `<p class="tiny muted">Written for this app in the traditional style.</p>` : ""}
    <h3 style="margin-top:16px">Your novena tracker</h3><p class="small muted">Tap each day as you pray it.</p>
    <div class="novena-days">${Array.from({ length: 9 }, (_, i) => `<button class="${nov.includes(i) ? "on" : ""}" data-nov="${i}" data-sid="${id}" aria-pressed="${nov.includes(i)}">${i + 1}</button>`).join("")}</div>
    ${nov.length === 9 ? `<p style="color:var(--gold2);font-weight:700">Novena complete!</p>` : ""}</section>`;
}

function viewMe(sz) {
  const sid = saintIdOf(me), rem = storage.get(K.remind + me) || "20:00";
  return `${topBar(sz)}
  <section class="card glow"><h2>${esc(nameOf(me))}</h2><p class="muted small">This device remembers you, so you won't have to sign in again.</p></section>
  <section class="card"><h3>Your patron saint</h3><p class="small muted">Your mascot and personal puzzle come from your saint.</p>
    <div class="pick">${[...SAINT_CHOICES, "angel"].map((id) => `<button class="${sid === id ? "on" : ""}" data-choose="${id}">${esc(id === "angel" ? "Guardian Angel" : saintOf(id).short)}</button>`).join("")}</div></section>
  ${intentionsEditor()}
  <section class="card"><h3>Daily reminder</h3><p class="small muted">Adds a daily calendar event with an alert, every day from today on. Your phone's calendar handles the notification. (If you added the Advent reminder, it ended on Christmas Eve; add this one to keep going.)</p>
    <label class="f" for="rtime">Remind me at</label><input type="time" id="rtime" value="${rem}" style="max-width:200px">
    <div class="row" style="margin-top:12px"><button class="btn gold" data-act="ics">Add to Apple / Outlook calendar</button><a class="btn" id="gcal" href="${gcalLink(rem, sz)}" target="_blank" rel="noopener">Add to Google Calendar</a></div>
    <p class="tiny muted" id="icsnote"></p></section>
  <section class="card"><h3>Not ${esc(nameOf(me))}?</h3><button class="btn" data-act="switch">Switch person on this device</button></section>
  ${TEST_MODE ? `<section class="card test"><h3>Test tools</h3><p class="small muted">Only visible while TEST_MODE is on in js/config.js.</p>
    <label class="f" for="tdate">Pretend today is</label><div class="row"><input type="date" id="tdate" value="${sz.tk}" style="max-width:220px"><button class="btn sm" data-act="realdate">Use real date</button></div>
    <div class="row" style="margin-top:14px"><button class="btn sm" data-act="sample">Fill in sample family data</button><button class="btn sm" data-act="reset">Erase all data</button></div>
    <label class="f" for="newcode">Make a passcode hash</label><div class="row"><input type="text" id="newcode" placeholder="new passcode" style="max-width:220px"><button class="btn sm" data-act="hash">Make hash</button></div>
    <p class="tiny" id="hashout" style="word-break:break-all"></p></section>` : ""}
  <p class="tiny muted" style="text-align:center">Data: ${store.kind === "firebase" ? "shared with the family (Firebase)" : store.failed ? "NOT connected, saved on this phone only" : "this device only"}</p>`;
}

function intentionsEditor() {
  const list = S.members[me].intentions || [];
  return `<section class="card"><h3>Your prayer intentions</h3><p class="small muted">People and needs to remember in your rosary. They show on the Today page. Only you see them.</p>
    ${list.map((x) => `<div class="row between" style="padding:8px 0;border-top:1px solid var(--line);flex-wrap:nowrap"><div style="flex:1;${x.answered ? "opacity:.6" : ""}">${esc(x.text)}${x.answered ? ` <span class="small" style="color:var(--gold2)">· answered</span>` : ""}</div>
      <button class="btn sm" data-int="${x.id}" data-op="answer">${x.answered ? "Reopen" : "Answered"}</button><button class="link small" data-int="${x.id}" data-op="del" aria-label="Remove">Remove</button></div>`).join("")}
    <div class="row" style="margin-top:10px"><input type="text" id="intin" maxlength="140" placeholder="e.g. Grandpa's surgery" style="flex:1"><button class="btn sm gold" data-act="intadd">Add</button></div></section>`;
}

function gcalLink(hm, sz) {
  const d = sz.tk.replace(/-/g, ""), [h, m] = hm.split(":");
  const end = new Date(2000, 0, 1, +h, +m + 20);
  const t2 = `${String(end.getHours()).padStart(2, "0")}${String(end.getMinutes()).padStart(2, "0")}00`;
  const q = new URLSearchParams({ action: "TEMPLATE", text: "Pray the rosary", details: `Today's mysteries and puzzle: ${location.href.split("#")[0]}`, dates: `${d}T${h}${m}00/${d}T${t2}`, recur: "RRULE:FREQ=DAILY" });
  return `https://calendar.google.com/calendar/render?${q}`;
}

function icsFile(hm, sz) {
  const start = sz.tk.replace(/-/g, ""), [h, m] = hm.split(":");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Family Rosary//EN", "BEGIN:VEVENT", `UID:${uid()}@advent-rosary`, `DTSTAMP:${stamp}`,
    `DTSTART:${start}T${h}${m}00`, "DURATION:PT20M", "RRULE:FREQ=DAILY", "SUMMARY:Pray the rosary",
    `DESCRIPTION:Open the rosary app for today's mysteries: ${location.href.split("#")[0]}`,
    "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", "DESCRIPTION:Rosary time!", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}

// ───────────────────────────────────────────── log sheet
const PLACES = ["Home", "Church", "Car", "Outside", "Work", "School"];
function openLog(day, prefillFrom) {
  const sz = season(); const late = day < sz.tk; const ms = MYSTERIES[mysteriesFor(day)];
  const pre = prefillFrom ? logsOf(prefillFrom)[day] : null;
  const dch = chapterFor(day), lentPromise = dch.kind === "lent" ? (S.members[me].lent || {})[dch.id] || "" : "";
  const st = { with: pre ? [prefillFrom, ...(pre.with || []).filter((w) => w !== me)] : [], where: pre?.where || "", time: pre?.time || (late ? "" : nowHM()) };
  const m = document.createElement("div"); m.className = "modal";
  const draw = () => {
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="lt">
      <h2 id="lt">${late ? `Make up ${fmtShort(day)}` : "You prayed!"}</h2>
      <p class="muted small">${ms.name} · ${fmtLong(day)}</p>
      ${late ? `<label class="check"><input type="checkbox" id="lc"><span>I prayed the <b>${ms.name}</b> for ${fmtShort(day)}, separately from today's rosary.</span></label>` : ""}
      <label class="f">Who did you pray with?</label>
      <div class="pick" id="pw">${MEMBERS.filter((x) => x.id !== me).map((x) => `<button type="button" data-w="${x.id}" class="${st.with.includes(x.id) ? "on" : ""}" aria-pressed="${st.with.includes(x.id)}">${esc(x.name)}</button>`).join("")}</div>
      <input type="text" id="lo" placeholder="Anyone else? (optional)" style="margin-top:8px" value="${esc(pre?.others || "")}">
      <label class="f" for="lt2">What time?</label><input type="time" id="lt2" value="${esc(st.time)}" style="max-width:200px">
      <label class="f">Where?</label>
      <div class="pick" id="pp">${PLACES.map((p) => `<button type="button" data-p="${p}" class="${st.where === p ? "on" : ""}" aria-pressed="${st.where === p}">${p}</button>`).join("")}</div>
      <input type="text" id="lwo" placeholder="Somewhere else?" style="margin-top:8px" value="${esc(st.where && !PLACES.includes(st.where) ? st.where : "")}">
      ${lentPromise ? `<label class="check"><input type="checkbox" id="lk" ${st.kept ? "checked" : ""}><span>I kept my Lenten promise: <i>${esc(lentPromise)}</i></span></label>` : ""}
      <div class="err" id="le"></div>
      <div class="row" style="margin-top:6px"><button class="btn gold" id="ls" style="flex:1">Place my puzzle piece</button><button class="btn ghost" id="lx">Cancel</button></div></div>`;
  };
  m.classList.add("opening"); draw(); document.body.appendChild(m);
  setTimeout(() => m.classList.remove("opening"), 300);
  const keep = () => { st.kept = $("#lk", m)?.checked; st.time = $("#lt2", m).value; st.others = $("#lo", m).value; st.whereOther = $("#lwo", m).value; st.ok = $("#lc", m)?.checked; };
  const restore = () => { $("#lt2", m).value = st.time; $("#lo", m).value = st.others || ""; $("#lwo", m).value = st.whereOther || ""; if ($("#lc", m)) $("#lc", m).checked = !!st.ok; };
  m.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (e.target === m) return m.remove(); if (!b) return;
    if (b.dataset.w) { keep(); const w = b.dataset.w; st.with = st.with.includes(w) ? st.with.filter((x) => x !== w) : [...st.with, w]; draw(); restore(); }
    else if (b.dataset.p) { keep(); st.where = st.where === b.dataset.p ? "" : b.dataset.p; st.whereOther = ""; draw(); restore(); }
    else if (b.id === "lx") m.remove();
    else if (b.id === "ls") {
      keep();
      if (late && !st.ok) { $("#le", m).textContent = `Please confirm you prayed the ${ms.name}.`; return; }
      const entry = { day, time: st.time || "", where: (st.whereOther || "").trim() || st.where || "", with: st.with, others: (st.others || "").trim().slice(0, 80),
        loggedAt: new Date().toISOString(), late, backfill: false, ...(lentPromise ? { kept: !!st.kept } : {}) };
      b.disabled = true;
      try { await store.logDay(me, day, entry); } catch (err) { $("#le", m).textContent = "Couldn't save. Check your connection and try again."; b.disabled = false; return; }
      m.remove(); celebrate(day);
    }
  });
}

function celebrate(day) {
  const sz = season(), ch = chapterFor(day), days = ch.days, d = days.indexOf(day), n = days.length;
  const famNow = ch.family && familyDone(day);
  const s = saintOf(saintIdOf(me));
  const pState = (i) => { const k = days[i]; return logsOf(me)[k] ? "on" : k < sz.tk ? "gap" : "off"; };
  const famState = (i) => { const k = days[i]; return familyDone(k) ? "on" : k < sz.tk ? "gap" : "off"; };
  const full = countIn(me, days) === n, art = personalArt(ch, me);
  const m = document.createElement("div"); m.className = "modal opening";
  m.innerHTML = `<div class="sheet celebrate" role="dialog" aria-modal="true">
    <div style="display:flex;justify-content:center">${mascotSVG(s.mascot, "cheer", 110)}</div>
    <h2>${famNow ? "Family piece unlocked!" : full ? "Puzzle complete!" : "Piece placed!"}</h2>
    <p class="muted">${famNow ? `Everyone has prayed ${day === sz.tk ? "today" : fmtShort(day)}. A new piece of the nativity is in place.` : full ? `Every day of ${esc(ch.name)}! The painting is ${esc(artName(art))}` : `${s.short} is proud of you. Here's your puzzle:`}</p>
    ${famNow ? puzzleHTML(familyArt(ch), n, famState, { newDay: d, label: "Family puzzle" }) : puzzleHTML(art, n, pState, { newDay: d, label: "Your puzzle" })}
    <button class="btn gold big" id="cx">Amen!</button></div>`;
  document.body.appendChild(m);
  confetti();
  m.addEventListener("click", (e) => { if (e.target === m || e.target.id === "cx") { m.remove(); ui.keepScroll = true; render(); } });
}

function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("div"); c.className = "confetti";
  const cols = ["#f2c14e", "#ec8fb4", "#8f6ad8", "#ffd97a", "#f6efe2"];
  c.innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % 5]};animation-delay:${Math.random() * .8}s;animation-duration:${2 + Math.random() * 1.5}s"></i>`).join("");
  document.body.appendChild(c); setTimeout(() => c.remove(), 4000);
}

function toast(t) { const el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 2600); }

// ───────────────────────────────────────────── gate: passcode, who, setup
async function sha(t) {
  if (!crypto?.subtle) return PASSCODE_SHA256; // insecure context (plain http): skip the check
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t.trim().toLowerCase()));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function gatePass() {
  app.innerHTML = `<div class="gate"><form class="box" id="pf">${seasonArt(season())}<h1>${titleOf(season())}</h1>
    <p class="muted">Enter the family passcode. You'll only need to do this once on this device.</p>
    <input type="password" id="pc" autocomplete="current-password" placeholder="Family passcode" aria-label="Family passcode">
    <div class="err" id="pe"></div><button class="btn gold big">Come in</button></form></div>`;
  $("#pf").addEventListener("submit", async (e) => {
    e.preventDefault();
    if ((await sha($("#pc").value)) === PASSCODE_SHA256) { storage.set(K.unlocked, PASSCODE_SHA256); render(); }
    else $("#pe").textContent = "That's not it. Ask a family member for the passcode.";
  });
}

function gateWho() {
  app.innerHTML = `<div class="gate"><div class="box">${seasonArt(season())}<h1>Who's praying?</h1><p class="muted">Pick your name. This device will remember you.</p>
    <div class="who-grid">${MEMBERS.map((m) => { const s = saintOf(saintIdOf(m.id)); return `<button data-who="${m.id}">${mascotSVG(s.mascot, "happy", 80)}<b>${esc(m.name)}</b><span>${esc(s.short)}</span></button>`; }).join("")}</div></div></div>`;
}

function gateSetup() {
  const sz = season();
  const before = pastDays(sz);
  const sid = S.members[me].saint;
  app.innerHTML = `<div class="gate"><div class="box" style="text-align:left">
    <div style="display:flex;justify-content:center">${mascotSVG(saintOf(sid || "angel").mascot, "cheer", 110)}</div>
    <h1 style="text-align:center">Welcome, ${esc(nameOf(me))}!</h1>
    ${sid ? `<p style="text-align:center" class="muted">${esc(saintOf(sid).name)} will be your guide${sz.family ? " this Advent" : ""}.</p>` : `
    <p class="muted" style="text-align:center">Choose your patron saint, or keep your Guardian Angel for now. You can change this anytime.</p>
    <div class="pick" style="justify-content:center">${[...SAINT_CHOICES, "angel"].map((id) => `<button data-setsaint="${id}" class="${(S.members[me].saint || "angel") === id ? "on" : ""}">${esc(id === "angel" ? "Guardian Angel" : saintOf(id).short)}</button>`).join("")}</div>`}
    ${before.length ? `<h3 style="margin-top:22px">Already prayed?</h3><p class="small muted">Tick the days you already prayed before you had the app. This is a one-time step.</p>
      ${before.map((d) => `<label class="check"><input type="checkbox" data-bf="${d}" checked><span><b>${fmtLong(d)}</b><br><span class="small muted">${MYSTERIES[mysteriesFor(d)].name}</span></span></label>`).join("")}` : ""}
    <button class="btn gold big" style="margin-top:18px" data-act="setupdone">Let's go</button></div></div>`;
}

// ───────────────────────────────────────────── render + routing
const app = document.getElementById("app");
// The colour of the Church's season: violet (Advent, Lent), rose (Gaudete and Laetare weeks),
// white (Christmas, Easter), green (Ordinary Time), red (Good Friday, Pentecost).
const ROBES = { violet: "#6a3fa8", rose: "#e58fb0", white: "#f4efe6", green: "#3c8d5a", red: "#c0392b" };
const seasonColor = (sz) => colorOf(sz.tk);

function render() {
  setSeasonRobe(ROBES[seasonColor(season())]);
  if (storage.get(K.unlocked) !== PASSCODE_SHA256) return gatePass();
  if (!store) { app.innerHTML = `<div class="gate"><div class="box">${seasonArt(season())}<p class="muted">Connecting…</p></div></div>`; return; }
  me = storage.get(K.me);
  if (!memberById[me]) return gateWho();
  if (!S.members[me].setupDone) return gateSetup();
  const sz = season(); let h = (location.hash || "#today").slice(1);
  if (h === "family" && !sz.family) h = "today";
  document.title = titleOf(sz);
  const TABS = [["today", "Today"], ...(sz.family ? [["family", "Family"]] : []), ["puzzles", sz.family ? "Puzzles" : "Progress"], ["saints", "Saints"], ["me", "Me"]];
  let html, tab = h;
  if (h.startsWith("saint-")) { html = viewSaint(sz, h.slice(6)); tab = "saints"; }
  else html = ({ today: viewToday, family: viewFamily, puzzles: viewPuzzles, saints: viewSaints, me: viewMe }[h] || viewToday)(sz);
  const y = scrollY;
  const warn = store.failed ? `<div class="note" role="alert" style="background:rgba(224,122,122,.14);border-color:rgba(224,122,122,.55);margin-top:12px">
    <div style="flex:1"><b>Not connected.</b> Check-ins on this phone aren't being saved online right now. Check your internet connection and try again.<div class="tiny muted">${esc(store.failed)}</div></div>
    <button class="btn sm" data-act="retry">Try again</button></div>` : "";
  app.innerHTML = `<main class="wrap">${warn}${html}</main>
    <nav class="tabs" aria-label="Sections"><div>${TABS.map(([k, l]) => `<a href="#${k}" class="${tab === k || (k === "today" && !["family", "puzzles", "saints", "me"].includes(tab)) ? "on" : ""}">${ICONS[k]}${l}</a>`).join("")}</div></nav>`;
  if (ui.keepScroll) scrollTo(0, y); ui.keepScroll = false;
}

addEventListener("hashchange", () => { render(); scrollTo(0, 0); });

app.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-int],[data-who],[data-log],[data-unlog],[data-nudge],[data-cheer],[data-choose],[data-setsaint],[data-act],[data-piece],[data-nov],[data-jump]");
  if (!b) return;
  const d = b.dataset, sz = season();
  if (d.int) {
    let list = [...(S.members[me].intentions || [])];
    list = d.op === "del" ? list.filter((x) => x.id !== d.int) : list.map((x) => (x.id === d.int ? { ...x, answered: !x.answered } : x));
    ui.keepScroll = true; await store.setMember(me, { intentions: list });
  }
  else if (d.act === "intadd") {
    const t = $("#intin").value.trim(); if (!t) return;
    ui.keepScroll = true; await store.setMember(me, { intentions: [...(S.members[me].intentions || []), { id: uid(), text: t.slice(0, 140), at: new Date().toISOString(), answered: false }] });
  }
  else if (d.act === "lentsave") {
    const t = $("#lentin").value.trim(); if (!t) return;
    ui.keepScroll = true; await store.setMember(me, { lent: { ...(S.members[me].lent || {}), [sz.ch.id]: t.slice(0, 120) } });
  }
  else if (d.act === "lentedit") { const l = { ...(S.members[me].lent || {}) }; delete l[sz.ch.id]; ui.keepScroll = true; await store.setMember(me, { lent: l }); }
  else if (d.who) { storage.set(K.me, d.who); render(); }
  else if (d.setsaint) { await store.setMember(me, { saint: d.setsaint === "angel" ? null : d.setsaint }); gateSetup(); }
  else if (d.log) openLog(d.log, d.prefill);
  else if (d.unlog) { await store.unlogDay(me, d.unlog); toast("Removed."); }
  else if (d.nudge) {
    const texts = ["Rosary time! I'm praying for you.", "Don't forget your rosary today!", "The nativity puzzle needs your piece!", "Mary's waiting for you."];
    await store.push("nudges", { id: uid(), from: me, to: d.nudge, at: new Date().toISOString(), text: pick(texts, Math.floor(Math.random() * 4)) });
    toast(`Nudge sent to ${nameOf(d.nudge)}.`);
  }
  else if (d.cheer) { await store.push("cheers", { id: uid(), from: me, to: d.cheer, day: d.day, at: new Date().toISOString() }); toast(`You cheered ${nameOf(d.cheer)}!`); }
  else if (d.choose) { await store.setMember(me, { saint: d.choose === "angel" ? null : d.choose }); toast(`${saintOf(d.choose).short} is now your patron.`); }
  else if (d.piece) {
    const day = sz.days[+d.piece], missing = MEMBERS.filter((m) => !logsOf(m.id)[day]).map((m) => m.name);
    $("#gapinfo").innerHTML = `<b>Day ${+d.piece + 1}, ${fmtShort(day)}:</b> ${missing.length ? (day > sz.tk ? "Still to come." : `waiting on ${esc(missing.join(", "))}.`) : "everyone prayed!"}`;
  }
  else if (d.nov) {
    const key = K.novena + me + ":" + d.sid; let nov = []; try { nov = JSON.parse(storage.get(key)) || []; } catch {}
    const i = +d.nov; nov = nov.includes(i) ? nov.filter((x) => x !== i) : [...nov, i]; storage.set(key, JSON.stringify(nov)); ui.keepScroll = true; render();
  }
  else if (d.jump) { e.preventDefault(); document.getElementById("j-" + d.jump)?.scrollIntoView({ behavior: "smooth", block: "start" }); }
  else if (d.act === "seen") { storage.set(K.seen + me, new Date().toISOString()); ui.keepScroll = true; render(); }
  else if (d.act === "switch") { storage.del(K.me); location.hash = "#today"; render(); }
  else if (d.act === "setupdone") {
    const days = [...app.querySelectorAll("[data-bf]")].filter((x) => x.checked).map((x) => x.dataset.bf);
    for (const day of days) await store.logDay(me, day, { day, time: "", where: "", with: [], others: "", loggedAt: new Date().toISOString(), late: false, backfill: true });
    await store.setMember(me, { setupDone: true }); location.hash = "#today"; render();
  }
  else if (d.act === "ics") {
    const t = $("#rtime").value || "20:00"; storage.set(K.remind + me, t);
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([icsFile(t, sz)], { type: "text/calendar" })); a.download = "rosary-reminder.ics"; a.click();
    $("#icsnote").textContent = "If nothing downloaded, use the Google Calendar button, or open this site in Safari or Chrome.";
  }
  else if (d.act === "retry") location.reload();
  else if (d.act === "realdate") { storage.del(K.date); render(); }
  else if (d.act === "sample") { await fillSample(sz); toast("Sample data added."); }
  else if (d.act === "reset") { if (b.dataset.sure) { await store.replaceAll(null); storage.del(K.me); render(); } else { b.dataset.sure = 1; b.textContent = "Tap again to erase everything"; } }
  else if (d.act === "hash") { $("#hashout").textContent = await sha($("#newcode").value); }
});

app.addEventListener("change", (e) => {
  if (e.target.id === "tdate" && e.target.value) { storage.set(K.date, e.target.value); render(); }
  if (e.target.id === "rtime") { storage.set(K.remind + me, e.target.value); const g = $("#gcal"); if (g) g.href = gcalLink(e.target.value, season()); }
});

async function fillSample(sz) {
  const places = ["Home", "Home", "Church", "Car", "Home", "Outside"];
  let seed = 3; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (const m of MEMBERS) {
    if (m.id === me) continue;
    for (const d of sz.days) {
      if (d > sz.tk) break;
      if (d === sz.tk && r() < .5) continue;
      if (r() < .12) continue; // missed
      const others = MEMBERS.filter((x) => x.id !== m.id && r() < .25).map((x) => x.id);
      const h = 6 + Math.floor(r() * 16), mm = Math.floor(r() * 60);
      const at = new Date(dateOf(d).getTime() + (h * 60 + mm) * 60000);
      await store.logDay(m.id, d, { day: d, time: `${String(h).padStart(2, "0")}:${String(mm).padStart(2, "0")}`, where: pick(places, Math.floor(r() * 6)), with: others, others: "", loggedAt: (at > new Date() ? new Date() : at).toISOString(), late: false, backfill: false });
    }
    await store.setMember(m.id, { setupDone: true });
  }
}

// ───────────────────────────────────────────── start
(async () => {
  render(); // the passcode screen doesn't need the database, so show it straight away
  const st = await openStore(); S = st.state; store = st;
  store.subscribe((s) => { S = s; ui.keepScroll = true; if (!document.querySelector(".modal")) render(); });
  render();
})();
