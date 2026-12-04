// Advent dates and which mysteries are prayed each day.
// All dates are local calendar days, written as "YYYY-MM-DD" keys.

export const pad = (n) => String(n).padStart(2, "0");
export const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dateOf = (key) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

// The First Sunday of Advent is the fourth Sunday before Christmas.
export function adventStart(year) {
  const christmas = new Date(year, 11, 25);
  const back = christmas.getDay() === 0 ? 7 : christmas.getDay(); // previous Sunday
  return addDays(christmas, -back - 21);
}

// Every day from the First Sunday of Advent through Christmas Eve.
export function adventDays(year) {
  const start = adventStart(year);
  const days = [];
  for (let d = start; d.getMonth() !== 11 || d.getDate() < 25; d = addDays(d, 1)) days.push(keyOf(d));
  return days;
}

// The Advent season this date belongs to (Christmas Day onward shows the season just finished).
export function seasonYear(today) {
  const y = today.getFullYear();
  return today.getMonth() === 0 ? y - 1 : y;
}

// Advent custom: Joyful on Sundays (instead of Glorious).
// 0 Sun … 6 Sat
const SCHEDULE = ["joyful", "joyful", "sorrowful", "glorious", "luminous", "sorrowful", "joyful"];
export const mysteriesFor = (key) => SCHEDULE[dateOf(key).getDay()];

const DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const fmtLong = (key) => { const d = dateOf(key); return `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`; };
export const fmtShort = (key) => { const d = dateOf(key); return `${DOW[d.getDay()].slice(0, 3)} ${MON[d.getMonth()]} ${d.getDate()}`; };
export const fmtDay = (key) => { const d = dateOf(key); return `${MON[d.getMonth()]} ${d.getDate()}`; };

// Which week of Advent (1–4) and whether that Sunday's candle is rose.
export function adventWeek(key, days) {
  const i = days.indexOf(key);
  return i < 0 ? (key < days[0] ? 0 : 4) : Math.floor(i / 7) + 1;
}

// Feasts that fall in Advent, shown as a small note on the day.
export function feastFor(key, days) {
  const d = dateOf(key), m = d.getMonth() + 1, day = d.getDate();
  const i = days.indexOf(key);
  if (d.getDay() === 0) {
    const n = Math.floor(i / 7) + 1;
    return ["", "First Sunday of Advent", "Second Sunday of Advent", "Gaudete Sunday · Third Sunday of Advent", "Fourth Sunday of Advent"][n] || "";
  }
  const fixed = {
    "11-30": "Feast of St. Andrew, Apostle",
    "12-3": "St. Francis Xavier",
    "12-6": "St. Nicholas",
    "12-8": "Solemnity of the Immaculate Conception",
    "12-9": "St. Juan Diego",
    "12-12": "Our Lady of Guadalupe",
    "12-13": "St. Lucy",
    "12-14": "St. John of the Cross",
    "12-24": "Christmas Eve",
  };
  return fixed[`${m}-${day}`] || "";
}
