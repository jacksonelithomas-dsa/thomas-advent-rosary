// The Church year, divided into "chapters", and which mysteries are prayed each day.
// All dates are local calendar days, written as "YYYY-MM-DD" keys.
//
// Chapters of one liturgical year (it starts on the First Sunday of Advent):
//   Advent → Christmas season → Ordinary Time (winter) → Lent → Easter season
//   → Ordinary Time, one chapter per month → next Advent.
// Each chapter has its own puzzle. Only Advent is a family chapter (the shared
// nativity puzzle); the rest of the year everyone prays at their own pace.

export const pad = (n) => String(n).padStart(2, "0");
export const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dateOf = (key) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const dayNumber = (key) => Math.round(Date.UTC(...key.split("-").map((v, i) => (i === 1 ? v - 1 : +v))) / 86400000);

// The First Sunday of Advent is the fourth Sunday before Christmas.
export function adventStart(year) {
  const christmas = new Date(year, 11, 25);
  const back = christmas.getDay() === 0 ? 7 : christmas.getDay(); // previous Sunday
  return addDays(christmas, -back - 21);
}

// Every day from the First Sunday of Advent through Christmas Eve.
export function adventDays(year) { return range(adventStart(year), new Date(year, 11, 24)); }

function range(a, b) { const out = []; for (let d = a; d <= b; d = addDays(d, 1)) out.push(keyOf(d)); return out; }

// Easter Sunday (Gregorian, anonymous algorithm).
export function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}

// U.S. calendar: Epiphany on the Sunday between Jan 2 and 8; Baptism of the Lord the
// Sunday after, or the Monday after when Epiphany falls on Jan 7 or 8.
export function epiphany(y) { const j2 = new Date(y, 0, 2); return addDays(j2, (7 - j2.getDay()) % 7); }
export function baptism(y) { const e = epiphany(y); return addDays(e, e.getDate() >= 7 ? 1 : 7); }

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// All chapters of the liturgical year that begins with Advent of `Y`.
const cache = {};
export function chaptersOf(Y) {
  if (cache[Y]) return cache[Y];
  const E = easter(Y + 1), ash = addDays(E, -46), pent = addDays(E, 49), nextAdvent = adventStart(Y + 1);
  const L = Y + 1;
  const list = [
    { kind: "advent", name: `Advent ${Y}`, short: "Advent", days: adventDays(Y), family: true },
    { kind: "christmas", name: `Christmas ${Y}`, short: "Christmas", days: range(new Date(Y, 11, 25), baptism(L)) },
    { kind: "winter", name: `Ordinary Time, winter ${L}`, short: "Ordinary Time", days: range(addDays(baptism(L), 1), addDays(ash, -1)) },
    { kind: "lent", name: `Lent ${L}`, short: "Lent", days: range(ash, addDays(E, -1)) },
    { kind: "easter", name: `Easter ${L}`, short: "Easter", days: range(E, pent) },
  ];
  // Ordinary Time after Pentecost, one chapter per month. A short first piece joins the next month.
  const rest = range(addDays(pent, 1), addDays(nextAdvent, -1));
  const byMonth = [];
  for (const k of rest) { const m = +k.slice(5, 7); if (!byMonth.length || byMonth.at(-1).m !== m) byMonth.push({ m, days: [] }); byMonth.at(-1).days.push(k); }
  if (byMonth.length > 1 && byMonth[0].days.length < 20) { byMonth[1].days = [...byMonth[0].days, ...byMonth[1].days]; byMonth[1].from = byMonth[0].m; byMonth.shift(); }
  for (const b of byMonth) {
    const nm = b.from ? `${MONTHS[b.from - 1]}–${MONTHS[b.m - 1]}` : MONTHS[b.m - 1];
    list.push({ kind: "ordinary", month: b.m, name: `${nm} ${L}`, short: nm, days: b.days });
  }
  list.forEach((c, i) => { c.year = Y; c.id = `${Y}-${c.kind}${c.month ? "-" + pad(c.month) : ""}`; c.start = c.days[0]; c.end = c.days.at(-1); c.index = i; c.family = !!c.family; });
  return (cache[Y] = list);
}

// The liturgical year (by its Advent year) that a date belongs to.
export function litYear(key) { const y = +key.slice(0, 4); return key >= keyOf(adventStart(y)) ? y : y - 1; }
export function chapterFor(key) { return chaptersOf(litYear(key)).find((c) => key >= c.start && key <= c.end); }
export function prevChapter(ch) { const l = chaptersOf(ch.year); return ch.index ? l[ch.index - 1] : chaptersOf(ch.year - 1).at(-1); }
// Every chapter from `firstKey` up to and including the one holding `lastKey`, oldest first.
export function chaptersBetween(firstKey, lastKey) {
  const out = [];
  for (let y = litYear(firstKey); y <= litYear(lastKey); y++) for (const c of chaptersOf(y)) if (c.end >= firstKey && c.start <= lastKey) out.push(c);
  return out;
}

// Mysteries: the standard weekly pattern, except Joyful on Sundays in Advent and Christmastide.
// 0 Sun … 6 Sat
const WEEK = ["glorious", "joyful", "sorrowful", "glorious", "luminous", "sorrowful", "joyful"];
export function mysteriesFor(key) {
  const dow = dateOf(key).getDay();
  const ch = chapterFor(key), md = key.slice(5);
  // Christmas Octave (Dec 25 – Jan 1): Joyful. Easter Octave: Glorious.
  if (md >= "12-25" || md === "01-01") return "joyful";
  if (ch.kind === "easter" && ch.days.indexOf(key) < 8) return "glorious";
  if (dow === 0 && (ch.kind === "advent" || ch.kind === "christmas")) return "joyful";
  return WEEK[dow];
}

const DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const fmtLong = (key) => { const d = dateOf(key); return `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`; };
export const fmtShort = (key) => { const d = dateOf(key); return `${DOW[d.getDay()].slice(0, 3)} ${MON[d.getMonth()]} ${d.getDate()}`; };
export const fmtDay = (key) => { const d = dateOf(key); return `${MON[d.getMonth()]} ${d.getDate()}`; };

// Which week of Advent (1–4).
export function adventWeek(key, days) {
  const i = days.indexOf(key);
  return i < 0 ? (key < days[0] ? 0 : 4) : Math.floor(i / 7) + 1;
}

// Liturgical colour of a day: violet, rose, white, green or red.
export function colorOf(key) {
  const ch = chapterFor(key); const i = ch.days.indexOf(key);
  if (ch.kind === "advent") return adventWeek(key, ch.days) === 3 ? "rose" : "violet";
  if (ch.kind === "lent") {
    if (i === ch.days.length - 2) return "red"; // Good Friday
    if (i >= 25 && i <= 31) return "rose"; // Laetare week (4th Sunday of Lent)
    return "violet";
  }
  if (ch.kind === "easter") return i === ch.days.length - 1 ? "red" : "white";
  if (ch.kind === "christmas") return "white";
  return "green";
}

// Feasts and special days, shown as a small note on the day.
export function feastFor(key) {
  const d = dateOf(key), md = key.slice(5), y = d.getFullYear(), dow = d.getDay();
  const ch = chapterFor(key), i = ch.days.indexOf(key);
  const k = (x) => keyOf(x);
  // Moveable days
  if (ch.kind === "advent" && dow === 0) return ["First Sunday of Advent", "Second Sunday of Advent", "Gaudete Sunday · Third Sunday of Advent", "Fourth Sunday of Advent"][Math.floor(i / 7)] || "";
  const E = easter(y);
  const rel = Math.round((d - E) / 86400000);
  const moveable = {
    "-46": "Ash Wednesday", "-42": "First Sunday of Lent", "-35": "Second Sunday of Lent", "-28": "Third Sunday of Lent",
    "-21": "Laetare Sunday · Fourth Sunday of Lent", "-14": "Fifth Sunday of Lent", "-7": "Palm Sunday of the Passion of the Lord",
    "-3": "Holy Thursday", "-2": "Good Friday", "-1": "Holy Saturday", "0": "Easter Sunday: He is risen!",
    "7": "Divine Mercy Sunday", "39": "The Ascension of the Lord (moved to Sunday in most U.S. dioceses)",
    "42": "Seventh Sunday of Easter (the Ascension, in most U.S. dioceses)", "49": "Pentecost Sunday",
    "56": "The Most Holy Trinity", "63": "The Most Holy Body and Blood of Christ (Corpus Christi)",
    "68": "The Most Sacred Heart of Jesus", "69": "The Immaculate Heart of Mary",
  };
  if (moveable[rel] !== undefined) return moveable[rel];
  if (rel > 0 && rel < 49 && dow === 0) return ["", "", "Third", "Fourth", "Fifth", "Sixth"][rel / 7] ? `${["", "", "Third", "Fourth", "Fifth", "Sixth"][rel / 7]} Sunday of Easter` : "";
  if (rel > 0 && rel < 7) return "Easter Octave";
  if (key === k(addDays(adventStart(y), -7))) return "Our Lord Jesus Christ, King of the Universe";
  if (key === k(epiphany(y))) return "The Epiphany of the Lord";
  if (key === k(baptism(y))) return "The Baptism of the Lord";
  if (ch.kind === "christmas" && dow === 0 && md >= "12-26") return "The Holy Family of Jesus, Mary and Joseph";
  if (md === "12-30" && new Date(y, 11, 25).getDay() === 0) return "The Holy Family of Jesus, Mary and Joseph";
  const fixed = {
    "01-01": "Mary, the Holy Mother of God", "01-03": "The Most Holy Name of Jesus", "01-28": "St. Thomas Aquinas",
    "01-31": "St. John Bosco", "02-02": "The Presentation of the Lord", "02-11": "Our Lady of Lourdes",
    "02-22": "The Chair of St. Peter", "03-17": "St. Patrick", "03-19": "St. Joseph, Spouse of the Blessed Virgin Mary",
    "03-25": "The Annunciation of the Lord", "04-29": "St. Catherine of Siena", "05-01": "St. Joseph the Worker",
    "05-13": "Our Lady of Fatima", "05-31": "The Visitation of the Blessed Virgin Mary", "06-24": "The Nativity of St. John the Baptist",
    "06-29": "Sts. Peter and Paul, Apostles", "07-16": "Our Lady of Mount Carmel", "07-26": "Sts. Joachim and Anne, grandparents of Jesus",
    "08-06": "The Transfiguration of the Lord", "08-15": "The Assumption of the Blessed Virgin Mary", "08-22": "The Queenship of Mary",
    "09-08": "The Nativity of the Blessed Virgin Mary", "09-14": "The Exaltation of the Holy Cross", "09-15": "Our Lady of Sorrows",
    "09-23": "St. Pio of Pietrelcina (Padre Pio)", "09-29": "Sts. Michael, Gabriel and Raphael, Archangels", "10-02": "The Holy Guardian Angels",
    "10-04": "St. Francis of Assisi", "10-07": "Our Lady of the Rosary", "11-01": "All Saints", "11-02": "All Souls",
    "11-30": "Feast of St. Andrew, Apostle", "12-03": "St. Francis Xavier", "12-06": "St. Nicholas",
    "12-08": "Solemnity of the Immaculate Conception", "12-09": "St. Juan Diego", "12-12": "Our Lady of Guadalupe",
    "12-13": "St. Lucy", "12-14": "St. John of the Cross", "12-24": "Christmas Eve", "12-25": "Christmas Day: Christ is born!",
    "12-26": "St. Stephen, the first martyr", "12-27": "St. John, Apostle and Evangelist", "12-28": "The Holy Innocents",
  };
  return fixed[md] || "";
}
