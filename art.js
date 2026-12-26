// Flat product drawings, tinted with each product's shade.
// Each one is drawn on a 200 x 200 board and stands on y = 180.
const INK = "#4a2236", METAL = "#cda9b5", GLASS = "#e9dfe6";

// Mix a hex color toward white (amount > 0) or black (amount < 0)
function mix(hex, amount) {
  const target = amount > 0 ? 255 : 0;
  return "#" + [1, 3, 5].map(i => {
    const v = parseInt(hex.slice(i, i + 2), 16);
    return Math.round(v + (target - v) * Math.abs(amount)).toString(16).padStart(2, "0");
  }).join("");
}
const box = (x, y, w, h, r, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const shine = (x, y, h) => `<rect x="${x}" y="${y}" width="5" height="${h}" rx="2.5" fill="#fff" opacity=".45"/>`;

function petals(cx, cy, size, fill) {
  return [0, 60, 120, 180, 240, 300].map(a =>
    `<ellipse cx="${cx}" cy="${cy - size * .52}" rx="${size * .24}" ry="${size * .44}" fill="${fill}" transform="rotate(${a} ${cx} ${cy})"/>`).join("");
}
function compactCase(pan) {
  return `<circle cx="100" cy="58" r="44" fill="${INK}"/><circle cx="100" cy="58" r="37" fill="#dfe6ee"/>
    <path d="M78 74 112 34M92 82 128 40" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    ${box(84, 88, 32, 12, 4, METAL)}<circle cx="100" cy="134" r="46" fill="${INK}"/>${pan}`;
}
function mascaraArt(c) {
  const bristles = [0, 1, 2, 3, 4, 5, 6, 7].map(i =>
    `<path d="M${121 - (i % 7 ? 2 : 0)} ${38 + i * 6}H${141 + (i % 7 ? 2 : 0)}" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`).join("");
  return box(56, 74, 34, 106, 7, c) + box(63, 62, 20, 14, 3, METAL) + shine(63, 84, 84)
    + box(129, 34, 4, 82, 2, INK) + bristles + box(114, 108, 34, 72, 7, c) + box(114, 108, 34, 9, 3, METAL) + shine(121, 124, 46);
}

const DRAW = {
  gloss: c => box(54, 72, 46, 108, 9, GLASS) + box(60, 78, 34, 96, 6, c) + shine(66, 86, 78) + box(66, 58, 22, 15, 3, GLASS)
    + box(135, 56, 4, 62, 2, INK) + `<ellipse cx="137" cy="46" rx="8" ry="19" fill="${c}"/>` + box(118, 108, 38, 72, 6, METAL) + shine(125, 116, 54),
  lipstick: c => `<path d="M80 98V54Q82 30 120 22V98Z" fill="${c}"/><path d="M80 54Q82 30 120 22Q120 46 80 54Z" fill="${mix(c, .28)}"/>`
    + box(74, 92, 52, 34, 3, METAL) + box(66, 122, 68, 58, 6, INK) + shine(81, 98, 20) + `<rect x="74" y="130" width="5" height="42" rx="2.5" fill="#fff" opacity=".2"/>`,
  compact: c => compactCase(`<circle cx="100" cy="134" r="38" fill="${c}"/>` + petals(100, 134, 32, mix(c, .22))),
  duo: (c, d) => compactCase(`<path d="M97 96A38 38 0 0 0 97 172Z" fill="${c}"/><path d="M103 96A38 38 0 0 1 103 172Z" fill="${d}"/>`),
  pump: c => box(62, 78, 76, 102, 11, GLASS) + box(69, 92, 62, 81, 7, c) + shine(77, 100, 64) + box(88, 60, 24, 20, 3, METAL)
    + box(76, 40, 48, 22, 6, INK) + box(54, 42, 30, 9, 4, INK),
  tube: c => `<path d="M62 32H138L128 142H72Z" fill="${c}"/>` + box(60, 22, 80, 13, 3, mix(c, -.18)) + box(76, 140, 48, 40, 5, INK)
    + petals(100, 86, 17, mix(c, .45)),
  bottle: c => box(66, 66, 68, 114, 13, GLASS) + box(73, 84, 54, 89, 8, c) + shine(81, 92, 72) + box(80, 26, 40, 42, 5, INK),
  jar: c => box(42, 96, 116, 84, 15, GLASS) + box(50, 106, 100, 66, 10, c) + shine(59, 114, 50) + box(38, 66, 124, 34, 7, INK),
  eye: c => box(62, 122, 76, 58, 12, GLASS) + box(69, 130, 62, 43, 7, c) + shine(76, 136, 31) + box(58, 98, 84, 27, 6, INK),
  stick: c => box(62, 44, 36, 60, 7, c) + box(62, 44, 36, 12, 6, mix(c, .22)) + box(56, 100, 48, 80, 5, INK) + box(56, 100, 48, 9, 3, METAL)
    + box(116, 116, 44, 64, 5, INK) + box(116, 171, 44, 9, 3, METAL),
  mascara: mascaraArt,
  mascaraMini: c => `<g transform="translate(28 50.4) scale(.72)">${mascaraArt(c)}</g>`,
  bundle: c => `<g transform="translate(-26 45) scale(.75)">${DRAW.tube(c)}</g><g transform="translate(76 45) scale(.75)">${DRAW.pump("#e6a9ba")}</g>
    <g transform="translate(25 63) scale(.65)">${DRAW.bottle("#a9c6d8")}</g>`
};

// The product name sits next to the drawing, so screen readers can skip it.
function productArt(p) {
  return `<svg class="art" viewBox="0 0 200 200" width="200" height="200" aria-hidden="true" focusable="false">${DRAW[p.art](p.color, p.color2)}</svg>`;
}
