// Cartoon saint mascots, drawn as SVG from a few settings per saint.
// mood: "happy" | "cheer" | "calm" | "worried"

let uid = 0;

// The Guardian Angel wears the colour of the liturgical season (set by the app each render).
let seasonRobe = null;
export function setSeasonRobe(color) { seasonRobe = color; }

export function mascotSVG(m, mood = "happy", size = 120) {
  const id = `m${++uid}`;
  const cheer = mood === "cheer";
  const S = m.skin, R = (m.seasonal && seasonRobe) || m.robe, T = m.trim || "#e9c46a";
  const nun = m.kind === "nun";

  const wings = m.wings ? `
    <g fill="#fbf7ef" stroke="#d9cdb8" stroke-width="1.5">
      <path d="M44 86 C10 70 4 40 18 28 C24 48 34 58 50 66 Z"/>
      <path d="M76 86 C110 70 116 40 102 28 C96 48 86 58 70 66 Z"/>
      <path d="M40 78 C22 70 16 56 20 46" fill="none" stroke="#e6dccb"/>
      <path d="M80 78 C98 70 104 56 100 46" fill="none" stroke="#e6dccb"/>
    </g>` : "";

  // body / robe
  const body = `
    <path d="M30 140 C30 104 40 88 60 88 C80 88 90 104 90 140 Z" fill="${R}"/>
    <path d="M60 88 C52 88 47 92 45 98 L60 112 L75 98 C73 92 68 88 60 88 Z" fill="${m.armor ? "#c9d1d9" : T}" opacity="${m.armor ? 1 : .9}"/>
    ${m.armor ? `<path d="M40 104 Q60 96 80 104 L78 124 Q60 130 42 124 Z" fill="#aeb8c2" stroke="#8a96a3" stroke-width="1.2"/>
      <path d="M60 100 V126" stroke="#8a96a3" stroke-width="1.2"/>` : ""}
    ${nun ? `<path d="M48 92 Q60 102 72 92 L70 100 Q60 108 50 100 Z" fill="${m.wimple}"/>` : ""}`;

  // Seasonal sash (violet in Advent, rose in Gaudete week, white at Christmas) for every saint
  // except the Guardian Angel, whose whole robe changes instead.
  const sash = !m.seasonal && seasonRobe ? `
    <path d="M42 96 L50 92 L86 132 L78 138 Z" fill="${seasonRobe}" stroke="rgba(0,0,0,.18)" stroke-width="1"/>
    <path d="M44 96 L50 93 L84 131" stroke="#fff" stroke-opacity=".22" stroke-width="1.5" fill="none"/>
    <path d="M76 126 l-4 12 l5 -2 l2 5 l3 -11 Z" fill="${seasonRobe}" stroke="rgba(0,0,0,.18)" stroke-width="1"/>` : "";

  // arms: down-ish holding prop, or raised when cheering
  const arm = (side) => {
    const dx = side < 0 ? -1 : 1;
    return cheer
      ? `<path d="M${60 + dx * 22} 100 Q${60 + dx * 34} 84 ${60 + dx * 36} 66" stroke="${R}" stroke-width="10" stroke-linecap="round" fill="none"/>
         <circle cx="${60 + dx * 36}" cy="64" r="6" fill="${S}"/>`
      : `<path d="M${60 + dx * 22} 100 Q${60 + dx * 28} 114 ${60 + dx * 20} 122" stroke="${R}" stroke-width="10" stroke-linecap="round" fill="none"/>
         <circle cx="${60 + dx * 19}" cy="122" r="5.5" fill="${S}"/>`;
  };

  // hair / veil behind head
  let back = "", front = "";
  if (nun) {
    back = `<path d="M30 62 C30 30 90 30 90 62 L94 100 C80 96 40 96 26 100 Z" fill="${m.veil}"/>`;
    front = `<path d="M37 58 C37 36 83 36 83 58 C83 70 80 78 60 80 C40 78 37 70 37 58 Z" fill="none" stroke="${m.wimple}" stroke-width="7"/>
             <path d="M36 44 Q60 30 84 44" stroke="${m.wimple}" stroke-width="5" fill="none"/>`;
  } else if (m.kind === "girl") {
    back = m.short
      ? `<path d="M34 56 C32 30 88 30 86 56 L86 70 C80 66 40 66 34 70 Z" fill="${m.hair}"/>`
      : `<path d="M32 56 C30 26 90 26 88 56 L92 96 C80 90 40 90 28 96 Z" fill="${m.hair}"/>`;
    front = `<path d="M36 50 C40 32 70 28 84 46 C72 40 56 40 36 50 Z" fill="${m.hair}"/>
             ${m.bun ? `<circle cx="60" cy="24" r="9" fill="${m.hair}"/>` : ""}`;
  } else if (m.kind === "man") {
    back = `<path d="M34 52 C34 28 86 28 86 52 L84 60 L36 60 Z" fill="${m.hair}"/>`;
    front = `<path d="M36 50 C42 34 78 34 84 50 C74 44 50 42 36 50 Z" fill="${m.hair}"/>
             ${m.beard ? `<path d="M38 60 C38 82 50 90 60 90 C70 90 82 82 82 60 C78 72 70 74 60 74 C50 74 42 72 38 60 Z" fill="${m.hair}"/>` : ""}`;
  } else {
    // boy / angel: curly crop
    back = `<path d="M34 54 C32 28 88 28 86 54 Z" fill="${m.hair}"/>`;
    front = `<g fill="${m.hair}"><circle cx="42" cy="40" r="8"/><circle cx="52" cy="34" r="8"/><circle cx="64" cy="33" r="8"/><circle cx="75" cy="38" r="8"/><circle cx="82" cy="47" r="6"/><circle cx="37" cy="48" r="6"/></g>`;
  }

  // face
  const eyes = mood === "cheer" || mood === "happy"
    ? `<path d="M47 60 Q51 55 55 60 M65 60 Q69 55 73 60" stroke="#2a1d1a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : mood === "worried"
    ? `<circle cx="51" cy="60" r="3" fill="#2a1d1a"/><circle cx="69" cy="60" r="3" fill="#2a1d1a"/>
       <path d="M46 53 L55 51 M65 51 L74 53" stroke="#2a1d1a" stroke-width="2" stroke-linecap="round"/>`
    : `<path d="M47 60 Q51 63 55 60 M65 60 Q69 63 73 60" stroke="#2a1d1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const mouth = cheer
    ? `<path d="M53 68 Q60 78 67 68 Z" fill="#8c2f39"/>`
    : mood === "worried"
    ? `<path d="M54 71 Q60 67 66 71" stroke="#8c2f39" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
    : `<path d="M53 68 Q60 74 67 68" stroke="#8c2f39" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;

  const props = {
    sword: `<g transform="rotate(${cheer ? -20 : 18} ${cheer ? 96 : 80} ${cheer ? 64 : 122})">
      <rect x="${cheer ? 94 : 78}" y="${cheer ? 20 : 78}" width="4" height="44" rx="1" fill="#dfe6ee" stroke="#9aa7b4"/>
      <rect x="${cheer ? 88 : 72}" y="${cheer ? 62 : 120}" width="16" height="4" rx="2" fill="${T}"/></g>`,
    rooster: `<g transform="translate(${cheer ? 86 : 82} ${cheer ? 102 : 108})">
      <path d="M0 18 C0 4 10 0 16 6 C20 2 26 4 24 10 C30 14 28 24 18 26 L4 26 Z" fill="#f7f1e1" stroke="#c8b99a"/>
      <path d="M14 2 l2 -6 l3 5 l3 -4 l1 6 Z" fill="#d62828"/><path d="M24 8 l6 2 l-6 2 Z" fill="#f4a261"/>
      <circle cx="20" cy="7" r="1.4" fill="#222"/><path d="M-2 16 C-8 10 -8 22 0 24" fill="#2a9d8f"/></g>`,
    heart: `<g transform="translate(${cheer ? 52 : 52} ${cheer ? 104 : 108})">
      <path d="M8 14 C-6 4 2 -6 8 2 C14 -6 22 4 8 14 Z" fill="#d62839"/>
      <path d="M8 -2 C6 -8 10 -10 8 -14" stroke="#f4a261" stroke-width="2" fill="none"/></g>`,
    cross: `<g transform="translate(55 104)"><rect x="4" y="0" width="3" height="20" fill="${T}"/><rect x="0" y="5" width="11" height="3" fill="${T}"/></g>
            <path d="M48 104 Q60 120 72 104" stroke="#6b4a2b" stroke-width="1.5" fill="none" stroke-dasharray="1.5 2.5"/>`,
    quill: `<g transform="translate(${cheer ? 90 : 76} ${cheer ? 30 : 94}) rotate(${cheer ? 10 : 25})">
      <path d="M4 34 C0 18 4 4 16 0 C14 12 10 24 4 34 Z" fill="#fbf7ef" stroke="#c8b99a"/><path d="M4 34 L14 4" stroke="#c8b99a"/></g>`,
    roses: `<g transform="translate(${cheer ? 84 : 72} ${cheer ? 46 : 108})">
      ${[[0, 6], [8, 0], [14, 8], [6, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#e5627a"/><circle cx="${x}" cy="${y}" r="2" fill="#b83250"/>`).join("")}
      <path d="M6 16 L4 28 M10 14 L12 28" stroke="#3f7d4e" stroke-width="2"/></g>`,
    lily: `<g transform="translate(${cheer ? 90 : 78} ${cheer ? 26 : 70})">
      <path d="M4 60 C4 40 6 20 6 8" stroke="#3f7d4e" stroke-width="2.5" fill="none"/>
      ${[0, 18].map((y) => `<path d="M6 ${y + 8} C0 ${y} -2 ${y + 6} 0 ${y + 12} C2 ${y + 8} 4 ${y + 10} 6 ${y + 8} C8 ${y + 10} 10 ${y + 8} 12 ${y + 12} C14 ${y + 6} 12 ${y} 6 ${y + 8} Z" fill="#fbf7ef" stroke="#d9cdb8"/>`).join("")}</g>`,
    banner: `<g transform="translate(${cheer ? 92 : 80} ${cheer ? 14 : 60})">
      <rect x="0" y="0" width="3" height="68" fill="#6b4a2b"/>
      <path d="M3 2 L30 6 L26 14 L30 22 L3 20 Z" fill="#f8f4ea" stroke="#d9cdb8"/>
      <path d="M10 9 h10 M15 6 v10" stroke="${T}" stroke-width="2"/></g>`,
    violin: `<g transform="translate(${cheer ? 84 : 70} ${cheer ? 38 : 96}) rotate(${cheer ? 15 : -25})">
      <path d="M10 0 h4 v10 C22 12 22 20 16 22 C22 24 22 34 12 36 C2 34 2 24 8 22 C2 20 2 12 10 10 Z" fill="#b5651d" stroke="#6b3a10"/>
      <rect x="10.5" y="-10" width="3" height="12" fill="#3b2a1a"/><path d="M11 18 h2 M11 26 h2" stroke="#3b2a1a" stroke-width="1.5"/>
      <path d="M-8 6 L30 30" stroke="#d9cdb8" stroke-width="1.6"/></g>`,
    arrows: `<g transform="translate(${cheer ? 88 : 74} ${cheer ? 24 : 84}) rotate(${cheer ? 12 : 20})">
      ${[0, 7].map((x) => `<path d="M${x} 0 L${x} 44" stroke="#6b4a2b" stroke-width="2"/><path d="M${x - 3} 6 L${x} -2 L${x + 3} 6 Z" fill="#aeb8c2"/>
        <path d="M${x} 40 l-4 6 M${x} 40 l4 6 M${x} 36 l-4 6 M${x} 36 l4 6" stroke="#f6efe2" stroke-width="1.6"/>`).join("")}</g>`,
    star: `<g transform="translate(${cheer ? 92 : 80} ${cheer ? 40 : 104})"><path d="M8 0 L10.4 5.6 L16 6 L11.6 9.8 L13 16 L8 12.6 L3 16 L4.4 9.8 L0 6 L5.6 5.6 Z" fill="${T}"/></g>`,
  };

  return `<svg class="mascot ${cheer ? "bounce" : ""}" viewBox="0 0 120 140" width="${size}" height="${size * 140 / 120}" role="img" aria-label="Mascot">
    <defs><radialGradient id="${id}h" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="${T}" stop-opacity="0"/><stop offset=".85" stop-color="${T}"/><stop offset="1" stop-color="${T}" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="60" cy="${nun ? 22 : 18}" rx="26" ry="8" fill="none" stroke="#f2c14e" stroke-width="3.5" opacity=".95"/>
    ${wings}${back}${body}${sash}${arm(-1)}${arm(1)}
    <circle cx="60" cy="58" r="23" fill="${S}"/>
    ${front}
    ${m.crown ? `<g>${[38, 46, 54, 62, 70, 78].map((x, i) => `<circle cx="${x + 2}" cy="${38 - Math.sin((i / 5) * Math.PI) * 5}" r="4.2" fill="${i % 2 ? "#f6efe2" : "#e5627a"}" stroke="${i % 2 ? "#d9cdb8" : "#b83250"}" stroke-width="1"/>`).join("")}</g>` : ""}
    ${eyes}
    <circle cx="46" cy="67" r="4" fill="#f08a8a" opacity=".45"/><circle cx="74" cy="67" r="4" fill="#f08a8a" opacity=".45"/>
    ${mouth}
    ${props[m.prop] || ""}
    ${m.pet === "millstone" ? `<g transform="translate(4 ${cheer ? 106 : 108})">
      <ellipse cx="17" cy="20" rx="17" ry="6" fill="#6f6a73"/><ellipse cx="17" cy="16" rx="17" ry="6" fill="#9a949e" stroke="#6f6a73"/>
      <ellipse cx="17" cy="16" rx="4" ry="1.6" fill="#4a454e"/><path d="M5 14 q12 -4 24 0" stroke="#b9b3bd" stroke-width="1" fill="none"/>
      <path d="M2 23 q6 -3 12 0 t12 0 t10 0" stroke="#6fb7d6" stroke-width="2" fill="none" opacity=".8"/></g>` : ""}
    ${m.pet === "dog" ? `<g transform="translate(4 ${cheer ? 102 : 104}) scale(1.05)">
      <path d="M30 34 C36 30 38 22 34 18" stroke="#a8692f" stroke-width="4" stroke-linecap="round" fill="none" class="${cheer ? "wag" : ""}"/>
      <ellipse cx="22" cy="28" rx="13" ry="9" fill="#c98b4a"/>
      <ellipse cx="14" cy="34" rx="4" ry="3" fill="#c98b4a"/><ellipse cx="28" cy="35" rx="4" ry="3" fill="#c98b4a"/>
      <circle cx="12" cy="14" r="10" fill="#c98b4a"/>
      <path d="M5 8 C0 10 0 22 5 24 C8 20 8 12 5 8 Z" fill="#7a4a22"/>
      <path d="M18 6 C24 6 26 16 21 20 C19 16 18 10 18 6 Z" fill="#7a4a22"/>
      <ellipse cx="7" cy="18" rx="5" ry="4" fill="#f1d3ad"/><circle cx="4.5" cy="16.5" r="2" fill="#2a1d1a"/>
      ${mood === "happy" || cheer ? `<path d="M9 12 Q11 10 13 12" stroke="#2a1d1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>` : `<circle cx="11" cy="12" r="1.6" fill="#2a1d1a"/>`}
      ${cheer ? `<path d="M6 22 q1 4 3 0" fill="#e5627a"/>` : ""}
      <path d="M5 23 Q14 27 21 21" stroke="#c8323f" stroke-width="2.4" fill="none"/></g>` : ""}
  </svg>`;
}
