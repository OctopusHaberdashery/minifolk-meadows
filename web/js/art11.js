// Minifolk Meadows — art, part 11: the rest of Papaya Cove. What its animals and trees give, its four flowers,
// the trees that can be planted there (seed, sapling and grown), and the jungle that rings the clearing.
'use strict';

// ---------------------------------------------------------------- goods with a look of their own
Object.assign(ICON_DRAW_GOODS, {
  hammock(g) {
    g.translate(16, 16);
    for (const x of [-13, 13]) { g.fillStyle = '#8a5a32'; g.fillRect(x - 1.2, -11, 2.4, 22); g.strokeStyle = INK; g.lineWidth = 0.7; g.strokeRect(x - 1.2, -11, 2.4, 22); }
    g.beginPath(); g.moveTo(-12, -7); g.quadraticCurveTo(0, 14, 12, -7); g.quadraticCurveTo(0, 4, -12, -7); g.closePath();
    g.save(); g.clip(); for (let k = 0; k < 7; k++) { g.fillStyle = ['#e8402a', '#f2c23a', '#2aa8a0', '#fbf3df'][k % 4]; g.fillRect(-12 + k * 3.6, -8, 3.6, 22); } g.restore();
    g.beginPath(); g.moveTo(-12, -7); g.quadraticCurveTo(0, 14, 12, -7); g.quadraticCurveTo(0, 4, -12, -7); g.closePath(); stroke(g, INK, 0.9);
    for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(-7 + k * 2.8, 2.4 + Math.abs(k - 2.5) * -0.9); g.lineTo(-7.6 + k * 2.8, 5.6 + Math.abs(k - 2.5) * -0.9); stroke(g, '#f2e6c8', 0.6); }
  },
  cocoloaf(g) {
    g.translate(16, 18);
    rrect(g, -12, -7, 24, 15, 5); g.fillStyle = lgrad(g, 0, -7, 0, 8, ['#e8c088', '#c8904a', '#8a5a26']); g.fill(); stroke(g, INK, 0.9);
    g.save(); g.beginPath(); g.rect(-13, -9, 26, 6.6); g.clip(); rrect(g, -12, -7, 24, 15, 5); g.fillStyle = '#fbf6ea'; g.fill(); g.restore();
    for (let k = 0; k < 14; k++) ell(g, -10 + hash2(k, 1, 7) * 20, -6.5 + hash2(k, 2, 7) * 4, 1.1, 0.5, '#ffffff', rgba('#c8b890', 0.6), 0.3);
    g.beginPath(); g.moveTo(-12, -2.4); g.lineTo(12, -2.4); stroke(g, rgba(INK, 0.4), 0.5);
    g.save(); g.translate(9, -9); g.beginPath(); g.arc(0, 0, 4.6, Math.PI * 0.1, Math.PI * 1.1); g.closePath(); g.fillStyle = '#6a4226'; g.fill(); stroke(g, INK, 0.7); g.beginPath(); g.arc(0, 0, 3.4, Math.PI * 0.1, Math.PI * 1.1); g.closePath(); g.fillStyle = '#fbf6ea'; g.fill(); g.restore();
  },
  pandanmat(g) {
    g.translate(16, 16); g.rotate(-0.2);
    rrect(g, -12, -9, 22, 18, 1.5); g.fillStyle = '#9ab84a'; g.fill(); stroke(g, INK, 0.9);
    g.save(); rrect(g, -12, -9, 22, 18, 1.5); g.clip();
    for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) if ((x + y) % 2) { g.fillStyle = (x + y) % 4 === 1 ? '#c8d070' : '#6a8a2e'; g.fillRect(-12 + x * 3.7, -9 + y * 3, 3.7, 3); }
    g.restore();
    ell(g, 11.5, 0, 3.2, 9, '#a8c058', INK, 0.9); g.beginPath(); g.arc(11.5, 0, 1.6, 0, 6.29); stroke(g, rgba('#4a6a1a', 0.8), 0.7);
  },
});

// ---------------------------------------------------------------- what the animals and trees give
const coveNest = (g, col) => {
  g.beginPath(); g.moveTo(-12, -1); g.quadraticCurveTo(0, 15, 12, -1); g.closePath(); g.fillStyle = col; g.fill(); stroke(g, INK, 0.9);
  for (let k = 0; k < 7; k++) { g.beginPath(); g.moveTo(-11 + k * 3.4, 0); g.quadraticCurveTo(-8 + k * 3, 6, -4 + k * 2.2, 9); stroke(g, rgba('#5a3a1a', 0.55), 0.6); }
};
Object.assign(ICON_DRAW, {
  guineaeggs(g) {
    g.translate(16, 18);
    [[-5, -3], [5, -3.6], [0, -6]].forEach(([x, y], k) => { g.beginPath(); g.ellipse(x, y, 3.8, 4.8, 0, 0, 6.29); g.fillStyle = rgrad(g, x, y, 5, ['#fff2dc', '#e8cfa0', '#b89868'], x - 1.2, y - 1.8); g.fill(); stroke(g, INK, 0.7); for (let q = 0; q < 6; q++) ell(g, x + (hash2(q, k, 3) - 0.5) * 5, y + (hash2(q, k, 4) - 0.5) * 7, 0.5, 0.4, '#8a5a3a'); });
    coveNest(g, '#c8a060');
  },
  buffalomilk(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-6, -11); g.lineTo(6, -11); g.lineTo(6, -7); g.quadraticCurveTo(11, -3, 10, 11); g.lineTo(-10, 11); g.quadraticCurveTo(-11, -3, -6, -7); g.closePath();
    g.fillStyle = lgrad(g, -10, 0, 10, 0, ['#c8865a', '#a0603a', '#6a3a20']); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.ellipse(0, -11, 6, 1.8, 0, 0, 6.29); g.fillStyle = '#fbf8ee'; g.fill(); stroke(g, INK, 0.7);
    g.beginPath(); g.moveTo(-9.6, 2); g.quadraticCurveTo(0, 4.4, 9.6, 2); stroke(g, '#e8d8a8', 1.4);
    g.beginPath(); g.arc(11, -1, 3.4, -1.4, 1.4); stroke(g, '#6a3a20', 1.6);
  },
  wildhoney(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-9, -6); g.quadraticCurveTo(-12, 9, 0, 11); g.quadraticCurveTo(12, 9, 9, -6); g.closePath(); g.fillStyle = lgrad(g, -10, 0, 10, 0, ['#b8784a', '#8a4a2a', '#5a2a14']); g.fill(); stroke(g, INK, 0.9);
    ell(g, 0, -6, 9, 2.8, '#e8a020', INK, 0.8); g.beginPath(); g.moveTo(-4, -6); g.quadraticCurveTo(-5, 0, -3.4, 3); stroke(g, '#f2b830', 2);
    g.save(); g.translate(7, -11); ell(g, 0, 0, 2.6, 1.8, '#2ab878', INK, 0.6); ell(g, -1, -1.8, 1.8, 1.1, rgba('#e8fbff', 0.85)); ell(g, 1.2, -1.8, 1.8, 1.1, rgba('#e8fbff', 0.85)); g.restore();
  },
  wildwax(g) {
    g.translate(16, 17);
    g.beginPath(); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.29, r = 10 + (k % 2 ? -1.4 : 0.8) + Math.sin(k * 2.3) * 1.2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.72); } g.closePath();
    g.fillStyle = rgrad(g, 0, 0, 11, ['#e8c878', '#b8903a', '#7a5a1a'], -3, -3); g.fill(); stroke(g, INK, 0.9);
    for (let k = 0; k < 7; k++) ell(g, (hash2(k, 1, 13) - 0.5) * 14, (hash2(k, 2, 13) - 0.5) * 9, 1.5, 1.2, rgba('#5a3a10', 0.45));
  },
  gooseeggs(g) {
    g.translate(16, 18);
    [[-5, -4], [5.4, -4.4]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 5, 6.4, 0, 0, 6.29); g.fillStyle = rgrad(g, x, y, 6.5, ['#ffffff', '#f2eee4', '#cfc8b8'], x - 1.6, y - 2.4); g.fill(); stroke(g, INK, 0.8); });
    coveNest(g, '#b8a070');
  },
  down(g) {
    g.translate(16, 17);
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.29, x = Math.cos(a) * 6, y = Math.sin(a) * 4.6; blob(g, x, y, 5, k % 2 ? '#ffffff' : '#ece6dc', 0.2, -0.15); }
    blob(g, 0, 0, 6, '#f8f4ee', 0.2, -0.1);
    g.beginPath(); for (let k = 0; k < 18; k++) { const a = k / 18 * 6.29, r = (k % 2 ? 9.8 : 11.6); g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.82); } g.closePath(); stroke(g, rgba(INK, 0.7), 0.6);
  },
  coconuts(g) {
    g.translate(16, 17);
    [[-5, 3], [5, 3.6]].forEach(([x, y]) => { blob(g, x, y, 6.2, '#7a4a26', 0.35, -0.35); g.beginPath(); g.arc(x, y, 6.2, 0, 6.29); stroke(g, INK, 0.9); for (let q = 0; q < 6; q++) { g.beginPath(); g.moveTo(x - 5 + q * 2, y - 4); g.lineTo(x - 5.6 + q * 2, y + 4); stroke(g, rgba('#3a2010', 0.45), 0.5); } });
    g.beginPath(); g.arc(0, -4.4, 6.4, 0.15, Math.PI - 0.15); g.closePath(); g.fillStyle = '#6a3e1e'; g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.arc(0, -4.4, 5, 0.18, Math.PI - 0.18); g.closePath(); g.fillStyle = '#fbf8ee'; g.fill();
    ell(g, 0, -3.6, 4.6, 1.2, '#e8f4f6');
  },
  palmsap(g) { g.translate(16, 18); iconPail(g, '#e8c890'); leaf(g, 6, -13, -0.4, 9, 2.2, '#4f9a3a', false); leaf(g, 6, -13, -1.1, 8, 2, '#5fae44', false); },
  kolanuts(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-12, 4); g.quadraticCurveTo(-6, -11, 12, -4); g.quadraticCurveTo(6, 12, -12, 4); g.fillStyle = lgrad(g, -12, -6, 12, 6, ['#8aaa5a', '#5a7a3a', '#3a5a2a']); g.fill(); stroke(g, INK, 0.9);
    [[-5, 1, '#d8506a'], [0.5, -1.4, '#c8b088'], [5.6, 0.6, '#c03a5a']].forEach(([x, y, c]) => { blob(g, x, y, 3.4, c, 0.4, -0.3); g.beginPath(); g.arc(x, y, 3.4, 0, 6.29); stroke(g, INK, 0.7); g.beginPath(); g.moveTo(x - 1, y - 3); g.quadraticCurveTo(x + 0.4, y, x - 0.6, y + 3); stroke(g, rgba(INK, 0.5), 0.5); });
  },
  bamboocanes(g) {
    g.translate(16, 16);
    for (let k = 0; k < 5; k++) { g.save(); g.translate(-6 + k * 3, 0); g.rotate(-0.55 + k * 0.05); rrect(g, -1.4, -13, 2.8, 26, 1); g.fillStyle = lgrad(g, -1.4, 0, 1.4, 0, ['#d8e890', '#a8c050', '#6a8a28']); g.fill(); stroke(g, INK, 0.7); for (let y = -8; y < 12; y += 6) { g.beginPath(); g.moveTo(-1.4, y); g.lineTo(1.4, y); stroke(g, '#5a7a20', 0.9); } g.restore(); }
    rrect(g, -4, -2, 8, 4, 1); g.fillStyle = '#c8823a'; g.fill(); stroke(g, INK, 0.6);
  },
  candlenuts(g) {
    g.translate(16, 17);
    [[-5, 3], [5, 2.4], [0, -4]].forEach(([x, y]) => { blob(g, x, y, 5.2, '#d8d0b0', 0.35, -0.3); g.beginPath(); g.arc(x, y, 5.2, 0, 6.29); stroke(g, INK, 0.8); g.beginPath(); g.moveTo(x - 4, y + 1); g.quadraticCurveTo(x, y - 2, x + 4, y + 1); stroke(g, rgba('#7a6a4a', 0.6), 0.6); });
    ell(g, 0, -10.6, 1.4, 2, '#ffb02a'); ell(g, 0, -10, 0.6, 1, '#fff2a0');
  },
});

// ---------------------------------------------------------------- flowers for the jewel bees
Object.assign(FLOWER_LOOK, {
  lantana: { petal: '#f48a3a', mid: '#f2d23a', tuft: true },
  frangipani: { petal: '#fff6e0', mid: '#f2c23a' },
  heliconia: { petal: '#e8402a', mid: '#f2d23a', star: true },
  orchid: { petal: '#b85ad8', mid: '#fbf0ff', cup: true },
});

// ---------------------------------------------------------------- trees you can plant
const COVE_TREE_LEAF = { coconut: '#4f9a3a', kola: '#3f8a3c', candlenut: '#9ab87a', bamboo: '#8ab840', sugarpalm: '#5a9a44' };
COVE.trees.forEach(t => {
  ICON_DRAW[t.seed] = g => {
    g.translate(16, 18);
    const lc = COVE_TREE_LEAF[t.kind];
    if (t.kind === 'coconut') {            // a coconut putting up its first leaf
      blob(g, 0, 4, 8, '#8a5a2e', 0.35, -0.35); g.beginPath(); g.arc(0, 4, 8, 0, 6.29); stroke(g, INK, 0.9);
      g.beginPath(); g.moveTo(1, -3); g.lineTo(1, -10); stroke(g, '#6a8a3a', 1.4);
      leaf(g, 1, -9, -2.5, 9, 2.4, lc, false); leaf(g, 1, -9, -0.6, 9, 2.4, shade(lc, 0.15), false);
      return;
    }
    g.beginPath(); g.moveTo(-8, 1); g.lineTo(8, 1); g.lineTo(6, 11); g.lineTo(-6, 11); g.closePath(); g.fillStyle = lgrad(g, -8, 0, 8, 0, ['#d8a86a', '#9a6a3a']); g.fill(); stroke(g, INK, 0.9);
    ell(g, 0, 1, 8, 2.2, '#6a4528', INK, 0.6);
    if (t.kind === 'bamboo') { for (const x of [-2, 2]) { rrect(g, x - 1.2, -11, 2.4, 12, 1); g.fillStyle = '#a8c050'; g.fill(); stroke(g, INK, 0.6); } leaf(g, 2, -10, -0.5, 7, 2, lc, false); leaf(g, -2, -8, -2.6, 7, 2, lc, false); return; }
    g.beginPath(); g.moveTo(0, 1); g.lineTo(0, -8); stroke(g, '#6a4a2a', 1.4);
    if (t.kind === 'sugarpalm') { for (let k = 0; k < 5; k++) leaf(g, 0, -8, -Math.PI / 2 + (k - 2) * 0.45, 8, 1.8, k % 2 ? lc : shade(lc, 0.15), false); return; }
    leaf(g, 0, -6, -2.4, 8, 3.6, lc); leaf(g, 0, -6, -0.7, 8, 3.6, shade(lc, 0.15));
  };
});
Object.assign(SAP_LOOK, {
  coconut:   { bark: ['#c8b088', '#a08a62', '#6a5a3e'], leaf: ['#4f9a3a', '#3f8a32', '#68b04c'], tall: 1 },
  kola:      { bark: ['#9a7a5a', '#7a5a3e', '#4f3a26'], leaf: ['#3f8a3c', '#2f7a34', '#5a9e48'] },
  candlenut: { bark: ['#b0a898', '#8a8274', '#5a5448'], leaf: ['#9ab87a', '#86a868', '#b8d098'] },
  bamboo:    { bark: ['#c8dc80', '#98b848', '#5a7a20'], leaf: ['#8ab840', '#78a834', '#a8cc58'], ticks: 1, tall: 1 },
  sugarpalm: { bark: ['#6a5a4a', '#4a3e32', '#2e261e'], leaf: ['#5a9a44', '#4a8a38', '#72b058'], tall: 1 },
});
// a palm frond: a curving rib with leaflets hanging off both sides
function palmFrond(g, x, y, ang, len, droop, col, w) {
  const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len * 0.6 + droop;
  const cx = x + Math.cos(ang) * len * 0.55, cy = y + Math.sin(ang) * len * 0.55 - len * 0.18;
  const P = t => [(1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * ex, (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * ey];
  for (let k = 1; k <= 9; k++) {
    const t = k / 10, [px, py] = P(t), [qx, qy] = P(t + 0.05), a = Math.atan2(qy - py, qx - px), L = (w || 7) * (1 - t * 0.55);
    leaf(g, px, py, a + 1.15, L, 1.3, k % 2 ? col : shade(col, -0.1), false); leaf(g, px, py, a - 1.15, L, 1.3, shade(col, 0.1), false);
  }
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(cx, cy, ex, ey); stroke(g, shade(col, -0.35), 1);
}
function palmTrunk(g, lean, h, w, cols) {
  g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(lean * 0.3 - w * 0.8, -h * 0.55, lean - w * 0.6, -h); g.lineTo(lean + w * 0.6, -h); g.quadraticCurveTo(lean * 0.3 + w * 0.8, -h * 0.55, w, 0); g.closePath();
  g.fillStyle = lgrad(g, -w, 0, w, 0, cols); g.fill(); stroke(g, INK, 0.9);
  for (let k = 1; k < h / 4.5; k++) { const t = k * 4.5 / h, x = lean * (t * t * 0.7 + t * 0.3), ww = w * (1 - t * 0.4); g.beginPath(); g.moveTo(x - ww, -k * 4.5); g.quadraticCurveTo(x, -k * 4.5 + 1.6, x + ww, -k * 4.5); stroke(g, rgba(shade(cols[1], -0.5), 0.7), 0.6); }
  return [lean, -h];
}
function coconutPalm(g, r, sc, lean, fruit) {
  const [tx, ty] = palmTrunk(g, lean * sc, 58 * sc, 3.4 * sc, ['#d8c098', '#b09872', '#7a6448']);
  const cols = ['#4f9a3a', '#5fae44', '#3f8a32'];
  for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.62 + (r() - 0.5) * 0.2, back = k % 2; palmFrond(g, tx, ty, a, (26 + r() * 6) * sc, (6 + Math.abs(k - 4) * 3) * sc, cols[k % 3], 7 * sc); if (back && k === 3 && fruit) for (const [dx, dy] of [[-2.6, 3], [2.4, 3.4], [0, 4.8]]) { blob(g, tx + dx * sc, ty + dy * sc, 3 * sc, '#6a8a2a', 0.3, -0.3); g.beginPath(); g.arc(tx + dx * sc, ty + dy * sc, 3 * sc, 0, 6.29); stroke(g, INK, 0.6); } }
}
function broadCrown(g, r, cy, rx, ry, cols, n, dark) {
  const puffs = []; for (let i = 0; i < n; i++) { const a = r() * 6.28, d = r(); puffs.push([Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, 9 + r() * 6]); }
  puffs.sort((a, b) => a[1] - b[1]);
  puffs.forEach(([x, y, rr]) => blob(g, x + 1, y + 3, rr, dark || shade(cols[1], -0.35), 0, -0.2));
  puffs.forEach(([x, y, rr], i) => blob(g, x, y, rr, cols[i % 3], 0.28, -0.32));
  for (let i = 0; i < n * 3; i++) { const a = r() * 6.28, d = r(); leaf(g, Math.cos(a) * d * rx * 1.1, cy + Math.sin(a) * d * ry * 1.1, r() * 6.28, 4.2, 1.8, shade(cols[i % 3], 0.18), false); }
}
const _os11 = orchardSprite;
orchardSprite = function (type) {
  const t = COVE.trees.find(c => c.id === type);
  if (!t) return _os11(type);
  const key = 'orch_' + type;
  if (ART.sprites[key]) return ART.sprites[key];
  const r = mulberry(type.length * 331 + 7), k = t.kind;
  let s;
  if (k === 'coconut') s = makeSprite(90, 104, 40, 100, g => coconutPalm(g, r, 1, 8, false), { edge: 1.5 });
  else if (k === 'sugarpalm') s = makeSprite(84, 104, 42, 100, g => {
    const [tx, ty] = palmTrunk(g, 0, 50, 4.6, ['#7a6a58', '#5a4c3e', '#3a3028']);
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-4, -8 - i * 7); g.lineTo(4, -12 - i * 7); stroke(g, rgba('#1a140e', 0.6), 1.2); }        // the black fibre that wraps a sugar palm
    for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (i - 5) * 0.34; palmFrond(g, tx, ty, a, 30 + r() * 4, Math.abs(i - 5) * 2.4, ['#5a9a44', '#4a8a38', '#72b058'][i % 3], 6); }
    for (const dx of [-5, 5]) { g.beginPath(); g.moveTo(tx + dx * 0.4, ty + 2); g.quadraticCurveTo(tx + dx, ty + 8, tx + dx * 1.4, ty + 14); stroke(g, '#c8a860', 1.4); }
  }, { edge: 1.5 });
  else if (k === 'bamboo') s = makeSprite(80, 104, 40, 100, g => {
    const canes = [[-12, -0.12, 74], [-6, -0.05, 86], [0, 0.02, 92], [6, 0.08, 82], [12, 0.15, 70], [-2, -0.02, 66]];
    canes.forEach(([x, a, h], i) => {
      g.save(); g.translate(x, 0); g.rotate(a);
      rrect(g, -2, -h, 4, h, 1.5); g.fillStyle = lgrad(g, -2, 0, 2, 0, i % 2 ? ['#c8dc80', '#98b848', '#5a7a20'] : ['#b8d070', '#88a83c', '#4f6e1c']); g.fill(); stroke(g, INK, 0.7);
      for (let y = -9; y > -h; y -= 9) { g.beginPath(); g.moveTo(-2.4, y); g.lineTo(2.4, y); stroke(g, '#4f6a1a', 1); }
      for (let y = -h * 0.45; y > -h; y -= 10) for (const sd of [-1, 1]) leaf(g, sd * 1.5, y, sd > 0 ? -0.35 + r() * 0.3 : Math.PI + 0.35 - r() * 0.3, 10 + r() * 4, 2, ['#8ab840', '#78a834', '#a8cc58'][Math.abs(i + (y | 0)) % 3], false);
      g.restore();
    });
  }, { edge: 1.5 });
  else {
    const kola = k === 'kola', cols = kola ? ['#3f8a3c', '#2f7a34', '#5a9e48'] : ['#9ab87a', '#86a868', '#b8d098'];
    s = makeSprite(84, 98, 42, 94, g => {
      g.beginPath(); g.moveTo(-5, 0); g.quadraticCurveTo(-3, -18, -4, -36); g.lineTo(4, -36); g.quadraticCurveTo(3, -18, 6, 0); g.closePath();
      g.fillStyle = lgrad(g, -5, 0, 6, 0, kola ? ['#9a7a5a', '#7a5a3e', '#4f3a26'] : ['#c0b8a8', '#9a9284', '#6a6458']); g.fill(); stroke(g, INK, 0.9);
      broadCrown(g, r, -58, kola ? 18 : 20, kola ? 15 : 12, cols, 12);
    }, { edge: 1.5 });
  }
  ART.sprites[key] = s;
  return s;
};

// ---------------------------------------------------------------- the jungle round the clearing
// The cove keeps the meadow's kinds of cover (so every rule that asks "is this an oak?" still works) but draws them
// as its own: oak → coconut palm, old oak → strangler fig, pine → dark jungle tree, birch → tree fern,
// bush → undergrowth, rock → black lava rock.
const _ts11 = treeSprite;
treeSprite = function (kind, v, season = 1) {
  if (WORLD !== 'cove') return _ts11(kind, v, season);
  const key = 'cove_' + kind + '_' + v;
  if (ART.sprites[key]) return ART.sprites[key];
  const r = mulberry(kind.length * 977 + v * 53 + 11);
  let s;
  if (kind === 'oak') s = makeSprite(90, 104, 42, 100, g => coconutPalm(g, r, 0.95, [-10, 6, 12, -4][v], v !== 2), { edge: 1.5 });
  else if (kind === 'bigoak') s = makeSprite(110, 124, 55, 120, g => {
    for (let k = 0; k < 7; k++) { const x = -14 + k * 4.6 + (r() - 0.5) * 2; g.beginPath(); g.moveTo(x * 1.5, 0); g.quadraticCurveTo(x * 0.9, -14, x * 0.5, -40); stroke(g, INK, 4); stroke(g, k % 2 ? '#9a8a6a' : '#b0a07c', 2.6); }
    for (let k = 0; k < 5; k++) { const x = -34 + k * 17; g.beginPath(); g.moveTo(x, -50 - r() * 8); g.lineTo(x + (r() - 0.5) * 4, 0); stroke(g, rgba('#7a6a4a', 0.85), 1); }      // aerial roots hanging down
    broadCrown(g, r, -72, 32, 18, ['#3f8a3c', '#2f7a34', '#4f9a44'], 16, '#1e4a22');
  }, { edge: 1.5 });
  else if (kind === 'pine') s = makeSprite(80, 104, 40, 100, g => {
    g.beginPath(); g.moveTo(-4, 0); g.quadraticCurveTo(-2, -24, -3, -46); g.lineTo(3, -46); g.quadraticCurveTo(2, -24, 5, 0); g.closePath(); g.fillStyle = lgrad(g, -4, 0, 5, 0, ['#8a8a7a', '#6a6a5a', '#44443a']); g.fill(); stroke(g, INK, 0.9);
    for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-1, -10 - k * 9); g.quadraticCurveTo(-4, -12 - k * 9, -2, -16 - k * 9); stroke(g, '#5a9a3a', 1.6); }       // a climbing vine
    broadCrown(g, r, -66, 22, 18, v === 2 ? ['#2a6a3a', '#1f5a30', '#3a7a44'] : ['#2f7a34', '#246a2c', '#3f8a3c'], 13, '#163a1c');
    if (v === 1) for (let i = 0; i < 6; i++) gFlower(g, (r() - 0.5) * 36, -60 - r() * 26, 3, '#e8402a', '#f2d23a', 1, 5);
  }, { edge: 1.5 });
  else if (kind === 'birch') s = makeSprite(70, 90, 35, 86, g => {
    g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(-2, -20, -2.4, -44); g.lineTo(2.4, -44); g.quadraticCurveTo(2, -20, 3, 0); g.closePath(); g.fillStyle = lgrad(g, -3, 0, 3, 0, ['#6a5a42', '#4a3e2c', '#2e261a']); g.fill(); stroke(g, INK, 0.8);
    for (let y = -4; y > -42; y -= 3.4) ell(g, (y % 2 ? 1 : -1) * 0.9, y, 1.4, 0.9, rgba('#8a7a5a', 0.7));
    for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k - 4.5) * 0.62; gFrond(g, 0, -44, a, 22 + r() * 5, ['#5aa840', '#4a983a', '#6ab84c'][k % 3], 7, 1.1); }
    for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(-3 + k * 3, -46, 1.8, 0.5, 5.4); stroke(g, '#8ac85a', 1); }      // fiddleheads uncurling
  }, { edge: 1.5 });
  else if (kind === 'bush') s = makeSprite(52, 44, 26, 38, g => {
    for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.38; leaf(g, 0, 0, a, 18 + r() * 8, v % 2 ? 6 : 3.4, ['#3f8a3c', '#4f9a44', '#2f7a34'][k % 3]); }
    if (v === 1) for (let i = 0; i < 5; i++) gFlower(g, (r() - 0.5) * 30, -10 - r() * 14, 2.6, '#f48a3a', '#f2d23a', 1, 5);
    if (v === 3) for (let i = 0; i < 4; i++) { const x = (r() - 0.5) * 24; g.save(); g.translate(x, -6 - r() * 6); g.rotate(-0.6); rrect(g, -1.6, -10, 3.2, 12, 1.4); g.fillStyle = '#e8402a'; g.fill(); stroke(g, INK, 0.5); g.restore(); }    // a heliconia flower spike
  }, { edge: 1.3 });
  else if (kind === 'rock') {
    const rc = ['#4a4a50', '#3e3e44', '#56524e', '#46484a'][v];
    s = makeSprite(52, 40, 26, 32, g => {
      g.beginPath(); g.moveTo(-20, 0); g.lineTo(-22, -9); g.lineTo(-13, -22); g.lineTo(2, -26); g.lineTo(17, -19); g.lineTo(21, -5); g.lineTo(14, 2); g.closePath();
      g.fillStyle = lgrad(g, -20, -26, 20, 2, [shade(rc, 0.35), rc, shade(rc, -0.35)]); g.fill(); stroke(g, INK, 1);
      for (let i = 0; i < 12; i++) ell(g, -14 + r() * 28, -20 + r() * 18, 1 + r(), 0.8 + r() * 0.6, rgba('#1a1a1e', 0.6));    // full of little holes
      g.beginPath(); g.moveTo(-13, -22); g.lineTo(2, -26); g.lineTo(-4, -12); g.closePath(); g.fillStyle = rgba('#ffffff', 0.14); g.fill();
      for (let i = 0; i < 5; i++) blob(g, -10 + r() * 20, -22 + r() * 5, 2.4 + r() * 2, '#5a9a3a', 0.3, -0.3);
    }, { edge: 1.3 });
  } else return _ts11(kind, v, season);
  ART.sprites[key] = s;
  return s;
};
// a coconut lying on the sand, where the meadow has an acorn
const _ac11 = acornSprite;
acornSprite = function () {
  if (WORLD !== 'cove') return _ac11();
  if (!ART.sprites.coco1) ART.sprites.coco1 = makeSprite(11, 11, 5.5, 10, g => {
    blob(g, 0, -4, 4, '#7a4a26', 0.35, -0.35); g.beginPath(); g.arc(0, -4, 4, 0, 6.29); stroke(g, INK, 0.6);
    ell(g, -1.2, -5.4, 0.5, 0.5, '#3a2010'); ell(g, 0.6, -5.8, 0.5, 0.5, '#3a2010');
  }, { edge: 0.6, S: Math.max(2, ART.S) });
  return ART.sprites.coco1;
};
;(window.__stage = window.__stage || []).push('art11.js loaded');
