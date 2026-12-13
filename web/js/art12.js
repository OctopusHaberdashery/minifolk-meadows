// Minifolk Meadows — art, part 12: everything that grows on Rhubarb Ridge. An icon for each of its 35 crops
// (a Minifolk made from one wears it as a head) and the way each plant grows from a seed to ripe.
'use strict';

// ---------------------------------------------------------------- pieces
const TAU12 = Math.PI * 2;
// a leaf with a saw-toothed edge (nettle, mint, raspberry)
function gTooth(g, x, y, ang, len, wid, col) {
  g.save(); g.translate(x, y); g.rotate(ang);
  const n = 5; g.beginPath(); g.moveTo(0, 0);
  for (let k = 1; k <= n; k++) { const t = k / n, w = Math.sin(t * Math.PI) * wid; g.lineTo(len * (t - 0.09), -w - wid * 0.2); g.lineTo(len * t, -w * 0.72); }
  for (let k = n - 1; k >= 1; k--) { const t = k / n, w = Math.sin(t * Math.PI) * wid; g.lineTo(len * t, w * 0.72); g.lineTo(len * (t - 0.09), w + wid * 0.2); }
  g.closePath(); g.fillStyle = col; g.fill(); stroke(g, shade(col, -0.45), 0.45);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(len * 0.88, 0); stroke(g, rgba(shade(col, 0.45), 0.7), 0.35);
  g.restore();
}
// a round bush that fills out a clump at a time and then sets fruit. Returns its size.
const BUSH_SPOTS12 = [[-6.4, -5], [5.6, -8], [0, -6.4], [-2.6, -13.6], [4.4, -14]];
function gBush12(g, v, ripe, leafCol, o, wood) {
  const s = gFol(v), P = [[0, -8], [-6.4, -6], [6.4, -6.4], [-3.4, -12.6], [4, -12.4], [0.4, -16.4]], n = Math.min(P.length, 1 + Math.floor(s * 5.99));
  for (const x of [-2.4, 0, 2.4]) { g.beginPath(); g.moveTo(x * 0.5, 0); g.lineTo(x * 1.6 * s, -6 * s - 1); stroke(g, INK, 1.5); stroke(g, wood || '#7a5a3e', 0.8); }
  for (let i = 0; i < n; i++) blob(g, P[i][0] * s, P[i][1] * s, 5.6 * s * (i < n - 1 || s >= 0.98 ? 1 : 0.7) + 0.6, i % 2 ? leafCol : shade(leafCol, 0.08), 0.3, -0.3);
  if (s >= 0.75 && o) BUSH_SPOTS12.forEach(([x, y], k) => gSet(g, x * s, y * s, gK(v, k, 5), ripe, o));
  return s;
}
// a pear, hanging from where it is set
function gPear12(g2, x, y, r, col) {
  g2.beginPath(); g2.moveTo(x, y - 1.4 * r); g2.bezierCurveTo(x + 0.9 * r, y - 1.4 * r, x + 2.4 * r, y + 1.8 * r, x, y + 3.2 * r); g2.bezierCurveTo(x - 2.4 * r, y + 1.8 * r, x - 0.9 * r, y - 1.4 * r, x, y - 1.4 * r);
  g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.45);
}
const ball12 = (g, x, y, r, col, sh) => { blob(g, x, y, r, col, 0.5, -0.35); g.beginPath(); g.arc(x, y, r, 0, TAU12); stroke(g, INK, 0.7); if (sh !== false) ell(g, x - r * 0.35, y - r * 0.4, r * 0.3, r * 0.2, 'rgba(255,255,255,0.6)'); };

// ---------------------------------------------------------------- icons (32x32, centre 16,16)
Object.assign(ICON_DRAW, {
  radish(g) {
    g.translate(16, 18);
    leaf(g, 0, -7, -2.2, 10, 3.6, '#4f9a3a'); leaf(g, 0, -7, -0.95, 10, 3.6, '#5aa846'); leaf(g, 0, -7, -1.57, 9.6, 3.2, '#66b450');
    g.beginPath(); g.moveTo(0, -9); g.bezierCurveTo(10, -9, 11, 4, 2, 8); g.quadraticCurveTo(1, 10, 0.4, 13); g.quadraticCurveTo(-0.6, 10, -2, 8); g.bezierCurveTo(-11, 4, -10, -9, 0, -9);
    g.fillStyle = lgrad(g, 0, -9, 0, 13, ['#f2566e', '#e0405a', '#d83858', '#f8d0d8', '#ffffff']); g.fill();
    g.fillStyle = lgrad(g, -9, 0, 9, 0, [rgba('#ffffff', 0.22), rgba('#ffffff', 0), rgba('#4a0a1a', 0.3)]); g.fill(); stroke(g, INK, 0.9);
    ell(g, -4, -3.5, 2.2, 1.4, 'rgba(255,255,255,0.55)');
  },
  rye(g) {
    g.translate(16, 29);
    g.beginPath(); g.moveTo(-2, 0); g.quadraticCurveTo(-4, -8, 0, -14); stroke(g, '#a8a870', 1.4);
    leaf(g, -2.6, -4, -2.4, 10, 1.8, '#8a9a5a', false); leaf(g, -2.6, -6, -0.6, 10, 1.8, '#98a866', false);
    g.save(); g.translate(0.6, -13); g.rotate(0.3);
    for (let j = 0; j < 6; j++) for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 1.4, -j * 1.8); g.lineTo(sd * 4.4, -j * 1.8 - 5.4); stroke(g, rgba('#b8a468', 0.95), 0.45); }
    for (let j = 0; j < 6; j++) for (const sd of [-1, 1]) ell(g, sd * 1.3, -j * 1.8, 1.5, 1.25, j % 2 ? '#d2bc82' : '#c0a86c', rgba('#6a5a30', 0.8), 0.4);
    ell(g, 0, -10.8, 1.2, 1.4, '#c9b27a', rgba('#6a5a30', 0.8), 0.4);
    g.restore();
  },
  sunchoke(g) {
    g.translate(16, 18);
    const K = [[-6, 2, 5, 4], [0, -1, 5.6, 5], [6, 3, 4.6, 4], [4.6, -6, 3.4, 3], [-10.4, -1, 2.6, 2.4], [10, -1.6, 2.6, 2.4], [0, 7, 3.4, 2.8]];
    K.forEach(([x, y, rx, ry]) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU12); g.fillStyle = INK; g.fill(); });
    K.forEach(([x, y, rx, ry]) => { g.beginPath(); g.ellipse(x, y, rx - 0.9, ry - 0.9, 0, 0, TAU12); g.fillStyle = rgrad(g, x, y, rx, ['#ecd0a8', '#c8a070', '#96704a'], x - 1.2, y - 1.4); g.fill(); });
    g.strokeStyle = rgba('#7a4a3a', 0.6); g.lineWidth = 0.6; [[0, -1, 4], [-6, 2, 3.4], [6, 3, 3]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y + 4, r + 2, -2.1, -1.05); g.stroke(); });
    [[5.4, -8.6], [-12, -2], [11.6, -3]].forEach(([x, y]) => ell(g, x, y, 1.1, 0.9, '#b05a8a'));
    gFlower(g, -7, -9.6, 6, '#f6d028', '#a86a1a', 1, 9); g.beginPath(); g.arc(-7, -9.6, 5.6, 0, TAU12); stroke(g, rgba(INK, 0.35), 0.4);
  },
  leek(g) {
    g.translate(16, 16);
    [[-4.6, -0.22], [4.6, 0.22], [0, 0]].forEach(([x, a]) => {
      g.save(); g.translate(x, 3); g.rotate(a);
      for (const q of [-0.5, 0.5, 0]) leaf(g, 0, -4, -Math.PI / 2 + q, 13 - Math.abs(q) * 3, 2.4, q ? '#4f8f5a' : '#5ea268', false);
      rrect(g, -2.3, -6, 4.6, 16, 2); g.fillStyle = lgrad(g, 0, -6, 0, 10, ['#9ac880', '#e8f0d0', '#ffffff']); g.fill(); stroke(g, INK, 0.85);
      for (const q of [-1.2, 0, 1.2]) { g.beginPath(); g.moveTo(q, 10); g.lineTo(q * 1.5, 12.4); stroke(g, '#b8a880', 0.5); }
      g.restore();
    });
  },
  kohlrabi(g) {
    g.translate(16, 19);
    [[-7, -5, -2.3], [7, -5, -0.85], [-2, -8, -1.75], [3, -8, -1.3]].forEach(([x, y, a], k) => { g.beginPath(); g.moveTo(x * 0.6, y * 0.4); g.lineTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5); stroke(g, INK, 2); stroke(g, '#a8cc8a', 1.1); leaf(g, x + Math.cos(a) * 4, y + Math.sin(a) * 4, a, 7.6, 3.4, k % 2 ? '#4f9a5a' : '#5aa866'); });
    g.beginPath(); g.ellipse(0, 2, 10, 8.6, 0, 0, TAU12); g.fillStyle = rgrad(g, 0, 2, 12, ['#e4f2c8', '#b8d89a', '#7aa868'], -4, -2); g.fill(); stroke(g, INK, 0.9);
    [[-7, 1], [6.5, 3], [-2, 7]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 1.6, 0.4, 2.8); stroke(g, rgba('#5a8a4a', 0.7), 0.6); });
    g.beginPath(); g.moveTo(0, 10.6); g.lineTo(0, 12.4); stroke(g, '#b8a880', 0.9);
  },
  chard(g) {
    g.translate(16, 29);
    [[-0.42, '#f2c23a'], [0.42, '#e83a5a'], [0, '#f04a7a']].forEach(([a, c]) => {
      g.save(); g.rotate(a);
      g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(-8, -11, -8, -25.4, 0, -26); g.bezierCurveTo(8, -25.4, 8, -11, 0, -11);
      g.fillStyle = rgrad(g, 0, -18, 9, ['#56a450', '#3f8a44', '#2a6a34'], -2, -21); g.fill(); stroke(g, INK, 0.8);
      g.strokeStyle = rgba(c, 0.9); g.lineWidth = 0.6; for (const q of [-1, 1]) for (const y of [-15, -19]) { g.beginPath(); g.moveTo(0, y); g.lineTo(q * 4.4, y - 3); g.stroke(); }
      rrect(g, -1.5, -22, 3, 22, 1.4); g.fillStyle = lgrad(g, -1.5, 0, 1.5, 0, [shade(c, 0.25), c, shade(c, -0.25)]); g.fill(); stroke(g, INK, 0.7);
      g.restore();
    });
  },
  chicory(g) {
    g.translate(16, 16);
    g.save(); g.translate(5, 3); g.rotate(0.5);
    g.beginPath(); g.moveTo(-3.6, -8); g.quadraticCurveTo(-3.4, 4, 0, 13); g.quadraticCurveTo(3.4, 4, 3.6, -8); g.closePath(); g.fillStyle = lgrad(g, -4, 0, 4, 0, ['#f2e2c0', '#d8c098', '#a88a5a']); g.fill(); stroke(g, INK, 0.9);
    for (let y = -5; y < 9; y += 3.2) { g.beginPath(); g.moveTo(-2.6, y); g.lineTo(1, y + 0.6); stroke(g, rgba('#7a5a30', 0.5), 0.5); }
    leaf(g, 0, -8, -1.2, 6, 2.2, '#68aa56');
    g.restore();
    g.save(); g.translate(-5, -4.6);
    for (let k = 0; k < 12; k++) { g.save(); g.rotate(k / 12 * TAU12); g.beginPath(); g.moveTo(-1, -2); g.lineTo(-1.6, -8.6); g.lineTo(-0.5, -7.8); g.lineTo(0, -8.8); g.lineTo(0.5, -7.8); g.lineTo(1.6, -8.6); g.lineTo(1, -2); g.closePath(); g.fillStyle = k % 2 ? '#7a9ae8' : '#92aef2'; g.fill(); stroke(g, rgba(INK, 0.75), 0.5); g.restore(); }
    ell(g, 0, 0, 2.6, 2.6, '#5a6ad0', INK, 0.5); for (let k = 0; k < 5; k++) ell(g, Math.cos(k * 1.26) * 1.2, Math.sin(k * 1.26) * 1.2, 0.45, 0.45, '#e8f0ff');
    g.restore();
  },
  raspberry(g) {
    g.translate(16, 17);
    const P = []; for (let j = 0; j < 5; j++) { const n = [3, 4, 4, 3, 2][j], y = -5 + j * 3.7, w = [4.6, 6.6, 6.2, 4.4, 2][j]; for (let i = 0; i < n; i++) P.push([(n > 1 ? (i / (n - 1) - 0.5) * 2 : 0) * w + (j % 2 ? 0.5 : -0.5), y]); }
    g.beginPath(); g.moveTo(0, -9); g.bezierCurveTo(13, -9, 9, 9, 0, 13.4); g.bezierCurveTo(-9, 9, -13, -9, 0, -9); g.fillStyle = '#a01838'; g.fill(); stroke(g, INK, 1);
    P.forEach(([x, y], k) => { blob(g, x, y, 2.5, k % 3 ? '#d8305a' : '#e84a70', 0.5, -0.35); g.beginPath(); g.arc(x, y, 2.5, 0, TAU12); stroke(g, rgba('#5a0a20', 0.8), 0.45); ell(g, x - 0.8, y - 0.9, 0.7, 0.5, 'rgba(255,255,255,0.55)'); });
    for (let k = 0; k < 5; k++) leaf(g, 0, -9, -Math.PI / 2 + (k - 2) * 0.62, 5.4, 1.8, k % 2 ? '#4a9a48' : '#5aaa56', false);
    g.fillStyle = '#5a8a3a'; g.fillRect(-0.8, -13.5, 1.6, 4.5);
  },
  onion(g) {
    g.translate(16, 18);
    g.beginPath(); g.moveTo(0, -9); g.bezierCurveTo(3, -8, 11, -4, 11, 3); g.bezierCurveTo(11, 9, 5, 11, 0, 11); g.bezierCurveTo(-5, 11, -11, 9, -11, 3); g.bezierCurveTo(-11, -4, -3, -8, 0, -9);
    g.fillStyle = rgrad(g, 0, 2, 13, ['#f6d08a', '#d8a05a', '#a06a2a'], -4, -3); g.fill(); stroke(g, INK, 0.9);
    g.strokeStyle = rgba('#7a4a14', 0.5); g.lineWidth = 0.6; for (const q of [-7, -3.5, 0, 3.5, 7]) { g.beginPath(); g.moveTo(0, -8.4); g.quadraticCurveTo(q * 1.5, 2, q * 0.4, 10.6); g.stroke(); }
    g.beginPath(); g.moveTo(-1.6, -8.6); g.quadraticCurveTo(-1, -12, -2.4, -14.5); g.lineTo(0, -13); g.lineTo(2.2, -15); g.quadraticCurveTo(1, -12, 1.6, -8.6); g.closePath(); g.fillStyle = '#e8c890'; g.fill(); stroke(g, INK, 0.7);
    for (const q of [-2.2, -0.8, 0.8, 2.2]) { g.beginPath(); g.moveTo(q * 0.6, 10.8); g.lineTo(q, 13); stroke(g, '#b8a880', 0.5); }
    ell(g, -4.5, -1.5, 2.4, 1.6, 'rgba(255,255,255,0.45)');
  },
  rhubarb(g) {
    g.translate(16, 16);
    g.save(); g.translate(1, -6); g.beginPath(); g.moveTo(0, 3); g.bezierCurveTo(-13, 4, -12, -8, -3, -8.5); g.bezierCurveTo(0, -10, 3, -10, 5, -8.5); g.bezierCurveTo(13, -7, 13, 4, 0, 3); g.fillStyle = rgrad(g, 0, -3, 12, ['#6ab04a', '#4f9a3e', '#35702c'], -3, -6); g.fill(); stroke(g, INK, 0.85);
    for (const [x, y] of [[-8, -3], [-3, -7], [4, -7], [9, -3]]) { g.beginPath(); g.moveTo(0, 2); g.lineTo(x, y); stroke(g, rgba('#f0a0b0', 0.8), 0.6); } g.restore();
    [[-5, -0.3], [5, 0.28], [0, 0]].forEach(([x, a]) => { g.save(); g.translate(x, -3); g.rotate(a); rrect(g, -2.3, -2, 4.6, 18, 1.6); g.fillStyle = lgrad(g, 0, -2, 0, 16, ['#f08a9a', '#d8486a', '#b02a4a', '#f2c8c0']); g.fill(); stroke(g, INK, 0.85); g.beginPath(); g.moveTo(-0.6, 0); g.lineTo(-0.6, 14); stroke(g, rgba('#ffffff', 0.35), 0.6); g.restore(); });
  },
  mustard(g) {
    g.translate(16, 29);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-2, -10, 0, -19); stroke(g, '#6a9a3a', 1.4);
    gTooth(g, -0.6, -3, -2.5, 10, 3.2, '#5a9a3a'); gTooth(g, -0.4, -5, -0.6, 10, 3.2, '#66a844');
    const F = [[-5.4, -18], [5.4, -17], [0, -23], [-4, -12], [5.6, -10.4]];
    F.forEach(([x, y]) => { g.beginPath(); g.moveTo(-0.6, Math.min(-8, y + 6)); g.lineTo(x, y); stroke(g, '#6a9a3a', 0.7); });
    F.forEach(([x, y], k) => { for (let q = 0; q < 4; q++) { const a = q * 1.571 + 0.78; ell(g, x + Math.cos(a) * 2.1, y + Math.sin(a) * 2.1, 2, 2, k % 2 ? '#f6d828' : '#f2c818', rgba(INK, 0.8), 0.5); } ell(g, x, y, 1.1, 1.1, '#c88a10'); });
  },
  runnerbean(g) {
    g.translate(16, 17);
    [[-4, 1, -0.6], [3, 0, 0.3]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(-2.4, -11); g.quadraticCurveTo(-4.4, 0, -1, 12.4); g.quadraticCurveTo(0, 13.8, 1, 12.4); g.quadraticCurveTo(3.4, 0, 2.4, -11); g.quadraticCurveTo(0, -12.6, -2.4, -11); g.closePath(); g.fillStyle = lgrad(g, -3.6, 0, 3, 0, ['#8acc6a', '#5aa84a', '#3a7a30']); g.fill(); stroke(g, INK, 0.9); for (let q = -7.4; q < 10; q += 4.2) ell(g, -0.3, q, 1.8, 1.7, rgba('#2a5a20', 0.28)); g.fillStyle = '#4a7a2a'; g.fillRect(-0.7, -14, 1.4, 3); g.restore(); });
    g.save(); g.translate(10, -9); ell(g, -1.6, 0.6, 3, 3.4, '#e8402a', INK, 0.7); ell(g, 1.8, 0.4, 3, 3.4, '#f05a3a', INK, 0.7); ell(g, 0, 2.6, 1.9, 2.4, '#c82a1e', INK, 0.6); g.restore();
  },
  oats(g) {
    g.translate(16, 30);
    g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(-3, -14, 1, -25); stroke(g, '#a8a860', 1.3);
    leaf(g, -1.8, -4, -2.5, 9, 1.8, '#9aa860', false); leaf(g, -2, -7, -0.7, 9, 1.8, '#a8b66a', false);
    [[1, -25, 5, 5], [0.2, -22, -6, 4], [-0.6, -19, 7, 5], [-1.4, -16, -6.4, 4.4], [-1.8, -13, 6.4, 5], [1, -25, -2, 5.6]].forEach(([x, y, dx, dy]) => {
      const ex = x + dx, ey = y + dy * 0.4;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + dx * 0.7, y - 1, ex, ey); stroke(g, '#b8b070', 0.6);
      g.beginPath(); g.moveTo(ex - 1.5, ey); g.quadraticCurveTo(ex - 1.9, ey + 3.4, ex, ey + 6); g.quadraticCurveTo(ex + 1.9, ey + 3.4, ex + 1.5, ey); g.closePath(); g.fillStyle = dx > 0 ? '#e8d898' : '#dccc88'; g.fill(); stroke(g, rgba(INK, 0.85), 0.55);
      g.beginPath(); g.moveTo(ex, ey + 0.6); g.lineTo(ex, ey + 5); stroke(g, rgba('#8a7a3a', 0.6), 0.35);
    });
  },
  heather(g) {
    g.translate(16, 30);
    [[-0.5, 20], [0.45, 20], [-0.03, 25]].forEach(([a, L], q) => {
      g.save(); g.rotate(a);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L); stroke(g, '#6a5a3a', 1.1);
      for (let k = 0; k < 5; k++) { leaf(g, 0, -2 - k * 1.6, -2.6, 3, 0.8, '#5a7a52', false); leaf(g, 0, -2 - k * 1.6, -0.5, 3, 0.8, '#5a7a52', false); }
      let j = 0; for (let y = -9; y > -L - 1; y -= 2.1, j++) for (const sd of [-1, 1]) ell(g, sd * (1.5 + (j % 2 ? 0.3 : 0)), y + (sd > 0 ? 0.8 : 0), 1.5, 1.7, (j + q) % 3 ? '#c870c0' : '#a850a8', rgba('#5a1e5a', 0.8), 0.4);
      ell(g, 0, -L - 0.8, 1.1, 1.3, '#d88ad0', rgba('#5a1e5a', 0.8), 0.4);
      g.restore();
    });
  },
  primrose(g) {
    g.translate(16, 15);
    leaf(g, -1, 11, 2.6, 9, 3, '#4f9a44'); leaf(g, 1, 11, 0.5, 9, 3, '#5aa84e');
    g.beginPath(); g.moveTo(0, 14); g.lineTo(0, 2); stroke(g, '#5a9a44', 1.4);
    for (let k = 0; k < 4; k++) { g.save(); g.translate(0, -2); g.rotate(k * Math.PI / 2 + 0.78); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-8, -3, -7, -12, -1, -11.6); g.lineTo(0, -10); g.lineTo(1, -11.6); g.bezierCurveTo(7, -12, 8, -3, 0, 0); g.fillStyle = lgrad(g, 0, -12, 0, 0, ['#fff08a', '#f6e04a', '#e0b820']); g.fill(); stroke(g, INK, 0.8); g.restore(); }
    ell(g, 0, -2, 2.6, 2.6, '#d8a020', INK, 0.5);
    for (let k = 0; k < 4; k++) { const a = k * 1.571; g.beginPath(); g.moveTo(0, -2); g.lineTo(Math.cos(a) * 4, -2 + Math.sin(a) * 4); stroke(g, '#b8e060', 0.8); }
  },
  sorrel(g) {
    g.translate(16, 29);
    [[-0.5, 19], [0.5, 19], [0, 25]].forEach(([a, L], k) => {
      g.save(); g.rotate(a);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L * 0.45); stroke(g, INK, 2.2); stroke(g, '#c86a7a', 1.2);
      g.beginPath(); g.moveTo(0, -L); g.bezierCurveTo(5.6, -L * 0.8, 5.2, -L * 0.55, 4.8, -L * 0.34); g.lineTo(1.2, -L * 0.45); g.lineTo(-1.2, -L * 0.45); g.lineTo(-4.8, -L * 0.34); g.bezierCurveTo(-5.2, -L * 0.55, -5.6, -L * 0.8, 0, -L);
      g.fillStyle = lgrad(g, -5, 0, 5, 0, k % 2 ? ['#8ac862', '#5aa040'] : ['#7abc56', '#4f9438']); g.fill(); stroke(g, INK, 0.8);
      g.beginPath(); g.moveTo(0, -L * 0.46); g.lineTo(0, -L * 0.92); stroke(g, rgba('#e0f0b0', 0.8), 0.5);
      g.restore();
    });
    g.fillStyle = '#c8823a'; g.fillRect(-4.4, -6, 8.8, 2); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(-4.4, -6, 8.8, 2);
  },
  pear(g) {
    g.translate(16, 18);
    g.beginPath(); g.moveTo(0, -10); g.bezierCurveTo(4, -10, 4, -4, 7.6, 1); g.bezierCurveTo(11.6, 7, 6, 12, 0, 12); g.bezierCurveTo(-6, 12, -11.6, 7, -7.6, 1); g.bezierCurveTo(-4, -4, -4, -10, 0, -10);
    g.fillStyle = rgrad(g, 0, 3, 14, ['#f2f09a', '#c8d060', '#8aa03a'], -4, -2); g.fill(); stroke(g, INK, 0.9);
    ell(g, 5, 5, 4.6, 5, rgba('#e0603a', 0.3)); ell(g, -3.6, -1, 1.8, 2.8, 'rgba(255,255,255,0.45)');
    for (let k = 0; k < 8; k++) ell(g, (hash2(k, 1, 12) - 0.5) * 12, 2 + hash2(k, 2, 12) * 8, 0.4, 0.4, rgba('#6a7a2a', 0.5));
    g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(0.6, -13, 2.4, -14.4); stroke(g, '#6a4a2a', 1.5); leaf(g, 1, -12, -0.2, 9, 3.2, '#4b9a3c');
  },
  nettle(g) {
    g.translate(16, 30);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -24); stroke(g, INK, 2); stroke(g, '#5a8a3a', 1.1);
    [[-5, 11], [-11, 10], [-16.6, 8.4], [-21.4, 6]].forEach(([y, L], k) => { gTooth(g, 0, y, -0.5, L, L * 0.3, k % 2 ? '#4f8a3a' : '#5a9844'); gTooth(g, 0, y, Math.PI + 0.5, L, L * 0.3, k % 2 ? '#5a9844' : '#4f8a3a'); });
    gTooth(g, 0, -24, -Math.PI / 2, 5, 1.8, '#68a850');
    for (const [y, sd] of [[-11, 1], [-16.6, -1], [-16.6, 1], [-11, -1]]) for (let k = 0; k < 4; k++) ell(g, sd * (1.6 + k * 0.5), y + 1 + k * 1.2, 0.7, 0.7, '#d8e4a0', rgba(INK, 0.5), 0.3);
  },
  blackcurrant(g) {
    g.translate(16, 16);
    for (const a of [-2.7, -1.75, -0.8]) gTooth(g, -3, -5, a, 9, 3.6, a === -1.75 ? '#5aa850' : '#4f9a46');
    g.beginPath(); g.moveTo(-3, -5); g.quadraticCurveTo(3, -4, 3, 12); stroke(g, '#6a8a3a', 0.9);
    [[4.6, -3, 3.2], [-1, 0, 3.6], [6.6, 2.6, 3.4], [1, 5.8, 3.8], [6, 9, 3], [2.4, 12, 2.6]].forEach(([x, y, r]) => { ball12(g, x, y, r, '#3a2a4a'); ell(g, x + r * 0.2, y + r * 0.72, 0.6, 0.4, '#8a6a4a'); });
  },
  chamomile(g) {
    g.translate(16, 16);
    const fl = (x, y, r) => { for (let k = 0; k < 13; k++) { g.save(); g.translate(x, y); g.rotate(k / 13 * TAU12); g.beginPath(); g.ellipse(0, -r * 0.66, r * 0.17, r * 0.4, 0, 0, TAU12); g.fillStyle = k % 2 ? '#ffffff' : '#f4f0e0'; g.fill(); stroke(g, rgba(INK, 0.75), 0.5); g.restore(); } blob(g, x, y, r * 0.36, '#f2c020', 0.5, -0.3); g.beginPath(); g.arc(x, y, r * 0.36, 0, TAU12); stroke(g, INK, 0.6); };
    g.beginPath(); g.moveTo(-5, -2); g.quadraticCurveTo(-3, 8, 0, 14); g.moveTo(6, 3); g.quadraticCurveTo(3, 9, 0, 14); stroke(g, '#6aa85a', 1.1);
    for (const [x, y, a] of [[-2.6, 7, -2.6], [1.6, 9, -0.6], [-1.6, 10.6, -2.9]]) gFrond(g, x, y, a, 5.4, '#6aa85a', 2, 0.5);
    fl(-5, -4.6, 10); fl(7.4, 3.4, 7.6);
  },
  buckwheat(g) {
    g.translate(16, 17);
    gHeart(g, -6.6, -6.6, 4.6, '#5a9a4a', 0.3);
    for (const [x, y] of [[2, -11], [5.6, -9.2], [8, -12]]) { gFlower(g, x, y, 3.2, '#fbeef0', '#e890a0', 1, 5); }
    const seed = (x, y, a, s) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, -6.4 * s); g.quadraticCurveTo(5.6 * s, 1 * s, 4.4 * s, 4.6 * s); g.quadraticCurveTo(0, 6.4 * s, -4.4 * s, 4.6 * s); g.quadraticCurveTo(-5.6 * s, 1 * s, 0, -6.4 * s); g.fillStyle = lgrad(g, -5 * s, 0, 5 * s, 0, ['#b07a4a', '#8a5a3a', '#5a3420']); g.fill(); stroke(g, INK, 0.85); g.beginPath(); g.moveTo(0, -5.6 * s); g.lineTo(0, 5 * s); stroke(g, rgba('#e0b080', 0.6), 0.6); g.restore(); };
    seed(-5, 6.4, -0.3, 1); seed(6, 6, 0.4, 1); seed(0.6, 1.8, 0.05, 1.1);
  },
  hemp(g) {
    g.translate(16, 16);
    for (let k = 0; k < 7; k++) { const y = 6 + k * 1.3; g.beginPath(); g.moveTo(-11, y); g.bezierCurveTo(-4, y - 2, 4, y + 2, 11, y - 0.6); stroke(g, k % 2 ? '#d8c898' : '#b8a470', 1.6); }
    g.beginPath(); g.moveTo(-11.4, 5); g.bezierCurveTo(-4, 3, 4, 7, 11.4, 4.4); g.lineTo(11.4, 14); g.bezierCurveTo(4, 16.4, -4, 12, -11.4, 14.6); g.closePath(); stroke(g, INK, 0.9);
    rrect(g, -1.8, 3.6, 3.6, 12, 1.2); g.fillStyle = '#7a9a4a'; g.fill(); stroke(g, INK, 0.7);
    for (let k = 0; k < 7; k++) { const d = k - 3; gTooth(g, 0, 3, -Math.PI / 2 + d * 0.42, 15.4 - Math.abs(d) * 2.6, 2, k % 2 ? '#5a9a3a' : '#6aaa46'); }
  },
  cherry(g) {
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-6, 5); g.quadraticCurveTo(-4, -8, 2, -12); g.quadraticCurveTo(5, -4, 6, 4); stroke(g, INK, 2); stroke(g, '#6a8a3a', 1);
    leaf(g, 2, -12, 0.25, 10, 3.6, '#4f9a3a');
    [[-6, 7, 6.2], [6.4, 6, 5.8]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, TAU12); g.fillStyle = rgrad(g, x, y, r, ['#ff6a6a', '#c81a3a', '#7a0a20'], x - r * 0.4, y - r * 0.45); g.fill(); stroke(g, INK, 0.9); ell(g, x - r * 0.4, y - r * 0.45, r * 0.26, r * 0.18, 'rgba(255,255,255,0.7)'); });
  },
  lingonberry(g) {
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-9, -11); g.quadraticCurveTo(0, -8, 3, 2); stroke(g, '#6a4a2a', 1.2);
    [[-8, -10, -2.4], [-4, -10.5, -1], [-1, -7, -2.6], [2, -6, -0.6]].forEach(([x, y, a], k) => { g.save(); g.translate(x, y); g.rotate(a); ell(g, 3, 0, 3.6, 2.2, k % 2 ? '#3f7a44' : '#4a8a4e', INK, 0.6); g.beginPath(); g.moveTo(0.4, 0); g.lineTo(5.6, 0); stroke(g, rgba('#c8e8b0', 0.7), 0.4); g.restore(); });
    [[-3, 1, 3.6], [3.6, 2, 3.8], [0, 6.6, 4], [6.6, 7.6, 3.4], [-5.4, 7, 3.2], [2.6, 11.6, 3.2]].forEach(([x, y, r], k) => { ball12(g, x, y, r, k % 2 ? '#d82a3a' : '#e8404a'); ell(g, x + r * 0.15, y + r * 0.7, 0.5, 0.35, '#5a1a1a'); });
  },
  rutabaga(g) {
    g.translate(16, 18);
    for (const a of [-2.2, -1.57, -0.95]) { g.beginPath(); g.moveTo(0, -8); g.lineTo(Math.cos(a) * 5, -8 + Math.sin(a) * 5); stroke(g, INK, 2.4); stroke(g, '#b8d090', 1.4); leaf(g, Math.cos(a) * 4, -8 + Math.sin(a) * 4, a, 6.6, 3, '#5a9a66'); }
    g.beginPath(); g.moveTo(0, -9); g.bezierCurveTo(12, -9, 13, 6, 3, 10); g.quadraticCurveTo(1, 11, 0, 13.4); g.quadraticCurveTo(-1, 11, -3, 10); g.bezierCurveTo(-13, 6, -12, -9, 0, -9);
    g.fillStyle = lgrad(g, 0, -9, 0, 12, ['#8a4a8a', '#a05a9a', '#e8c878', '#f0d890']); g.fill();
    g.fillStyle = lgrad(g, -12, 0, 12, 0, [rgba('#ffffff', 0.25), rgba('#ffffff', 0), rgba('#2a1408', 0.3)]); g.fill(); stroke(g, INK, 0.9);
    g.strokeStyle = rgba('#5a3a5a', 0.45); g.lineWidth = 0.5; for (const y of [-5, -2]) { g.beginPath(); g.moveTo(-9, y); g.quadraticCurveTo(0, y + 2, 9, y); g.stroke(); }
  },
  quinoa(g) {
    g.translate(16, 30);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -12); stroke(g, '#c85a6a', 1.5);
    gTooth(g, 0, -3, -2.6, 9, 3, '#6aaa4a'); gTooth(g, 0, -5, -0.5, 9, 3, '#78b856');
    g.beginPath(); g.moveTo(0, -28.4); g.bezierCurveTo(6.4, -24, 9, -14, 0, -9.4); g.bezierCurveTo(-9, -14, -6.4, -24, 0, -28.4); g.fillStyle = '#b84a66'; g.fill(); stroke(g, INK, 0.9);
    const r = mulberry(31);
    for (let j = 0; j < 7; j++) { const y = -12 - j * 2.3, w = 5.2 * Math.sin((j + 1.2) / 8.6 * Math.PI); for (let i = 0; i < 4; i++) ell(g, (r() - 0.5) * 2 * w, y + (r() - 0.5), 1.5, 1.4, ['#e8708a', '#f09a5a', '#f6cc4a', '#d8507a'][(i + j) % 4], rgba('#5a1428', 0.75), 0.4); }
  },
  hazelnut(g) {
    g.translate(16, 17);
    const nut = (x, y, a) => { g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(0, -8.4); g.bezierCurveTo(7, -7, 7.4, 4, 0, 7); g.bezierCurveTo(-7.4, 4, -7, -7, 0, -8.4); g.fillStyle = rgrad(g, 0, 0, 9, ['#dca868', '#a8743a', '#6a421c'], -2.5, -3); g.fill(); stroke(g, INK, 0.9);
      g.beginPath(); g.moveTo(-7, 0); for (let k = 1; k <= 6; k++) g.lineTo(-7 + k * 2.33, k % 2 ? -2 : 0.6); g.lineTo(6.4, 6); g.quadraticCurveTo(0, 10.6, -6.4, 6); g.closePath(); g.fillStyle = lgrad(g, 0, 0, 0, 9, ['#a8c870', '#7a9a48']); g.fill(); stroke(g, INK, 0.8);
      ell(g, -2, -4.6, 1.6, 1, 'rgba(255,255,255,0.45)'); g.restore(); };
    leaf(g, 0, -4, -1.2, 11, 4.4, '#5a9a40');
    nut(-5, 2, -0.3); nut(6, 4, 0.35);
  },
  mint(g) {
    g.translate(16, 30);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -22); stroke(g, INK, 2); stroke(g, '#4a9a6a', 1.1);
    [[-4, 10.4], [-10, 9], [-15.6, 7.4], [-20, 5.2]].forEach(([y, L]) => { for (const sd of [-1, 1]) { g.save(); g.translate(0, y); g.rotate(sd > 0 ? -0.45 : Math.PI + 0.45); g.beginPath(); g.ellipse(L * 0.5, 0, L * 0.5, L * 0.32, 0, 0, TAU12); g.fillStyle = rgrad(g, L * 0.5, 0, L * 0.6, ['#7ae0a0', '#4ab878', '#2a8a56'], L * 0.4, -L * 0.15); g.fill(); stroke(g, INK, 0.7); g.beginPath(); g.moveTo(0.6, 0); g.lineTo(L * 0.9, 0); for (const q of [0.35, 0.6]) { g.moveTo(L * q, 0); g.lineTo(L * (q + 0.14), -L * 0.2); g.moveTo(L * q, 0); g.lineTo(L * (q + 0.14), L * 0.2); } stroke(g, rgba('#1a6a3a', 0.6), 0.4); g.restore(); } });
    ell(g, 0, -23.6, 2.4, 3, '#5ac88a', INK, 0.7);
  },
  quince(g) {
    g.translate(16, 18);
    g.beginPath(); g.moveTo(0, -9.6); g.bezierCurveTo(5, -11, 12, -5, 11.4, 3); g.bezierCurveTo(11, 10, 5, 12.6, 0, 11.4); g.bezierCurveTo(-5, 12.6, -11, 10, -11.4, 3); g.bezierCurveTo(-12, -5, -5, -11, 0, -9.6);
    g.fillStyle = rgrad(g, 0, 1, 14, ['#fff09a', '#e8cc40', '#b8922a'], -4, -4); g.fill(); stroke(g, INK, 0.9);
    ell(g, -4, -3, 2.6, 1.8, 'rgba(255,255,255,0.5)');
    for (let k = 0; k < 5; k++) leaf(g, 0, 10.6, 1.57 + (k - 2) * 0.5, 2.6, 0.8, '#6a5a2a', false);
    g.beginPath(); g.moveTo(0, -9.6); g.lineTo(0.6, -13); stroke(g, '#6a4a2a', 1.6); leaf(g, 0.4, -12, -0.35, 9.6, 3.6, '#5a9a44');
  },
  caraway(g) {
    g.translate(16, 16);
    const U = [[-9, -6], [-4.6, -9.6], [0.6, -10.6], [5.6, -9], [9.4, -5.4]];
    U.forEach(([x, y]) => { g.beginPath(); g.moveTo(0, 1); g.quadraticCurveTo(x * 0.5, -3, x, y); stroke(g, '#6a9a50', 0.9); });
    U.forEach(([x, y]) => { for (let k = 0; k < 6; k++) { const a = k / 6 * TAU12; ell(g, x + Math.cos(a) * 1.7, y + Math.sin(a) * 1.4, 1.1, 1.1, '#fbf8ee', rgba(INK, 0.7), 0.4); } ell(g, x, y, 0.9, 0.9, '#f0e8c0'); });
    [[-6, 6, -0.6], [0, 8.4, 0.2], [6.4, 6, 0.9], [-1.4, 3.4, 1.3], [3.6, 12, -0.4], [-5, 11.6, 0.5]].forEach(([x, y, a], k) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(-4.6, 0.8); g.quadraticCurveTo(0, -4.4, 4.6, 0.8); g.quadraticCurveTo(0, 0.4, -4.6, 0.8); g.closePath(); g.fillStyle = k % 2 ? '#b89a6a' : '#a0824e'; g.fill(); stroke(g, INK, 0.8); g.beginPath(); g.moveTo(-3, -0.4); g.quadraticCurveTo(0, -2.6, 3, -0.4); stroke(g, rgba('#f0dcb0', 0.7), 0.4); g.restore(); });
  },
  plum(g) {
    g.translate(16, 18);
    g.beginPath(); g.ellipse(0, 1.5, 9.6, 11, 0, 0, TAU12); g.fillStyle = rgrad(g, 0, 1.5, 13, ['#a870c8', '#6a3a8a', '#34184a'], -4, -3); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(0.6, -9); g.quadraticCurveTo(3.6, 1, 1, 12); stroke(g, rgba('#2a1038', 0.6), 0.7);
    ell(g, -4, -3.4, 3, 4.4, rgba('#d8c8f0', 0.4)); ell(g, -4.6, -5, 1.4, 1, 'rgba(255,255,255,0.6)');
    g.beginPath(); g.moveTo(0.4, -9); g.quadraticCurveTo(0, -12, 1.6, -14); stroke(g, '#6a4a2a', 1.5); leaf(g, 1, -12.6, -0.15, 9.6, 3.4, '#4b9a3c');
  },
  chestnut(g) {
    g.translate(16, 17);
    g.beginPath(); for (let k = 0; k < 32; k++) { const a = k / 32 * TAU12, rr = k % 2 ? 13.4 : 9.6; g.lineTo(-1 + Math.cos(a) * rr, -1 + Math.sin(a) * rr * 0.96); } g.closePath(); g.fillStyle = rgrad(g, -1, -1, 13, ['#b8cc6a', '#8aa848', '#5a7a2a'], -4, -5); g.fill(); stroke(g, INK, 0.8);
    g.beginPath(); g.ellipse(1, 2.6, 8.4, 7, 0, 0, TAU12); g.fillStyle = '#f0e4c0'; g.fill(); stroke(g, INK, 0.8);
    const nut = (x, y, r) => { g.beginPath(); g.moveTo(x, y - r * 1.15); g.bezierCurveTo(x + r * 1.3, y - r * 0.7, x + r * 1.2, y + r, x, y + r); g.bezierCurveTo(x - r * 1.2, y + r, x - r * 1.3, y - r * 0.7, x, y - r * 1.15); g.fillStyle = rgrad(g, x, y, r * 1.3, ['#b86a3a', '#8a4a22', '#4a220c'], x - r * 0.4, y - r * 0.4); g.fill(); stroke(g, INK, 0.8); g.beginPath(); g.ellipse(x, y + r * 0.72, r * 0.72, r * 0.26, 0, 0, TAU12); g.fillStyle = '#d8b888'; g.fill(); ell(g, x - r * 0.4, y - r * 0.4, r * 0.28, r * 0.18, 'rgba(255,255,255,0.55)'); };
    nut(-2.4, 2.6, 4.6); nut(4.6, 3.4, 4.2);
  },
  angelica(g) {
    g.translate(16, 30);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -16); stroke(g, INK, 3.4); stroke(g, '#a8c86a', 2.2); g.beginPath(); g.moveTo(-0.4, 0); g.lineTo(-0.4, -15); stroke(g, rgba('#8a5a8a', 0.5), 0.5);
    gFrond(g, 0, -4, -2.7, 9, '#5aa84a', 2, 1.2); gFrond(g, 0, -6, -0.45, 9, '#66b456', 2, 1.2);
    for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.36; g.beginPath(); g.moveTo(0, -16); g.lineTo(Math.cos(a) * 9, -16 + Math.sin(a) * 9); stroke(g, '#8ab85a', 0.7); }
    for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.36; ball12(g, Math.cos(a) * 9.6, -16 + Math.sin(a) * 9.6, 2.4, k % 2 ? '#c8e07a' : '#d8ec98', false); }
    ball12(g, 0, -21, 2.6, '#d8ec98', false);
  },
  cattail(g) {
    g.translate(16, 30);
    leaf(g, -2, 0, -1.95, 22, 1.8, '#6a9a4a', false); leaf(g, 2, 0, -1.2, 20, 1.8, '#7aac56', false); leaf(g, 0, 0, -1.4, 14, 1.6, '#5a8a40', false);
    [[-3, -0.12, 25], [4, 0.16, 21]].forEach(([x, a, L]) => { g.save(); g.translate(x, 0); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L - 2.6); stroke(g, '#8a9a5a', 1.2); rrect(g, -2.5, -L, 5, 11, 2.5); g.fillStyle = lgrad(g, -2.5, 0, 2.5, 0, ['#a06a3a', '#7a4a2a', '#4a2a14']); g.fill(); stroke(g, INK, 0.85); g.restore(); });
  },
  seabuckthorn(g) {
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-11, 12); g.quadraticCurveTo(-2, 4, 10, -12); stroke(g, INK, 2.6); stroke(g, '#8a6a4a', 1.5);
    for (let k = 0; k < 6; k++) { const t = 0.1 + k * 0.16, x = -11 + 21 * t, y = 12 - 24 * t; leaf(g, x, y, k % 2 ? -2.6 : 0.3, 8, 1.5, k % 2 ? '#8aa88a' : '#9ab89a', false); }
    [[-7, 6], [-3.6, 9], [-2.6, 2.4], [1, 5.6], [1.6, -1.6], [5, 1.6], [4.6, -6], [8, -3], [-6.6, 11], [7.4, -9]].forEach(([x, y], k) => ball12(g, x, y, 2.7, k % 3 ? '#f28a1a' : '#f6a630'));
  },
});

// ---------------------------------------------------------------- how they grow
// (0,0) is where the plant meets the soil; v runs 0..1 from sowing to just before ripe
Object.assign(GRASSY, { rye: 1, oats: 1, leek: 1, onion: 1, cattail: 1 });
Object.assign(SINGLE_PLANT, { pear: 1, plum: 1, hazelnut: 1, chestnut: 1, cherry: 1, quince: 1, runnerbean: 1, blackcurrant: 1, seabuckthorn: 1, rhubarb: 1, angelica: 1, raspberry: 1 });
Object.assign(REGROW_FROM, { chard: 0.42, sorrel: 0.45, rhubarb: 0.4, runnerbean: 0.46, raspberry: 0.46, nettle: 0.35, mint: 0.42, angelica: 0.45, cattail: 0.4, blackcurrant: 0.46, seabuckthorn: 0.46 });
Object.assign(GROW, {
  radish(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 3), sh = ripe ? 1 : gPh(v, 0.5, 0.97);
    for (let i = 0; i < n; i++) leaf(g, 0, -1, gFan(i, n, 0.9), (4 + 9 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.1), 1.4 + 2 * s, i % 2 ? '#4f9a3a' : '#5eaa48');
    if (sh > 0) gCrown(g, 0, 1, 1 + 3 * sh, mix('#f0b0b8', '#e0405a', gSm(sh)), ripe);
  },
  rye(g, v, ripe) { gCereal(g, v, ripe, { n: 4, h: 25, green: '#7a9a5a', gold: '#c0aa70', eg: '#9ab070', ec: '#c9b27a', nod: 0.5, el: 9, awn: 3.4 }); },
  oats(g, v, ripe) {
    const n = 1 + Math.round(gPh(v, 0.16, 0.46) * 3), h = 5 + 19 * gSm(gPh(v, 0.16, 0.66)), ear = gPh(v, 0.58, 0.8), gold = ripe ? 1 : gSm(gPh(v, 0.8, 1.02)), st = mix('#8aa850', '#c8c080', gold * 0.9), ec = mix('#a8c868', '#e8d898', gold);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, bx = rel * 3, hh = h * (1 - Math.abs(rel) * 0.14), tx = rel * (4 + hh * 0.3);
      leaf(g, bx, 0, -Math.PI / 2 + rel * 1.2 + (i % 2 ? 0.55 : -0.55), hh * 0.5, 1.1, mix('#8aa850', '#c8c080', gold * 0.6), false);
      g.beginPath(); g.moveTo(bx, 0); g.quadraticCurveTo(tx * 0.8, -hh * 0.6, tx, -hh); stroke(g, st, 0.9);
      if (ear <= 0) continue;
      for (let k = 0; k < 4; k++) { const y = -hh + k * 2.6 * ear, sd = (k + i) % 2 ? 1 : -1, x0 = tx * (1 - k * 0.06), ex = x0 + sd * (1.6 + 1.6 * ear), ey = y + 1.2 * ear; g.beginPath(); g.moveTo(x0, y); g.lineTo(ex, ey); stroke(g, st, 0.4); ell(g, ex, ey + 1.3 * ear, 0.75 + 0.25 * ear, 1.1 + 0.7 * ear, ec, shade(ec, -0.42), 0.35); }
    }
  },
  sunchoke(g, v, ripe) {
    const s = gFol(v), h = 4 + 21 * s, n = 2 + Math.round(s * 5), fl = gPh(v, 0.62, 0.8), tb = ripe ? 1 : gPh(v, 0.8, 1);
    for (const [x, lean, q] of [[-1.6, -0.08, 1], [1.8, 0.1, 0.82]]) {
      const hh = h * q, tx = x + lean * hh;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(tx, -hh); stroke(g, INK, 1.8); stroke(g, '#6a9a44', 1);
      for (let i = 0; i < n; i++) { const t = (i + 1) / (n + 1), sd = i % 2 ? 1 : -1; leaf(g, x + lean * hh * t, -hh * t, sd > 0 ? -0.6 : Math.PI + 0.6, 3 + 4 * s, 1.2 + 1.3 * s, i % 3 ? '#5a9a40' : '#68aa4c'); }
      if (fl > 0) gFlower(g, tx, -hh - 1, 3.8 * q, '#f6d028', '#a86a1a', fl, 9);
    }
    if (tb > 0) [[-4.6, 1.2], [0, 1.8], [4.4, 1.3]].forEach(([x, y], k) => { if (tb > k * 0.25) ell(g, x, y, 1 + 1.6 * tb, 0.8 + 1 * tb, '#c8a070', INK, 0.45); });
  },
  leek(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 4), sh = ripe ? 1 : gPh(v, 0.45, 0.95), st = 2 + 7 * sh;
    for (let i = 0; i < n; i++) leaf(g, 0, -st * 0.8, gFan(i, n, 0.75), (6 + 13 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.09), 1.2 + 1.4 * s, i % 2 ? '#4f8f5a' : '#5ea268', false);
    rrect(g, -0.9 - 0.9 * sh, -st, 1.8 + 1.8 * sh, st + 1, 0.9); g.fillStyle = lgrad(g, 0, -st, 0, 1, ['#9ac880', '#e8f0d0', '#ffffff']); g.fill(); stroke(g, INK, 0.45);
  },
  kohlrabi(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), b = ripe ? 1 : gPh(v, 0.4, 0.95), r = 1 + 4.4 * gSm(b), cy = -r * 0.9 - 0.6;
    for (let i = 0; i < n; i++) { const a = gFan(i, n, 1.15), L = 4 + 8 * s, x0 = Math.cos(a) * r * 0.8, y0 = cy + Math.sin(a) * r * 0.7, x = x0 + Math.cos(a) * L * 0.5, y = y0 + Math.sin(a) * L * 0.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); stroke(g, '#9ac080', 0.8); leaf(g, x, y, a, L * 0.7, 1.4 + 1.6 * s, i % 2 ? '#4f9a5a' : '#5eaa68'); }
    ell(g, 0, cy, r, r * 0.88, mix('#a8cc8a', '#c8e4a8', b), INK, 0.5);
    if (r > 3) ell(g, -r * 0.3, cy - r * 0.3, r * 0.3, r * 0.18, 'rgba(255,255,255,0.4)');
  },
  chard(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), C = ['#e83a5a', '#f2c23a', '#f04a7a', '#f08a2a'];
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 0.8), L = (5 + 12 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.08), x = Math.cos(a) * L, y = Math.sin(a) * L;
      g.save(); g.translate(x * 0.62, y * 0.62); g.rotate(a); ell(g, L * 0.2, 0, 2 + L * 0.26, 1.4 + 2.4 * s, i % 2 ? '#3f8a44' : '#4a9a4e', shade('#3f8a44', -0.45), 0.45); g.restore();
      g.beginPath(); g.moveTo(0, 0); g.lineTo(x * 0.86, y * 0.86); stroke(g, shade(C[i % 4], -0.35), 1.6 + 0.6 * s); stroke(g, C[i % 4], 0.9 + 0.5 * s);
    }
  },
  chicory(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), h = 16 * gSm(gPh(v, 0.35, 0.7)), fl = gPh(v, 0.6, 0.78), sh = ripe ? 1 : gPh(v, 0.6, 0.97);
    for (let i = 0; i < n; i++) gTooth(g, 0, -0.6, gFan(i, n, 1.2), 4 + 7 * s, 1 + 1.4 * s, i % 2 ? '#5a9a4a' : '#68aa56');
    if (h > 1) {
      g.beginPath(); g.moveTo(0, -1); g.lineTo(0.8, -h - 2); stroke(g, '#6a8a50', 0.9);
      if (fl > 0) [[0.8, -h - 2], [-2.6, -h * 0.7], [3.2, -h * 0.5]].forEach(([x, y]) => gFlower(g, x, y, 3.2, '#7a9ae8', '#4a5ac8', fl, 8));
    }
    if (sh > 0) gCrown(g, 0, 1, 1 + 2.6 * sh, mix('#e8dcc0', '#c8a878', sh), ripe);
  },
  raspberry(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 2), o = { p: '#ffffff', m: '#f2e8a0', fs: 1.9, r: 1.9, g: '#9aca6a', mid: '#f0a0a0', c: '#d8305a', draw(g2, x, y, r, col) { for (const [dx, dy] of [[-0.6, -0.5], [0.6, -0.5], [0, 0.5], [-0.5, 0.3], [0.5, 0.3]]) ell(g2, x + dx * r, y + dy * r + r * 0.3, r * 0.55 + 0.2, r * 0.55 + 0.2, col, rgba(INK, 0.6), 0.3); } };
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, L = 6 + 18 * s, tx = rel * 14 * s + rel * 4, ty = -L * (1 - Math.abs(rel) * 0.3);
      g.beginPath(); g.moveTo(rel * 3, 0); g.quadraticCurveTo(rel * 4, ty * 0.8, tx, ty); stroke(g, INK, 1.5); stroke(g, '#8a6a4a', 0.8);
      for (let k = 1; k <= 3; k++) { const t = k / 3.4, x = rel * 3 + (tx - rel * 3) * t * t, y = ty * t; gTooth(g, x, y, (k + i) % 2 ? -0.5 : Math.PI + 0.5, 3 + 3.4 * s, 1 + 1 * s, (k + i) % 2 ? '#4a9a48' : '#58a854'); }
      if (s > 0.75) { gSet(g, tx + 1.6, ty + 3, gK(v, i * 2, 8), ripe, o); gSet(g, tx * 0.6 - 2, ty * 0.62 + 2, gK(v, i * 2 + 1, 8), ripe, o); }
    }
  },
  onion(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 4), sh = ripe ? 1 : gPh(v, 0.5, 0.97), flop = ripe ? 1 : gPh(v, 0.88, 1);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, L = (6 + 12 * s) * (1 - Math.abs(rel) * 0.2), a = -Math.PI / 2 + rel * (1 + flop * 1.2);
      g.beginPath(); g.moveTo(rel * 2, -1); g.quadraticCurveTo(rel * 2 + Math.cos(a) * L * 0.5, -1 + Math.sin(a) * L * 0.8, rel * 2 + Math.cos(a) * L, -1 + Math.sin(a) * L * (1 - flop * 0.5) + flop * Math.abs(rel) * 5);
      stroke(g, shade('#6aa85a', -0.4), 1.7); stroke(g, i % 2 ? '#6aa85a' : '#7ab868', 1);
    }
    if (sh > 0) { const r = 1 + 3.2 * sh; gCrown(g, 0, 1, r, mix('#f0e4c0', '#d8a05a', gSm(sh)), ripe); }
  },
  rhubarb(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), rp = ripe ? 1 : gPh(v, 0.6, 1);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.1), L = (5 + 11 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.07), x = Math.cos(a) * L, y = Math.sin(a) * L, c = mix('#c8d88a', '#d8486a', rp);
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(x * 0.4, y * 0.8, x, y); stroke(g, shade(c, -0.4), 1.5 + 0.9 * s); stroke(g, c, 0.8 + 0.8 * s);
      g.save(); g.translate(x, y); g.rotate(a + (x > 0 ? 0.5 : -0.5)); const r = 2 + 3.6 * s;
      g.beginPath(); g.moveTo(-0.6, 0); g.bezierCurveTo(-r * 0.4, -r * 1.3, r * 1.5, -r * 1.2, r * 1.7, 0); g.bezierCurveTo(r * 1.5, r * 1.2, -r * 0.4, r * 1.3, -0.6, 0); g.fillStyle = i % 2 ? '#4f9a3e' : '#5cab4a'; g.fill(); stroke(g, shade('#4f9a3e', -0.45), 0.45);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(r * 1.4, 0); stroke(g, rgba('#f0b0b8', 0.7), 0.35); g.restore();
    }
  },
  mustard(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 3), h = 3 + 19 * gSm(gPh(v, 0.3, 0.7)), fl = gPh(v, 0.55, 0.72), pod = ripe ? 1 : gPh(v, 0.8, 1);
    for (let i = 0; i < n; i++) gTooth(g, 0, -0.6, gFan(i, n, 1.1), 4 + 6 * s, 1.2 + 1.4 * s, i % 2 ? '#5a9a3a' : '#68aa46');
    if (h < 5) return;
    g.beginPath(); g.moveTo(0, -1); g.lineTo(0, -h); stroke(g, '#6a9a3a', 0.9);
    [[-3, 0.5], [3.2, 0.62], [-2.6, 0.78], [2.2, 0.9], [0, 1.04]].forEach(([x, t], k) => {
      const y = -h * t; g.beginPath(); g.moveTo(0, y + 2); g.lineTo(x, y); stroke(g, '#6a9a3a', 0.5);
      if (pod > 0 && k < 3) { g.save(); g.translate(x, y); g.rotate(x > 0 ? -0.5 : -2.6); rrect(g, 0, -0.6, 3.4 + 1.6 * pod, 1.2, 0.6); g.fillStyle = mix('#8aba4a', '#c8b060', pod); g.fill(); stroke(g, rgba(INK, 0.6), 0.3); g.restore(); }
      else if (fl > 0) gFlower(g, x, y, 2.5, '#f6d828', '#c88a10', fl, 4);
    });
  },
  runnerbean(g, v, ripe) {
    const s = gFol(v), h = 3 + 23 * s;
    for (const x of [-7, 7]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(-x * 0.1, -28); stroke(g, INK, 1.9); stroke(g, '#a88a5a', 1.1); }
    for (const sd of [-1, 1]) { g.beginPath(); for (let y = 0; y <= h; y += 1.2) { const x = sd * 7 * (1 - y / 28 * 1.1) + Math.sin(y * 0.7) * 1.6; if (y) g.lineTo(x, -y); else g.moveTo(x, 0); } stroke(g, shade('#4f9a3a', -0.45), 1.5); stroke(g, '#4f9a3a', 0.8); }
    for (let k = 0; k < Math.round(s * 9); k++) { const y = 3.4 + k * 2.6; if (y > h) break; const sd = k % 2 ? 1 : -1, x = sd * 7 * (1 - y / 28 * 1.1); gHeart(g, x + sd * 1.6, -y, 1.5 + 1.3 * s, k % 3 ? '#4f9a3a' : '#5eaa46', sd * 0.5); }
    const o = { p: '#e8402a', m: '#c82a1e', fs: 2.4, n: 3, r: 1, g: '#9aca6a', c: '#5aa84a', draw(g2, x, y, r, col) { g2.beginPath(); g2.moveTo(x - 0.8 * r, y - 0.6); g2.quadraticCurveTo(x - 1.3 * r, y + 3 * r, x, y + 6.4 * r); g2.quadraticCurveTo(x + 1.2 * r, y + 3 * r, x + 0.8 * r, y - 0.6); g2.closePath(); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.4); } };
    [[-3.6, -8], [3.4, -12], [-2, -16.5], [1.6, -21]].forEach(([x, y], k) => { if (-y < h) gSet(g, x, y, gK(v, k, 4), ripe, o); });
  },
  heather(g, v, ripe) {
    const s = gFol(v), n = 4 + Math.round(s * 5), bl = ripe ? 1 : gPh(v, 0.6, 0.97);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 0.95), L = (4 + 10 * s) * (0.8 + 0.2 * ((i * 5) % 3) / 2), x = Math.cos(a) * L, y = Math.sin(a) * L;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y); stroke(g, '#6a5a3a', 0.8);
      for (let k = 1; k <= 4; k++) { const t = k / 4.4; leaf(g, x * t, y * t, a + 0.9, 1.6 + s, 0.6, '#5a7a52', false); leaf(g, x * t, y * t, a - 0.9, 1.6 + s, 0.6, '#5a7a52', false); }
      if (bl > 0) for (let k = 0; k < 4; k++) { const t = 1 - k * 0.14; ell(g, x * t + (k % 2 ? 0.7 : -0.7), y * t, 0.6 + 0.6 * bl, 0.7 + 0.6 * bl, (i + k) % 3 ? '#c870c0' : '#a850a8', rgba('#5a1e5a', 0.6), 0.25); }
    }
  },
  primrose(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), h = 2 + 18 * gSm(gPh(v, 0.3, 0.7)), bl = ripe ? 1 : gPh(v, 0.62, 0.9);
    for (let i = 0; i < n; i++) leaf(g, 0, -0.6, gFan(i, n, 1.2), 4 + 6 * s, 1.2 + 1.2 * s, i % 2 ? '#5a9a44' : '#68aa50');
    if (h < 4) return;
    g.beginPath(); g.moveTo(0, -1); g.lineTo(0, -h); stroke(g, INK, 1.7); stroke(g, '#6a9a4a', 0.9);
    for (let k = 0; k < 4; k++) leaf(g, 0, -h * (0.3 + k * 0.17), k % 2 ? -0.6 : Math.PI + 0.6, 3.4, 1.1, '#5a9a44', false);
    [[0, -h - 1.4, 4.6], [-3.4, -h + 2.6, 3.6], [3.4, -h + 3.6, 3.6]].forEach(([x, y, r], k) => { const q = gPh(bl, k * 0.2, 0.6 + k * 0.2); if (q > 0) gFlower(g, x, y, r, '#f6e04a', '#d8a020', q, 4); else ell(g, x, y, 0.8, 1.4, '#a8c860', rgba(INK, 0.5), 0.3); });
  },
  sorrel(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 5);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 0.95), L = (5 + 13 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.07), c = i % 2 ? '#6ab04a' : '#7abc56', w = 1 + 2 * s;
      g.save(); g.rotate(a + Math.PI / 2);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L * 0.45); stroke(g, '#c86a7a', 0.7);
      g.beginPath(); g.moveTo(0, -L); g.bezierCurveTo(w * 1.2, -L * 0.8, w * 1.1, -L * 0.55, w, -L * 0.34); g.lineTo(w * 0.25, -L * 0.45); g.lineTo(-w * 0.25, -L * 0.45); g.lineTo(-w, -L * 0.34); g.bezierCurveTo(-w * 1.1, -L * 0.55, -w * 1.2, -L * 0.8, 0, -L); g.fillStyle = c; g.fill(); stroke(g, shade(c, -0.45), 0.45);
      g.restore();
    }
  },
  pear(g, v, ripe) { gOrch(g, v, ripe, '#4b9a3c', { p: '#ffffff', m: '#f2d8e0', fs: 2.2, r: 1, g: '#7aaa4a', mid: '#b8c858', c: '#d8d060', draw: gPear12 }, '#7a5a3e', 6.8); },
  nettle(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(gPh(v, 0.2, 0.5) * 2), h = 5 + 20 * gSm(gPh(v, 0.14, 0.75)), fl = ripe ? 1 : gPh(v, 0.7, 0.95);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, x = rel * 6, hh = h * (1 - Math.abs(rel) * 0.2), dx = rel * hh * 0.2, m = Math.floor(hh / 4.2);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + dx, -hh); stroke(g, INK, 1.5); stroke(g, '#5a8a3a', 0.8);
      for (let k = 0; k < m; k++) {
        const t = (k + 1) / (m + 0.5), L = (2.6 + 3 * s) * (1.15 - t * 0.5), px = x + dx * t, py = -hh * t;
        gTooth(g, px, py, -0.45, L, L * 0.32, k % 2 ? '#4f8a3a' : '#5a9844'); gTooth(g, px, py, Math.PI + 0.45, L, L * 0.32, k % 2 ? '#5a9844' : '#4f8a3a');
        if (fl > 0 && t > 0.5) for (const sd of [-1, 1]) for (let q = 0; q < 3; q++) ell(g, px + sd * (1 + q * 0.4), py + 0.8 + q * 0.9 * fl, 0.4, 0.4, '#d8e4a0');
      }
      gTooth(g, x + dx, -hh, -Math.PI / 2, 2.4 + s, 0.9 + 0.3 * s, '#68a850');
    }
  },
  blackcurrant(g, v, ripe) { gBush12(g, v, ripe, '#4f9a46', { p: '#e8f0c0', m: '#c8d080', fs: 1.6, r: 1, g: '#8aba5a', mid: '#8a4a6a', c: '#3a2a4a', draw(g2, x, y, r, col) { for (let j = 0; j < 4; j++) ell(g2, x + (j % 2 ? 0.7 : -0.7) * r, y + j * 1.5 * r, 1.05 * r + 0.2, 1.05 * r + 0.2, col, rgba(INK, 0.7), 0.3); } }); },
  chamomile(g, v, ripe) {
    const s = gFol(v), n = 4 + Math.round(s * 5), bl = ripe ? 1 : gPh(v, 0.6, 0.97);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.05), L = (4 + 10 * s) * (0.8 + 0.2 * ((i * 5) % 3) / 2);
      gFrond(g, 0, -0.5, a, L, i % 2 ? '#6aa85a' : '#78b866', 2 + Math.round(s * 2), 0.5);
      if (i % 2 === 0) { const x = Math.cos(a) * (L + 1), y = -0.5 + Math.sin(a) * (L + 1); if (bl > 0) gFlower(g, x, y, 3, '#ffffff', '#f2c020', bl, 9); else if (v > 0.5) ell(g, x, y, 0.8, 0.8, '#d8e0a0', rgba(INK, 0.5), 0.3); }
    }
  },
  buckwheat(g, v, ripe) {
    const s = gFol(v), h = 3 + 17 * s, n = 2 + Math.round(s * 4), fl = gPh(v, 0.55, 0.7), sd = ripe ? 1 : gPh(v, 0.8, 1);
    for (const [x0, lean, q] of [[-1.6, -0.16, 0.9], [1.6, 0.14, 1]]) {
      const hh = h * q, tx = x0 + lean * hh;
      g.beginPath(); g.moveTo(x0, 0); g.lineTo(tx, -hh); stroke(g, '#c85a5a', 1);
      for (let i = 0; i < n; i++) { const t = (i + 1) / (n + 1.4), d = i % 2 ? 1 : -1; gHeart(g, x0 + lean * hh * t + d * (2 + 1.4 * s), -hh * t, 1.4 + 1.4 * s, i % 2 ? '#5a9a4a' : '#68aa56', d * 0.7); }
      if (fl > 0) for (const [dx, dy] of [[0, -1], [-1.8, 0.6], [1.8, 0.4]]) ell(g, tx + dx, -hh + dy, 1 + 0.5 * fl, 1 + 0.5 * fl, mix('#fbeef0', '#8a5a3a', sd), rgba(INK, 0.5), 0.3);
    }
  },
  hemp(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(gPh(v, 0.2, 0.5)), h = 5 + 23 * gSm(gPh(v, 0.14, 0.75)), gold = ripe ? 1 : gPh(v, 0.84, 1);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, x = rel * 5, hh = h * (1 - Math.abs(rel) * 0.12), dx = rel * hh * 0.2, m = Math.floor(hh / 5.4), c = mix('#5a9a3a', '#9aa450', gold * 0.7);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + dx, -hh); stroke(g, INK, 1.6); stroke(g, mix('#6aa040', '#b8a870', gold * 0.8), 0.9);
      for (let k = 0; k < m; k++) { const t = (k + 1.4) / (m + 1.2), d = (k + i) % 2 ? 1 : -1; gPalmate(g, x + dx * t, -hh * t, d > 0 ? -0.5 : Math.PI + 0.5, 3 + 3.4 * s, c, 5); }
      gPalmate(g, x + dx, -hh, -Math.PI / 2, 3 + 3 * s, shade(c, 0.1), 5);
    }
  },
  cherry(g, v, ripe) {
    gOrch(g, v, ripe, '#4f9a3a', { p: '#ffffff', m: '#f6c8d8', fs: 2.3, r: 1, g: '#9aca5a', mid: '#f0a040', c: '#c81a3a', draw(g2, x, y, r, col) { for (const dx of [-1.2, 1.2]) { g2.beginPath(); g2.moveTo(x, y - 1.6); g2.lineTo(x + dx * r, y + 1.4 * r); stroke(g2, '#6a8a3a', 0.35); ell(g2, x + dx * r, y + 2 * r, 1.15 * r + 0.2, 1.15 * r + 0.2, col, INK, 0.4); } } }, '#6a3a2e', 6.8);
  },
  lingonberry(g, v, ripe) {
    const s = gFol(v), n = 4 + Math.round(s * 4), o = { p: '#fbe8ee', m: '#f0c0c8', fs: 1.6, r: 1.5, g: '#c8dc8a', mid: '#f0a080', c: '#d82a3a' };
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.2), L = 3 + 8 * s, x = Math.cos(a) * L, y = -0.5 + Math.sin(a) * L * 0.8;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y); stroke(g, '#6a4a2a', 0.7);
      for (const t of [0.5, 1]) { g.save(); g.translate(x * t, y * t); g.rotate(a + (i % 2 ? 0.7 : -0.7)); ell(g, 1.2 * s, 0, 1.2 + 1.3 * s, 0.8 + 0.8 * s, (i + (t > 0.7 ? 1 : 0)) % 2 ? '#3f7a44' : '#4a8a4e', shade('#3f7a44', -0.45), 0.35); g.restore(); }
    }
    [[-5, -3], [4.6, -4.4], [0, -7.6], [-2.4, -1.4], [2.6, -1]].forEach(([x, y], k) => gSet(g, x * (0.5 + 0.5 * s), y * (0.5 + 0.5 * s), gK(v, k, 5), ripe, o));
  },
  rutabaga(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), sh = ripe ? 1 : gPh(v, 0.45, 0.97);
    for (let i = 0; i < n; i++) { const a = gFan(i, n, 1.0), L = (5 + 11 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.08); g.beginPath(); g.moveTo(0, -1); g.lineTo(Math.cos(a) * L * 0.4, -1 + Math.sin(a) * L * 0.4); stroke(g, '#b8d090', 0.9); leaf(g, Math.cos(a) * L * 0.3, -1 + Math.sin(a) * L * 0.3, a, L * 0.75, 1.6 + 2.2 * s, i % 2 ? '#5a9a66' : '#68aa72'); }
    if (sh > 0) { const r = 1 + 4.2 * sh; gCrown(g, 0, 1.2, r, mix('#d8c8d0', '#9a569a', gSm(sh)), ripe); }
  },
  quinoa(g, v, ripe) {
    const s = gFol(v), h = 3 + 15 * s, n = 2 + Math.round(s * 4), pl = ripe ? 1 : gPh(v, 0.55, 0.9), rp = ripe ? 1 : gSm(gPh(v, 0.8, 1.02));
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -h); stroke(g, mix('#6aaa4a', '#c85a6a', rp), 1.2);
    for (let i = 0; i < n; i++) gTooth(g, 0, -h * (0.2 + 0.65 * i / n), i % 2 ? -0.55 : Math.PI + 0.55, 3 + 4 * s, 1 + 1.2 * s, i % 2 ? '#6aaa4a' : '#78b856');
    if (pl > 0) for (let k = 0; k < 6; k++) ell(g, (k % 2 ? 1.2 : -1.2) * (1 - k / 7), -h - 0.6 - k * 1.6 * pl, (2.8 - k * 0.36) * pl + 0.4, 1.4 * pl + 0.4, gMix3('#9aca6a', '#f2c23a', k % 2 ? '#d8607a' : '#e88a5a', rp), rgba(INK, 0.5), 0.3);
  },
  hazelnut(g, v, ripe) {
    gOrch(g, v, ripe, '#5a9a40', { p: '#e8dc8a', m: '#c8b040', fs: 1.8, r: 1, g: '#a8c870', mid: '#b8a860', c: '#a8743a', draw(g2, x, y, r, col) { ell(g2, x, y + 0.8 * r, 1.5 * r + 0.3, 1.7 * r + 0.3, col, INK, 0.4); g2.beginPath(); g2.ellipse(x, y + 1.6 * r, 1.7 * r + 0.3, 1.2 * r, 0, 0, Math.PI); g2.closePath(); g2.fillStyle = '#8aaa50'; g2.fill(); stroke(g2, INK, 0.35); } }, '#8a6a4a', 6.6);
  },
  mint(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 3), fl = ripe ? 1 : gPh(v, 0.75, 0.97);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 0.8), L = (4 + 12 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.08), x = Math.cos(a) * L, y = Math.sin(a) * L, m = 2 + Math.round(s * 2);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y); stroke(g, '#3a8a5a', 0.8);
      for (let k = 1; k <= m; k++) { const t = k / (m + 0.3), r = (1.2 + 1.5 * s) * (1.15 - t * 0.4); for (const d of [-1, 1]) ell(g, x * t + Math.cos(a + d * 1.4) * r, y * t + Math.sin(a + d * 1.4) * r, r, r * 0.8, (k + i) % 2 ? '#4ab878' : '#5ec88c', shade('#4ab878', -0.45), 0.35); }
      if (fl > 0) ell(g, x, y - 0.6, 0.8 + 0.5 * fl, 1 + 1 * fl, '#c8a0e0', rgba(INK, 0.5), 0.3); else ell(g, x, y, 1, 1, '#6ad09a');
    }
  },
  quince(g, v, ripe) { gOrch(g, v, ripe, '#5a9a44', { p: '#fbe0e8', m: '#f2c23a', fs: 2.6, r: 2.5, g: '#8aaa4a', mid: '#c8cc50', c: '#e8cc40' }, '#7a6a4e', 6.8); },
  caraway(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 3), h = 3 + 17 * gSm(gPh(v, 0.3, 0.7)), um = gPh(v, 0.55, 0.75), sd = ripe ? 1 : gPh(v, 0.82, 1);
    for (let i = 0; i < n; i++) gFrond(g, 0, -0.5, gFan(i, n, 1.15), 4 + 7 * s, i % 2 ? '#5a9a50' : '#68aa5c', 2 + Math.round(s * 2), 0.5);
    if (h < 5) return;
    [[0, 1], [-0.28, 0.82], [0.3, 0.74]].forEach(([lean, q]) => {
      const hh = h * q, tx = lean * hh;
      g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(tx * 0.3, -hh * 0.6, tx, -hh); stroke(g, '#6a9a50', 0.8);
      if (um > 0) { const c = mix('#fbf8ee', '#b89a6a', sd); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.5, r = 3.4 * um * q; g.beginPath(); g.moveTo(tx, -hh); g.lineTo(tx + Math.cos(a) * r, -hh + Math.sin(a) * r); stroke(g, '#6a9a50', 0.35); ell(g, tx + Math.cos(a) * r, -hh + Math.sin(a) * r, 0.7 + 0.6 * um, 0.6 + 0.4 * um, c, rgba(INK, 0.5), 0.3); } }
    });
  },
  plum(g, v, ripe) {
    gOrch(g, v, ripe, '#4b9a3c', { p: '#ffffff', m: '#f2e8a0', fs: 2.1, r: 1, g: '#8aba5a', mid: '#c87a9a', c: '#6a3a8a', draw(g2, x, y, r, col, rp) { ell(g2, x, y + 1.4 * r, 1.7 * r + 0.3, 2.2 * r + 0.3, col, INK, 0.45); if (rp > 0.6) ell(g2, x - 0.5 * r, y + 0.8 * r, 0.6 * r, 0.9 * r, rgba('#d8c8f0', 0.5)); } }, '#6a4a3a', 6.8);
  },
  chestnut(g, v, ripe) {
    gOrch(g, v, ripe, '#3f8a3a', { p: '#f0ecc0', m: '#d8cc80', fs: 2.4, r: 1, g: '#a8cc60', mid: '#98b850', c: '#9aa848', draw(g2, x, y, r, col, rp) {
      g2.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * TAU12, rr = (k % 2 ? 2.7 : 1.8) * r + 0.3; g2.lineTo(x + Math.cos(a) * rr, y + r + Math.sin(a) * rr); } g2.closePath(); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.35);
      if (rp > 0.7) ell(g2, x, y + r * 1.3, 1.2 * r, 1 * r, '#8a4a22', INK, 0.3);                     // the burr splits and the nut shows
    } }, '#6a5a4a', 7.2);
  },
  angelica(g, v, ripe) {
    const s = gFol(v), h = 4 + 20 * s, n = 2 + Math.round(s * 3), um = ripe ? 1 : gPh(v, 0.55, 0.95);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -h); stroke(g, INK, 2.6); stroke(g, '#a8c86a', 1.6);
    for (let i = 0; i < n; i++) { const d = i % 2 ? 1 : -1; gFrond(g, 0, -h * (0.15 + 0.5 * i / n), d > 0 ? -0.5 : Math.PI + 0.5, 5 + 7 * s, i % 2 ? '#5aa84a' : '#66b456', 2 + Math.round(s), 1.1); }
    if (um > 0) {
      const r = 2 + 5 * gSm(um);
      for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.42; g.beginPath(); g.moveTo(0, -h); g.lineTo(Math.cos(a) * r, -h + Math.sin(a) * r); stroke(g, '#8ab85a', 0.4); }
      for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.42; ell(g, Math.cos(a) * r, -h + Math.sin(a) * r, 0.8 + 0.9 * um, 0.8 + 0.9 * um, k % 2 ? '#c8e07a' : '#d8ec98', rgba(INK, 0.55), 0.3); }
    }
  },
  cattail(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), hd = ripe ? 1 : gPh(v, 0.6, 0.95);
    for (let i = 0; i < n; i++) leaf(g, (i - (n - 1) / 2) * 0.8, 0, gFan(i, n, 0.55), (7 + 17 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.06), 0.9 + 0.7 * s, i % 2 ? '#6a9a4a' : '#7aac56', false);
    if (hd > 0) [[-2, -0.1, 25], [2.6, 0.12, 21]].forEach(([x, a, L]) => { g.save(); g.translate(x, 0); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L - 2); stroke(g, '#8a9a5a', 0.8); rrect(g, -1.3, -L, 2.6, 7 * hd + 1, 1.3); g.fillStyle = mix('#8aa85a', '#7a4a2a', gSm(hd)); g.fill(); stroke(g, INK, 0.45); g.restore(); });
  },
  seabuckthorn(g, v, ripe) {
    gBush12(g, v, ripe, '#8aa88a', { p: '#e8ecc0', m: '#c8cc80', fs: 1.5, r: 1, g: '#c8d870', mid: '#f0c040', c: '#f28a1a', draw(g2, x, y, r, col) { for (const [dx, dy] of [[-0.9, 0], [0.9, 0.3], [0, 1.3], [-0.6, 2.4], [0.7, 2.6]]) ell(g2, x + dx * r, y + dy * r, 0.85 * r + 0.2, 0.85 * r + 0.2, col, rgba(INK, 0.65), 0.3); } }, '#8a7a6a');
  },
});
;(window.__stage = window.__stage || []).push('art12.js loaded');
