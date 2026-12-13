// Minifolk Meadows — art, part 13: the rest of Rhubarb Ridge. What its animals and trees give, its four flowers,
// the trees that can be planted there (seed, sapling and grown), and the spruce woods that ring the clearing.
'use strict';

// ---------------------------------------------------------------- goods with a look of their own
Object.assign(ICON_DRAW_GOODS, {
  darkloaf(g, o) {                                // a dense round loaf, slashed across the top
    g.translate(16, 18);
    g.beginPath(); g.ellipse(0, 1, 12.4, 8.6, 0, 0, Math.PI * 2); g.fillStyle = rgrad(g, 0, 1, 14, [shade(o.c, 0.35), o.c, shade(o.c, -0.4)], -4, -4); g.fill(); stroke(g, INK, 0.9);
    for (const x of [-6, -1, 4]) { g.beginPath(); g.moveTo(x, -4.6); g.quadraticCurveTo(x + 2.6, 0, x + 3.4, 5); stroke(g, rgba('#f6e8c8', 0.85), 1.3); }
    for (let k = 0; k < 10; k++) ell(g, -9 + hash2(k, 1, 5) * 18, -5 + hash2(k, 2, 5) * 4, 0.6, 0.5, rgba('#fbf3df', 0.8));         // a dusting of flour
    if (o.nuts) for (const [x, y] of [[-7.4, 3], [8, 1], [1, 6.6]]) { g.beginPath(); g.moveTo(x, y - 2); g.lineTo(x + 2, y + 1.4); g.lineTo(x - 2, y + 1.4); g.closePath(); g.fillStyle = '#6a4226'; g.fill(); stroke(g, INK, 0.5); }
  },
  blanket(g) {                                    // a folded blanket, striped and fringed
    g.translate(16, 16);
    for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(-11 + k * 2.75, 8); g.lineTo(-11.4 + k * 2.75, 12.4); stroke(g, k % 2 ? '#c8402e' : '#f2e6c8', 0.9); }
    rrect(g, -12, -9, 24, 18, 3); g.fillStyle = '#c8402e'; g.fill();
    g.save(); rrect(g, -12, -9, 24, 18, 3); g.clip();
    [['#f2e6c8', -5.6, 2.2], ['#2a5a7a', -2.6, 3.2], ['#f2c23a', 1.4, 1.4], ['#f2e6c8', 3.6, 2.2]].forEach(([c, y, h]) => { g.fillStyle = c; g.fillRect(-12, y, 24, h); });
    g.fillStyle = '#f2e6c8'; for (let x = -10; x < 12; x += 4) { g.beginPath(); g.moveTo(x, -2.4); g.lineTo(x + 1.6, -0.8); g.lineTo(x, 0.6); g.lineTo(x - 1.6, -0.8); g.closePath(); g.fill(); }
    g.restore();
    rrect(g, -12, -9, 24, 18, 3); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(-12, -6.6); g.quadraticCurveTo(0, -4.4, 12, -6.6); stroke(g, rgba(INK, 0.45), 0.6);
  },
  sbasket(g) {                                    // a square basket of woven splints with a hoop handle
    g.translate(16, 18);
    g.beginPath(); g.arc(0, -3, 9, Math.PI, 0); stroke(g, INK, 2.6); stroke(g, '#d8c090', 1.4);
    g.beginPath(); g.moveTo(-11, -3); g.lineTo(11, -3); g.lineTo(9, 10); g.lineTo(-9, 10); g.closePath(); g.fillStyle = '#e8d4a0'; g.fill();
    g.save(); g.clip();
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { g.fillStyle = (i + j) % 2 ? '#c8a868' : '#f0e0b0'; g.fillRect(-11 + i * 3.7, -3 + j * 3.3, 3.7, 3.3); }
    g.strokeStyle = rgba('#7a5a2a', 0.6); g.lineWidth = 0.4; for (let j = 1; j < 4; j++) { g.beginPath(); g.moveTo(-11, -3 + j * 3.3); g.lineTo(11, -3 + j * 3.3); g.stroke(); } for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(-11 + i * 3.7, -3); g.lineTo(-11 + i * 3.7, 10); g.stroke(); }
    g.restore();
    g.beginPath(); g.moveTo(-11, -3); g.lineTo(11, -3); g.lineTo(9, 10); g.lineTo(-9, 10); g.closePath(); stroke(g, INK, 0.9);
    rrect(g, -12, -4.6, 24, 3, 1.2); g.fillStyle = '#b89858'; g.fill(); stroke(g, INK, 0.8);
  },
  cattailmat(g) {                                 // a rolled mat of plaited cattail leaves
    g.translate(16, 16); g.rotate(-0.2);
    rrect(g, -12, -9, 22, 18, 1.5); g.fillStyle = '#c8b070'; g.fill(); stroke(g, INK, 0.9);
    g.save(); rrect(g, -12, -9, 22, 18, 1.5); g.clip();
    g.strokeStyle = rgba('#7a5a2a', 0.7); g.lineWidth = 0.6; for (let k = -6; k < 12; k++) { g.beginPath(); g.moveTo(-12 + k * 3.4, -9); g.lineTo(-12 + k * 3.4 + 10, 9); g.stroke(); g.beginPath(); g.moveTo(-12 + k * 3.4 + 10, -9); g.lineTo(-12 + k * 3.4, 9); g.stroke(); }
    g.restore();
    ell(g, 11.5, 0, 3.2, 9, '#d8c080', INK, 0.9); g.beginPath(); g.arc(11.5, 0, 1.6, 0, 6.29); stroke(g, rgba('#7a5a2a', 0.8), 0.7);
    g.fillStyle = '#7a4a2a'; g.fillRect(-4, -9.6, 2.4, 19.2); g.strokeStyle = INK; g.lineWidth = 0.5; g.strokeRect(-4, -9.6, 2.4, 19.2);
  },
});

// ---------------------------------------------------------------- what the animals and trees give
const ridgeNest = (g, col) => {                    // a scrape lined with moss and down
  g.beginPath(); g.moveTo(-12, -1); g.quadraticCurveTo(0, 15, 12, -1); g.closePath(); g.fillStyle = col; g.fill(); stroke(g, INK, 0.9);
  for (let k = 0; k < 8; k++) blob(g, -10 + k * 2.9, 0.6 + Math.sin(k * 2) * 0.6, 1.9, k % 2 ? '#8aa86a' : '#a8c080', 0.3, -0.2);
};
Object.assign(ICON_DRAW, {
  ptarmiganeggs(g) {
    g.translate(16, 18);
    [[-5, -3], [5, -3.6], [0, -6]].forEach(([x, y], k) => { g.beginPath(); g.ellipse(x, y, 3.8, 4.8, 0, 0, 6.29); g.fillStyle = rgrad(g, x, y, 5, ['#f6e8c8', '#e0c890', '#a88a58'], x - 1.2, y - 1.8); g.fill(); stroke(g, INK, 0.7); for (let q = 0; q < 8; q++) ell(g, x + (hash2(q, k, 3) - 0.5) * 5.4, y + (hash2(q, k, 4) - 0.5) * 7.4, 0.9, 0.7, '#5a3420'); });
    ridgeNest(g, '#8a7a5a');
  },
  yakmilk(g) {                                     // a staved wooden pail
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-9.6, -8); g.lineTo(9.6, -8); g.lineTo(8, 11); g.lineTo(-8, 11); g.closePath(); g.fillStyle = lgrad(g, -10, 0, 10, 0, ['#d8a868', '#b07a3e', '#7a4e22']); g.fill(); stroke(g, INK, 0.9);
    for (const x of [-5, 0, 5]) { g.beginPath(); g.moveTo(x * 1.05, -8); g.lineTo(x * 0.88, 11); stroke(g, rgba('#5a3414', 0.55), 0.6); }
    for (const y of [-3, 6.4]) { g.beginPath(); g.moveTo(-9.2 + (y + 8) * 0.085, y); g.lineTo(9.2 - (y + 8) * 0.085, y); stroke(g, INK, 2.2); stroke(g, '#8a8a92', 1.2); }
    g.beginPath(); g.ellipse(0, -8, 9.6, 2.6, 0, 0, 6.29); g.fillStyle = '#fffbf0'; g.fill(); stroke(g, INK, 0.8);
    g.beginPath(); g.arc(0, -8, 10.4, Math.PI * 1.08, Math.PI * 1.92); stroke(g, INK, 1.9); stroke(g, '#c8b898', 0.9);
  },
  alpinehoney(g) {
    g.translate(16, 17);
    rrect(g, -8.6, -7, 17.2, 18, 4); g.fillStyle = lgrad(g, -9, 0, 9, 0, ['#ffd870', '#f2b020', '#b87a10']); g.fill(); stroke(g, INK, 0.9);
    rrect(g, -9.6, -10.6, 19.2, 5, 1.6); g.fillStyle = '#e8ecf0'; g.fill(); stroke(g, INK, 0.8);
    rrect(g, -5.6, -1, 11.2, 7, 1.2); g.fillStyle = '#fbf6e2'; g.fill(); stroke(g, INK, 0.6);
    g.beginPath(); g.moveTo(0, 0.4); g.lineTo(3, 4.6); g.lineTo(-3, 4.6); g.closePath(); g.fillStyle = '#8ab0c8'; g.fill();            // a mountain on the label
    g.beginPath(); g.moveTo(0, 0.4); g.lineTo(1, 1.8); g.lineTo(-1, 1.8); g.closePath(); g.fillStyle = '#ffffff'; g.fill();
    ell(g, -5.6, -3, 1.2, 2.4, 'rgba(255,255,255,0.5)');
  },
  bumblewax(g) {
    g.translate(16, 17);
    for (const [x, y, c] of [[-4, 3, '#f0d890'], [5, 4, '#e8cc7a'], [0, -4, '#f6e4a8']]) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.52; g.lineTo(x + Math.cos(a) * 6.4, y + Math.sin(a) * 6.4); } g.closePath(); g.fillStyle = rgrad(g, x, y, 7, [shade(c, 0.2), c, shade(c, -0.3)], x - 2, y - 2); g.fill(); stroke(g, INK, 0.9); g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.52; g.lineTo(x + Math.cos(a) * 3.4, y + Math.sin(a) * 3.4); } g.closePath(); stroke(g, rgba('#8a6a1a', 0.5), 0.5); }
  },
  swaneggs(g) {
    g.translate(16, 18);
    [[-5, -4], [5.4, -4.4]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 5, 6.6, 0, 0, 6.29); g.fillStyle = rgrad(g, x, y, 6.5, ['#f4f8f0', '#d8e4d8', '#a8b8ac'], x - 1.6, y - 2.4); g.fill(); stroke(g, INK, 0.8); });
    ridgeNest(g, '#7a8a6a');
  },
  swansdown(g) {                                   // one long curled white feather on a puff of down
    g.translate(16, 17);
    for (let k = 0; k < 6; k++) blob(g, -7 + k * 2.8, 8 + Math.sin(k) * 1, 3.6, k % 2 ? '#ffffff' : '#e8eef2', 0.2, -0.15);
    g.save(); g.rotate(0.5);
    g.beginPath(); g.moveTo(0, 11); g.bezierCurveTo(-9, 4, -7, -9, 0, -13); g.bezierCurveTo(7, -9, 9, 4, 0, 11); g.fillStyle = lgrad(g, -7, 0, 7, 0, ['#ffffff', '#f4f8fa', '#c8d4dc']); g.fill(); stroke(g, INK, 0.8);
    g.beginPath(); g.moveTo(0, 12.6); g.lineTo(0, -11); stroke(g, '#b8c4cc', 0.8);
    for (let y = -8; y < 9; y += 3) { g.beginPath(); g.moveTo(0, y); g.lineTo(-4.4, y - 2.6); g.moveTo(0, y); g.lineTo(4.4, y - 2.6); stroke(g, rgba('#8a9aa8', 0.5), 0.4); }
    g.restore();
  },
  beechnuts(g) {
    g.translate(16, 17);
    g.beginPath(); for (let k = 0; k < 20; k++) { const a = k / 20 * 6.283, rr = k % 2 ? 9.6 : 7; g.lineTo(-4 + Math.cos(a) * rr, -3 + Math.sin(a) * rr); } g.closePath(); g.fillStyle = rgrad(g, -4, -3, 10, ['#b8905a', '#8a6236', '#5a3c1c'], -6, -6); g.fill(); stroke(g, INK, 0.8);
    ell(g, -4, -3, 4.6, 4, '#3a2410');
    const nut = (x, y, a) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, -6.6); g.lineTo(4.6, 4.4); g.quadraticCurveTo(0, 6.4, -4.6, 4.4); g.closePath(); g.fillStyle = lgrad(g, -4.6, 0, 4.6, 0, ['#c8884a', '#9a5a2a', '#5a2e10']); g.fill(); stroke(g, INK, 0.85); g.beginPath(); g.moveTo(0, -5.6); g.lineTo(0, 4.8); stroke(g, rgba('#f0c890', 0.6), 0.6); g.restore(); };
    nut(5, 3, 0.3); nut(-3, 7, -0.5); nut(8.6, -6, 0.9);
  },
  elderflowers(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(0, 13); g.lineTo(0, 2); stroke(g, '#6a9a4a', 1.4);
    const U = [[-9, -1], [-5, -6.4], [0, -8.6], [5, -6.4], [9, -1], [-3, -1.6], [3.4, -1.6]];
    U.forEach(([x, y]) => { g.beginPath(); g.moveTo(0, 3); g.quadraticCurveTo(x * 0.5, 1, x, y); stroke(g, '#6a9a4a', 0.8); });
    U.forEach(([x, y], k) => { for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283 + k; ell(g, x + Math.cos(a) * 2.2, y + Math.sin(a) * 1.9, 1.35, 1.35, q % 2 ? '#fffbe8' : '#f6f0d0', rgba(INK, 0.6), 0.35); } ell(g, x, y, 1, 1, '#f2e08a'); });
    leaf(g, 0, 8, -2.7, 8, 2.8, '#4f9a44'); leaf(g, 0, 8, -0.45, 8, 2.8, '#5aa84e');
  },
  rowanberries(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-9, -12); g.quadraticCurveTo(-2, -10, 0, -4); stroke(g, '#6a4a2a', 1.3);
    gFrond(g, -9, -12, 0.5, 13, '#4f9a44', 4, 0.9);
    [[-5, 1], [0, -1], [5, 1.4], [-2.6, 5.6], [2.8, 6], [-6.6, 7], [7, 7.4], [0, 10.6], [-4, 11.6], [4.4, 11.6]].forEach(([x, y], k) => { blob(g, x, y, 3, k % 3 ? '#e8502a' : '#f2702a', 0.5, -0.35); g.beginPath(); g.arc(x, y, 3, 0, 6.29); stroke(g, INK, 0.65); ell(g, x - 1, y - 1.1, 0.8, 0.5, 'rgba(255,255,255,0.6)'); ell(g, x + 0.4, y + 1.8, 0.5, 0.35, '#5a1a0a'); });
  },
  splints(g) {                                     // thin strips of aspen, tied in a sheaf
    g.translate(16, 16);
    for (let k = 0; k < 7; k++) { g.save(); g.translate(-7.5 + k * 2.5, 0); g.rotate(-0.5 + k * 0.04); rrect(g, -1.1, -13, 2.2, 26, 0.5); g.fillStyle = lgrad(g, -1.1, 0, 1.1, 0, k % 2 ? ['#fbf3df', '#e8d8b0'] : ['#f0e4c4', '#d8c498']); g.fill(); stroke(g, INK, 0.6); g.restore(); }
    rrect(g, -6, -2.4, 12, 4.4, 1); g.fillStyle = '#7a9a5a'; g.fill(); stroke(g, INK, 0.6);
  },
  sprucetips(g) {
    g.translate(16, 17);
    [[-5, 4, -0.5], [5, 3, 0.5], [0, 0, 0]].forEach(([x, y, a]) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(0, 10); g.lineTo(0, -8); stroke(g, '#7a5a3a', 1.2);
      for (let k = 0; k < 8; k++) { const yy = 6 - k * 2, L = 2.4 + Math.sin((k + 1) / 9 * Math.PI) * 3.4, c = k > 3 ? '#b8e070' : '#5a9a5a'; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(0, yy); g.lineTo(sd * L, yy - 2.4); stroke(g, INK, 1.9); stroke(g, c, 1.1); } }
      ell(g, 0, -10.4, 1.9, 2.8, '#c8ec80', INK, 0.6);
      g.restore();
    });
  },
});

// ---------------------------------------------------------------- flowers for the bumblebees
Object.assign(FLOWER_LOOK, {
  crocus: { petal: '#a070d8', mid: '#f2a020', cup: true },
  edelweiss: { petal: '#f6f4ea', mid: '#e8d060', star: true },
  gentian: { petal: '#2a4ad8', mid: '#e8f0ff' },
  fireweed: { petal: '#e0489a', mid: '#f6b0d0', tuft: true },
});

// ---------------------------------------------------------------- trees you can plant
const RIDGE_TREE_LEAF = { beech: '#7aae48', rowan: '#4f9a44', spruce: '#2f6e52', aspen: '#a8c850', elder: '#4a9044' };
RIDGE.trees.forEach(t => {
  ICON_DRAW[t.seed] = g => {
    g.translate(16, 18);
    const lc = RIDGE_TREE_LEAF[t.kind];
    g.beginPath(); g.moveTo(-8, 1); g.lineTo(8, 1); g.lineTo(6, 11); g.lineTo(-6, 11); g.closePath(); g.fillStyle = lgrad(g, -8, 0, 8, 0, ['#a8b0b8', '#6a7480']); g.fill(); stroke(g, INK, 0.9);      // a tin pail for a pot
    g.beginPath(); g.moveTo(-7.4, 4.4); g.lineTo(7.4, 4.4); stroke(g, rgba('#3a4450', 0.6), 0.6);
    ell(g, 0, 1, 8, 2.2, '#6a4528', INK, 0.6);
    g.beginPath(); g.moveTo(0, 1); g.lineTo(0, -8); stroke(g, t.kind === 'aspen' ? '#e8e8e0' : '#6a4a2a', 1.4);
    if (t.kind === 'spruce') { for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-5.4 + k, -2 - k * 4); g.lineTo(0, -8.4 - k * 4); g.lineTo(5.4 - k, -2 - k * 4); g.closePath(); g.fillStyle = lc; g.fill(); stroke(g, INK, 0.5); } ell(g, 0, -15.6, 1.4, 0.8, '#f6fbff'); return; }
    if (t.kind === 'rowan') { gFrond(g, 0, -6, -2.5, 8, lc, 3, 0.8); gFrond(g, 0, -6, -0.64, 8, shade(lc, 0.15), 3, 0.8); return; }
    if (t.kind === 'aspen') { for (const [x, y] of [[-4, -8], [4, -9], [0, -12.4], [-2.6, -4.6]]) { g.beginPath(); g.moveTo(0, y + 3); g.lineTo(x, y); stroke(g, '#8a9a5a', 0.5); ell(g, x, y, 2.8, 2.6, lc, INK, 0.5); } return; }
    leaf(g, 0, -6, -2.4, 8, 3.6, lc); leaf(g, 0, -6, -0.7, 8, 3.6, shade(lc, 0.15));
    if (t.kind === 'elder') for (let q = 0; q < 5; q++) ell(g, -2 + q, -11.6 + (q % 2), 1, 1, '#fffbe8', rgba(INK, 0.5), 0.3);
  };
});
Object.assign(SAP_LOOK, {
  beech:  { bark: ['#c0c0b8', '#9a9a92', '#6a6a64'], leaf: ['#7aae48', '#6a9e3c', '#92c25a'] },
  rowan:  { bark: ['#a89a8a', '#86786a', '#5a4e44'], leaf: ['#4f9a44', '#3f8a38', '#68ae56'] },
  spruce: { bark: ['#8a6a4a', '#6a4a30', '#3e2a1a'], leaf: ['#3f8262', '#2f6e52', '#245a42'], cone: 1 },
  aspen:  { bark: ['#f4f4ec', '#d8d8cc', '#a8a89a'], leaf: ['#a8c850', '#98b844', '#c0dc68'], ticks: 1, tall: 1 },
  elder:  { bark: ['#b0a48a', '#8a7e66', '#5a5240'], leaf: ['#4a9044', '#3a8038', '#62a856'] },
});
// a conifer: tiers of drooping boughs, each with snow lying on its upper side
function conifer13(g, r, h, w, cols, snow, tiers) {
  g.fillStyle = lgrad(g, -3, 0, 3, 0, ['#8a6a4a', '#6a4a30', '#3e2a1a']); g.fillRect(-2.6, -h * 0.2, 5.2, h * 0.2 + 0.5); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(-2.6, -h * 0.2, 5.2, h * 0.2 + 0.5);
  for (let k = 0; k < tiers; k++) {
    const t = k / tiers, y0 = -h * 0.13 - t * h * 0.72, ww = w * (1 - t * 0.78), hh = h * 0.84 / tiers * 1.7, n = 5;
    g.beginPath(); g.moveTo(-ww, y0);
    for (let i = 1; i <= n; i++) { const x = -ww + 2 * ww * i / n; g.quadraticCurveTo(x - ww / n, y0 + 3.2 + r() * 1.8, x, y0 - (i < n ? 1.4 : 0)); }
    g.quadraticCurveTo(ww * 0.3, y0 - hh * 0.6, 0, y0 - hh); g.quadraticCurveTo(-ww * 0.3, y0 - hh * 0.6, -ww, y0); g.closePath();
    g.fillStyle = lgrad(g, -ww, 0, ww, 0, cols); g.fill(); stroke(g, INK, 0.9);
    if (snow) {
      g.beginPath(); g.moveTo(-ww * 0.64, y0 - hh * 0.27); g.quadraticCurveTo(-ww * 0.2, y0 - hh * 0.62, 0, y0 - hh + 0.6); g.quadraticCurveTo(ww * 0.2, y0 - hh * 0.62, ww * 0.64, y0 - hh * 0.27);
      g.quadraticCurveTo(ww * 0.4, y0 - hh * 0.2, ww * 0.2, y0 - hh * 0.3); g.quadraticCurveTo(0, y0 - hh * 0.16, -ww * 0.24, y0 - hh * 0.3); g.quadraticCurveTo(-ww * 0.44, y0 - hh * 0.18, -ww * 0.64, y0 - hh * 0.27); g.closePath();
      g.fillStyle = rgba('#f6fbff', snow); g.fill();
    }
  }
}
// a round-headed tree on a clean trunk
function broadTree13(g, r, o) {
  g.beginPath(); g.moveTo(-o.w, 0); g.quadraticCurveTo(-o.w * 0.5, -o.th * 0.5, -o.w * 0.7, -o.th); g.lineTo(o.w * 0.7, -o.th); g.quadraticCurveTo(o.w * 0.5, -o.th * 0.5, o.w * 1.15, 0); g.closePath();
  g.fillStyle = lgrad(g, -o.w, 0, o.w, 0, o.bark); g.fill(); stroke(g, INK, 0.9);
  if (o.marks) for (let y = -5; y > -o.th; y -= 6.4) { g.fillStyle = '#3a3a36'; g.fillRect(-o.w * 0.5 + r() * o.w * 0.5, y, o.w * 0.5 + r() * 1.6, 1.1); }
  broadCrown(g, r, o.cy, o.rx, o.ry, o.leaf, o.n || 12, o.dark);
}
const _os13 = orchardSprite;
orchardSprite = function (type) {
  const t = RIDGE.trees.find(c => c.id === type);
  if (!t) return _os13(type);
  const key = 'orch_' + type;
  if (ART.sprites[key]) return ART.sprites[key];
  const r = mulberry(type.length * 331 + 19), k = t.kind;
  let s;
  if (k === 'spruce') s = makeSprite(80, 104, 40, 100, g => conifer13(g, r, 84, 23, ['#4a8e6c', '#2f6e52', '#1e4e3a'], 0, 5), { edge: 1.5 });
  else if (k === 'beech') s = makeSprite(88, 100, 44, 96, g => broadTree13(g, r, { w: 5, th: 40, bark: ['#d0d0c8', '#a4a49c', '#6e6e68'], cy: -60, rx: 21, ry: 15, leaf: ['#7aae48', '#6a9e3c', '#92c25a'], n: 13 }), { edge: 1.5 });
  else if (k === 'rowan') s = makeSprite(80, 98, 40, 94, g => {
    broadTree13(g, r, { w: 3.4, th: 40, bark: ['#b0a292', '#86786a', '#5a4e44'], cy: -58, rx: 16, ry: 14, leaf: ['#4f9a44', '#3f8a38', '#68ae56'], n: 10 });
    for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = 6 + r() * 14; gFrond(g, Math.cos(a) * d * 0.9, -58 + Math.sin(a) * d * 0.8, a, 8, i % 2 ? '#5aa850' : '#3f8a38', 3, 0.8); }
  }, { edge: 1.5 });
  else if (k === 'aspen') s = makeSprite(76, 104, 38, 100, g => {
    broadTree13(g, r, { w: 3, th: 52, bark: ['#f8f8f0', '#dcdcd0', '#a8a89a'], marks: 1, cy: -66, rx: 13, ry: 19, leaf: ['#a8c850', '#98b844', '#c0dc68'], n: 12 });
    for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = Math.sqrt(r()); ell(g, Math.cos(a) * d * 15, -66 + Math.sin(a) * d * 21, 2.2, 2, i % 3 ? '#c8e070' : '#e8e078', rgba(INK, 0.35), 0.3); }      // round leaves that never keep still
  }, { edge: 1.5 });
  else s = makeSprite(86, 92, 43, 88, g => {       // elder: more of a big bush, on several stems
    for (const [x, lean] of [[-5, -9], [0, 1], [5, 10]]) { g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + lean * 0.3, -18, x + lean, -36); stroke(g, INK, 4.6); stroke(g, '#9a8e74', 3); }
    broadCrown(g, r, -52, 22, 13, ['#4a9044', '#3a8038', '#62a856'], 13);
  }, { edge: 1.5 });
  ART.sprites[key] = s;
  return s;
};

// ---------------------------------------------------------------- the spruce woods round the clearing
// The ridge keeps the meadow's kinds of cover (so every rule that asks "is this an oak?" still works) but draws them
// as its own: oak → snowy spruce, old oak → ancient red pine, pine → dark fir, birch → larch,
// bush → heather scrub, rock → frosted granite.
const _ts13 = treeSprite;
treeSprite = function (kind, v, season = 1) {
  if (WORLD !== 'ridge') return _ts13(kind, v, season);
  const key = 'ridge_' + kind + '_' + v;
  if (ART.sprites[key]) return ART.sprites[key];
  const r = mulberry(kind.length * 613 + v * 71 + 5);
  let s;
  if (kind === 'oak') s = makeSprite(84, 108, 42, 104, g => conifer13(g, r, 80 + v * 3, 21 + (v % 2) * 3, v === 2 ? ['#5a9a78', '#3a7a5c', '#255a42'] : ['#4a8e6c', '#2f6e52', '#1e4e3a'], v === 3 ? 0.55 : 0.92, 5), { edge: 1.5 });
  else if (kind === 'bigoak') s = makeSprite(110, 124, 55, 120, g => {
    g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-3, -30, -5, -68); g.lineTo(5, -68); g.quadraticCurveTo(4, -30, 9, 0); g.closePath(); g.fillStyle = lgrad(g, -8, 0, 9, 0, ['#d08a52', '#a05e36', '#5e3620']); g.fill(); stroke(g, INK, 1);
    for (let y = -8; y > -64; y -= 7) { g.beginPath(); g.moveTo(-4 + r() * 2, y); g.quadraticCurveTo(0, y - 2.4, 4 - r() * 2, y - 0.6); stroke(g, rgba('#4a2410', 0.55), 0.7); }
    for (const [x, y] of [[-30, -78], [28, -84], [-14, -94], [16, -72]]) { g.beginPath(); g.moveTo(0, -62); g.quadraticCurveTo(x * 0.5, -66, x, y); stroke(g, INK, 4.4); stroke(g, '#a05e36', 2.8); }
    broadCrown(g, r, -86, 36, 13, ['#2f6a4a', '#245a40', '#3a7a54'], 16, '#143a2a');
    for (let i = 0; i < 8; i++) { const x = -31 + i * 8.8 + r() * 4; g.beginPath(); g.ellipse(x, -95 - Math.sin((i + 0.5) / 8 * Math.PI) * 7, 7.4, 3, 0, 0, 6.29); g.fillStyle = rgba('#f6fbff', 0.94); g.fill(); }
  }, { edge: 1.5 });
  else if (kind === 'pine') s = makeSprite(70, 108, 35, 104, g => {
    conifer13(g, r, 88, 14 + (v % 2) * 2, ['#3a6e5e', '#244e44', '#16342e'], v === 0 ? 0.8 : 0.45, 7);
    if (v === 1) for (let i = 0; i < 5; i++) { const y = -30 - i * 11, x = (i % 2 ? 1 : -1) * (7 - i); g.save(); g.translate(x, y); g.rotate(0.2); rrect(g, -1.4, 0, 2.8, 6.4, 1.3); g.fillStyle = '#8a5a32'; g.fill(); stroke(g, INK, 0.5); g.restore(); }      // hanging cones
  }, { edge: 1.5 });
  else if (kind === 'birch') s = makeSprite(70, 92, 35, 88, g => conifer13(g, r, 70, 15 + (v % 2) * 2, v >= 2 ? ['#e8d060', '#c8a838', '#9a7a22'] : ['#c8d46a', '#a0b048', '#748a2e'], 0, 6), { edge: 1.5 });     // larches turn gold
  else if (kind === 'bush') s = makeSprite(52, 44, 26, 38, g => {
    const cols = ['#5a7a52', '#4a6a46', '#6a8a5e'];
    for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.36, L = 9 + r() * 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); stroke(g, '#5a4a32', 1); }
    for (let k = 0; k < 9; k++) blob(g, -16 + k * 4 + r() * 2, -5 - Math.sin((k + 0.5) / 9 * Math.PI) * 11 - r() * 2, 5.4 + r() * 2, cols[k % 3], 0.25, -0.3);
    if (v === 1 || v === 3) for (let i = 0; i < 16; i++) ell(g, -17 + r() * 34, -4 - r() * 15, 1.3, 1.5, i % 3 ? '#c870c0' : '#a850a8', rgba('#5a1e5a', 0.6), 0.3);
    if (v === 2) for (let i = 0; i < 7; i++) { const x = -15 + r() * 30, y = -5 - r() * 13; blob(g, x, y, 1.7, '#d82a3a', 0.5, -0.3); g.beginPath(); g.arc(x, y, 1.7, 0, 6.29); stroke(g, INK, 0.4); }
    if (v !== 1) for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(-12 + i * 8 + r() * 3, -15 - Math.sin((i + 0.5) / 4 * Math.PI) * 4, 4.6, 1.6, 0, 0, 6.29); g.fillStyle = rgba('#f6fbff', 0.9); g.fill(); }
  }, { edge: 1.3 });
  else if (kind === 'rock') {
    const rc = ['#9a9aa2', '#8a8e96', '#a6a29c', '#90949a'][v];
    s = makeSprite(52, 40, 26, 32, g => {
      g.beginPath(); g.moveTo(-20, 0); g.quadraticCurveTo(-24, -10, -14, -20); g.quadraticCurveTo(0, -29, 14, -21); g.quadraticCurveTo(24, -11, 20, 0); g.closePath();
      g.fillStyle = lgrad(g, -20, -26, 20, 2, [shade(rc, 0.3), rc, shade(rc, -0.35)]); g.fill(); stroke(g, INK, 1);
      for (let i = 0; i < 14; i++) ell(g, -15 + r() * 30, -16 + r() * 14, 0.6 + r() * 0.5, 0.5, rgba(i % 2 ? '#3a3a42' : '#f0f0f4', 0.55));       // speckled granite
      g.beginPath(); g.moveTo(-6, -2); g.lineTo(-2, -10); g.lineTo(-5, -15); stroke(g, rgba('#3a3a42', 0.5), 0.6);
      g.beginPath(); g.moveTo(-16.4, -17); g.quadraticCurveTo(0, -30.6, 16.4, -18); g.quadraticCurveTo(12, -14, 7, -16.4); g.quadraticCurveTo(3, -12, -2, -15.6); g.quadraticCurveTo(-8, -11.6, -11, -15); g.quadraticCurveTo(-14, -13.6, -16.4, -17); g.closePath(); g.fillStyle = '#f8fcff'; g.fill(); stroke(g, rgba('#8aa0b8', 0.7), 0.5);
      for (let i = 0; i < 3; i++) blob(g, -15 + r() * 30, -3 - r() * 4, 1.8 + r(), '#a8b860', 0.3, -0.3);                                  // lichen
    }, { edge: 1.3 });
  } else return _ts13(kind, v, season);
  ART.sprites[key] = s;
  return s;
};
// a beechnut lying in the moss, where the meadow has an acorn
const _ac13 = acornSprite;
acornSprite = function () {
  if (WORLD !== 'ridge') return _ac13();
  if (!ART.sprites.beech1) ART.sprites.beech1 = makeSprite(11, 11, 5.5, 10, g => {
    g.beginPath(); g.moveTo(0, -8.4); g.lineTo(3.6, -1.4); g.quadraticCurveTo(0, 0.4, -3.6, -1.4); g.closePath(); g.fillStyle = '#9a5a2a'; g.fill(); stroke(g, INK, 0.6);
    g.beginPath(); g.moveTo(0, -7.6); g.lineTo(0, -1); stroke(g, rgba('#f0c890', 0.7), 0.45);
  }, { edge: 0.6, S: Math.max(2, ART.S) });
  return ART.sprites.beech1;
};
;(window.__stage = window.__stage || []).push('art13.js loaded');
