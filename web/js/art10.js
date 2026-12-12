// Minifolk Meadows — art, part 10: everything that grows in Papaya Cove. An icon for each of its 35 crops
// (a Minifolk made from one wears it as a head) and the way each plant grows from a seed to ripe.
'use strict';

// ---------------------------------------------------------------- pieces
// an egg-shaped fruit with a soft light on it and an ink line round it
function cFruit(g, x, y, rx, ry, cols, rot) {
  g.save(); g.translate(x, y); if (rot) g.rotate(rot);
  g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, TAU10);
  g.fillStyle = rgrad(g, 0, 0, Math.max(rx, ry), cols, -rx * 0.35, -ry * 0.4); g.fill(); stroke(g, INK, 0.9);
  g.restore();
}
const TAU10 = Math.PI * 2;
// a heart-shaped leaf, point down unless turned
function gHeart(g, x, y, r, col, ang) {
  g.save(); g.translate(x, y); if (ang) g.rotate(ang);
  g.beginPath(); g.moveTo(0, r * 1.25); g.bezierCurveTo(-r * 1.6, 0, -r * 0.95, -r * 1.15, 0, -r * 0.45); g.bezierCurveTo(r * 0.95, -r * 1.15, r * 1.6, 0, 0, r * 1.25);
  g.fillStyle = lgrad(g, -r, 0, r, 0, [shade(col, 0.18), col, shade(col, -0.2)]); g.fill(); stroke(g, shade(col, -0.45), 0.5);
  g.beginPath(); g.moveTo(0, -r * 0.35); g.lineTo(0, r * 0.95); stroke(g, rgba(shade(col, 0.5), 0.7), 0.4);
  g.restore();
}
// a hand-shaped leaf: several fingers from one point
function gPalmate(g, x, y, ang, len, col, n) {
  n = n || 5;
  for (let k = 0; k < n; k++) { const d = k - (n - 1) / 2; leaf(g, x, y, ang + d * (1.9 / n), len * (1 - Math.abs(d) * 0.12), len * 0.2 + 0.5, k % 2 ? col : shade(col, 0.1), false); }
}
// a little tree that sets fruit at the usual places once its crown has filled out
function gOrch(g, v, ripe, leafCol, o, bark, crown) {
  const s = gTreelet(g, v, leafCol, crown || 6.5, bark);
  if (s >= 0.75) TREELET_SPOTS.forEach(([x, y], k) => gSet(g, x * s, y * s, gK(v, k, 5), ripe, o));
  return s;
}
// a stem that winds up a post
function gTwine(g, h, col, wide) {
  g.beginPath(); g.moveTo(0, 0); for (let y = 0; y <= h; y += 1.2) g.lineTo(Math.sin(y * 0.6) * (wide || 2.2), -y);
  stroke(g, shade(col, -0.45), 1.7); stroke(g, col, 0.9);
}

// ---------------------------------------------------------------- icons (32x32, centre 16,16)
Object.assign(ICON_DRAW, {
  turmeric(g) {
    g.translate(16, 17);
    [[-5, 4, -0.5, 9], [6, 3, 0.55, 8], [0, -2, -0.05, 11]].forEach(([x, y, a, L]) => {
      g.save(); g.translate(x, y); g.rotate(a); rrect(g, -3.4, -L, 6.8, L * 1.5, 3.3);
      g.fillStyle = lgrad(g, -3.4, 0, 3.4, 0, ['#f2b84a', '#d98a1c', '#a8600e']); g.fill(); stroke(g, INK, 0.9);
      g.strokeStyle = rgba('#7a3e08', 0.6); g.lineWidth = 0.6; for (let k = -L + 3; k < L * 0.5; k += 3.2) { g.beginPath(); g.moveTo(-3.2, k); g.quadraticCurveTo(0, k + 1.2, 3.2, k); g.stroke(); }
      g.restore();
    });
    ell(g, 0.4, -12.6, 2.7, 1.7, '#ff9a1e', INK, 0.7); ell(g, 0.4, -12.6, 1.2, 0.7, '#ffc24a');
  },
  millet(g) {
    g.translate(16, 28);
    g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(-4, -12, 1, -18); stroke(g, '#a9a84a', 1.5);
    leaf(g, -3, -4, -2.3, 10, 2.2, '#a9a84a', false); leaf(g, -3, -6, -0.7, 11, 2.2, '#b8b85a', false);
    g.save(); g.translate(2.5, -16); g.rotate(0.5);
    g.beginPath(); g.ellipse(0, -1, 4.6, 9.5, 0, 0, TAU10); g.fillStyle = '#b89a4a'; g.fill(); stroke(g, INK, 0.9);
    for (let j = 0; j < 9; j++) for (let i = -1; i <= 1; i++) { const y = -9 + j * 2, w = Math.sqrt(Math.max(0, 1 - Math.pow((y + 1) / 9.5, 2))) * 3.2; ell(g, i * w * 0.85 + (j % 2 ? 0.6 : -0.6), y, 1.25, 1.15, j % 2 ? '#f0dc8a' : '#e3cd7a', rgba('#8a6a20', 0.7), 0.35); }
    g.restore();
  },
  cassava(g) {
    g.translate(16, 16);
    [[-3, 3, -0.75], [3, 0, 0.5]].forEach(([x, y, a], k) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(-3.6, -9); g.quadraticCurveTo(-5, 2, -1, 12); g.quadraticCurveTo(0, 13.5, 1, 12); g.quadraticCurveTo(5, 2, 3.6, -9); g.closePath();
      g.fillStyle = lgrad(g, -4.5, 0, 4.5, 0, ['#c49a72', '#a0714a', '#6e4a2c']); g.fill(); stroke(g, INK, 0.9);
      g.strokeStyle = rgba('#4a2c14', 0.55); g.lineWidth = 0.55; for (let q = -6; q < 10; q += 3.2) { g.beginPath(); g.moveTo(-3.4, q); g.lineTo(3.4, q + 0.8); g.stroke(); }
      if (k) { ell(g, 0, -9, 3.6, 1.8, '#fbf4e2', INK, 0.8); ell(g, 0, -9, 1, 0.5, '#e8dcc0'); }
      g.restore();
    });
  },
  yam(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-11, -1); g.bezierCurveTo(-12, -9, -1, -11, 5, -8); g.bezierCurveTo(13, -6, 13, 5, 7, 8); g.bezierCurveTo(1, 11, -10, 8, -11, -1);
    g.fillStyle = rgrad(g, 0, 0, 13, ['#8a6a7a', '#6a4860', '#3e2a3e'], -4, -4); g.fill(); stroke(g, INK, 0.9);
    [[-6, -3], [-1, 4], [4, -5]].forEach(([x, y]) => ell(g, x, y, 1, 0.5, '#2e1e2e'));
    ell(g, 6.5, 2, 5.4, 6.4, '#b684cc', INK, 0.9); ell(g, 6.5, 2, 3.6, 4.5, '#9a62b0'); ell(g, 5.5, 0.6, 1.4, 1.8, '#c8a0d8');
  },
  bokchoy(g) {
    g.translate(16, 17);
    [[-6.5, -5, -0.5], [6.5, -5, 0.5], [0, -7.5, 0]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 5.4, 6.6, 0, 0, TAU10); g.fillStyle = rgrad(g, 0, 0, 7, ['#5fb058', '#3f8f44', '#2a6a34'], -1.5, -2); g.fill(); stroke(g, INK, 0.8); g.beginPath(); g.moveTo(0, 6); g.lineTo(0, -4); stroke(g, rgba('#dff0c8', 0.8), 0.7); g.restore(); });
    [[-4, -0.35], [4, 0.35], [0, 0]].forEach(([x, a]) => { g.save(); g.translate(x, 5); g.rotate(a); g.beginPath(); g.moveTo(-2.6, -7); g.quadraticCurveTo(-4.6, 4, 0, 8); g.quadraticCurveTo(4.6, 4, 2.6, -7); g.closePath(); g.fillStyle = lgrad(g, -4, 0, 4, 0, ['#ffffff', '#eef4dc', '#cddcb0']); g.fill(); stroke(g, INK, 0.8); g.restore(); });
  },
  amaranth(g) {
    g.translate(16, 27);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -14); stroke(g, '#a83a6a', 1.6);
    leaf(g, 0, -4, -2.6, 11, 4.2, '#8a3a5e'); leaf(g, 0, -4, -0.55, 11, 4.2, '#9a4268'); leaf(g, 0, -8, -2.9, 9, 3.6, '#5f9a3e'); leaf(g, 0, -8, -0.25, 9, 3.6, '#6aa846');
    for (let k = 0; k < 7; k++) ell(g, (k % 2 ? 1.6 : -1.6) * (1 - k / 8), -12 - k * 1.9, 3.6 - k * 0.36, 2.1, k % 2 ? '#c2477a' : '#d85a8c', INK, 0.6);
  },
  sugarcane(g) {
    g.translate(16, 16);
    [[-6, -0.22, '#b5cf6b'], [6, 0.2, '#c8c86a'], [0, 0, '#a8d060']].forEach(([x, a, c]) => {
      g.save(); g.translate(x, 2); g.rotate(a); rrect(g, -2.5, -13, 5, 25, 1.4); g.fillStyle = lgrad(g, -2.5, 0, 2.5, 0, [shade(c, 0.25), c, shade(c, -0.3)]); g.fill(); stroke(g, INK, 0.9);
      g.strokeStyle = rgba('#5a6a20', 0.85); g.lineWidth = 0.9; for (let y = -8; y < 12; y += 5.5) { g.beginPath(); g.moveTo(-2.5, y); g.lineTo(2.5, y); g.stroke(); }
      g.restore();
    });
    leaf(g, 1, -11, -1.1, 9, 2, '#5da33c', false); leaf(g, -1, -11, -2.1, 9, 2, '#6ab046', false);
  },
  guava(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-6, -9); g.bezierCurveTo(-14, -7, -13, 10, -5, 10); g.bezierCurveTo(3, 10, 3, -7, -4, -9); g.closePath();
    g.fillStyle = rgrad(g, -5, 1, 11, ['#d8e88a', '#a8c85a', '#6a9a3a'], -8, -3); g.fill(); stroke(g, INK, 0.9);
    leaf(g, -5, -9, -0.5, 8, 3, '#4a9a44');
    ell(g, 5.5, 3, 7.4, 8, '#cfe07a', INK, 0.9); ell(g, 5.5, 3, 5.8, 6.4, '#f6a0a0'); ell(g, 5.5, 3, 3.6, 4, '#f07a86');
    for (let k = 0; k < 7; k++) { const a = k / 7 * TAU10; ell(g, 5.5 + Math.cos(a) * 2.1, 3 + Math.sin(a) * 2.4, 0.5, 0.5, '#fbe8c0'); }
  },
  lemongrass(g) {
    g.translate(16, 28);
    [[-5, -1.95], [5, -1.2], [-2, -1.75], [2, -1.4], [0, -1.57]].forEach(([x, a], k) => leaf(g, x * 0.4, -9, a, 15 - Math.abs(x), 1.7, k % 2 ? '#8fbf4a' : '#a4d058', false));
    [[-3, -0.12], [3, 0.12], [0, 0]].forEach(([x, a]) => { g.save(); g.translate(x, 0); g.rotate(a); rrect(g, -2, -12, 4, 12.5, 1.8); g.fillStyle = lgrad(g, 0, -12, 0, 0, ['#cfe08a', '#eef0c8', '#fbf6e2']); g.fill(); stroke(g, INK, 0.8); g.restore(); });
    g.fillStyle = '#c8823a'; g.fillRect(-5.6, -7.4, 11.2, 2); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(-5.6, -7.4, 11.2, 2);
  },
  papaya(g) {
    g.translate(16, 16); g.rotate(0.5);
    g.beginPath(); g.moveTo(0, -13); g.bezierCurveTo(8, -11, 10, 6, 0, 13); g.bezierCurveTo(-10, 6, -8, -11, 0, -13);
    g.fillStyle = lgrad(g, -9, 0, 9, 0, ['#f6c04a', '#e8902a', '#b8601a']); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(0, -10.4); g.bezierCurveTo(5.8, -8.5, 7.2, 4.6, 0, 10.4); g.bezierCurveTo(-7.2, 4.6, -5.8, -8.5, 0, -10.4); g.fillStyle = '#ffa23c'; g.fill();
    g.beginPath(); g.ellipse(0, 1.2, 2.9, 6.2, 0, 0, TAU10); g.fillStyle = '#f2783a'; g.fill();
    for (let k = 0; k < 9; k++) ell(g, (k % 2 ? 0.9 : -0.9), -3.6 + k * 1.15, 0.85, 0.85, '#2a1e1a');
  },
  peppercorn(g) {
    g.translate(16, 16);
    leaf(g, -2, -9, -0.35, 12, 5, '#3e8a33');
    g.beginPath(); g.moveTo(-4, -9); g.quadraticCurveTo(-6, 0, -1, 11); stroke(g, '#5a7a3a', 1.1);
    for (let k = 0; k < 11; k++) { const y = -7 + k * 1.7, x = -4.6 + Math.sin(k * 0.3) * 1.2 + (k % 2 ? 2.2 : -1.6), c = k < 3 ? '#b8382a' : k < 5 ? '#6a4a34' : '#3a302a'; blob(g, x, y, 2.3, c, 0.5, -0.3); g.beginPath(); g.arc(x, y, 2.3, 0, TAU10); stroke(g, INK, 0.6); }
  },
  okra(g) {
    g.translate(16, 16);
    [[-3, 1, -0.55], [4, 0, 0.45]].forEach(([x, y, a]) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(-3.6, -8); g.quadraticCurveTo(-4, 2, 0, 13); g.quadraticCurveTo(4, 2, 3.6, -8); g.closePath(); g.fillStyle = lgrad(g, -4, 0, 4, 0, ['#a8d06a', '#7fb04a', '#4f7a2a']); g.fill(); stroke(g, INK, 0.9);
      g.beginPath(); g.moveTo(-1.3, -8); g.quadraticCurveTo(-1.5, 2, 0, 11); g.moveTo(1.3, -8); g.quadraticCurveTo(1.5, 2, 0, 11); stroke(g, rgba('#3a5a1a', 0.6), 0.6);
      g.beginPath(); g.moveTo(-4, -8); g.lineTo(0, -11); g.lineTo(4, -8); g.closePath(); g.fillStyle = '#5f8a3a'; g.fill(); stroke(g, INK, 0.8); g.fillStyle = '#5f8a3a'; g.fillRect(-0.9, -13.5, 1.8, 3);
      g.restore();
    });
  },
  sorghum(g) {
    g.translate(16, 28);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -12); stroke(g, '#8aa64a', 1.7);
    leaf(g, 0, -3, -2.5, 11, 2.4, '#8aa64a', false); leaf(g, 0, -5, -0.6, 11, 2.4, '#9ab656', false);
    g.beginPath(); g.ellipse(0, -17, 6.6, 8.6, 0, 0, TAU10); g.fillStyle = '#8a4426'; g.fill(); stroke(g, INK, 0.9);
    const r = mulberry(77); for (let k = 0; k < 34; k++) { const a = r() * TAU10, d = Math.sqrt(r()); ell(g, Math.cos(a) * d * 5.4, -17 + Math.sin(a) * d * 7.4, 1.35, 1.35, k % 3 ? '#b5633a' : '#d08a52', rgba('#5a2410', 0.7), 0.35); }
  },
  ginger(g) {
    g.translate(16, 17);
    [[-7, 3, 4.6, 3.6], [-1, 0, 5.6, 4.6], [5.5, 3.5, 5, 3.8], [3, -5.5, 3.8, 3.4], [-5, -4.5, 3.2, 2.9], [9.5, -1, 2.8, 2.5]].forEach(([x, y, rx, ry]) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU10); g.fillStyle = INK; g.fill(); });
    [[-7, 3, 4.6, 3.6], [-1, 0, 5.6, 4.6], [5.5, 3.5, 5, 3.8], [3, -5.5, 3.8, 3.4], [-5, -4.5, 3.2, 2.9], [9.5, -1, 2.8, 2.5]].forEach(([x, y, rx, ry]) => { g.beginPath(); g.ellipse(x, y, rx - 0.9, ry - 0.9, 0, 0, TAU10); g.fillStyle = rgrad(g, x, y, rx, ['#f4e2b8', '#e0c088', '#b8935a'], x - 1.2, y - 1.4); g.fill(); });
    g.strokeStyle = rgba('#8a6a3a', 0.6); g.lineWidth = 0.6; [[-1, 0, 4], [5.5, 3.5, 3.4], [-7, 3, 3]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y + 5, r + 3, -2.1, -1.05); g.stroke(); });
    ell(g, 3.4, -8.4, 1.2, 1, '#e88a9a'); ell(g, 11.4, -2.4, 1, 0.9, '#e88a9a');
  },
  peanut(g) {
    g.translate(16, 16);
    [[-4, 3, -0.7], [4, -2, 0.5]].forEach(([x, y, a]) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(0, -10); g.bezierCurveTo(6, -10, 5, -2, 3.2, 0); g.bezierCurveTo(5, 2, 6, 10, 0, 10); g.bezierCurveTo(-6, 10, -5, 2, -3.2, 0); g.bezierCurveTo(-5, -2, -6, -10, 0, -10);
      g.fillStyle = lgrad(g, -5, 0, 5, 0, ['#ecc88a', '#d2a86a', '#a67a40']); g.fill(); stroke(g, INK, 0.9);
      g.strokeStyle = rgba('#7a5220', 0.5); g.lineWidth = 0.5; for (let k = -8; k <= 8; k += 2.7) { g.beginPath(); g.moveTo(-3.6, k); g.lineTo(3.6, k + 1.2); g.stroke(); } for (const q of [-1.6, 1.6]) { g.beginPath(); g.moveTo(q, -9); g.lineTo(q, 9); g.stroke(); }
      g.restore();
    });
  },
  moringa(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-10, 11); g.quadraticCurveTo(-2, 2, 4, -11); stroke(g, '#7a9a5a', 1.1);
    for (let k = 0; k < 6; k++) { const t = 0.12 + k * 0.15, x = -10 + 14 * t + 2 * t * t, y = 11 - 22 * t; for (const sd of [-1, 1]) { const px = x + sd * 4.2 * (1 - k * 0.07), py = y + sd * 1.8 - 1; ell(g, px, py, 2.6, 1.9, sd > 0 ? '#5f9a4a' : '#72b058', rgba(INK, 0.75), 0.5); } }
    ell(g, 4.6, -12, 2.4, 1.8, '#72b058', rgba(INK, 0.75), 0.5);
    g.save(); g.translate(7, 2); g.rotate(0.25); rrect(g, -1.5, -11, 3, 22, 1.5); g.fillStyle = lgrad(g, -1.5, 0, 1.5, 0, ['#9aba6a', '#6a8a3a']); g.fill(); stroke(g, INK, 0.8); for (let y = -8; y < 10; y += 3.4) ell(g, 0, y, 1.1, 0.9, rgba('#4a6a2a', 0.55)); g.restore();
  },
  mango(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-3, -10); g.bezierCurveTo(8, -13, 14, 0, 8, 8); g.bezierCurveTo(3, 13, -10, 10, -11, 1); g.bezierCurveTo(-11, -5, -8, -9, -3, -10);
    g.fillStyle = rgrad(g, 0, 0, 15, ['#ffe07a', '#f7b52c', '#e8602a'], -5, -5); g.fill(); stroke(g, INK, 0.9);
    ell(g, 7, 5, 5, 4, rgba('#e03a2a', 0.35)); ell(g, -4, -4, 2.6, 1.6, 'rgba(255,255,255,0.5)');
    g.beginPath(); g.moveTo(-3, -10); g.lineTo(-4, -13); stroke(g, '#6a4a2a', 1.5); leaf(g, -4, -13, -0.3, 10, 3.2, '#3f8a3c');
  },
  raffia(g) {
    g.translate(16, 16);
    for (let k = 0; k < 9; k++) { const x = -8 + k * 2; g.beginPath(); g.moveTo(x * 0.35, -3); g.quadraticCurveTo(x * 0.9, 4, x + Math.sin(k) * 1.2, 13); stroke(g, k % 2 ? '#d9c48a' : '#efe0aa', 1.7); }
    for (let k = 0; k < 7; k++) { const x = -6 + k * 2; g.beginPath(); g.moveTo(x * 0.35, -3); g.quadraticCurveTo(x * 0.7, -8, x * 0.9, -13); stroke(g, k % 2 ? '#e6d49a' : '#cdb878', 1.7); }
    g.beginPath(); g.moveTo(-3.2, -13.4); g.lineTo(-7.4, -13.4); g.quadraticCurveTo(-3, -4, -9.6, 13.4); g.lineTo(10, 13.4); g.quadraticCurveTo(3, -4, 6.6, -13.4); g.closePath(); stroke(g, INK, 0.9);
    rrect(g, -4.2, -5.4, 8.4, 4.4, 1.4); g.fillStyle = '#b8683a'; g.fill(); stroke(g, INK, 0.8);
  },
  dragonfruit(g) {
    g.translate(16, 17);
    [[-9, -4, -2.6], [9, -4, -0.5], [-9.5, 4, 2.9], [9.5, 4, 0.25], [-4, -10, -1.9], [4, -10, -1.2], [0, 10.5, 1.57]].forEach(([x, y, a]) => leaf(g, x * 0.72, y * 0.72, a, 6.4, 2.6, '#7ab85a', false));
    g.beginPath(); g.ellipse(0, 0, 9.6, 11, 0, 0, TAU10); g.fillStyle = rgrad(g, 0, 0, 12, ['#ff7ab0', '#e2408a', '#a01a5a'], -3.5, -4); g.fill(); stroke(g, INK, 0.9);
    [[-4, -3, -2.4], [4, -4, -0.8], [-5, 4, 2.6], [5, 3.6, 0.6], [0, 1, -1.57]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, -2); g.quadraticCurveTo(3, 0, 5.4, 0); g.quadraticCurveTo(3, 0.8, 0, 2); g.fillStyle = '#8acc6a'; g.fill(); stroke(g, rgba(INK, 0.7), 0.5); g.restore(); });
  },
  hibiscus(g) {
    g.translate(16, 16);
    leaf(g, -2, 9, 2.5, 9, 3.6, '#3f7a3a'); leaf(g, 2, 9, 0.6, 9, 3.6, '#4a8a44');
    for (let k = 0; k < 5; k++) { const a = k / 5 * TAU10 - 1.57; g.save(); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-7, -4, -7, -13, 0, -12.5); g.bezierCurveTo(7, -13, 7, -4, 0, 0); g.fillStyle = lgrad(g, 0, -12, 0, 0, ['#f04a66', '#d8284a', '#8a1230']); g.fill(); stroke(g, INK, 0.8); g.restore(); }
    ell(g, 0, 0, 3, 3, '#7a0e28'); g.beginPath(); g.moveTo(0, 0); g.lineTo(5, -7); stroke(g, '#f6d23a', 1.8); for (let k = 0; k < 4; k++) ell(g, 3.2 + k * 0.8 + (k % 2), -4.6 - k * 1.1, 0.9, 0.9, '#ffe680', rgba(INK, 0.6), 0.3);
  },
  agave(g) {
    g.translate(16, 25);
    for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.34, L = 19 - Math.abs(k - 4) * 1.6; leaf(g, 0, -2, a, L, 3.2, k % 2 ? '#6fa89a' : '#86bcac'); ell(g, Math.cos(a) * L, -2 + Math.sin(a) * L, 0.7, 0.7, '#4a3a2a'); }
    ell(g, 0, -1, 5.6, 3.4, '#a8c8b0', INK, 0.8);
  },
  jute(g) {
    g.translate(16, 16); g.rotate(-0.25);
    for (let k = 0; k < 8; k++) { const y = -7 + k * 2; g.beginPath(); g.moveTo(-12, y + Math.sin(k) * 0.8); g.bezierCurveTo(-5, y - 2.6, 5, y + 2.6, 12, y - Math.sin(k) * 0.8); stroke(g, k % 2 ? '#c9a86a' : '#a8843e', 2.1); }
    g.beginPath(); g.rect(-12.6, -8.6, 25.2, 17.4); stroke(g, rgba(INK, 0), 0);
    g.beginPath(); g.moveTo(-12.4, -8.4); g.bezierCurveTo(-5, -11, 5, -5.6, 12.4, -8.2); g.lineTo(12.4, 8.4); g.bezierCurveTo(5, 11.4, -5, 5.6, -12.4, 8.2); g.closePath(); stroke(g, INK, 0.9);
    for (const x of [-6, 6]) { rrect(g, x - 1.5, -9.6, 3, 19.4, 1.2); g.fillStyle = '#5fa040'; g.fill(); stroke(g, INK, 0.7); }
  },
  passionfruit(g) {
    g.translate(16, 17);
    g.beginPath(); g.arc(-4, -1, 9.4, 0, TAU10); g.fillStyle = rgrad(g, -4, -1, 10, ['#9a5ab0', '#6a2f7a', '#34123e'], -8, -5); g.fill(); stroke(g, INK, 0.9);
    ell(g, -8, -5, 2.2, 1.4, 'rgba(255,255,255,0.4)');
    ell(g, 6, 4, 7.6, 7.8, '#7a3a8a', INK, 0.9); ell(g, 6, 4, 6.2, 6.4, '#fbf0d8'); ell(g, 6, 4, 5, 5.2, '#f2b82a');
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU10 + 0.3, d = k % 2 ? 3.2 : 1.6; ell(g, 6 + Math.cos(a) * d, 4 + Math.sin(a) * d, 0.75, 1, '#3a2a1a'); }
  },
  starfruit(g) {
    g.translate(16, 16);
    g.save(); g.translate(-4, -1); g.rotate(-0.35);
    g.beginPath(); g.moveTo(0, -12); g.bezierCurveTo(7, -8, 7, 8, 0, 12); g.bezierCurveTo(-7, 8, -7, -8, 0, -12); g.fillStyle = lgrad(g, -6, 0, 6, 0, ['#fbee7a', '#f2d43a', '#c89a1a']); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(0, -11); g.quadraticCurveTo(-2.6, 0, 0, 11); g.moveTo(0, -11); g.quadraticCurveTo(2.8, 0, 0, 11); stroke(g, rgba('#8a6a10', 0.7), 0.7);
    g.restore();
    g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU10 - 1.57, rr = k % 2 ? 3.2 : 7.4; g.lineTo(6.5 + Math.cos(a) * rr, 5 + Math.sin(a) * rr); } g.closePath(); g.fillStyle = '#f8e45a'; g.fill(); stroke(g, INK, 0.9);
    for (let k = 0; k < 5; k++) { const a = k / 5 * TAU10 - 1.57; ell(g, 6.5 + Math.cos(a) * 3, 5 + Math.sin(a) * 3, 0.7, 0.7, '#8a6a1a'); }
  },
  plantain(g) {
    g.translate(15, 15);
    for (let k = 0; k < 4; k++) {
      g.save(); g.rotate(-0.75 + k * 0.42);
      g.beginPath(); g.moveTo(-1.6, -7); g.quadraticCurveTo(-5.6, 5, -1, 15); g.lineTo(1.6, 15); g.quadraticCurveTo(4.6, 4, 1.8, -7); g.closePath();
      g.fillStyle = lgrad(g, -4, 0, 4, 0, k % 2 ? ['#c8dc6a', '#9cc24a', '#6a8f2a'] : ['#d8e07a', '#b0c84a', '#7a9a30']); g.fill(); stroke(g, INK, 0.9);
      g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(-1.4, 5, 0.3, 14); stroke(g, rgba('#4a6a1a', 0.55), 0.6); ell(g, 0.3, 15.2, 1.2, 0.8, '#3a2e1e');
      g.restore();
    }
    rrect(g, -3, -11.5, 6, 6, 1.6); g.fillStyle = '#6a5a34'; g.fill(); stroke(g, INK, 0.8);
  },
  taro(g) {
    g.translate(16, 17);
    gHeart(g, 5, -6, 6, '#4a9a4a', 0.4);
    g.beginPath(); g.ellipse(-2, 3.5, 9.4, 8.4, 0, 0, TAU10); g.fillStyle = rgrad(g, -2, 3.5, 11, ['#b8926a', '#8a6a4a', '#5a4230'], -5, 0); g.fill(); stroke(g, INK, 0.9);
    g.strokeStyle = rgba('#3a2818', 0.6); g.lineWidth = 0.7; for (let k = -1; k <= 2; k++) { g.beginPath(); g.ellipse(-2, 3.5 + k * 2.6, 9.2 * Math.sqrt(Math.max(0.05, 1 - Math.pow(k * 2.6 / 8.4, 2))), 1.6, 0, 0.1, Math.PI - 0.1); g.stroke(); }
    ell(g, -2, -3.2, 4.2, 2.4, '#e2d2ee', INK, 0.8); for (let k = 0; k < 6; k++) ell(g, -4.4 + k * 1, -3.2 + (k % 2 ? 0.6 : -0.5), 0.35, 0.35, '#8a5aa8');
  },
  avocado(g) {
    g.translate(16, 17);
    const pear = (x, y, a, f) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(4, -11, 4, -4, 7.4, 2); g.bezierCurveTo(10, 8, 5, 12, 0, 12); g.bezierCurveTo(-5, 12, -10, 8, -7.4, 2); g.bezierCurveTo(-4, -4, -4, -11, 0, -11); f(); g.restore(); };
    pear(-5, -1, -0.3, () => { g.fillStyle = rgrad(g, 0, 3, 12, ['#5a8a44', '#33582a', '#1c3418'], -3, -2); g.fill(); stroke(g, INK, 0.9); for (let k = 0; k < 9; k++) ell(g, (hash2(k, 1, 9) - 0.5) * 9, hash2(k, 2, 9) * 12 - 3, 0.5, 0.5, rgba('#8ab06a', 0.6)); });
    pear(6, 1, 0.3, () => { g.fillStyle = '#3a6030'; g.fill(); stroke(g, INK, 0.9); g.save(); g.scale(0.82, 0.84); g.translate(0, 0.6); g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(4, -11, 4, -4, 7.4, 2); g.bezierCurveTo(10, 8, 5, 12, 0, 12); g.bezierCurveTo(-5, 12, -10, 8, -7.4, 2); g.bezierCurveTo(-4, -4, -4, -11, 0, -11); g.fillStyle = lgrad(g, 0, -10, 0, 12, ['#eef2a0', '#d6e27a', '#a8c85a']); g.fill(); g.restore(); blob(g, 0, 4.6, 3.9, '#8a5a32', 0.4, -0.3); g.beginPath(); g.arc(0, 4.6, 3.9, 0, TAU10); stroke(g, INK, 0.7); });
  },
  vanilla(g) {
    g.translate(16, 16);
    [[4, 0.2], [8, 0.42], [0.5, 0]].forEach(([x, a]) => { g.save(); g.translate(x, 1); g.rotate(a); g.beginPath(); g.moveTo(-1.3, -12); g.quadraticCurveTo(-2.4, 2, 0, 13); g.quadraticCurveTo(2.4, 2, 1.3, -12); g.closePath(); g.fillStyle = lgrad(g, -2, 0, 2, 0, ['#7a5236', '#4a2e1a', '#2a180c']); g.fill(); stroke(g, INK, 0.8); g.restore(); });
    for (let k = 0; k < 5; k++) { const a = k / 5 * TAU10 - 1.57; g.save(); g.translate(-5.5, -3); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-3.4, -4, 0, -8.4); g.quadraticCurveTo(3.4, -4, 0, 0); g.fillStyle = k % 2 ? '#f3e7c0' : '#fbf4dc'; g.fill(); stroke(g, INK, 0.7); g.restore(); }
    ell(g, -5.5, -2.4, 2.4, 2.9, '#f2d24a', INK, 0.6); ell(g, -5.5, -2, 1, 1.3, '#e8a82a');
  },
  pineapple(g) {
    g.translate(16, 19);
    for (let k = 0; k < 7; k++) leaf(g, 0, -7, -Math.PI / 2 + (k - 3) * 0.36, 10.5 - Math.abs(k - 3) * 1.1, 2.3, k % 2 ? '#4f8f4a' : '#62a65a', false);
    g.beginPath(); g.ellipse(0, 2, 8, 9.6, 0, 0, TAU10); g.fillStyle = rgrad(g, 0, 2, 11, ['#ffd85a', '#e8b830', '#b07a14'], -3, -2); g.fill(); stroke(g, INK, 0.9);
    g.save(); g.beginPath(); g.ellipse(0, 2, 8, 9.6, 0, 0, TAU10); g.clip(); g.strokeStyle = rgba('#7a4a0a', 0.7); g.lineWidth = 0.7;
    for (let k = -6; k <= 6; k++) { g.beginPath(); g.moveTo(k * 4 - 12, -10); g.lineTo(k * 4 + 12, 14); g.moveTo(k * 4 + 12, -10); g.lineTo(k * 4 - 12, 14); g.stroke(); }
    g.restore();
  },
  cinnamon(g) {
    g.translate(16, 16); g.rotate(-0.5);
    [[-4.4, 0.06], [4.4, -0.06], [0, 0]].forEach(([y, a], k) => {
      g.save(); g.translate(0, y); g.rotate(a); rrect(g, -12, -2.9, 24, 5.8, 2.4); g.fillStyle = lgrad(g, 0, -3, 0, 3, ['#d08a52', '#b5693a', '#7a3e1c']); g.fill(); stroke(g, INK, 0.9);
      g.beginPath(); g.moveTo(-10, -0.4); g.lineTo(9, 0.2); stroke(g, rgba('#5a2a10', 0.6), 0.6);
      g.beginPath(); g.arc(12, 0, 2.5, 0, TAU10); g.fillStyle = '#8a4a24'; g.fill(); stroke(g, INK, 0.8); g.beginPath(); g.arc(12, 0, 1.1, 0.4, 5); stroke(g, '#e0a870', 0.8);
      g.restore();
    });
    g.fillStyle = '#e8dcc0'; g.fillRect(-2, -8, 3.2, 16); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(-2, -8, 3.2, 16);
  },
  lychee(g) {
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-5, -13); g.lineTo(-3, -8); g.moveTo(-3, -8); g.lineTo(5, -6); stroke(g, '#6a4a2a', 1.4); leaf(g, -5, -13, 0.1, 10, 3, '#3f8a3c');
    const fr = (x, y, r) => { g.beginPath(); for (let k = 0; k < 18; k++) { const a = k / 18 * TAU10, rr = r + (k % 2 ? 0.55 : -0.25); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fillStyle = rgrad(g, x, y, r, ['#ff8a96', '#e0526a', '#a02040'], x - r * 0.4, y - r * 0.45); g.fill(); stroke(g, INK, 0.8); for (let k = 0; k < 7; k++) ell(g, x + (hash2(k, 3, r * 10) - 0.5) * r * 1.2, y + (hash2(k, 4, r * 10) - 0.5) * r * 1.2, 0.5, 0.5, rgba('#7a1a30', 0.5)); };
    fr(-5.5, 0, 6.6); fr(5, 5, 6.2);
    g.beginPath(); g.arc(5, 5, 6.2, -0.2, 2.6); g.closePath(); g.fillStyle = '#fbf6ee'; g.fill(); stroke(g, INK, 0.7); ell(g, 6.6, 8, 1.6, 1, 'rgba(255,255,255,0.9)');
  },
  coffee(g) {
    g.translate(16, 16);
    leaf(g, -1, -5, -2.75, 11, 4, '#2f7a3a'); leaf(g, 1, -5, -0.4, 11, 4, '#3a8a44');
    g.beginPath(); g.moveTo(0, -12); g.lineTo(0, -3); stroke(g, '#6a4a2a', 1.3);
    [[-5, 2, '#d8302a'], [5, 2.6, '#c02424'], [0, 7.4, '#e04a34'], [0, -1.6, '#b82020']].forEach(([x, y, c]) => { blob(g, x, y, 4.9, c, 0.45, -0.35); g.beginPath(); g.arc(x, y, 4.9, 0, TAU10); stroke(g, INK, 0.8); ell(g, x - 1.6, y - 1.8, 1.2, 0.8, 'rgba(255,255,255,0.55)'); });
  },
  waterspinach(g) {
    g.translate(16, 28);
    [[-6, -1.95, 21], [6, -1.2, 20], [0, -1.57, 24]].forEach(([x, a, L]) => {
      const tx = x * 0.5 + Math.cos(a) * L, ty = Math.sin(a) * L;
      g.beginPath(); g.moveTo(x * 0.5, 0); g.lineTo(tx, ty); stroke(g, INK, 3); stroke(g, '#8ad07a', 1.8);
      g.save(); g.translate(tx, ty + 5); g.rotate(a + Math.PI / 2); g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(4.6, -2, 4.4, 3); g.lineTo(0, 0.6); g.lineTo(-4.4, 3); g.quadraticCurveTo(-4.6, -2, 0, -9); g.fillStyle = lgrad(g, -4, 0, 4, 0, ['#6cc86a', '#3f9a44']); g.fill(); stroke(g, INK, 0.8); g.restore();
    });
    g.fillStyle = '#c8823a'; g.fillRect(-4.6, -6, 9.2, 2); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(-4.6, -6, 9.2, 2);
  },
  pandan(g) {
    g.translate(16, 27);
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.3; g.save(); g.rotate(a + Math.PI / 2); g.beginPath(); g.moveTo(-1.9, 0); g.lineTo(-1.5, -17 + Math.abs(k - 3) * 1.4); g.lineTo(0, -22 + Math.abs(k - 3) * 1.6); g.lineTo(1.5, -17 + Math.abs(k - 3) * 1.4); g.lineTo(1.9, 0); g.closePath(); g.fillStyle = lgrad(g, -2, 0, 2, 0, k % 2 ? ['#9aca4a', '#6a9e2e'] : ['#8abc40', '#5a8e28']); g.fill(); stroke(g, INK, 0.7); g.beginPath(); g.moveTo(0, -1); g.lineTo(0, -18 + Math.abs(k - 3) * 1.5); stroke(g, rgba('#dff0a0', 0.6), 0.5); g.restore(); }
    rrect(g, -4.4, -5.6, 8.8, 4.2, 1.6); g.fillStyle = '#7fae3a'; g.fill(); stroke(g, INK, 0.8); g.beginPath(); g.moveTo(-4, -3.4); g.lineTo(4, -3.6); stroke(g, rgba('#3a5a14', 0.7), 0.6);
  },
  seagrape(g) {
    g.translate(16, 17);
    ell(g, -3, -8, 7, 6, '#5a9a5a', INK, 0.8); g.beginPath(); g.moveTo(-9, -8); g.lineTo(3, -8); stroke(g, rgba('#c83a3a', 0.8), 0.8);
    const d = [[-3, -3], [3, -3], [0, -6], [-5, 2], [0.5, 1], [5.4, 2], [-2.4, 6.4], [3, 6.4], [0.4, 11]];
    d.forEach(([x, y], k) => { const c = k === 1 || k === 6 ? '#9aba5a' : k % 3 ? '#8a4a9a' : '#a05ab0'; blob(g, x + 1, y, 3.5, c, 0.45, -0.35); g.beginPath(); g.arc(x + 1, y, 3.5, 0, TAU10); stroke(g, INK, 0.7); ell(g, x, y - 1.2, 0.9, 0.6, 'rgba(255,255,255,0.5)'); });
  },
});

// ---------------------------------------------------------------- how they grow
// (0,0) is where the plant meets the soil; v runs 0..1 from sowing to just before ripe
Object.assign(GRASSY, { millet: 1, sorghum: 1, sugarcane: 1, lemongrass: 1, jute: 1, pandan: 1, ginger: 1 });
Object.assign(SINGLE_PLANT, { papaya: 1, mango: 1, plantain: 1, agave: 1, pineapple: 1, avocado: 1, lychee: 1, coffee: 1, starfruit: 1, cinnamon: 1, passionfruit: 1, dragonfruit: 1, vanilla: 1, peppercorn: 1, yam: 1 });
Object.assign(REGROW_FROM, { amaranth: 0.42, moringa: 0.45, hibiscus: 0.5, passionfruit: 0.46, vanilla: 0.42, ginger: 0.3, taro: 0.3, waterspinach: 0.4, raffia: 0.45, pineapple: 0.4, dragonfruit: 0.46, peppercorn: 0.46 });
Object.assign(GROW, {
  turmeric(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 3), sh = ripe ? 1 : gPh(v, 0.5, 0.97);
    for (let i = 0; i < n; i++) { const rel = n > 1 ? i / (n - 1) - 0.5 : 0; leaf(g, rel * 2, -1, -Math.PI / 2 + rel * 1.1, (6 + 13 * s) * (1 - Math.abs(rel) * 0.25), 1.6 + 2.6 * s, i % 2 ? '#5fae3e' : '#6cbc48'); }
    if (sh > 0) [[-3.4, 1, 0.5, 0.8], [3.2, 1.2, -0.4, 0.8], [0, 0.6, 0, 1]].forEach(([x, y, a, q]) => { const r = (1 + 2.2 * sh) * q; g.save(); g.translate(x * sh, y); g.rotate(a); ell(g, 0, 0, r * 1.25, r * 0.8, mix('#e8c890', '#e8961e', gSm(sh)), INK, 0.5); g.restore(); });
  },
  millet(g, v, ripe) { gCereal(g, v, ripe, { n: 4, h: 23, green: '#7aa840', gold: '#b8a850', eg: '#a8c860', ec: '#e3cd7a', nod: 0.95, el: 10 }); },
  sorghum(g, v, ripe) { gCereal(g, v, ripe, { n: 3, h: 25, green: '#7aa040', gold: '#a89a50', eg: '#a8b85a', ec: '#b5633a', nod: 0.2, el: 8.5 }); },
  cassava(g, v, ripe) {
    const s = gFol(v), h = 3 + 17 * s, tb = ripe ? 1 : gPh(v, 0.78, 1), n = 1 + Math.round(s * 4);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0.6, -h); stroke(g, INK, 2); stroke(g, '#a88a66', 1.2);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.0), y0 = -h * (i % 2 ? 0.72 : 0.95), L = 3 + 5 * s, x = Math.cos(a) * L, y = y0 + Math.sin(a) * L;
      g.beginPath(); g.moveTo(0.4, y0); g.lineTo(x, y); stroke(g, '#c8504a', 0.6);
      gPalmate(g, x, y, a, 2.6 + 4.6 * s, i % 2 ? '#4a9440' : '#58a64c', 5);
    }
    if (tb > 0) [[-5.2, 1.3, -0.3], [5, 1.6, 0.3]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); ell(g, 0, 0, 3.6 * (0.6 + 0.4 * tb), 1.5, '#a0714a', INK, 0.5); g.restore(); });
  },
  yam(g, v, ripe) {
    const s = gFol(v), h = 3 + 22 * s, sh = ripe ? 1 : gPh(v, 0.6, 0.97);
    gPost(g, 0, 27, 1.6);
    gTwine(g, h, '#6a9a4a', 2.4);
    for (let k = 0; k < Math.round(s * 8); k++) { const y = -3.5 - k * 2.9; if (-y < h + 1) gHeart(g, (k % 2 ? 3.6 : -3.6), y, 1.8 + 1.6 * s, k % 3 ? '#5aa04a' : '#6ab058', k % 2 ? -0.5 : 0.5); }
    if (sh > 0) gCrown(g, 0, 1, 1 + 3.4 * sh, mix('#c8a8c8', '#8a4aa0', gSm(sh)), ripe);
  },
  bokchoy(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), hd = ripe ? 1 : gPh(v, 0.45, 0.95), P = [];
    for (let i = 0; i < n; i++) { const a = gFan(i, n, 0.4 + 0.55 * s), L = 3 + 8 * s; P.push([Math.cos(a) * L, -1 + Math.sin(a) * L, a]); }
    P.forEach(([x, y, a], i) => { g.save(); g.translate(x, y); g.rotate(a); ell(g, 1.5 * s, 0, 2 + 3.2 * s, 1.4 + 2.2 * s, i % 2 ? '#3f8f44' : '#4c9e50', shade('#3f8f44', -0.45), 0.45); g.restore(); });
    P.forEach(([x, y]) => { g.beginPath(); g.moveTo(0, -0.5); g.lineTo(x, y); stroke(g, '#9aa880', 1.8 + 1.6 * hd); stroke(g, '#f4f8e8', 1 + 1.6 * hd); });
    if (hd > 0.3) ell(g, 0, -1.2, 2 + 2.4 * hd, 1.6 + 1.4 * hd, '#f4f8e8', INK, 0.45);
  },
  amaranth(g, v, ripe) {
    const s = gFol(v), h = 2 + 12 * s, n = 3 + Math.round(s * 5), pl = ripe ? 1 : gPh(v, 0.6, 0.95);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -h); stroke(g, '#a83a6a', 1.2);
    for (let i = 0; i < n; i++) leaf(g, 0, -h * (0.25 + 0.65 * i / n), i % 2 ? -0.5 : Math.PI + 0.5, 4 + 5 * s, 1.6 + 2 * s, i % 3 ? '#8a3a5e' : '#5f9a3e');
    if (pl > 0) for (let k = 0; k < 5; k++) ell(g, (k % 2 ? 1 : -1) * k * 0.4, -h - 1 - k * 1.7 * pl, (2.6 - k * 0.4) * pl + 0.4, 1.5 * pl + 0.4, k % 2 ? '#c2477a' : '#d85a8c', rgba(INK, 0.5), 0.3);
  },
  sugarcane(g, v, ripe) {
    const n = 1 + Math.round(gPh(v, 0.2, 0.55) * 2), h = 5 + 22 * gSm(gPh(v, 0.14, 0.8)), rp = ripe ? 1 : gPh(v, 0.8, 1), col = mix('#9ccf5a', '#cfc860', rp);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, hh = h * (1 - Math.abs(rel) * 0.2), ch = hh * 0.66;
      g.save(); g.translate(rel * 5.5, 0); g.rotate(rel * 0.28);
      g.fillStyle = col; g.fillRect(-1.1, -ch, 2.2, ch); g.strokeStyle = INK; g.lineWidth = 0.45; g.strokeRect(-1.1, -ch, 2.2, ch);
      for (let y = -3; y > -ch; y -= 3.6) { g.beginPath(); g.moveTo(-1.1, y); g.lineTo(1.1, y); stroke(g, '#6a8a3a', 0.5); }
      for (const k of [-0.95, -0.35, 0.3, 0.9]) leaf(g, 0, -ch, -Math.PI / 2 + k, hh * 0.5, 1.2, k > 0 ? '#5da33c' : '#6ab046', false);
      g.restore();
    }
  },
  guava(g, v, ripe) { gOrch(g, v, ripe, '#4a9a44', { p: '#ffffff', m: '#f6eec0', fs: 2.3, r: 2.3, g: '#7ab04a', mid: '#c8d060', c: '#f2b08a' }, '#a88a6a'); },
  lemongrass(g, v, ripe) {
    const s = gFol(v), n = 4 + Math.round(s * 7), rp = ripe ? 1 : gPh(v, 0.7, 1);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, L = (6 + 15 * s) * (1 - Math.abs(rel) * 0.3), a = -Math.PI / 2 + rel * 1.5;
      g.beginPath(); g.moveTo(rel * 2, -1); g.quadraticCurveTo(rel * 2 + Math.cos(a) * L * 0.6, -1 + Math.sin(a) * L * 0.95, rel * 6 + Math.cos(a) * L, -1 + Math.sin(a) * L * 0.72);
      stroke(g, shade('#8fbf4a', -0.4), 1.5 + 0.4 * s); stroke(g, i % 2 ? '#8fbf4a' : '#a8d060', 0.8 + 0.4 * s);
    }
    if (rp > 0) for (const x of [-1.7, 0, 1.7]) { rrect(g, x - 0.9, -4 * rp - 0.5, 1.8, 4 * rp + 1, 0.8); g.fillStyle = '#eef0c8'; g.fill(); stroke(g, rgba(INK, 0.6), 0.35); }
  },
  papaya(g, v, ripe) {
    const s = gFol(v), h = 4 + 17 * s, n = 3 + Math.round(s * 4);
    g.beginPath(); g.moveTo(-1.5, 0); g.lineTo(-0.9, -h); g.lineTo(0.9, -h); g.lineTo(1.6, 0); g.closePath(); g.fillStyle = lgrad(g, -1.5, 0, 1.5, 0, ['#d0c2a2', '#a8987a']); g.fill(); stroke(g, INK, 0.5);
    for (let y = -2.5; y > -h + 2; y -= 2.6) { g.beginPath(); g.moveTo(-1, y); g.lineTo(1, y - 0.6); stroke(g, rgba('#6a5a40', 0.6), 0.35); }
    const o = { p: '#fff6d0', m: '#f2d23a', fs: 1.8, r: 1, g: '#5a9a3a', mid: '#c8b83a', c: '#f59a3c', draw(g2, x, y, r, col) { ell(g2, x, y, 1.6 * r + 0.3, 2.7 * r + 0.3, col, INK, 0.45); } };
    if (h > 12) [[-2.3, 3.6], [2.3, 3.2], [0, 5.6], [-1.9, 7.8]].forEach(([x, y], k) => gSet(g, x, -h + y, gK(v, k, 4), ripe, o));
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.3), L = 4 + 6 * s, x = Math.cos(a) * L, y = -h + Math.sin(a) * L;
      g.beginPath(); g.moveTo(0, -h); g.lineTo(x, y); stroke(g, '#8aa85a', 0.7);
      gPalmate(g, x, y, a, 3 + 4.4 * s, i % 2 ? '#4f9a3a' : '#5eaa46', 5);
    }
  },
  peppercorn(g, v, ripe) {
    const s = gFol(v), h = 3 + 23 * s;
    gPost(g, 0, 28, 2);
    gTwine(g, h, '#4a7a2a', 2.6);
    for (let k = 0; k < Math.round(s * 9); k++) { const y = -4 - k * 2.6; if (-y < h + 1) gHeart(g, (k % 2 ? 1 : -1) * (3 + (k % 3) * 0.5), y, 1.6 + 1.4 * s, k % 2 ? '#3e8a33' : '#4a9a3e', k % 2 ? -0.5 : 0.5); }
    const o = { p: '#f0f4d0', m: '#d8e0a0', fs: 1.6, r: 1, g: '#6aaa3a', mid: '#d8a030', c: '#b8302a', draw(g2, x, y, r, col) { for (let j = 0; j < 5; j++) ell(g2, x + (j % 2 ? 0.5 : -0.5), y + j * 1.5 * r, 0.9 * r + 0.2, 0.9 * r + 0.2, col, rgba(INK, 0.6), 0.3); } };
    [[-5, -9], [5, -13], [-4.6, -18], [4.6, -22]].forEach(([x, y], k) => { if (-y < h) gSet(g, x, y, gK(v, k, 4), ripe, o); });
  },
  okra(g, v, ripe) {
    const s = gFol(v), h = 3 + 18 * s, n = 2 + Math.round(s * 4);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -h); stroke(g, INK, 2); stroke(g, '#6a9a3a', 1.2);
    for (let i = 0; i < n; i++) { const sd = i % 2 ? 1 : -1; gPalmate(g, sd, -h * (0.25 + 0.6 * i / n), sd > 0 ? -0.5 : Math.PI + 0.5, 3 + 4 * s, i % 3 ? '#4f9a3a' : '#5aa846', 3); }
    const o = { p: '#f6e8a0', m: '#8a2a4a', fs: 2.4, r: 1, g: '#9aca5a', c: '#6fa83a', draw(g2, x, y, r, col) {
      g2.beginPath(); g2.moveTo(x - 1.1 * r, y + 2 * r); g2.lineTo(x, y - 3.4 * r); g2.lineTo(x + 1.1 * r, y + 2 * r); g2.quadraticCurveTo(x, y + 3 * r, x - 1.1 * r, y + 2 * r); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.45);
      g2.beginPath(); g2.moveTo(x, y - 3 * r); g2.lineTo(x, y + 2.2 * r); stroke(g2, shade(col, -0.3), 0.3);
    } };
    [[3.4, -8], [-3.4, -12], [3, -16.5], [-2.6, -20]].forEach(([x, y], k) => { if (-y < h + 1) gSet(g, x, y, gK(v, k, 4), ripe, o); });
  },
  ginger(g, v, ripe) {
    const s = gFol(v), n = 1 + Math.round(s * 3), sh = ripe ? 1 : gPh(v, 0.55, 0.97);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, x = rel * 5, hh = (5 + 15 * s) * (1 - Math.abs(rel) * 0.25), dx = rel * hh * 0.25, m = Math.floor(hh / 3.2);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + dx, -hh); stroke(g, '#6aa04a', 1);
      for (let k = 0; k < m; k++) { const t = (k + 1) / (m + 0.4); leaf(g, x + dx * t, -hh * t, k % 2 ? -0.5 : Math.PI + 0.5, 3 + 3 * s, 1 + 0.6 * s, k % 2 ? '#5a9e3e' : '#68ae4a', false); }
      leaf(g, x + dx, -hh, -Math.PI / 2 + rel * 0.4, 3 + 3 * s, 1 + 0.5 * s, '#72b852', false);
    }
    if (sh > 0) { [[-3, 0.9], [0, 1.3], [3.2, 0.8], [1.4, -0.3]].forEach(([x, y]) => ell(g, x * sh, y, 0.8 + 1.8 * sh, 0.7 + 1.3 * sh, mix('#f2e6cc', '#e0c088', sh), INK, 0.45)); if (sh > 0.6) ell(g, 1.6, -1.5, 0.6, 0.5, '#e88a9a'); }
  },
  peanut(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), pd = ripe ? 1 : gPh(v, 0.78, 1), fl = gPh(v, 0.5, 0.6) * (1 - gPh(v, 0.74, 0.84));
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 0.6 + 0.7 * s), L = 3 + 6 * s, x = Math.cos(a) * L, y = -1 + Math.sin(a) * L, c = i % 2 ? '#5aa040' : '#68b04c';
      g.beginPath(); g.moveTo(0, -1); g.lineTo(x, y); stroke(g, '#6a9a4a', 0.6);
      for (const k of [-1, 1]) { leaf(g, x, y, a + k * 0.75, 2 + 2.2 * s, 1 + 1.2 * s, c, false); leaf(g, x - Math.cos(a) * 1.6, y - Math.sin(a) * 1.6, a + k * 1.25, 2 + 2 * s, 1 + 1.1 * s, shade(c, -0.06), false); }
    }
    if (fl > 0 && !ripe) [[-3, -3.4], [3.6, -4.4]].forEach(([x, y]) => gFlower(g, x, y, 1.9, '#f6d028', '#e8882a', fl, 4));
    if (pd > 0) [[-5, 1.4, 0.3], [4.6, 1.6, -0.3], [0.4, 2.4, 0.1]].forEach(([x, y, a], k) => { if (pd < k * 0.3) return; g.save(); g.translate(x, y); g.rotate(a); ell(g, -1.1, 0, 1.6, 1.25, '#d2a86a', INK, 0.45); ell(g, 1.1, 0, 1.6, 1.25, '#d2a86a', INK, 0.45); ell(g, 0, 0, 1.2, 0.9, '#d2a86a'); g.restore(); });
  },
  moringa(g, v, ripe) {
    const s = gFol(v), h = 3 + 15 * s, n = 2 + Math.round(s * 4);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -h); stroke(g, INK, 2.2); stroke(g, '#b0a080', 1.4);
    if (ripe || v > 0.82) for (const x of [-3.4, 3]) { g.beginPath(); g.moveTo(x * 0.4, -h * 0.85); g.lineTo(x, -h * 0.85 + 8.5); stroke(g, INK, 1.5); stroke(g, '#8aa84a', 0.9); }
    for (let i = 0; i < n; i++) gFrond(g, 0, -h * (0.6 + 0.4 * ((i * 7) % 3) / 2), gFan(i, n, 1.25), 5 + 8 * s, i % 2 ? '#5f9a4a' : '#72b058', 2 + Math.round(s * 2), 0.9);
  },
  mango(g, v, ripe) {
    gOrch(g, v, ripe, '#3f8a3c', { p: '#fbf0c0', m: '#e8c040', fs: 2, r: 1, g: '#6a9a3a', mid: '#e8c040', c: '#f08a3a', draw(g2, x, y, r, col, rp) { g2.save(); g2.translate(x, y + 1.6 * r); g2.rotate(0.25); ell(g2, 0, 0, 2 * r + 0.3, 2.8 * r + 0.3, col, INK, 0.45); if (rp > 0.6) ell(g2, 0.6, 0.8, 1 * r, 1.2 * r, rgba('#e03a2a', 0.45)); g2.restore(); g2.beginPath(); g2.moveTo(x, y - 1.5); g2.lineTo(x, y - 1.2 * r + 0.6); stroke(g2, '#6a5a3a', 0.4); } }, '#7a5a3e', 7);
  },
  raffia(g, v, ripe) {
    const s = gFol(v), th = 2 + 5 * s, n = 2 + Math.round(s * 4), rp = ripe ? 1 : gPh(v, 0.75, 1);
    rrect(g, -1.7, -th, 3.4, th + 0.5, 0.8); g.fillStyle = '#8a6a42'; g.fill(); stroke(g, INK, 0.5);
    for (let y = -1.5; y > -th; y -= 1.8) { g.beginPath(); g.moveTo(-1.7, y); g.lineTo(1.7, y - 0.9); stroke(g, rgba('#4a3018', 0.6), 0.35); }
    for (let i = 0; i < n; i++) gFrond(g, 0, -th, gFan(i, n, 1.15), (7 + 13 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.08), i % 2 ? '#6a9a3a' : '#7aac46', 3 + Math.round(s * 3), 0.75);
    if (rp > 0) for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo((k - 2) * 1.1, -th + 0.5); g.lineTo((k - 2) * 2, -th + 1 + 5 * rp); stroke(g, k % 2 ? '#e6d6a0' : '#d2bc7c', 0.8); }
  },
  dragonfruit(g, v, ripe) {
    const s = gFol(v), h = 3 + 15 * s, k = gPh(s, 0.5, 1);
    gPost(g, 0, 18, 2.2);
    g.beginPath(); g.moveTo(1.6, 0); g.lineTo(1.6, -h); stroke(g, INK, 3.2); stroke(g, '#4f9a5a', 2.2);
    const o = { p: '#fffbe8', m: '#f2e890', fs: 2.8, n: 8, r: 2.5, g: '#7ab86a', mid: '#e890b0', c: '#e2408a', draw(g2, x, y, r, col) { ell(g2, x, y, r * 0.85, r * 1.1, col, INK, 0.45); if (r > 1.4) for (const q of [-1, 0, 1]) leaf(g2, x + q * r * 0.5, y + (q ? 0 : -r * 0.3), 1.57 + q * 0.6, r * 0.7, r * 0.22, '#8acc6a', false); } };
    if (k > 0) [[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(([sd, j], q) => {
      const tx = sd * (8 + 3 * j) * k, ty = -h + (5 + 4 * j) * k;
      g.beginPath(); g.moveTo(1.6, -h + 1); g.quadraticCurveTo(sd * (5 + 3 * j) * k, -h - 4 + j * 1.5, tx, ty); stroke(g, INK, 3); stroke(g, j ? '#58a662' : '#66b46e', 2);
      if (k > 0.8) gSet(g, tx, ty + 2, gK(v, q, 4), ripe, o);
    });
  },
  hibiscus(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), bl = ripe ? 1 : gPh(v, 0.7, 0.98), bud = gPh(v, 0.5, 0.7), tips = [];
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 0.9), L = 4 + 10 * s, x = Math.cos(a) * L, y = Math.sin(a) * L;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y); stroke(g, '#8a3a3a', 0.8);
      leaf(g, x * 0.5, y * 0.5, a + (i % 2 ? 0.8 : -0.8), 3 + 3 * s, 1.2 + 1.3 * s, '#3f7a3a'); leaf(g, x, y, a, 3 + 3.5 * s, 1.3 + 1.4 * s, '#4a8a44');
      if (i % 2 === 0) tips.push([x, y]);
    }
    tips.forEach(([x, y]) => { if (bl > 0) gFlower(g, x, y - 1, 3.4, '#d8284a', '#f6d23a', bl, 5); else if (bud > 0) ell(g, x, y - 1, 0.7 + 0.5 * bud, 1 + 0.8 * bud, '#a82040', rgba(INK, 0.5), 0.3); });
  },
  agave(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 6), rp = ripe ? 1 : gPh(v, 0.7, 1);
    for (let i = 0; i < n; i++) { const a = gFan(i, n, 1.3), L = (5 + 13 * s) * (1 - Math.abs(i - (n - 1) / 2) / n * 0.5); leaf(g, 0, -1.5, a, L, 1.4 + 2.2 * s, i % 2 ? '#6fa89a' : '#82b8a8'); ell(g, Math.cos(a) * L, -1.5 + Math.sin(a) * L, 0.4, 0.4, '#4a3a2a'); }
    if (rp > 0) { ell(g, 0, -1.6, 2 + 3 * rp, 1.6 + 2.2 * rp, '#b8d0b0', INK, 0.5); g.beginPath(); g.moveTo(-1.5 * rp, -3); g.lineTo(1.5 * rp, -0.4); g.moveTo(1.5 * rp, -3); g.lineTo(-1.5 * rp, -0.4); stroke(g, rgba('#5a7a6a', 0.6), 0.35); }
  },
  jute(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(gPh(v, 0.2, 0.5) * 2), h = 5 + 22 * gSm(gPh(v, 0.14, 0.75)), gold = ripe ? 1 : gPh(v, 0.82, 1), fl = gPh(v, 0.6, 0.7);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, x = rel * 4.5, hh = h * (1 - Math.abs(rel) * 0.15), dx = rel * hh * 0.22, m = Math.floor(hh / 4.5);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + dx, -hh); stroke(g, mix('#5fa040', '#c9a86a', gold * 0.85), 1.1);
      for (let k = 0; k < m; k++) { const t = (k + 1.5) / (m + 1.5); leaf(g, x + dx * t, -hh * t, k % 2 ? -0.6 : Math.PI + 0.6, 3 + 2.5 * s, 1.1, mix('#5fa040', '#a8a050', gold * 0.6), false); }
      if (fl > 0 && gold < 1) ell(g, x + dx, -hh, 0.9, 0.9, '#f6d028', rgba(INK, 0.5), 0.3);
    }
  },
  passionfruit(g, v, ripe) {
    const s = gFol(v), up = Math.min(21, 3 + 20 * s), k = gPh(s, 0.6, 1);
    [-9, 9].forEach(x => gPost(g, x, 23, 1.8));
    for (const y of [-21, -13]) { g.beginPath(); g.moveTo(-9, y); g.lineTo(9, y); stroke(g, '#8a8a8a', 0.5); }
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(1.5, -up * 0.5, 0, -up); if (k > 0) { g.moveTo(-9 * k, -21); g.quadraticCurveTo(0, -22.5, 9 * k, -21); } stroke(g, INK, 1.9); stroke(g, '#5a8a3a', 1.1);
    [[-1.5, -6], [1.5, -11], [-1.5, -16], [-5.6, -21.5], [5.6, -21.5], [0, -22.5], [-3, -13], [3, -18]].slice(0, Math.round(s * 8)).forEach(([x, y], i) => gPalmate(g, x, y, -Math.PI / 2 + (i % 2 ? 0.6 : -0.6), 3 + 2 * s, i % 2 ? '#4f9a3a' : '#5eaa46', 3));
    const o = { p: '#f4f0ff', m: '#6a3aa8', fs: 2.8, n: 8, r: 2.4, g: '#7ab04a', mid: '#9a6a8a', c: '#6a2f7a' };
    if (k > 0.6) [[-5.4, -17], [5.2, -16.6], [0, -18], [-7, -9.6]].forEach(([x, y], q) => { g.beginPath(); g.moveTo(x, y - 2.4); g.lineTo(x, -21); stroke(g, '#5a8a3a', 0.4); gSet(g, x, y, gK(v, q, 4), ripe, o); });
  },
  starfruit(g, v, ripe) {
    gOrch(g, v, ripe, '#5a9a3a', { p: '#f6c8e0', m: '#c85a9a', fs: 2, r: 1, g: '#8aba4a', mid: '#c8cc4a', c: '#f2d43a', draw(g2, x, y, r, col) { ell(g2, x, y + r, 1.5 * r + 0.3, 2.5 * r + 0.3, col, INK, 0.45); g2.beginPath(); g2.moveTo(x - 0.5 * r, y - 1.2 * r); g2.lineTo(x - 0.5 * r, y + 3.2 * r); g2.moveTo(x + 0.5 * r, y - 1.2 * r); g2.lineTo(x + 0.5 * r, y + 3.2 * r); stroke(g2, shade(col, -0.3), 0.3); } }, '#8a6a4a');
  },
  plantain(g, v, ripe) {
    const s = gFol(v), h = 4 + 15 * s, n = 2 + Math.round(s * 4), bn = ripe ? 1 : gPh(v, 0.7, 0.97), rp = ripe ? 1 : gPh(v, 0.86, 1);
    g.beginPath(); g.moveTo(-1.7, 0); g.lineTo(-1, -h); g.lineTo(1, -h); g.lineTo(1.8, 0); g.closePath(); g.fillStyle = lgrad(g, -1.7, 0, 1.8, 0, ['#b8cc80', '#7a9a4a']); g.fill(); stroke(g, INK, 0.5);
    for (let i = 0; i < n; i++) leaf(g, 0, -h, gFan(i, n, 1.2), 6 + 10 * s, 2 + 2.6 * s, i % 2 ? '#4f9a38' : '#5fae44');
    if (bn > 0) {
      g.beginPath(); g.moveTo(0.6, -h + 1); g.quadraticCurveTo(4.6, -h + 1, 5, -h + 4 + 6 * bn); stroke(g, '#6a8a3a', 0.9);
      for (let k = 0; k < 3; k++) for (const j of [-1, 0, 1]) { g.save(); g.translate(5 + j * 1.3, -h + 4.6 + k * 2.3 * bn); g.rotate(j * 0.4); ell(g, 0, 0, 0.8, 1.7 * bn + 0.3, mix('#6aaa3a', '#b8cc4a', rp), rgba(INK, 0.6), 0.3); g.restore(); }
      ell(g, 5, -h + 5 + 7.4 * bn, 0.9, 1.3, '#7a2a4a', rgba(INK, 0.6), 0.3);
    }
  },
  taro(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 3), sh = ripe ? 1 : gPh(v, 0.55, 0.97);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 0.75), L = (5 + 13 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.12), x = Math.cos(a) * L, y = Math.sin(a) * L;
      g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(x * 0.3, y * 0.8, x, y); stroke(g, '#9a86a8', 0.9);
      gHeart(g, x, y + 1, 2.2 + 3.2 * s, i % 2 ? '#4a9a4a' : '#5aac56', (a + Math.PI / 2) * 0.6);
    }
    if (sh > 0) { const r = 1 + 3.2 * sh; gCrown(g, 0, 1, r, mix('#c8b8a0', '#8a6a52', gSm(sh)), ripe); if (sh > 0.5) { g.beginPath(); g.arc(0, 1, r * 0.6, Math.PI + 0.3, -0.3); stroke(g, rgba('#3a2818', 0.6), 0.35); } }
  },
  avocado(g, v, ripe) {
    gOrch(g, v, ripe, '#3f8a3c', { p: '#e8f0b0', m: '#c8d060', fs: 1.9, r: 1, g: '#7aaa4a', c: '#33582a', draw(g2, x, y, r, col) { g2.beginPath(); g2.moveTo(x, y - 1.6 * r); g2.bezierCurveTo(x + 1 * r, y - 1.6 * r, x + 2.4 * r, y + 1.6 * r, x, y + 3.4 * r); g2.bezierCurveTo(x - 2.4 * r, y + 1.6 * r, x - 1 * r, y - 1.6 * r, x, y - 1.6 * r); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.45); } }, '#7a6a52', 7);
  },
  vanilla(g, v, ripe) {
    const s = gFol(v), h = 3 + 22 * s;
    gPost(g, 0, 27, 2.2);
    gTwine(g, h, '#6aa04a', 1.8);
    for (let k = 0; k < Math.floor(h / 3.6); k++) { const sd = k % 2 ? 1 : -1; leaf(g, sd, -2.5 - k * 3.6, sd > 0 ? -0.3 : Math.PI + 0.3, 4 + 1.5 * s, 1.5, k % 3 ? '#5a9a4a' : '#68aa56'); }
    const o = { p: '#f3e7c0', m: '#f2d23a', fs: 2.8, n: 5, r: 1, g: '#8aba4a', mid: '#8a8a3a', c: '#5a3a22', draw(g2, x, y, r, col) { for (const j of [-0.9, 0, 0.9]) { g2.beginPath(); g2.moveTo(x + j, y - 1); g2.quadraticCurveTo(x + j * 1.6, y + 3 * r, x + j * 2, y + 6.5 * r); stroke(g2, INK, 1.5); stroke(g2, col, 0.9); } } };
    [[4.8, -9], [-4.8, -14], [4.4, -20]].forEach(([x, y], k) => { if (-y < h) gSet(g, x, y, gK(v, k, 3), ripe, o); });
  },
  pineapple(g, v, ripe) {
    const s = gFol(v), n = 4 + Math.round(s * 6), fr = ripe ? 1 : gPh(v, 0.6, 0.95), rp = ripe ? 1 : gSm(gPh(v, 0.86, 1.02));
    for (let i = 0; i < n; i++) leaf(g, 0, -1, gFan(i, n, 1.25), (5 + 10 * s) * (1 - Math.abs(i - (n - 1) / 2) / n * 0.4), 1 + 1.5 * s, i % 2 ? '#4f8f4a' : '#5fa058', false);
    if (fr <= 0) return;
    const r = 1 + 3.2 * gSm(fr), cy = -4.5 - r * 1.2, col = mix('#7aa84a', '#e8b830', rp);
    g.beginPath(); g.moveTo(0, -1.5); g.lineTo(0, cy + r); stroke(g, '#6a8a4a', 1.4);
    for (const k of [-0.7, 0, 0.7]) leaf(g, 0, cy - r * 1.1, -Math.PI / 2 + k, r * 1.5, r * 0.42, '#4f8f4a', false);
    ell(g, 0, cy, r, r * 1.3, col, INK, 0.5);
    if (r > 2.4) { g.save(); g.beginPath(); g.ellipse(0, cy, r, r * 1.3, 0, 0, TAU10); g.clip(); g.strokeStyle = rgba(shade(col, -0.5), 0.7); g.lineWidth = 0.3; for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(k * 1.6 - 5, cy - 6); g.lineTo(k * 1.6 + 5, cy + 6); g.moveTo(k * 1.6 + 5, cy - 6); g.lineTo(k * 1.6 - 5, cy + 6); g.stroke(); } g.restore(); }
  },
  cinnamon(g, v, ripe) {
    const sc = gTreelet(g, v, '#3f8a3c', 7, '#9a5a32'), fl = ripe ? 1 : gPh(v, 0.7, 0.95);
    if (sc < 0.5) return;
    if (fl > 0) TREELET_SPOTS.forEach(([x, y], k) => leaf(g, x * sc, y * sc, -1.2 + k, 3.6 * fl, 1.5 * fl, k % 2 ? '#d86a3a' : '#e8904a', false));       // the young leaves come out red
    if (ripe) for (const k of [-1, 1]) { g.save(); g.translate(k * 5.4, 0.6); g.rotate(k * 0.5); rrect(g, -3.2, -0.9, 6.4, 1.8, 0.9); g.fillStyle = '#b5693a'; g.fill(); stroke(g, INK, 0.4); g.restore(); }
  },
  lychee(g, v, ripe) {
    gOrch(g, v, ripe, '#3f8a3c', { p: '#f0f4d8', m: '#d8e0a0', fs: 1.8, r: 1, g: '#8aba5a', mid: '#e8a070', c: '#e0526a', draw(g2, x, y, r, col) { for (const [dx, dy] of [[-1.1, 0.6], [1.1, 0.8], [0, 2.4]]) { ell(g2, x + dx * r, y + dy * r, 1.35 * r + 0.2, 1.35 * r + 0.2, col, INK, 0.4); } } }, '#7a5a42', 7);
  },
  coffee(g, v, ripe) {
    gOrch(g, v, ripe, '#2f7a3a', { p: '#ffffff', m: '#f6eec0', fs: 2, n: 5, r: 1, g: '#6aaa3a', mid: '#e8b03a', c: '#d8302a', draw(g2, x, y, r, col) { for (const dx of [-1.1, 1.1]) ell(g2, x + dx * r, y + 0.8 * r, 1.2 * r + 0.2, 1.3 * r + 0.2, col, INK, 0.4); } }, '#6a4a32', 6.2);
  },
  waterspinach(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 5), fl = ripe ? 1 : gPh(v, 0.72, 0.96);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.25), L = 3 + 9 * s, x = Math.cos(a) * L, y = -0.5 + Math.sin(a) * L * 0.75;
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(x * 0.5, y * 1.1, x, y); stroke(g, '#3a7a3a', 1.5); stroke(g, '#8ad07a', 0.8);
      leaf(g, x * 0.5, y * 0.6, a + (i % 2 ? 0.9 : -0.9), 2.5 + 2.5 * s, 0.9 + s, '#4aa850');
      leaf(g, x, y, a, 3 + 3.5 * s, 1 + 1.4 * s, i % 2 ? '#3f9a44' : '#58b85a');
    }
    if (fl > 0) [[-5, -6], [4, -8], [0, -10.5]].forEach(([x, y]) => gFlower(g, x * s, y * s, 2.1, '#fbeef6', '#c86aa8', fl, 5));
  },
  pandan(g, v, ripe) {
    const s = gFol(v), n = 4 + Math.round(s * 7), th = 4.5 * gPh(v, 0.4, 1), w = 0.5 + 0.5 * s;
    if (th > 0.5) for (const x of [-2.4, 0, 2.4]) { g.beginPath(); g.moveTo(0, -th); g.lineTo(x, 0.3); stroke(g, INK, 1.6); stroke(g, '#b0a070', 0.9); }
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, a = -Math.PI / 2 + rel * 2.1, L = (6 + 14 * s) * (1 - Math.abs(rel) * 0.25), c = i % 2 ? '#7fae3a' : '#8ebe46';
      g.beginPath(); g.moveTo(0, -th); g.quadraticCurveTo(Math.cos(a) * L * 0.7, -th + Math.sin(a) * L * 0.95, Math.cos(a) * L, -th + Math.sin(a) * L * 0.6 + Math.abs(rel) * 4);
      stroke(g, shade(c, -0.45), 2.3 * w); stroke(g, c, 1.4 * w);
    }
  },
  seagrape(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.05), L = 3 + 8 * s, x = Math.cos(a) * L, y = -1 + Math.sin(a) * L, c = i % 2 ? '#5a9a5a' : '#68aa64';
      g.beginPath(); g.moveTo(0, -0.5); g.lineTo(x, y); stroke(g, '#8a5a4a', 0.8);
      ell(g, x * 0.55, y * 0.55 - 1, 1.6 + 1.8 * s, 1.4 + 1.6 * s, shade(c, -0.08), shade(c, -0.45), 0.4);
      ell(g, x, y, 2 + 2.4 * s, 1.8 + 2.2 * s, c, shade(c, -0.45), 0.45); g.beginPath(); g.moveTo(x - 1.6 * s, y); g.lineTo(x + 1.6 * s, y); stroke(g, rgba('#c83a3a', 0.6), 0.3);
    }
    const o = { p: '#f4f8e0', m: '#e8e8a0', fs: 1.8, r: 1, g: '#9aca6a', mid: '#b88aa8', c: '#8a4a9a', draw(g2, x, y, r, col) { for (let j = 0; j < 5; j++) ell(g2, x + (j < 4 ? (j % 2 ? 0.9 : -0.9) * r : 0), y + j * 1.25 * r, 1.05 * r + 0.2, 1.05 * r + 0.2, col, rgba(INK, 0.6), 0.3); } };
    [[-4.6, -4], [4.6, -5.5], [0, -8]].forEach(([x, y], k) => gSet(g, x * (0.5 + 0.5 * s), y * (0.5 + 0.5 * s), gK(v, k, 3), ripe, o));
  },
});
;(window.__stage = window.__stage || []).push('art10.js loaded');
