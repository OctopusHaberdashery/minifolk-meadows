// Minifolk Meadows — art, part 15: the rest of Dragonmelon Dome. The goods with a look of their own, what its
// animals and trees give, its four flowers, the trees that can be planted there (seed, sapling and grown), and the
// gene-wild growth that fills the dome round the clearing.
'use strict';

// ---------------------------------------------------------------- pieces
// a maple leaf, stalk at (x, y), pointing along "a"
function mapleLeaf15(g, x, y, s, a, col) {
  g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2); g.scale(s, s);
  g.beginPath(); g.moveTo(0, 0);
  for (const [px, py] of [[-1.2, -1.6], [-4.8, -1.2], [-3.4, -3.2], [-5.2, -5.6], [-2.6, -5], [-2, -7.6], [0, -9.8], [2, -7.6], [2.6, -5], [5.2, -5.6], [3.4, -3.2], [4.8, -1.2], [1.2, -1.6]]) g.lineTo(px, py);
  g.closePath(); g.fillStyle = lgrad(g, -5, 0, 5, 0, [shade(col, 0.22), col, shade(col, -0.25)]); g.fill(); stroke(g, shade(col, -0.5), 0.5 / s);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -8); g.moveTo(0, -2.4); g.lineTo(-3.6, -4.6); g.moveTo(0, -2.4); g.lineTo(3.6, -4.6); stroke(g, rgba(shade(col, 0.5), 0.7), 0.4 / s);
  g.restore();
}
// a pecashew: a cashew's curve in a pecan's ridged shell
function nut15(g, x, y, a, s) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  g.beginPath(); g.arc(0, 2, 5, Math.PI * 1.08, Math.PI * 2.02); stroke(g, INK, 6.6); stroke(g, '#9a5e30', 5.2);
  g.beginPath(); g.arc(0, 2, 6.2, Math.PI * 1.12, Math.PI * 1.98); stroke(g, rgba('#d89a5a', 0.75), 0.9);
  for (const rr of [4, 5.2]) { g.beginPath(); g.arc(0, 2, rr, Math.PI * 1.1, Math.PI * 2); stroke(g, rgba('#4a2410', 0.55), 0.5); }
  g.restore();
}
// a hanging spray of wisteria: florets that get smaller towards the tip
function raceme15(g, x, y, len, n) {
  for (let k = 0; k < n; k++) {
    const t = k / (n - 1 || 1), rr = 1.7 - t * 0.9, yy = y + t * len;
    for (const sd of [-1, 1]) ell(g, x + sd * rr * 0.7, yy, rr, rr, (k + (sd > 0 ? 1 : 0)) % 3 ? '#b08ae0' : '#9a6ad8', rgba('#4a2a7a', 0.6), 0.3);
  }
  ell(g, x, y + len + 0.8, 0.7, 0.9, '#d8c0f8', rgba('#4a2a7a', 0.6), 0.3);
}
// a nest of shredded stuff with a rim of loose strands
function nest15(g, col, strand) {
  g.beginPath(); g.moveTo(-12, -1); g.quadraticCurveTo(0, 15, 12, -1); g.closePath(); g.fillStyle = col; g.fill(); stroke(g, INK, 0.9);
  for (let k = 0; k < 14; k++) { const x = -10.6 + k * 1.6; g.beginPath(); g.moveTo(x, -0.6 + (k % 3) * 0.5); g.lineTo(x + 2.6 - (k % 4), 2.6 + (k % 3) * 1.5); stroke(g, k % 2 ? strand : shade(strand, 0.3), 0.8); }
}
// a little four-pointed glint
function glint15(g, x, y, r, col) {
  g.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283, d = k % 2 ? r * 0.3 : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
  g.closePath(); g.fillStyle = col; g.fill(); stroke(g, rgba(INK, 0.5), 0.35);
}

// ---------------------------------------------------------------- goods with a look of their own
Object.assign(ICON_DRAW_GOODS, {
  knots(g) {                                      // knotted rolls, glazed and flecked with zest
    g.translate(16, 17);
    const knot = (x, y, s, a) => {
      g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
      for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 6.4, 3.8, 2.7, 2, sd * 0.5, 0, 6.29); g.fillStyle = '#d99a4a'; g.fill(); stroke(g, INK, 0.85); }      // the two ends, tucked under
      g.beginPath(); g.ellipse(0, 0, 7.4, 6, 0, 0, 6.29); g.fillStyle = rgrad(g, 0, 0, 8, ['#fbe2a4', '#e8b050', '#b87828'], -2.4, -2.6); g.fill(); stroke(g, INK, 0.9);
      g.beginPath(); g.moveTo(-6.4, 1.6); g.bezierCurveTo(-2, -5, 3, 4.6, 6.6, -1.4); stroke(g, rgba('#8a5418', 0.75), 0.9);
      g.beginPath(); g.moveTo(-5, -3.4); g.bezierCurveTo(-1, 3.6, 2, -5.6, 5.4, 2.6); stroke(g, rgba('#8a5418', 0.6), 0.8);
      ell(g, -2.6, -2.9, 2.2, 1, 'rgba(255,255,255,0.5)');
      for (const [fx, fy, c] of [[-3.6, 1.6, '#f6e04a'], [1.4, -2.6, '#f6e04a'], [3.6, 1.8, '#6aa83a'], [-0.6, 3.4, '#f6e04a'], [4.4, -1.6, '#f6e04a']]) ell(g, fx, fy, 0.8, 0.5, c);
      g.restore();
    };
    knot(0, -5.4, 0.95, 0.1); knot(-6.4, 4.6, 0.88, -0.25); knot(6.8, 4.8, 0.88, 0.3);
  },
  buns(g) {                                       // soft pale buns, steamed more than baked
    g.translate(16, 18);
    [[0, -7.4, 5.8], [-7, -2.6, 6], [7, -3, 6], [-3.8, 4.6, 6.6], [5, 5, 6.4]].forEach(([x, y, rr], k) => {
      g.beginPath(); g.ellipse(x, y, rr, rr * 0.84, 0, 0, 6.29); g.fillStyle = rgrad(g, x, y, rr * 1.15, ['#ffffff', '#f8eed8', '#dcc498'], x - rr * 0.35, y - rr * 0.45); g.fill(); stroke(g, INK, 0.85);
      ell(g, x - rr * 0.32, y - rr * 0.4, rr * 0.3, rr * 0.17, 'rgba(255,255,255,0.85)');
      for (let q = 0; q < 3; q++) { g.save(); g.translate(x + (q - 1) * rr * 0.34 + 0.6, y - rr * 0.1 + (q % 2) * 1.4); g.rotate(q * 1.1 + k); g.beginPath(); g.ellipse(0, 0, 1.1, 0.5, 0, 0, 6.29); g.fillStyle = '#fffdf2'; g.fill(); stroke(g, rgba('#a88a4a', 0.7), 0.3); g.restore(); }     // grains of whice pressed into the top
    });
  },
  tube(g, o) {                                    // a squeezy tube of space food
    g.translate(16, 16); g.rotate(-0.62);
    const body = () => { g.beginPath(); g.moveTo(-7.4, -4.4); g.lineTo(9, -6.8); g.lineTo(9, 6.8); g.lineTo(-7.4, 4.4); g.quadraticCurveTo(-9.8, 3.6, -9.8, 2); g.lineTo(-9.8, -2); g.quadraticCurveTo(-9.8, -3.6, -7.4, -4.4); g.closePath(); };
    body(); g.fillStyle = lgrad(g, 0, -7, 0, 7, [shade(o.c, 0.4), o.c, shade(o.c, -0.38)]); g.fill();
    g.save(); body(); g.clip();
    g.fillStyle = o.l || '#ffffff'; g.fillRect(-2.6, -8, 7.4, 16);
    g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(-10, -4.6, 20, 1.6);
    g.restore();
    glint15(g, 1.1, 0.2, 2.4, '#fffbe8');
    body(); stroke(g, INK, 0.9);
    g.fillStyle = lgrad(g, 0, -7.4, 0, 7.4, ['#f4f6f8', '#b8c0c8', '#7a828c']); g.fillRect(9, -7.4, 3.2, 14.8); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(9, -7.4, 3.2, 14.8);      // the crimped end
    for (let y = -5.6; y < 7; y += 2.2) { g.beginPath(); g.moveTo(9.4, y); g.lineTo(11.8, y); stroke(g, rgba('#3a4450', 0.6), 0.4); }
    rrect(g, -13.6, -2.9, 4, 5.8, 1); g.fillStyle = lgrad(g, 0, -2.9, 0, 2.9, ['#ffffff', '#d8dee4', '#98a0aa']); g.fill(); stroke(g, INK, 0.8);                                             // the cap
    for (const x of [-12.4, -11.2]) { g.beginPath(); g.moveTo(x, -2.4); g.lineTo(x, 2.4); stroke(g, rgba('#3a4450', 0.5), 0.4); }
  },
  pouch(g, o) {                                   // a foil pouch with a window
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-9.6, -12); g.lineTo(9.6, -12); g.lineTo(9.6, 12); g.lineTo(-9.6, 12); g.lineTo(-9.6, -6.8); g.lineTo(-7.8, -8.2); g.lineTo(-9.6, -9.6); g.closePath();     // a tear notch in one edge
    g.fillStyle = lgrad(g, -9.6, 0, 9.6, 0, ['#f6f8fa', '#c4ccd4', '#8e96a0', '#dce2e8']); g.fill(); stroke(g, INK, 0.9);
    for (const y of [-9.2, 9.6]) { g.beginPath(); g.moveTo(-9.2, y); g.lineTo(9.2, y); stroke(g, rgba('#4a5460', 0.6), 0.5); }
    for (let x = -8; x < 9; x += 2) for (const y0 of [-11.6, 9.9]) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + 1.9); stroke(g, rgba('#4a5460', 0.45), 0.35); }                       // crimped top and bottom
    g.beginPath(); g.moveTo(-8, -6); g.lineTo(-4.6, -2); g.lineTo(-7.6, 3); stroke(g, 'rgba(255,255,255,0.7)', 0.6);
    g.beginPath(); g.moveTo(8.2, -5); g.lineTo(6, 0.4); g.lineTo(8.4, 6); stroke(g, rgba('#4a5460', 0.4), 0.5);
    ell(g, 0, 0.4, 6.2, 6.2, shade(o.c, 0.5), INK, 0.8);
    for (const [x, y, rr, a] of [[-2.2, -1.4, 2.6, 0.4], [2.4, 0.2, 2.4, -0.5], [-0.6, 3, 2.4, 1.2]]) { g.save(); g.translate(x, y + 0.4); g.rotate(a); g.beginPath(); g.ellipse(0, 0, rr, rr * 0.7, 0, 0, 6.29); g.fillStyle = rgrad(g, 0, 0, rr, [shade(o.c, 0.2), o.c, shade(o.c, -0.35)], -0.8, -0.8); g.fill(); stroke(g, rgba(INK, 0.7), 0.45); g.restore(); }
    g.beginPath(); g.arc(0, 0.4, 5, Math.PI * 1.1, Math.PI * 1.55); stroke(g, 'rgba(255,255,255,0.75)', 0.7);
  },
  foil(g) {                                       // a space blanket, folded: gold outside, silver inside
    g.translate(16, 16);
    const body = () => { g.beginPath(); g.moveTo(-12, -6); g.quadraticCurveTo(-12, -8, -10, -8); g.lineTo(4, -8); g.lineTo(12, 0); g.lineTo(12, 7); g.quadraticCurveTo(12, 9, 10, 9); g.lineTo(-10, 9); g.quadraticCurveTo(-12, 9, -12, 7); g.closePath(); };
    for (const dy of [3, 1.5]) { g.save(); g.translate(0, dy); body(); g.fillStyle = dy > 2 ? '#a87814' : '#c89422'; g.fill(); stroke(g, INK, 0.8); g.restore(); }                             // the folds underneath
    body(); g.fillStyle = lgrad(g, -12, -8, 12, 9, ['#fff0a0', '#f6cc48', '#d8a020', '#f2c23a']); g.fill();
    g.save(); body(); g.clip();
    for (let k = 0; k < 9; k++) { const x = -13 + k * 3.1; g.beginPath(); g.moveTo(x, -9); g.lineTo(x + 2.4 - (k % 3) * 1.6, -3); g.lineTo(x - 0.6 + (k % 2) * 2.6, 3); g.lineTo(x + 1.8, 10); stroke(g, k % 2 ? 'rgba(255,255,255,0.6)' : rgba('#8a5a0a', 0.45), 0.5); }
    g.beginPath(); g.moveTo(-12, 0.6); g.lineTo(12, 0.6); stroke(g, rgba('#8a5a0a', 0.55), 0.6);
    g.restore();
    body(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(4, -8); g.lineTo(12, 0); g.lineTo(4.6, -0.8); g.closePath(); g.fillStyle = lgrad(g, 4, -8, 10, 0, ['#ffffff', '#d0d8e0', '#98a2ae']); g.fill(); stroke(g, INK, 0.8);          // one corner turned back
    glint15(g, -6.4, -3.4, 2.6, '#fffdf0');
  },
  vbasket(g) {                                    // a round basket of woven vine, with a sprig of wisteria
    g.translate(16, 18);
    g.beginPath(); g.arc(0, -3, 9.4, Math.PI, 0); stroke(g, INK, 3); stroke(g, '#7a8a4a', 1.8);
    for (let k = 1; k < 9; k++) { const a = Math.PI + k / 9 * Math.PI; g.beginPath(); g.moveTo(Math.cos(a) * 8.6, -3 + Math.sin(a) * 8.6); g.lineTo(Math.cos(a + 0.12) * 10.2, -3 + Math.sin(a + 0.12) * 10.2); stroke(g, rgba('#3a4a1e', 0.7), 0.5); }      // the handle is two vines twisted together
    const bowl = () => { g.beginPath(); g.moveTo(-11, -3); g.bezierCurveTo(-11, 5, -8, 10.4, -4, 10.4); g.lineTo(4, 10.4); g.bezierCurveTo(8, 10.4, 11, 5, 11, -3); g.closePath(); };
    bowl(); g.fillStyle = '#8a9a52'; g.fill();
    g.save(); bowl(); g.clip();
    for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { g.fillStyle = (i + j) % 2 ? '#6a7a3a' : '#a8b468'; g.fillRect(-12 + i * 3, -3 + j * 2.8, 3, 2.8); }
    g.strokeStyle = rgba('#3a4a1e', 0.6); g.lineWidth = 0.4; for (let j = 1; j < 5; j++) { g.beginPath(); g.moveTo(-12, -3 + j * 2.8); g.lineTo(12, -3 + j * 2.8); g.stroke(); }
    g.fillStyle = lgrad(g, -11, 0, 11, 0, ['rgba(255,255,255,0.25)', 'rgba(255,255,255,0)', 'rgba(30,40,10,0.35)']); g.fillRect(-12, -4, 24, 16);
    g.restore();
    bowl(); stroke(g, INK, 0.9);
    rrect(g, -12, -4.8, 24, 3.2, 1.4); g.fillStyle = '#6a7a3a'; g.fill(); stroke(g, INK, 0.8);
    leaf(g, 6.6, -11, 0.5, 5, 1.8, '#5aa04a', false);
    raceme15(g, 7.4, -9.4, 9, 6);
  },
  scroll(g) {                                     // a rolled sheet of papyreed, tied with a ribbon
    g.translate(16, 16); g.rotate(-0.25);
    g.beginPath(); g.moveTo(-9.6, 4); g.lineTo(-8, 10.4); g.quadraticCurveTo(-2, 11.6, 4.6, 10); g.lineTo(4, 4); g.closePath(); g.fillStyle = '#f6e8c0'; g.fill(); stroke(g, INK, 0.8);      // the loose end of the sheet
    for (const y of [6.6, 8.6]) { g.beginPath(); g.moveTo(-8.6, y); g.lineTo(3.8, y + 0.4); stroke(g, rgba('#a88448', 0.5), 0.35); }
    g.fillStyle = lgrad(g, 0, -5.6, 0, 5.6, ['#fbf2d6', '#ecd8a8', '#c4a26a']); g.fillRect(-10, -5.6, 20, 11.2); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-10, -5.6, 20, 11.2);
    for (let y = -4.2; y < 5.4; y += 1.5) { g.beginPath(); g.moveTo(-9.6, y); g.lineTo(9.6, y + (y > 0 ? 0.3 : -0.2)); stroke(g, rgba('#a88448', 0.5), 0.3); }                                     // the strips it is pressed from
    for (let x = -8; x < 9; x += 2.4) { g.beginPath(); g.moveTo(x, -5.2); g.lineTo(x, 5.2); stroke(g, rgba('#a88448', 0.22), 0.3); }
    ell(g, -10, 0, 2.4, 5.6, '#e0c890', INK, 0.9); ell(g, 10, 0, 2.4, 5.6, '#ecd8a8', INK, 0.9);
    g.beginPath(); g.arc(10, 0, 1.2, 0.4, 5.6); stroke(g, rgba('#7a5a2a', 0.8), 0.6); g.beginPath(); g.ellipse(10, 0, 1.6, 3.8, 0, 1.2, 5); stroke(g, rgba('#7a5a2a', 0.5), 0.4);
    g.fillStyle = '#3a6ad8'; g.fillRect(-1.7, -6, 3.4, 12); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(-1.7, -6, 3.4, 12);
    for (const sd of [-1, 1]) { g.save(); g.translate(sd * 0.6, -6.4); g.rotate(sd * 0.5); ell(g, sd * 2.8, -1.2, 2.8, 1.7, '#4a7ae8', INK, 0.6); g.restore(); g.beginPath(); g.moveTo(sd * 0.6, -6); g.lineTo(sd * 3.4, -2.4); stroke(g, INK, 1.9); stroke(g, '#3a6ad8', 1.1); }
    ell(g, 0, -6.4, 1.3, 1.1, '#2a52b8', INK, 0.5);
  },
});

// ---------------------------------------------------------------- what the animals and trees give
Object.assign(ICON_DRAW, {
  quilkieeggs(g) {
    g.translate(16, 18);
    [[-5.2, -3, '#f8c8d8'], [5.2, -3.6, '#c8e4f8'], [0, -6.2, '#c8f0d8']].forEach(([x, y, c], k) => { g.beginPath(); g.ellipse(x, y, 3.9, 4.9, 0, 0, 6.29); g.fillStyle = rgrad(g, x, y, 5.2, [shade(c, 0.5), c, shade(c, -0.28)], x - 1.2, y - 1.8); g.fill(); stroke(g, INK, 0.7); for (let q = 0; q < 6; q++) ell(g, x + (hash2(q, k, 15) - 0.5) * 5.2, y + (hash2(q, k, 16) - 0.5) * 7, 0.7, 0.55, shade(c, -0.45)); });
    nest15(g, '#c8b888', '#e4e8ec');
  },
  alpacowmilk(g) {                                 // a steel churn
    g.translate(16, 17);
    for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * 7.6, -0.6, 2.6, sd > 0 ? -1.5 : 1.64, sd > 0 ? 1.5 : 4.64); stroke(g, INK, 2.2); stroke(g, '#a8b2bc', 1.1); }
    g.beginPath(); g.moveTo(-7.6, 11); g.lineTo(-7.6, -2); g.quadraticCurveTo(-7.6, -5.6, -4.6, -7); g.lineTo(-4.6, -9.6); g.lineTo(4.6, -9.6); g.lineTo(4.6, -7); g.quadraticCurveTo(7.6, -5.6, 7.6, -2); g.lineTo(7.6, 11); g.closePath();
    g.fillStyle = lgrad(g, -7.6, 0, 7.6, 0, ['#f4f8fa', '#bcc6d0', '#7a8490']); g.fill(); stroke(g, INK, 0.9);
    for (const y of [1.6, 8]) { g.beginPath(); g.moveTo(-7.6, y); g.lineTo(7.6, y); stroke(g, rgba('#3a4450', 0.55), 0.6); }
    g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-5.6, -1.6, 1.8, 11.4);
    ell(g, 0, -9.8, 5.8, 1.9, '#dde4ea', INK, 0.8); rrect(g, -2, -12.8, 4, 2.6, 1); g.fillStyle = '#a8b2bc'; g.fill(); stroke(g, INK, 0.7);
    g.beginPath(); g.moveTo(1.6, 2.6); g.quadraticCurveTo(4.6, 6.6, 1.6, 7.4); g.quadraticCurveTo(-1.4, 6.6, 1.6, 2.6); g.fillStyle = '#ffffff'; g.fill(); stroke(g, rgba(INK, 0.7), 0.5);      // a drop of milk stamped on the side
  },
  glowhoney(g) {
    g.translate(16, 17);
    rrect(g, -8.6, -7, 17.2, 18, 4); g.fillStyle = rgrad(g, 0, 2, 13, ['#fdffd0', '#e4f24a', '#a4c01e'], -1, 1); g.fill(); stroke(g, INK, 0.9);
    rrect(g, -9.6, -10.6, 19.2, 5, 1.6); g.fillStyle = lgrad(g, 0, -10.6, 0, -5.6, ['#f4f6f8', '#aab4be']); g.fill(); stroke(g, INK, 0.8);
    rrect(g, -5.6, -1, 11.2, 7, 1.2); g.fillStyle = '#2a3a4a'; g.fill(); stroke(g, INK, 0.6);                                     // a night-sky label
    glint15(g, 0, 2.5, 2.8, '#f4ff8a'); ell(g, -3.6, 0.6, 0.5, 0.5, '#f4ff8a'); ell(g, 3.8, 4.4, 0.5, 0.5, '#f4ff8a');
    ell(g, -5.8, -3, 1.2, 2.4, 'rgba(255,255,255,0.65)');
    glint15(g, 9.6, -8.6, 3, '#f8ffb0'); glint15(g, -10.4, 6, 2.2, '#f8ffb0');
  },
  glowwax(g) {
    g.translate(16, 17);
    for (const [x, y, c] of [[-4, 3, '#dcf060'], [5, 4, '#cfe850'], [0, -4, '#eefa90']]) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.52; g.lineTo(x + Math.cos(a) * 6.4, y + Math.sin(a) * 6.4); } g.closePath(); g.fillStyle = rgrad(g, x, y, 7, [shade(c, 0.55), c, shade(c, -0.28)], x - 1.4, y - 1.4); g.fill(); stroke(g, INK, 0.9); g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.52; g.lineTo(x + Math.cos(a) * 3.4, y + Math.sin(a) * 3.4); } g.closePath(); stroke(g, rgba('#6a8a14', 0.5), 0.5); }
    glint15(g, 8.4, -7.6, 2.8, '#f8ffb0');
  },
  penguckeggs(g) {
    g.translate(16, 18);
    [[-5, -4], [5.4, -4.4]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 5, 6.6, 0, 0, 6.29); g.fillStyle = rgrad(g, x, y, 6.5, ['#f4fbff', '#cfe6f6', '#8ab0d0'], x - 1.6, y - 2.4); g.fill(); stroke(g, INK, 0.8); });
    g.beginPath(); g.moveTo(-12, -1); g.quadraticCurveTo(0, 15, 12, -1); g.closePath(); g.fillStyle = '#8a94a0'; g.fill(); stroke(g, INK, 0.9);
    for (let k = 0; k < 8; k++) blob(g, -10 + k * 2.9, 0.6 + Math.sin(k * 2) * 0.6, 1.9, k % 2 ? '#e4eaf0' : '#b8c2cc', 0.3, -0.2);
  },
  penguckdown(g) {                                 // a puff of grey down and one black-and-white feather
    g.translate(16, 17);
    for (let k = 0; k < 6; k++) blob(g, -7 + k * 2.8, 8 + Math.sin(k) * 1, 3.6, k % 2 ? '#f0f4f8' : '#c4ccd6', 0.2, -0.15);
    g.save(); g.rotate(0.5);
    const fe = () => { g.beginPath(); g.moveTo(0, 11); g.bezierCurveTo(-8.6, 4, -6.6, -9, 0, -13); g.bezierCurveTo(6.6, -9, 8.6, 4, 0, 11); };
    fe(); g.fillStyle = lgrad(g, -7, 0, 7, 0, ['#ffffff', '#f4f8fa', '#c8d4dc']); g.fill();
    g.save(); fe(); g.clip(); g.fillStyle = '#2a2a36'; g.beginPath(); g.moveTo(-10, -14); g.lineTo(10, -14); g.lineTo(10, -3.6); g.quadraticCurveTo(0, 0.6, -10, -3.6); g.closePath(); g.fill(); g.restore();
    fe(); stroke(g, INK, 0.8);
    g.beginPath(); g.moveTo(0, 12.6); g.lineTo(0, -11); stroke(g, '#b8c4cc', 0.8);
    for (let y = -8; y < 9; y += 3) { g.beginPath(); g.moveTo(0, y); g.lineTo(-4.2, y - 2.6); g.moveTo(0, y); g.lineTo(4.2, y - 2.6); stroke(g, rgba('#8a9aa8', 0.5), 0.4); }
    g.restore();
  },
  pecashews(g) {
    g.translate(16, 17);
    nut15(g, -4.6, -4.4, -0.3, 1.15); nut15(g, 5.6, 0.6, 2.2, 1.05); nut15(g, -3.4, 7, 0.5, 1.1);
  },
  datenectar(g) {
    g.translate(16, 18); iconPail(g, '#e8a040');
    mapleLeaf15(g, 4.6, -6.4, 0.92, -1.1, '#d8862a');
    g.save(); g.translate(-6, -11.6); g.rotate(-0.5); g.beginPath(); g.ellipse(0, 0, 2.4, 3.8, 0, 0, 6.29); g.fillStyle = rgrad(g, 0, 0, 4, ['#b8703a', '#7a3a1a', '#4a1e0a'], -0.8, -1.4); g.fill(); stroke(g, INK, 0.6); g.beginPath(); g.moveTo(-0.8, -2.4); g.quadraticCurveTo(0.4, 0, -0.6, 2.6); stroke(g, rgba('#e8b070', 0.55), 0.4); g.restore();     // a date
  },
  cinnabark(g) {                                   // quills that are birch outside and cinnamon within
    g.translate(16, 16);
    [[-2, 5.6, -0.42], [2, -0.4, -0.3], [-1.6, -6.4, -0.5]].forEach(([x, y, a]) => {
      g.save(); g.translate(x, y); g.rotate(a);
      rrect(g, -11, -2.8, 22, 5.6, 2.6); g.fillStyle = lgrad(g, 0, -2.8, 0, 2.8, ['#ffffff', '#ece6da', '#b8b0a0']); g.fill(); stroke(g, INK, 0.8);
      g.fillStyle = '#b8683a'; g.fillRect(-9.6, -0.5, 18.4, 1.5); g.strokeStyle = rgba('#5a2a10', 0.6); g.lineWidth = 0.3; g.strokeRect(-9.6, -0.5, 18.4, 1.5);                       // where it curls in on itself
      g.fillStyle = '#3a3430'; for (const [tx, ty] of [[-7.6, -2], [-2.6, 1.6], [2.6, -2.1], [6.4, 1.5]]) g.fillRect(tx, ty, 2.2, 0.6);
      ell(g, 11, 0, 1.9, 2.8, '#c8743a', INK, 0.6); g.beginPath(); g.arc(11, 0, 1, 0.6, 5.4); stroke(g, rgba('#5a2a10', 0.8), 0.5);
      g.restore();
    });
  },
  wistvines(g) {                                   // a coil of supple vine
    g.translate(16, 16);
    for (const [rx, ry, dx] of [[10.6, 8.6, 0], [8.4, 6.6, 0.6], [6.2, 4.6, -0.4]]) { g.beginPath(); g.ellipse(dx, 0, rx, ry, -0.12, 0, 6.29); stroke(g, INK, 2.6); stroke(g, rx > 9 ? '#7a9a4a' : rx > 7 ? '#8aa858' : '#6a8a3e', 1.5); }
    rrect(g, -11.6, -1.8, 5.6, 3.6, 1); g.fillStyle = '#c8a868'; g.fill(); stroke(g, INK, 0.6);
    leaf(g, 6, -8.6, -0.5, 6, 2.2, '#5aa04a'); leaf(g, -5, 8, 2.6, 5, 2, '#68ae56');
    raceme15(g, 7.4, 2.4, 8, 5); raceme15(g, 2.6, 5.4, 6, 4);
  },
  eucaresin(g) {                                   // beads of blue-green resin on a sprig that is half eucalyptus, half pine
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-9, 11); g.quadraticCurveTo(-2, 2, 7, -8); stroke(g, INK, 2); stroke(g, '#8a6a4a', 1.1);
    for (let k = 0; k < 7; k++) { const a = -0.95 + (k - 3) * 0.26; g.beginPath(); g.moveTo(7, -8); g.lineTo(7 + Math.cos(a) * 7.4, -8 + Math.sin(a) * 7.4); stroke(g, INK, 1.5); stroke(g, k % 2 ? '#3a7a5a' : '#4a8e6a', 0.8); }     // needles at the tip
    for (const [x, y, sd] of [[-6, 7, -1], [-2.4, 2.6, 1], [1.6, -1.6, -1], [4.4, -5, 1]]) { ell(g, x + sd * 3.2, y - 1.6, 3.2, 3, '#b8dcd0', INK, 0.6); ell(g, x + sd * 3.2 - 0.9, y - 2.6, 1.2, 0.8, 'rgba(255,255,255,0.6)'); }
    for (const [x, y, s] of [[-7.4, -3.6, 1.2], [6.6, 4.6, 1.35], [-0.6, 8.6, 0.95]]) {
      g.beginPath(); g.moveTo(x, y - 4.2 * s); g.bezierCurveTo(x + 3.6 * s, y - 0.6 * s, x + 3 * s, y + 3 * s, x, y + 3 * s); g.bezierCurveTo(x - 3 * s, y + 3 * s, x - 3.6 * s, y - 0.6 * s, x, y - 4.2 * s);
      g.fillStyle = rgrad(g, x, y + 0.6 * s, 3.6 * s, ['#c8fff4', '#5ad8c8', '#2a9a94'], x - s, y - 0.2 * s); g.fill(); stroke(g, INK, 0.6);
      ell(g, x - 0.9 * s, y + 0.2 * s, 0.8 * s, 1.2 * s, 'rgba(255,255,255,0.75)');
    }
  },
});

// ---------------------------------------------------------------- flowers for the glowbees
Object.assign(FLOWER_LOOK, {
  daffodaisy: { petal: '#fff6b8', mid: '#f29a1a' },
  tulilac: { petal: '#b070e0', mid: '#f0d8ff', cup: true },
  cornbell: { petal: '#3a6ae8', mid: '#f0f4ff', star: true },
  poppeony: { petal: '#f04a7a', mid: '#f890b0', tuft: true },
});

// ---------------------------------------------------------------- trees you can plant
const MOON_TREE_LEAF15 = { pecashew: '#5a9e3e', cinnabirch: '#8ac85a', eucalypine: '#5aa898', wistillow: '#8ac860', datemaple: '#a8b83a' };
const MOON_TREE_BAND15 = { pecashew: '#c8743a', cinnabirch: '#b8683a', eucalypine: '#3ac8b8', wistillow: '#9a6ad8', datemaple: '#e8a040' };
MOON.trees.forEach(t => {
  ICON_DRAW[t.seed] = g => {
    g.translate(16, 18);
    const lc = MOON_TREE_LEAF15[t.kind];
    g.beginPath(); g.moveTo(-7.6, 1); g.lineTo(7.6, 1); g.lineTo(6, 11); g.lineTo(-6, 11); g.closePath(); g.fillStyle = lgrad(g, -8, 0, 8, 0, ['#ffffff', '#e8eef2', '#b8c4cc']); g.fill(); stroke(g, INK, 0.9);      // a white lab pot
    g.fillStyle = MOON_TREE_BAND15[t.kind]; g.beginPath(); g.moveTo(-7.1, 4.2); g.lineTo(7.1, 4.2); g.lineTo(6.7, 6.8); g.lineTo(-6.7, 6.8); g.closePath(); g.fill(); stroke(g, rgba(INK, 0.6), 0.4);
    for (const y of [8.2, 9.6]) { g.beginPath(); g.moveTo(3, y); g.lineTo(5.4, y); stroke(g, rgba('#3a4450', 0.6), 0.4); }
    ell(g, 0, 1, 7.6, 2.1, '#5a4a52', INK, 0.6);
    g.beginPath(); g.moveTo(0, 1); g.lineTo(0, -8); stroke(g, t.kind === 'cinnabirch' ? '#f0ece0' : t.kind === 'eucalypine' ? '#d8ccb8' : '#7a5a3a', 1.5);
    if (t.kind === 'eucalypine') { for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-5.4 + k, -2 - k * 4); g.lineTo(0, -8.4 - k * 4); g.lineTo(5.4 - k, -2 - k * 4); g.closePath(); g.fillStyle = lc; g.fill(); stroke(g, INK, 0.5); } for (const [x, y] of [[-5.4, -2], [5.4, -2], [0, -16.6]]) ell(g, x, y, 1.6, 1.5, '#b8dcd0', INK, 0.4); return; }
    if (t.kind === 'cinnabirch') { for (const y of [-1.6, -4.6]) { g.fillStyle = '#3a3430'; g.fillRect(-0.7, y, 1.2, 0.5); } for (const [x, y] of [[-4, -8], [4, -9], [0, -12.6], [-2.8, -4.6]]) { g.beginPath(); g.moveTo(0, y + 3); g.lineTo(x, y); stroke(g, '#8a9a5a', 0.5); ell(g, x, y, 2.8, 2.5, lc, INK, 0.5); } g.beginPath(); g.arc(2.4, -2.2, 1.6, 2.4, 6.6); stroke(g, INK, 1.5); stroke(g, '#c8743a', 0.8); return; }
    if (t.kind === 'wistillow') { g.beginPath(); g.moveTo(0, -8); g.quadraticCurveTo(1, -13.6, 6, -12); stroke(g, '#7a5a3a', 1.1); leaf(g, 0, -6, -2.6, 7, 2, lc); leaf(g, 0, -9, -0.5, 6, 1.8, shade(lc, 0.15)); raceme15(g, 6, -11, 7.4, 5); return; }
    if (t.kind === 'datemaple') { mapleLeaf15(g, 0, -6, 0.86, -2.1, lc); mapleLeaf15(g, 0, -7, 0.92, -0.95, '#c8a030'); ell(g, 0.8, -5.4, 1, 1.5, '#7a3a1a', INK, 0.4); return; }
    gFrond(g, 0, -6, -2.5, 8, lc, 3, 0.95); gFrond(g, 0, -6, -0.64, 8, shade(lc, 0.15), 3, 0.95); nut15(g, 4.6, -1.2, 0.3, 0.42);
  };
});
Object.assign(SAP_LOOK, {
  pecashew:   { bark: ['#b07a4a', '#8a5a32', '#5a3820'], leaf: ['#5a9e3e', '#4a8e34', '#74b450'] },
  cinnabirch: { bark: ['#f8f4ea', '#e6dece', '#b8b0a0'], leaf: ['#8ac85a', '#78b84c', '#a0d86c'], ticks: 1, tall: 1 },
  eucalypine: { bark: ['#ece4d4', '#c8bca8', '#948a78'], leaf: ['#8ac8b8', '#5aa898', '#3a7a74'], cone: 1 },
  wistillow:  { bark: ['#9a8a62', '#7a6a46', '#4a3e28'], leaf: ['#8ac860', '#78b850', '#b08ae0'], weep: 1 },
  datemaple:  { bark: ['#b89a72', '#8e7250', '#5a4630'], leaf: ['#8ab84a', '#a8b83a', '#c8a030'], tall: 1 },
});
const _os15 = orchardSprite;
orchardSprite = function (type) {
  const t = MOON.trees.find(c => c.id === type);
  if (!t) return _os15(type);
  const key = 'orch_' + type;
  if (ART.sprites[key]) return ART.sprites[key];
  const r = mulberry(type.length * 331 + 23), k = t.kind;
  let s;
  if (k === 'pecashew') s = makeSprite(88, 100, 44, 96, g => {                 // a pecan's broad head of feathery leaves on a cashew's stout, low trunk
    broadTree13(g, r, { w: 5.6, th: 38, bark: ['#b07a4a', '#8a5a32', '#5a3820'], cy: -60, rx: 22, ry: 15, leaf: ['#5a9e3e', '#4a8e34', '#74b450'], n: 13 });
    for (let y = -6; y > -34; y -= 5.4) { g.beginPath(); g.moveTo(-3 + r() * 2, y); g.quadraticCurveTo(r() * 2 - 1, y - 3, 3 - r() * 2, y - 1); stroke(g, rgba('#3a2010', 0.5), 0.6); }
    for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = 5 + r() * 15; gFrond(g, Math.cos(a) * d * 1.15, -60 + Math.sin(a) * d * 0.8, a, 9, i % 2 ? '#74b450' : '#4a8e34', 3, 0.95); }
  }, { edge: 1.5 });
  else if (k === 'cinnabirch') s = makeSprite(76, 100, 38, 96, g => {         // a birch whose white bark peels away in curls of cinnamon
    broadTree13(g, r, { w: 3.6, th: 50, bark: ['#fbf8f0', '#e0dace', '#aaa294'], marks: 1, cy: -66, rx: 14, ry: 15, leaf: ['#8ac85a', '#78b84c', '#a0d86c'], n: 11 });
    for (const [y, sd] of [[-10, 1], [-22, -1], [-34, 1], [-43, -1]]) {
      g.fillStyle = '#b8683a'; g.fillRect(sd > 0 ? 0.2 : -2.6, y - 3.4, 2.4, 5.4); g.strokeStyle = rgba('#5a2a10', 0.6); g.lineWidth = 0.35; g.strokeRect(sd > 0 ? 0.2 : -2.6, y - 3.4, 2.4, 5.4);      // the patch laid bare
      g.beginPath(); g.arc(sd * 4.8, y, 2.3, sd > 0 ? 2.2 : 0.94, sd > 0 ? 7.4 : -4.26, sd < 0); stroke(g, INK, 2.2); stroke(g, '#c8743a', 1.2);                                                     // and the curl that came off it
    }
  }, { edge: 1.5 });
  else if (k === 'eucalypine') s = makeSprite(80, 104, 40, 100, g => {        // a pine's tiers in a eucalyptus's blue-green, with round silver leaves at the tips
    const h = 84, w = 22, tiers = 5;
    conifer13(g, r, h, w, ['#8ac8b8', '#5aa898', '#3a7a74'], 0, tiers);
    g.fillStyle = lgrad(g, -3, 0, 3, 0, ['#f4eee0', '#d0c4b0', '#948a78']); g.fillRect(-2.8, -6, 5.6, 6.5); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(-2.8, -6, 5.6, 6.5);              // a pale trunk, shedding strips
    g.fillStyle = '#c8a888'; g.fillRect(-1.6, -5, 1.2, 4.4); g.fillRect(1, -3.6, 0.9, 3.4);
    for (let i = 0; i < tiers; i++) {
      const t = i / tiers, y0 = -h * 0.13 - t * h * 0.72, ww = w * (1 - t * 0.78);
      for (const sd of [-1, 1]) for (const q of [1, 0.62]) ell(g, sd * ww * q + sd * 0.6, y0 + (q < 1 ? 1.2 : -0.6), 2.4, 2.2, i % 2 ? '#c8e8e0' : '#b0d8cc', rgba(INK, 0.7), 0.5);
    }
    ell(g, 0, -h * 0.13 - h * 0.72 * 0.8 - 26, 2.2, 2.2, '#c8e8e0', rgba(INK, 0.7), 0.5);
  }, { edge: 1.5 });
  else if (k === 'wistillow') s = makeSprite(88, 100, 44, 96, g => {          // a weeping willow whose strands end in wisteria
    g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-1, -22, -5, -46); g.lineTo(3.6, -46); g.quadraticCurveTo(5, -22, 7, 0); g.closePath(); g.fillStyle = lgrad(g, -6, 0, 7, 0, ['#a89870', '#7a6a46', '#4a3e28']); g.fill(); stroke(g, INK, 0.9);
    for (let y = -6; y > -42; y -= 6) { g.beginPath(); g.moveTo(-3 + r() * 2, y); g.quadraticCurveTo(0, y - 3, 3.6 - r() * 2, y - 0.6); stroke(g, rgba('#2e2414', 0.5), 0.6); }
    const strand = i => { const x = -27 + i * 5.4 + r() * 2, y0 = -58 - Math.sin((i + 0.5) / 11 * Math.PI) * 6, len = 20 + r() * 12, sw = x > 0 ? 1.6 : -1.6; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + sw, y0 + len * 0.5, x + sw * 0.6, y0 + len); stroke(g, i % 2 ? '#78b850' : '#8ac860', 1.3); raceme15(g, x + sw * 0.7, y0 + len * 0.5, len * 0.55, 6); };
    for (let i = 1; i < 11; i += 2) strand(i);
    broadCrown(g, r, -62, 22, 11, ['#8ac860', '#78b850', '#a0d874'], 12);
    for (let i = 0; i < 11; i += 2) strand(i);
  }, { edge: 1.5 });
  else s = makeSprite(84, 104, 42, 100, g => {                                 // datemaple: a date palm's ringed trunk under a round head of maple leaves
    palmTrunk(g, 0, 56, 3.8, ['#c8aa80', '#8e7250', '#5a4630']);
    broadCrown(g, r, -68, 19, 13, ['#8ab84a', '#a8b83a', '#7aa83e'], 11);
    for (let i = 0; i < 13; i++) { const a = r() * 6.28, d = 0.35 + r() * 0.75; mapleLeaf15(g, Math.cos(a) * d * 21, -68 + Math.sin(a) * d * 15, 0.95 + r() * 0.35, a, ['#8ab84a', '#b8b83a', '#d8a030', '#a0c04a'][i % 4]); }
  }, { edge: 1.5 });
  ART.sprites[key] = s;
  return s;
};

// ---------------------------------------------------------------- the wild growth round the clearing
// The dome keeps the meadow's kinds of cover (so every rule that asks "is this an oak?" still works) but draws them
// as what its gene lab let loose: oak → puffcap (a mushroom the size of a tree), old oak → bubble tree,
// pine → crystal-fern, birch → coral tree, bush → tanglevine, rock → moon rock.
const CAP15 = ['#3ac8b8', '#9a6ae0', '#e04a9a', '#4a9ae0'];
function coral15(r, x, y, ang, len, w, depth, segs, tips) {
  const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len;
  segs.push([x, y, x1, y1, w]);
  if (depth <= 0 || len < 4) { tips.push([x1, y1, w]); return; }
  const n = depth > 2 && r() < 0.35 ? 3 : 2;
  for (let k = 0; k < n; k++) { const a = ang + (k - (n - 1) / 2) * 0.62 + (r() - 0.5) * 0.22; coral15(r, x1, y1, a + (-Math.PI / 2 - a) * 0.18, len * (0.66 + r() * 0.12), Math.max(1.1, w * 0.72), depth - 1, segs, tips); }
}
const _ts15 = treeSprite;
treeSprite = function (kind, v, season = 1) {
  if (WORLD !== 'moon') return _ts15(kind, v, season);
  const key = 'moon_' + kind + '_' + v;
  if (ART.sprites[key]) return ART.sprites[key];
  const r = mulberry(kind.length * 733 + v * 59 + 11);
  let s;
  if (kind === 'oak') s = makeSprite(84, 108, 42, 104, g => {
    const c = CAP15[v % 4], cy = -(54 + v * 3), rx = 27 + (v % 2) * 4, ry = 21 + (v % 2) * 4;
    const cap = (x, y, w, h, lip) => { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w, y - h * 1.25, x + w, y - h * 1.25, x + w, y); g.quadraticCurveTo(x, y + lip, x - w, y); g.closePath(); };
    if (v % 2 === 0) {                                                          // a young one coming up beside it
      g.beginPath(); g.moveTo(15.4, 0); g.lineTo(16.4, -11); g.lineTo(19.6, -11); g.lineTo(20.6, 0); g.closePath(); g.fillStyle = '#e8e0d0'; g.fill(); stroke(g, INK, 0.8);
      ell(g, 18, -11, 7, 2, mix(c, '#ffffff', 0.72), INK, 0.7); cap(18, -11.4, 7.6, 6.4, 1.6); g.fillStyle = rgrad(g, 18, -14, 9, [shade(c, 0.4), c, shade(c, -0.35)], 16, -17); g.fill(); stroke(g, INK, 0.9);
      ell(g, 16, -15, 1.3, 1, mix(c, '#ffffff', 0.8)); ell(g, 20.6, -13.6, 1, 0.8, mix(c, '#ffffff', 0.8));
    }
    g.beginPath(); g.moveTo(-7, 0); g.quadraticCurveTo(-2.6, -20, -4.2, cy + 2); g.lineTo(4.2, cy + 2); g.quadraticCurveTo(2.6, -20, 8, 0); g.closePath();
    g.fillStyle = lgrad(g, -7, 0, 8, 0, ['#fbf6ea', '#dcd4c4', '#a49c90']); g.fill(); stroke(g, INK, 1);
    for (let y = -9; y > cy + 22; y -= 8) { g.beginPath(); g.moveTo(-3.4 + r() * 1.6, y); g.quadraticCurveTo(0, y - 2.4, 3.6 - r() * 1.6, y - 0.6); stroke(g, rgba('#6a6258', 0.4), 0.6); }
    g.beginPath(); g.moveTo(-4.4, cy + 13); g.lineTo(4.4, cy + 13); g.lineTo(7, cy + 19); g.quadraticCurveTo(0, cy + 22, -7, cy + 19); g.closePath(); g.fillStyle = '#f4ecdc'; g.fill(); stroke(g, INK, 0.7);      // the ring round the stalk
    g.beginPath(); g.ellipse(0, cy + 1, rx * 0.93, 6.4, 0, 0, 6.29); g.fillStyle = mix(c, '#ffffff', 0.72); g.fill(); stroke(g, INK, 0.9);                                                          // the underside, pale and faintly alight
    for (let k = -7; k <= 7; k++) { const u = k / 7; g.beginPath(); g.moveTo(u * 3.4, cy + 2.4); g.lineTo(u * rx * 0.9, cy + 1 + Math.sqrt(Math.max(0, 1 - u * u)) * 6); stroke(g, rgba(shade(c, -0.3), 0.5), 0.5); }
    cap(0, cy, rx, ry, 5);
    g.fillStyle = rgrad(g, 0, cy - ry * 0.4, rx * 1.15, [shade(c, 0.45), c, shade(c, -0.42)], -rx * 0.35, cy - ry * 0.85); g.fill();
    g.save(); cap(0, cy, rx, ry, 5); g.clip();
    for (let i = 0; i < 9; i++) { const a = Math.PI + r() * Math.PI, d = 0.2 + r() * 0.7, rr = 1.8 + r() * 2.8; ell(g, Math.cos(a) * d * rx, cy - 1 + Math.sin(a) * d * ry * 0.9, rr, rr * 0.8, mix(c, '#ffffff', 0.8), rgba(shade(c, -0.5), 0.5), 0.4); }
    g.restore();
    cap(0, cy, rx, ry, 5); stroke(g, INK, 1);
    g.beginPath(); g.ellipse(-rx * 0.36, cy - ry * 0.62, rx * 0.26, ry * 0.12, -0.4, 0, 6.29); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fill();
  }, { edge: 1.5 });
  else if (kind === 'bigoak') s = makeSprite(110, 124, 55, 120, g => {
    g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-1, -30, -6.4, -66); g.lineTo(6, -66); g.quadraticCurveTo(7, -30, 10.4, 0); g.closePath(); g.fillStyle = lgrad(g, -9, 0, 10, 0, ['#f0ecf6', '#b8b0c8', '#787090']); g.fill(); stroke(g, INK, 1);
    for (let y = -6; y > -62; y -= 8) { g.beginPath(); g.moveTo(-6 + r() * 2, y); g.quadraticCurveTo(0, y - 6, 7 - r() * 2, y - 3); stroke(g, rgba('#4a4266', 0.5), 0.7); }      // it grows with a twist
    const B = [[-31, -80, 15], [29, -86, 16], [13, -70, 13], [-11, -99, 14], [9, -102, 12], [0, -84, 19]];
    for (const [x, y] of B) { g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(x * 0.4, -66, x * 0.92, y + 6); stroke(g, INK, 4.4); stroke(g, '#a8a0bc', 2.8); }
    B.forEach(([x, y, rr], i) => {
      g.beginPath(); g.arc(x, y, rr, 0, 6.29); g.fillStyle = rgrad(g, x, y, rr * 1.1, ['#effffb', '#9aeede', '#48b8b4', '#2a8090'], x - rr * 0.4, y - rr * 0.45); g.fill(); stroke(g, INK, 0.95);
      g.beginPath(); g.ellipse(x - rr * 0.38, y - rr * 0.42, rr * 0.3, rr * 0.17, -0.6, 0, 6.29); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fill();
      g.beginPath(); g.arc(x, y, rr * 0.76, 0.25, 1.35); stroke(g, 'rgba(255,255,255,0.55)', 1);
      if (i % 2) ell(g, x + rr * 0.3, y + rr * 0.1, rr * 0.16, rr * 0.16, rgba('#effffb', 0.6));
    });
    for (const [x, y, rr] of [[-44, -100, 2.6], [40, -106, 3], [-22, -113, 2.2], [24, -114, 1.8]]) { ell(g, x, y, rr, rr, '#b8f4ea', INK, 0.5); ell(g, x - rr * 0.3, y - rr * 0.3, rr * 0.3, rr * 0.3, '#ffffff'); }     // a few that have come loose
  }, { edge: 1.5 });
  else if (kind === 'pine') s = makeSprite(70, 108, 35, 104, g => {
    const H = 78 + (v % 2) * 6, cols = ['#1e7a72', '#2a8a80', '#176660'], P = t => [-3 * Math.sin(t * Math.PI) + 5 * t * t, -H * t];
    const fiddle = (cx, cy, R, wd) => { for (const w of [wd + 1.5, wd]) { g.beginPath(); for (let a = 0; a <= 3.5 * Math.PI; a += 0.2) { const rad = R * (1 - a / (3.9 * Math.PI)); g.lineTo(cx + Math.cos(Math.PI + a) * rad, cy + Math.sin(Math.PI + a) * rad); } stroke(g, w > wd ? INK : cols[1], w); } ell(g, cx + R * 0.1, cy, 1.5, 1.5, '#9affee', rgba('#0a5a5a', 0.8), 0.4); };
    if (v === 1 || v === 3) { g.beginPath(); g.moveTo(11, 0); g.quadraticCurveTo(12.6, -10, 11, -18); stroke(g, INK, 3); stroke(g, cols[1], 1.8); fiddle(15.4, -18, 4.4, 1.6); }           // a young one, still furled
    for (let i = 0; i < 8; i++) {
      const t = (i + 1.2) / 9.4, [x, y] = P(t), sd = i % 2 ? 1 : -1, len = (23 + (v % 2) * 2) * (1 - t * 0.58), ang = sd > 0 ? -0.38 : Math.PI + 0.38;
      gFrond(g, x, y, ang, len, cols[i % 3], 4, 1.05);
      ell(g, x + Math.cos(ang) * (len * 1.08 + 1), y + Math.sin(ang) * (len * 1.08 + 1), 1.6, 1.6, '#9affee', rgba('#0a5a5a', 0.8), 0.4);
    }
    for (const w of [4.4, 2.9]) { g.beginPath(); for (let t = 0; t <= 1.001; t += 0.0625) { const [x, y] = P(t); g.lineTo(x, y); } stroke(g, w > 4 ? INK : '#1e6a6a', w); }
    for (let t = 0.1; t < 1; t += 0.13) { const [x, y] = P(t); g.beginPath(); g.moveTo(x - 1.2, y); g.lineTo(x + 1.2, y - 0.6); stroke(g, rgba('#9affee', 0.55), 0.5); }
    const [tx, ty] = P(1); fiddle(tx + 7, ty, 7, 2.3);
  }, { edge: 1.5 });
  else if (kind === 'birch') s = makeSprite(70, 92, 35, 88, g => {
    const col = ['#f2806a', '#f6a04a', '#f06a8a', '#f28a5a'][v % 4], segs = [], tips = [];
    coral15(r, 0, 0, -Math.PI / 2 + (r() - 0.5) * 0.1, 23 + (v % 2) * 3, 4.8, 4, segs, tips);
    for (const [x0, y0, x1, y1, w] of segs) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); stroke(g, INK, w + 1.6); }
    for (const [x0, y0, x1, y1, w] of segs) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); stroke(g, col, w); g.beginPath(); g.moveTo(x0 - w * 0.2, y0); g.lineTo(x1 - w * 0.2, y1); stroke(g, rgba(shade(col, 0.5), 0.6), w * 0.3); }
    for (const [x0, y0, x1, y1, w] of segs) if (w > 1.6) for (let q = 0.3; q < 1; q += 0.35) ell(g, x0 + (x1 - x0) * q + w * 0.15, y0 + (y1 - y0) * q, 0.5, 0.5, rgba(shade(col, -0.4), 0.6));
    for (const [x, y, w] of tips) { const rr = Math.max(1.6, w * 0.95); ell(g, x, y, rr, rr, '#ffe6d0', INK, 0.5); ell(g, x - rr * 0.3, y - rr * 0.3, rr * 0.35, rr * 0.35, '#ffffff'); }
    ell(g, 0, 0, 6.4, 2.2, shade(col, -0.25), INK, 0.8);
  }, { edge: 1.5 });
  else if (kind === 'bush') s = makeSprite(52, 44, 26, 38, g => {
    const cols = ['#2f6a4a', '#3a7a52', '#245a40'], bc = ['#6af0ff', '#ff7ae0', '#fff06a', '#8affb0'][v % 4], arcs = [];
    for (let k = 0; k < 7; k++) { const x0 = -21 + r() * 24, x1 = Math.min(21, x0 + 10 + r() * 16); arcs.push([x0, x1, 13 + r() * 19]); }
    const at = ([x0, x1, hh], t) => { const u = 1 - t; return [u * u * u * x0 + 3 * u * u * t * (x0 - 4) + 3 * u * t * t * (x1 + 4) + t * t * t * x1, -(3 * u * u * t * hh + 3 * u * t * t * hh * 1.1)]; };
    arcs.forEach(([x0, x1, hh], k) => { g.beginPath(); g.moveTo(x0, 0); g.bezierCurveTo(x0 - 4, -hh, x1 + 4, -hh * 1.1, x1, 0); stroke(g, INK, 3); stroke(g, cols[k % 3], 1.8); });
    arcs.forEach((A, k) => { for (const t of [0.3, 0.55, 0.78]) { const [x, y] = at(A, t); leaf(g, x, y, -Math.PI / 2 + (t - 0.5) * 2.4 + (k % 2 ? 0.7 : -0.7), 5, 1.9, k % 2 ? '#3f8a5a' : '#34784e', false); } });
    for (let k = 0; k < 8; k++) blob(g, -18 + k * 5.1 + r() * 2, -3 - r() * 3, 4.6 + r() * 1.6, cols[k % 3], 0.25, -0.3);
    { const [x, y] = at(arcs[0], 0.5); g.beginPath(); for (let a = 0; a < 9; a += 0.4) g.lineTo(x + Math.cos(a) * (3.4 - a * 0.34), y - 3 + Math.sin(a) * (3.4 - a * 0.34)); stroke(g, '#4a9a6a', 0.8); }      // a tendril
    arcs.forEach((A, k) => { const [x, y] = at(A, 0.36 + r() * 0.3); ell(g, x, y + 1.4, 2.1, 2.1, bc, rgba('#12302a', 0.85), 0.5); ell(g, x - 0.7, y + 0.7, 0.7, 0.6, '#ffffff'); });
    for (let i = 0; i < 3; i++) { const x = -15 + r() * 30, y = -3 - r() * 5; ell(g, x, y, 1.8, 1.8, bc, rgba('#12302a', 0.85), 0.5); ell(g, x - 0.6, y - 0.6, 0.6, 0.5, '#ffffff'); }
  }, { edge: 1.3 });
  else if (kind === 'rock') {
    const rc = ['#b8b8c4', '#a8aab8', '#c4c2cc', '#b0b0bc'][v % 4];
    s = makeSprite(52, 40, 26, 32, g => {
      if (v % 2) {                                                              // a cluster of violet crystal growing out of the back of it
        for (const [x, y, h, w, a] of [[9, -14, 15, 3.4, 0.38], [4, -17, 13, 3, -0.06], [13, -9, 10, 2.8, 0.74]]) {
          g.save(); g.translate(x, y); g.rotate(a);
          g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h + w * 1.3); g.lineTo(0, -h); g.lineTo(w, -h + w * 1.3); g.lineTo(w, 0); g.closePath(); g.fillStyle = lgrad(g, -w, 0, w, 0, ['#f0dcff', '#b890f4', '#7a4ad0']); g.fill(); stroke(g, '#3a1e7a', 0.8);
          g.beginPath(); g.moveTo(-w * 0.3, 0); g.lineTo(-w * 0.3, -h + w * 1.5); g.lineTo(0, -h); stroke(g, 'rgba(255,255,255,0.8)', 0.6);
          g.restore();
        }
      }
      g.beginPath(); g.moveTo(-20, 0); g.quadraticCurveTo(-24, -10, -14, -19); g.quadraticCurveTo(0, -27, 14, -20); g.quadraticCurveTo(24, -11, 20, 0); g.closePath();
      g.fillStyle = lgrad(g, -20, -26, 20, 2, [shade(rc, 0.35), rc, shade(rc, -0.35)]); g.fill(); stroke(g, INK, 1);
      for (const [x, y, rr] of [[-8 + r() * 3, -12 + r() * 2, 4.6], [7 + r() * 3, -8 + r() * 2, 3.6], [-3 + r() * 4, -4, 2.4]].slice(0, 2 + (v > 1 ? 1 : 0))) {     // little craters
        g.beginPath(); g.ellipse(x, y, rr, rr * 0.62, 0, 0, 6.29); g.fillStyle = shade(rc, -0.3); g.fill(); stroke(g, rgba('#3a3a4a', 0.7), 0.5);
        g.beginPath(); g.ellipse(x, y + rr * 0.16, rr * 0.86, rr * 0.48, 0, 0.15, Math.PI - 0.15); stroke(g, rgba('#ffffff', 0.7), 0.6);
      }
      for (let i = 0; i < 10; i++) ell(g, -15 + r() * 30, -15 + r() * 13, 0.5 + r() * 0.4, 0.4, rgba(i % 2 ? '#3a3a4a' : '#ffffff', 0.5));
      g.beginPath(); g.moveTo(12, -3); g.lineTo(15, -9); g.lineTo(13.4, -13); stroke(g, rgba('#3a3a4a', 0.45), 0.6);
    }, { edge: 1.3 });
  } else return _ts15(kind, v, season);
  ART.sprites[key] = s;
  return s;
};
// a pecashew lying in the moss, where the meadow has an acorn
const _ac15 = acornSprite;
acornSprite = function () {
  if (WORLD !== 'moon') return _ac15();
  if (!ART.sprites.pecashew1) ART.sprites.pecashew1 = makeSprite(11, 11, 5.5, 10, g => {
    g.beginPath(); g.arc(0, -3, 2.6, Math.PI * 1.05, Math.PI * 2.1); stroke(g, INK, 3.6); stroke(g, '#9a5e30', 2.5);
    g.beginPath(); g.arc(0, -3, 2.6, Math.PI * 1.15, Math.PI * 2); stroke(g, rgba('#4a2410', 0.55), 0.4);
    g.beginPath(); g.arc(0, -3, 3.3, Math.PI * 1.2, Math.PI * 1.9); stroke(g, rgba('#e0a868', 0.7), 0.45);
  }, { edge: 0.6, S: Math.max(2, ART.S) });
  return ART.sprites.pecashew1;
};
;(window.__stage = window.__stage || []).push('art15.js loaded');
