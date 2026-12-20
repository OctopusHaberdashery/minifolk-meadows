// Minifolk Meadows — feel, part 12: the landmarks of Dragonmelon Dome. The dome hides five of its own in its wild
// growth: the same finds and the same rewards as the meadow's five, but things the first settlers left behind on the
// Moon, drawn both as they are found and as they look once the Minifolk have built them back up. They are hooked in
// the way the cove's and the ridge's are (fx10.js).
'use strict';

// ---------------------------------------------------------------- shared pieces
// the grey ground of the crater, a drift of dust, and the dome's own glowing weeds
const ground12 = g => { ell(g, 0, 1, 50, 6.4, rgba('#b8b6c6', 0.9)); ell(g, -5, 0.4, 32, 3.6, rgba('#cac8d6', 0.9)); for (const [x, y, r] of [[-36, 2, 3], [30, 3, 2.4], [8, 4.6, 2]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.4, 0, 0, Math.PI * 2); stroke(g, rgba('#6a6880', 0.6), 0.5); } };
const dust12 = (g, x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, Math.PI, 0); g.closePath(); g.fillStyle = lgrad(g, 0, y - ry, 0, y, ['#d6d4e0', '#a8a6b8']); g.fill(); stroke(g, rgba('#5a5870', 0.8), 0.6); };
const shroom12 = (g, x, y, s, col) => {
  rrect(g, x - 1.1 * s, y - 5.4 * s, 2.2 * s, 5.4 * s, 1); g.fillStyle = '#e8f6f2'; g.fill(); stroke(g, INK, 0.5);
  g.beginPath(); g.ellipse(x, y - 5 * s, 4.6 * s, 3.6 * s, 0, Math.PI, 0); g.closePath(); g.fillStyle = lgrad(g, 0, y - 8.6 * s, 0, y - 5 * s, [shade(col, 0.45), col, shade(col, -0.25)]); g.fill(); stroke(g, INK, 0.6);
  ell(g, x - 1.6 * s, y - 6.8 * s, 0.9 * s, 0.6 * s, 'rgba(255,255,255,0.8)'); ell(g, x + 1.8 * s, y - 6 * s, 0.6 * s, 0.45 * s, 'rgba(255,255,255,0.7)');
};
const vine12 = (g, pts) => {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
  g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); stroke(g, '#1e5a50', 2); stroke(g, '#2f9a84', 1);
  pts.forEach(([x, y], i) => { if (i) leaf(g, x, y, i % 2 ? -0.5 : -2.64, 4.8, 2.2, i % 3 ? '#3aa890' : '#58c8a8'); });
};
const crystal12 = (g, x, y, h, w, ang, lit) => {
  g.save(); g.translate(x, y); g.rotate(ang);
  g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h + w * 1.4); g.lineTo(0, -h); g.lineTo(w, -h + w * 1.4); g.lineTo(w, 0); g.closePath();
  g.fillStyle = lgrad(g, -w, 0, w, 0, lit ? ['#f4fbff', '#b8e8ff', '#a890f0', '#7a5ad0'] : ['#b8b4cc', '#8a84a8', '#5e5880']); g.fill(); stroke(g, lit ? '#3a2a7a' : INK, 0.7);
  g.beginPath(); g.moveTo(-w * 0.35, -1); g.lineTo(-w * 0.35, -h + w * 1.5); g.lineTo(0, -h); stroke(g, rgba('#ffffff', lit ? 0.85 : 0.4), 0.6);
  g.restore();
};
const sprout12 = (g, x, y, dir) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - 4, x + dir * 2.6, y - 7); stroke(g, '#3aa860', 1); leaf(g, x + dir * 2.6, y - 7, dir > 0 ? -0.5 : -2.64, 4.6, 1.9, '#58c878', false); leaf(g, x + dir * 2.6, y - 7, -1.57 - dir * 0.3, 3.6, 1.6, '#3aa860', false); };
const reed12 = (g, x, y, h, lean) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * 0.3, y - h * 0.5, x + lean, y - h); stroke(g, '#1e5a50', 1.8); stroke(g, '#3aa890', 0.9); ell(g, x + lean, y - h - 2.6, 1.3, 3.2, '#7a5aa8', INK, 0.4); };
const star12 = (g, x, y, r, col) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 - 1.571, d = k % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.closePath(); g.fillStyle = col; g.fill(); stroke(g, rgba(INK, 0.6), 0.35); };

// ---- the lab module
function moonLab12(g, whole) {
  ground12(g);
  const body = () => rrect(g, -36, -54, 68, 40, 19);
  if (whole) {
    for (const [x0, x1] of [[-22, -26], [18, 22]]) { beam10(g, x0, -15, x1, -1, 2.6, '#8a8e9a'); ell(g, x1, -0.6, 5, 1.9, '#6a6e7a', INK, 0.6); }
    beam10(g, 2, -54, 2, -74, 0.9, '#c8ccd4'); beam10(g, -2, -66, 6, -66, 0.6, '#c8ccd4'); ell(g, 2, -75.4, 1.6, 1.6, '#e8402a', INK, 0.4);      // a little antenna
    body(); g.fillStyle = lgrad(g, 0, -54, 0, -14, ['#ffffff', '#eef2f6', '#b4bfce']); g.fill();
    g.save(); body(); g.clip(); g.fillStyle = '#f08a2a'; g.fillRect(-36, -25, 68, 4.6); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-36, -51.6, 68, 2.6); g.restore();
    body(); stroke(g, INK, 1.1);
    for (const x of [-6, 21]) { g.beginPath(); g.moveTo(x, -53.6); g.lineTo(x, -14.4); stroke(g, rgba('#7a8696', 0.55), 0.6); }
    // the hatch, with its wheel
    g.fillStyle = '#8a8e9a'; g.fillRect(-32, -37, 3, 6); g.strokeStyle = INK; g.lineWidth = 0.5; g.strokeRect(-32, -37, 3, 6);
    ell(g, -20, -34, 9.6, 11.6, '#dfe6ee', INK, 0.9); ell(g, -20, -34, 7, 8.8, '#f6f8fa', rgba('#7a8696', 0.8), 0.6);
    g.beginPath(); g.arc(-20, -34, 3.2, 0, Math.PI * 2); stroke(g, INK, 1.9); stroke(g, '#f08a2a', 0.9);
    for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5; g.beginPath(); g.moveTo(-20, -34); g.lineTo(-20 + Math.cos(a) * 3.2, -34 + Math.sin(a) * 3.2); stroke(g, INK, 0.6); }
    // a lit porthole and a status light
    ell(g, 10, -37, 6.8, 6.8, '#8a94a4', INK, 0.9); g.beginPath(); g.arc(10, -37, 5, 0, Math.PI * 2); g.fillStyle = lgrad(g, 5, -42, 15, -32, ['#fff4c0', '#ffd870']); g.fill(); stroke(g, INK, 0.6); ell(g, 8.4, -39, 1.6, 1, 'rgba(255,255,255,0.8)');
    ell(g, 25, -45, 1.7, 1.7, '#5aff9a', INK, 0.4);
    // a step up to the hatch
    for (const x of [-26, -15]) { g.beginPath(); g.moveTo(x, -15); g.lineTo(x, 0); stroke(g, INK, 1.6); stroke(g, '#9aa0ac', 0.8); }
    rrect(g, -28.6, -17, 16, 3, 1); g.fillStyle = '#c8ccd4'; g.fill(); stroke(g, INK, 0.6);
    // the solar panel, upright again
    beam10(g, 45, 1, 45, -42, 1.6, '#8a8e9a');
    poly10(g, [[32, -62], [56, -54], [56, -38], [32, -46]]); g.fillStyle = lgrad(g, 32, -62, 56, -38, ['#4a7ae8', '#2a4aa8', '#1a2e78']); g.fill(); stroke(g, INK, 0.9);
    for (const u of [0.33, 0.66]) { g.beginPath(); g.moveTo(32 + 24 * u, -62 + 8 * u); g.lineTo(32 + 24 * u, -46 + 8 * u); stroke(g, 'rgba(210,230,255,0.55)', 0.5); }
    g.beginPath(); g.moveTo(32, -54); g.lineTo(56, -46); stroke(g, 'rgba(210,230,255,0.55)', 0.5);
    // a tidy planter
    rrect(g, -54, -8, 17, 8.6, 1.5); g.fillStyle = lgrad(g, 0, -8, 0, 0.6, ['#f2f5f8', '#b4bfce']); g.fill(); stroke(g, INK, 0.7); g.fillStyle = '#f08a2a'; g.fillRect(-54, -3.4, 17, 1.4);
    ell(g, -45.5, -8, 7.6, 1.5, '#5a4a3a', INK, 0.4);
    bloom10(g, -49.4, -8, '#8af0ff', '#ffffff'); bloom10(g, -42, -8, '#f0a0ff'); leaf(g, -45.6, -8, -1.57, 7, 2.2, '#58c8a8');
    return;
  }
  g.save(); g.translate(0, 2); g.rotate(0.07);
  beam10(g, -22, -15, -29, -3, 2.6, '#74767e'); beam10(g, 18, -15, 20, -2, 2.6, '#74767e');
  body(); g.fillStyle = lgrad(g, 0, -54, 0, -14, ['#d6d6ce', '#b4b6b0', '#7e828a']); g.fill();
  g.save(); body(); g.clip();
  g.fillStyle = '#b88a5e'; g.fillRect(-2, -25, 36, 4.6);                                      // what is left of its stripe
  g.fillStyle = rgba('#6a6878', 0.35); for (const [x, w, h] of [[-30, 7, 20], [-4, 5, 27], [13, 8, 16], [25, 5, 23]]) { g.beginPath(); g.moveTo(x, -54); g.lineTo(x + w, -54); g.lineTo(x + w * 0.5, -54 + h); g.closePath(); g.fill(); }     // dust run down from the top
  g.restore();
  body(); stroke(g, INK, 1.1);
  for (const [x, y, r] of [[-2, -44, 5], [21, -22, 4]]) { g.beginPath(); g.arc(x, y, r, 0.3, 2.6); stroke(g, rgba('#4a4c56', 0.7), 0.8); }      // dents
  ell(g, -20, -34, 9.6, 11.6, '#15171c', INK, 0.9);
  g.save(); g.translate(-31.4, -32); g.rotate(0.24); ell(g, 0, 2, 3.6, 11.4, '#a8acb0', INK, 0.9); g.beginPath(); g.moveTo(0, -6); g.lineTo(0, 10); stroke(g, rgba('#5a5e66', 0.6), 0.6); g.restore();     // the hatch, hanging open
  ell(g, 10, -37, 6.8, 6.8, '#6e7480', INK, 0.9); ell(g, 10, -37, 5, 5, '#20242c', INK, 0.6);
  g.beginPath(); g.moveTo(7, -40.6); g.lineTo(10, -37); g.lineTo(9, -32.6); g.moveTo(10, -37); g.lineTo(14.4, -38.4); stroke(g, rgba('#c8d8e8', 0.8), 0.6);
  g.restore();
  // the panel, off its mast and cracked
  beam10(g, 44, 2, 49, -24, 1.6, '#74767e');
  poly10(g, [[30, -30], [56, -17], [53, -4], [27, -17]]); g.fillStyle = lgrad(g, 28, -30, 56, -4, ['#3a4a7c', '#232e5a']); g.fill(); stroke(g, INK, 0.9);
  g.beginPath(); g.moveTo(36, -26); g.lineTo(41, -17); g.lineTo(37, -11); g.moveTo(41, -17); g.lineTo(50, -15); g.moveTo(41, -17); g.lineTo(46, -8); stroke(g, 'rgba(220,232,250,0.75)', 0.5);
  // grown over, and through
  vine12(g, [[-47, 3], [-42, -22], [-31, -51], [-12, -61], [6, -57], [17, -48]]);
  vine12(g, [[-20, -30], [-24, -14], [-35, -3], [-46, -1]]);
  vine12(g, [[35, 3], [31, -16], [23, -31]]);
  shroom12(g, 22, -50, 0.8, '#5ad8e8');
  dust12(g, 8, 4, 15, 4.4); dust12(g, -36, 4, 10, 3.4);
  shroom12(g, -8, 4, 1.25, '#5ad8e8'); shroom12(g, 0, 5, 0.85, '#b08af0');
}

// ---- the singing meteorite
function moonMeteor12(g, whole) {
  ell(g, 0, 0, 51, 8.6, '#a4a2b4', rgba('#5a5870', 0.8), 0.7); ell(g, 0, 0.8, 40, 5.6, '#7e7c90');      // the dent it made
  const dy = whole ? -4 : 9;
  const ring = front => { for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283 + 0.26, s = Math.sin(a); if ((s > 0) !== front) continue; ell(g, Math.cos(a) * 40, -1 + s * 6, 5.4, 3.4, k % 2 ? '#e6e4ee' : '#d2d0dc', INK, 0.6); } };
  if (whole) ring(false);
  poly10(g, [[-30, -6], [-36, -24], [-28, -46], [-10, -60], [12, -62], [30, -48], [38, -26], [32, -8], [10, -2], [-14, -2]].map(([x, y]) => [x, y + dy]));
  g.fillStyle = lgrad(g, -36, -62 + dy, 38, dy, whole ? ['#726c84', '#474253', '#25212d'] : ['#5c5868', '#3e3a48', '#221f29']); g.fill(); stroke(g, INK, 1.1);
  for (const F of [[[-10, -60], [-6, -34], [-14, -2]], [[-6, -34], [38, -26]], [[-36, -24], [-6, -34]], [[12, -62], [-6, -34]]]) { g.beginPath(); F.forEach(([x, y], i) => i ? g.lineTo(x, y + dy) : g.moveTo(x, y + dy)); stroke(g, rgba('#8a84a0', 0.45), 0.6); }
  for (const [x, y, r] of [[-22, -34, 2.6], [16, -18, 3], [22, -42, 2], [-2, -50, 1.8], [-16, -14, 1.6]]) ell(g, x, y + dy, r, r * 0.8, rgba('#17141c', 0.6));
  // veins of crystal
  const vein = pts => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y + dy) : g.moveTo(x, y + dy)); };
  for (const pts of [[[-28, -20], [-18, -30], [-20, -44]], [[-4, -8], [2, -26], [14, -34], [18, -52]], [[2, -26], [-8, -42]], [[24, -12], [29, -26]]]) {
    if (whole) { vein(pts); stroke(g, 'rgba(160,120,255,0.5)', 3.4); vein(pts); stroke(g, '#c8f4ff', 1.1); } else { vein(pts); stroke(g, '#6e5e96', 1.1); }
  }
  if (whole) {
    ring(true);
    crystal12(g, -7, -63, 15, 3.4, -0.42, 1); crystal12(g, 14, -64, 17, 3.6, 0.46, 1); crystal12(g, 4, -65, 27, 4.6, 0.04, 1); crystal12(g, -1, -63, 10, 2.6, -0.16, 1);
    sprout12(g, -48, 3, 1); sprout12(g, 48, 3, -1); sprout12(g, -29, 8, 1); sprout12(g, 26, 8, -1);      // seedlings lean its way
  } else {
    g.beginPath(); [[6, -52], [2, -40], [8, -30], [3, -18], [7, -8]].forEach(([x, y], i) => i ? g.lineTo(x, y + dy) : g.moveTo(x, y + dy)); stroke(g, '#0f0d13', 1);      // cracked right down
    dust12(g, 0, 5, 45, 9); dust12(g, -38, 4, 11, 4.6); dust12(g, 36, 5, 12, 4);
    for (const [x, y, a] of [[-45, -3, 0.3], [44, -4, -0.5], [-20, 4, 1.1], [24, 5, -0.2]]) { g.save(); g.translate(x, y); g.rotate(a); poly10(g, [[-4, 2], [0, -4.6], [4.4, 1.6]]); g.fillStyle = '#3e3a48'; g.fill(); stroke(g, INK, 0.6); g.beginPath(); g.moveTo(-1, 1.4); g.lineTo(0.6, -2.4); stroke(g, '#6e5e96', 0.7); g.restore(); }     // shards
  }
}

// ---- the splashdown capsule
function capBody12(g, whole) {       // standing on its heat shield, the middle of its base at 0,0
  g.beginPath(); g.moveTo(-27, -8); g.quadraticCurveTo(0, 6, 27, -8); g.closePath(); g.fillStyle = whole ? '#5a4a42' : '#261e1a'; g.fill(); stroke(g, INK, 1);
  const cone = () => poly10(g, [[-27, -8], [-8, -58], [8, -58], [27, -8]]);
  cone(); g.fillStyle = lgrad(g, -27, 0, 27, 0, whole ? ['#ffffff', '#eaeef3', '#a8b2c0'] : ['#cac6be', '#9c9890', '#68645e']); g.fill();
  g.save(); cone(); g.clip();
  if (whole) { g.fillStyle = '#2a6ad0'; g.fillRect(-27, -31, 54, 6); }
  else {
    g.fillStyle = rgba('#6a7a90', 0.55); g.fillRect(-27, -31, 54, 6);
    g.beginPath(); g.moveTo(-27, -8); for (let k = 0; k <= 9; k++) g.lineTo(-27 + k * 6, -13 - (k % 2) * 9 - (k % 3) * 3); g.lineTo(27, -8); g.closePath(); g.fillStyle = rgba('#2a1e16', 0.6); g.fill();      // scorch licking up from the shield
  }
  g.restore();
  cone(); stroke(g, INK, 1.1);
  for (const x of [-9, 9]) { g.beginPath(); g.moveTo(x * 1.9, -10); g.lineTo(x * 0.5, -57); stroke(g, rgba('#6a7482', 0.5), 0.5); }
  rrect(g, -7, -66, 14, 9, 3); g.fillStyle = whole ? '#d8dee6' : '#8e8a84'; g.fill(); stroke(g, INK, 0.9);
  rrect(g, -6.6, -50, 13.2, 17, 4); g.fillStyle = whole ? '#dfe5ec' : '#15130f'; g.fill(); stroke(g, INK, 0.8);
  if (whole) { ell(g, 0, -43.4, 3.2, 3.2, '#8ad0f0', INK, 0.6); ell(g, -1, -44.4, 1, 0.7, 'rgba(255,255,255,0.85)'); ell(g, 4.2, -36.4, 0.9, 0.9, '#f08a2a', INK, 0.3); }
}
function moonCapsule12(g, whole) {
  ground12(g);
  if (whole) {
    // a cradle of timber and steel
    beam10(g, -27, -5, -37, 2, 2.6, '#9a7848'); beam10(g, 27, -5, 37, 2, 2.6, '#9a7848'); beam10(g, -31, -3, 31, -3, 1.8, '#8a8e9a');
    g.save(); g.translate(0, -10);
    capBody12(g, 1);
    rrect(g, -31, -17, 62, 9, 4.5); g.fillStyle = lgrad(g, 0, -17, 0, -8, ['#ffa848', '#e86a10']); g.fill(); stroke(g, INK, 0.9);      // the float round its waist
    for (let x = -23; x <= 23.5; x += 9.2) { g.beginPath(); g.moveTo(x, -17); g.lineTo(x, -8); stroke(g, rgba('#8a3a00', 0.5), 0.6); }
    g.beginPath(); g.moveTo(-27, -15); g.lineTo(27, -15); stroke(g, 'rgba(255,255,255,0.45)', 0.8);
    g.restore();
    for (const s of [-1, 1]) { poly10(g, [[s * 31, -3], [s * 20, -3], [s * 22, -11], [s * 27, -11]]); g.fillStyle = lgrad(g, 0, -11, 0, -3, ['#b89058', '#8a6a3a']); g.fill(); stroke(g, INK, 0.7); }
    // a lantern by the hatch and a rod over the side
    beam10(g, -10, -56, -17, -56.6, 0.8, '#6a4a2a'); lamp10(g, -17, -49);
    g.beginPath(); g.moveTo(11, -44); g.quadraticCurveTo(30, -62, 47, -80); stroke(g, INK, 2); stroke(g, '#b89058', 1);
    g.beginPath(); g.moveTo(47, -80); g.lineTo(49, -2); stroke(g, rgba('#fbf3df', 0.9), 0.5); ell(g, 49, -2, 1.7, 1.7, '#e8463a', INK, 0.4);
    return;
  }
  // a rag of its parachute, and the cords
  poly10(g, [[14, 3], [22, -10], [34, -15], [46, -11], [53, -2], [46, 5], [28, 6]]); g.fillStyle = '#e8e4dc'; g.fill();
  g.save(); poly10(g, [[14, 3], [22, -10], [34, -15], [46, -11], [53, -2], [46, 5], [28, 6]]); g.clip(); g.fillStyle = '#e8702a'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(30, 9); g.lineTo(10 + k * 13, -19); g.lineTo(16.4 + k * 13, -19); g.closePath(); g.fill(); } g.restore();
  poly10(g, [[14, 3], [22, -10], [34, -15], [46, -11], [53, -2], [46, 5], [28, 6]]); stroke(g, INK, 0.8);
  g.beginPath(); g.moveTo(24, -8); g.quadraticCurveTo(30, -3, 27, 4); g.moveTo(40, -12); g.quadraticCurveTo(42, -4, 39, 4); stroke(g, rgba('#8a7a6a', 0.6), 0.6);
  g.save(); g.translate(-26, -27); g.rotate(1.94); capBody12(g, 0); g.restore();      // on its side, nose in the dust
  for (const [x, y, cx, cy] of [[40, -12], [48, -8], [30, -13]].map(([x, y], i) => [x, y, 30 + i * 3, -14 + i * 5])) { g.beginPath(); g.moveTo(35, -4); g.quadraticCurveTo(cx, cy, x, y); stroke(g, rgba('#fbf3df', 0.9), 0.55); }
  g.beginPath(); g.moveTo(35, -4); g.bezierCurveTo(20, -30, 2, -6, -12, -42); stroke(g, rgba('#fbf3df', 0.9), 0.55);       // one cord thrown back over it
  // reeds through the hatch and all about
  reed12(g, 9, -9, 24, -2); reed12(g, 13, -9, 29, 2); reed12(g, 16, -11, 19, 5);
  reed12(g, -46, 3, 20, -3); reed12(g, -42, 4, 15, 2);
  dust12(g, -38, 5, 11, 4.4); dust12(g, 30, 6, 10, 3);
  shroom12(g, -14, 6, 1, '#b08af0');
}

// ---- the lunar lander
function moonLander12(g, whole) {
  ground12(g);
  const F = whole ? ['#fff0a0', '#ecbc34', '#a87a14'] : ['#cbb478', '#a08a48', '#6c5a28'], steel = whole ? '#c8ccd4' : '#8a8c92';
  const pad = (x, y) => ell(g, x, y, 6.4, 2.2, F[1], INK, 0.7);
  g.save(); if (!whole) { g.translate(42, -2); g.rotate(-0.13); g.translate(-42, 2); }      // one leg has buckled
  if (whole) { beam10(g, -24, -58, -36, -16, 1, steel); beam10(g, -22, -42, -42, -3, 1.6, steel); pad(-42, -1.6); }
  else { beam10(g, -24, -58, -39, -29, 1, steel); beam10(g, -22, -42, -40, -28, 1.6, steel); beam10(g, -40, -28, -36, -13, 1.6, steel); pad(-36, -11.6); }
  beam10(g, 24, -58, 36, -16, 1, steel); beam10(g, 22, -42, 42, -3, 1.6, steel); pad(42, -1.6);
  poly10(g, [[-6, -34], [6, -34], [10, -21], [-10, -21]]); g.fillStyle = lgrad(g, -10, 0, 10, 0, ['#8a8c96', '#4a4c56']); g.fill(); stroke(g, INK, 0.8);      // the engine bell
  // the cabin on top
  poly10(g, [[-14, -62], [-14, -76], [-8, -86], [9, -86], [15, -76], [15, -62]]); g.fillStyle = lgrad(g, -14, 0, 15, 0, whole ? ['#f6f8fa', '#d4dae2', '#9aa4b2'] : ['#c4c4be', '#a0a29e', '#72767a']); g.fill(); stroke(g, INK, 1);
  poly10(g, [[-9, -80], [-2, -80], [-5, -71], [-11, -71]]); g.fillStyle = whole ? '#4a7aa8' : '#22262e'; g.fill(); stroke(g, INK, 0.6);
  rrect(g, 3, -76, 8, 11, 1.5); g.fillStyle = whole ? '#e8ecf0' : '#8a8c8a'; g.fill(); stroke(g, INK, 0.6);
  for (const x of [-16.4, 17.4]) ell(g, x, -72, 2, 2, '#6a6e7a', INK, 0.5);
  // the body, wrapped in gold foil
  const box = () => poly10(g, [[-24, -56], [-18, -62], [18, -62], [24, -56], [24, -40], [18, -34], [-18, -34], [-24, -40]]);
  box(); g.fillStyle = lgrad(g, -24, -62, 24, -34, F); g.fill();
  g.save(); box(); g.clip();
  const r = mulberry(1212); for (let k = 0; k < 26; k++) { const x = -24 + r() * 48, y = -62 + r() * 28; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 9, y + (r() - 0.5) * 7); stroke(g, rgba(k % 2 ? '#fffbe0' : '#7a5a10', whole ? 0.55 : 0.35), 0.5); }
  if (!whole) { poly10(g, [[-2, -62], [10, -62], [14, -50], [6, -44], [0, -52]]); g.fillStyle = '#34302c'; g.fill(); stroke(g, INK, 0.6); for (const x of [2, 7]) { g.beginPath(); g.moveTo(x, -62); g.lineTo(x + 2, -46); stroke(g, '#6a6c74', 0.7); } }      // torn, with the frame showing
  g.restore();
  box(); stroke(g, INK, 1.1);
  if (!whole) { poly10(g, [[6, -44], [14, -50], [16, -36], [9, -29]]); g.fillStyle = F[2]; g.fill(); stroke(g, INK, 0.6); }
  // the front leg and its ladder
  const fy = whole ? -3 : -7.4, n = whole ? 6 : 5;
  beam10(g, -1, -34, 3, fy, 0.9, steel); beam10(g, 5, -34, 9, fy, 0.9, steel);
  for (let k = 1; k <= n; k++) { const u = k / (n + 1), y = -34 + (fy + 34) * u; beam10(g, -1 + 4 * u, y, 5 + 4 * u, y, 0.6, steel); }
  pad(6, fy + 1.4);
  // the dish
  if (whole) {
    beam10(g, 9, -86, 14, -100, 0.9, steel);
    g.save(); g.translate(15, -103); g.rotate(0.5);
    g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(0, 8.6, 8, 0); g.closePath(); g.fillStyle = '#d8dee6'; g.fill(); stroke(g, INK, 0.8);
    ell(g, 0, 0, 8, 2.2, '#f8fafc', INK, 0.6); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -5); stroke(g, INK, 0.7); ell(g, 0, -5.6, 1, 1, '#f08a2a', INK, 0.3);
    g.restore();
    ell(g, -3, -87.6, 1.5, 1.5, '#ff5a4a', INK, 0.4);
  } else {
    beam10(g, 9, -86, 13, -93, 0.9, steel); g.beginPath(); g.moveTo(13, -93); g.lineTo(20, -79); stroke(g, '#3a3c44', 0.7);
    g.save(); g.translate(21, -75); g.rotate(2.5);
    g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(0, 8.6, 8, 0); g.closePath(); g.fillStyle = '#a4a6a2'; g.fill(); stroke(g, INK, 0.8); ell(g, 0, 0, 8, 2.2, '#c2c4c0', INK, 0.6);
    g.restore();
  }
  g.restore();
  if (whole) {
    // pennants from the cabin down to one foot, and a flag of the settlers' own
    const A = [-8, -86], C = [-38, -56], B = [-44, -7];
    g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo(C[0], C[1], B[0], B[1]); stroke(g, '#6a4a2a', 0.6);
    for (let i = 0; i < 7; i++) { const u = 0.12 + i * 0.12, v = 1 - u, x = v * v * A[0] + 2 * u * v * C[0] + u * u * B[0], y = v * v * A[1] + 2 * u * v * C[1] + u * u * B[1]; poly10(g, [[x - 2, y - 0.6], [x + 2, y + 0.8], [x - 0.6, y + 5]]); g.fillStyle = ['#e8463a', '#f2c23a', '#4fb0c8', '#f6f0e0'][i % 4]; g.fill(); stroke(g, INK, 0.4); }
    beam10(g, 49, 3, 49, -41, 1, '#c8ccd4');
    poly10(g, [[49, -41], [33, -40], [33, -29], [49, -30]]); g.fillStyle = '#1f8f84'; g.fill();
    poly10(g, [[49, -41], [33, -40], [33, -34.5], [49, -35.5]]); g.fillStyle = '#2ab0a0'; g.fill();
    poly10(g, [[49, -41], [33, -40], [33, -29], [49, -30]]); stroke(g, INK, 0.6);
    star12(g, 41, -35, 2.8, '#f2c23a');
  } else {
    vine12(g, [[45, 3], [41, -12], [33, -28], [27, -44]]);
    vine12(g, [[-41, -4], [-39, -22], [-31, -36], [-25, -50]]);
    dust12(g, -40, 4, 12, 6); dust12(g, 30, 5, 9, 3);
    shroom12(g, -15, 5, 1.05, '#5ad8e8'); shroom12(g, 19, 5, 0.8, '#b08af0');
  }
}

// ---- the radio dish
function dishShape12(g, whole) {       // the dish itself, open to the sky, its hub at 0,0
  g.beginPath(); g.moveTo(-30, -8); g.quadraticCurveTo(0, 20, 30, -8); g.closePath(); g.fillStyle = lgrad(g, -30, 0, 30, 0, whole ? ['#f8fafc', '#d0d6de', '#8e98a6'] : ['#c2c2bc', '#9c9e9a', '#6c7074']); g.fill(); stroke(g, INK, 1);
  for (const x of [-18, -6, 6, 18]) { g.beginPath(); g.moveTo(x, -8); g.quadraticCurveTo(x * 0.5, 2, x * 0.2, 5.8); stroke(g, rgba('#5a6270', 0.5), 0.6); }
  if (!whole) { poly10(g, [[4, -7], [14, -8], [9, 3.4], [3, 5]]); g.fillStyle = '#23262c'; g.fill(); stroke(g, INK, 0.6); }      // a panel gone
  g.beginPath(); g.ellipse(0, -8, 30, 6.4, 0, 0, Math.PI * 2); g.fillStyle = lgrad(g, 0, -14, 0, -2, whole ? ['#c4ccd6', '#eef2f6'] : ['#7c8086', '#a4a6a2']); g.fill(); stroke(g, INK, 0.9);
  for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.3; g.beginPath(); g.moveTo(0, -7); g.lineTo(Math.cos(a) * 29, -8 + Math.sin(a) * 6); stroke(g, rgba('#5a6270', 0.4), 0.5); }
  for (const [x, y] of [[-24, -9], [24, -9], [0, -3]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(0, -34); stroke(g, INK, 1.6); stroke(g, whole ? '#c8ccd4' : '#8a8c92', 0.8); }
  rrect(g, -2.6, -37, 5.2, 5, 1.2); g.fillStyle = '#6a6e7a'; g.fill(); stroke(g, INK, 0.6);
  ell(g, 0, -39, 2.3, 2.3, whole ? '#ff4a3a' : '#5a2c2a', INK, 0.5); if (whole) ell(g, -0.7, -39.8, 0.8, 0.6, 'rgba(255,255,255,0.8)');
}
function moonDish12(g, whole) {
  ground12(g);
  const steel = whole ? '#c8ccd4' : '#8a8c92';
  rrect(g, -15, -7, 30, 8.4, 2); g.fillStyle = lgrad(g, 0, -7, 0, 1.4, whole ? ['#d4d4de', '#8e8ea0'] : ['#b0b0b8', '#74747e']); g.fill(); stroke(g, INK, 0.9);
  if (whole) {
    beam10(g, -11, -7, -1, -46, 1.6, '#a8acb6'); beam10(g, 11, -7, 1, -46, 1.6, '#a8acb6'); beam10(g, 0, -7, 0, -47, 2.2, steel); beam10(g, -7, -22, 7, -22, 0.9, '#a8acb6');
    g.beginPath(); g.moveTo(0, -30); g.bezierCurveTo(6, -27, 4, -21, 9, -18); stroke(g, '#e8463a', 1.6); g.fillStyle = '#e8463a'; g.fillRect(-2.6, -31.4, 5.2, 2.4);      // a ribbon tied on for luck
    ell(g, 0, -47, 4, 4, '#6a6e7a', INK, 0.8);
    g.save(); g.translate(0, -52); g.rotate(0.6); dishShape12(g, 1); g.restore();
    // a jar of coins and a posy left at its foot, and the box it talks through
    rrect(g, -35, -7.6, 9, 9, 2.2); g.fillStyle = 'rgba(207,234,246,0.85)'; g.fill(); stroke(g, INK, 0.6);
    for (const [x, y] of [[-32, -0.8], [-29, -1], [-30.6, -3], [-32.4, -4.6]]) ell(g, x, y, 1.9, 1, '#f2c23a', rgba(INK, 0.6), 0.35);
    g.fillStyle = '#8a8e9a'; g.fillRect(-35.6, -9.4, 10.2, 2); g.strokeStyle = INK; g.lineWidth = 0.5; g.strokeRect(-35.6, -9.4, 10.2, 2);
    bloom10(g, 23, 5, '#f0a0ff'); bloom10(g, 28, 6, '#8af0ff', '#ffffff'); bloom10(g, -44, 4, '#fff6a0', '#f08a2a');
    g.beginPath(); g.moveTo(14, -2); g.bezierCurveTo(24, -8, 30, 2, 38, -4); stroke(g, INK, 1.6); stroke(g, '#3a3c44', 0.8);
    rrect(g, 37, -9, 11, 9.6, 1.5); g.fillStyle = lgrad(g, 0, -9, 0, 0.6, ['#eef2f6', '#b4bfce']); g.fill(); stroke(g, INK, 0.7); ell(g, 40, -5.6, 1, 1, '#5aff9a', INK, 0.3); g.fillStyle = rgba('#5a6270', 0.7); g.fillRect(42.4, -6.4, 3.6, 0.7); g.fillRect(42.4, -4.6, 3.6, 0.7);
    return;
  }
  beam10(g, -11, -7, -3, -40, 1.6, '#7e8088'); beam10(g, 0, -7, -2, -43, 2.2, steel);
  beam10(g, 11, -7, 15, -21, 1.6, '#7e8088'); beam10(g, 15, -21, 2, -30, 1.6, '#7e8088');      // one leg bent
  g.save(); g.translate(8, -30); g.rotate(2.4); dishShape12(g, 0); g.restore();                  // tipped over, face in the dust
  g.beginPath(); g.moveTo(-13, -2); g.bezierCurveTo(-24, -9, -31, 6, -47, 1); stroke(g, INK, 1.6); stroke(g, '#3a3c44', 0.8);
  vine12(g, [[-17, 3], [-13, -12], [-7, -26], [-4, -39]]);
  dust12(g, -30, 4, 12, 4); dust12(g, 24, 5, 15, 4.4);
  shroom12(g, -41, 5, 1, '#b08af0'); shroom12(g, 44, 5, 0.85, '#5ad8e8');
}

// ---------------------------------------------------------------- hooking them in
// fx10.js keeps every place's landmarks in LM_ART10 (the drawings), PLACE_DRAW (as found), PLACE_RESTORED (rebuilt)
// and LM_LIVE10 (what moves). The dome's go in beside the cove's and the ridge's.
const MOON_LM12 = { lm_cottage: moonLab12, lm_stones: moonMeteor12, lm_boat: moonCapsule12, lm_tree: moonLander12, lm_shrine: moonDish12 };
LM_ART10.moon = MOON_LM12;
PLACE_DRAW.moon = PLACE_DRAW.moon || {};
PLACE_RESTORED.moon = {};
for (const t in MOON_LM12) { const f = MOON_LM12[t]; PLACE_DRAW.moon[t] = g => f(g, 0); PLACE_RESTORED.moon[t] = g => f(g, 1); }
// what each does once it is found (and, with `up`, once it is built back up)
LM_LIVE10.moon = {
  lm_cottage(ctx, bx, by, t, night, up) {
    if (!up) {
      glow10(ctx, bx - 6, by - 4, 13, '#5ad8e8', night * 0.4);                                    // the mushrooms at its foot
      if (Math.random() < 0.01 * R.q.parts) addPart({ type: 'leaf', x: bx - 36 + Math.random() * 60, y: by - 62, vy: 9, max: 3.2, col: '#58c8a8', size: Math.random() * 6 });
      return;
    }
    glow10(ctx, bx + 10, by - 37, 15, '#ffe48a', night * 0.6);
    glow10(ctx, bx + 25, by - 45, 6, '#5aff9a', (0.25 + night * 0.5) * (0.5 + 0.5 * Math.sin(t * 2.4)));
  },
  lm_stones(ctx, bx, by, t, night, up) {
    const p = 0.65 + 0.35 * Math.sin(t * 1.1);                                                    // a slow hum of light
    glow10(ctx, bx, by - (up ? 36 : 22), 50, '#a078ff', ((up ? 0.14 : 0.03) + night * (up ? 0.34 : 0.2)) * p);
    if (!up) return;
    glow10(ctx, bx + 4, by - 78, 20, '#8ce8ff', (0.12 + night * 0.3) * (1.3 - p));
    if (Math.random() < 0.02 * R.q.parts) addPart({ type: 'spark', x: bx + (Math.random() - 0.5) * 56, y: by - 14 - Math.random() * 60, vy: -12, max: 1.3, size: 3 + Math.random() * 2 });
  },
  lm_boat(ctx, bx, by, t, night, up) { if (up) glow10(ctx, bx - 17, by - 48, 16, '#ffe48a', night * 0.6); },
  lm_tree(ctx, bx, by, t, night, up) {
    if (!up) return;
    glow10(ctx, bx - 3, by - 88, 11, '#ff5a4a', (0.35 + night * 0.5) * Math.pow(Math.max(0, Math.sin(t * 1.5)), 6));          // a red light, then a white one
    glow10(ctx, bx + 17, by - 108, 8, '#ffffff', (0.2 + night * 0.4) * Math.pow(Math.max(0, Math.sin(t * 1.5 + 1.6)), 6));
    gleam10(ctx, bx - 12 + ((t * 0.3) | 0) % 3 * 11, by - 50 + ((t * 0.3) | 0) % 2 * 6, t, 0.3, 0.8);                         // the foil catches the light
  },
  lm_shrine(ctx, bx, by, t, night, up) {
    if (!up) return;
    const cx = bx + 22, cy = by - 84;
    glow10(ctx, cx, cy, 12, '#ff4a3a', (0.3 + night * 0.55) * Math.pow(Math.max(0, Math.sin(t * 2.2)), 4));
    const k = (t * 0.16) % 1;                                                                     // now and then it calls home
    if (k < 0.45) {
      ctx.save(); ctx.lineWidth = 1.1;
      for (const d of [0, 0.12]) { const u = (k - d) / 0.33; if (u <= 0 || u >= 1) continue; ctx.strokeStyle = `rgba(255,236,200,${((1 - u) * (0.3 + night * 0.3)).toFixed(3)})`; ctx.beginPath(); ctx.arc(cx, cy, 6 + u * 34, -1.6, -0.36); ctx.stroke(); }
      ctx.restore();
    }
  },
};
;(window.__stage = window.__stage || []).push('fx12.js loaded');
