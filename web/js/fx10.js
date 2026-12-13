// Minifolk Meadows — feel, part 10: the landmarks of Papaya Cove and Rhubarb Ridge. Each place hides five of its
// own in its woods: the same finds and the same rewards as the meadow's five, but drawn afresh, both as they are
// found and as they look once the Minifolk have built them back up.
'use strict';

// ---------------------------------------------------------------- shared strokes
const beam10 = (g, x0, y0, x1, y1, w, col) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineCap = 'round'; stroke(g, INK, w + 1.6); stroke(g, col, w); g.lineCap = 'butt'; };
const poly10 = (g, pts) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); };
const drift10 = (g, x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, Math.PI, 0); g.closePath(); g.fillStyle = lgrad(g, 0, y - ry, 0, y, ['#ffffff', '#dfeaf2']); g.fill(); stroke(g, rgba('#8aa0b8', 0.8), 0.6); };
const bloom10 = (g, x, y, col, mid) => { leaf(g, x, y, -1.9, 3.4, 1.3, '#4f9a3a', false); leaf(g, x, y, -1.2, 3.4, 1.3, '#5aa846', false); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; ell(g, x + Math.cos(a) * 1.5, y - 4 + Math.sin(a) * 1.5, 1.3, 1.3, col, rgba(INK, 0.5), 0.3); } ell(g, x, y - 4, 0.9, 0.9, mid || '#f2c23a'); };
const lamp10 = (g, x, y) => { g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x, y - 2.6); stroke(g, INK, 0.7); rrect(g, x - 2.6, y - 2.8, 5.2, 6.6, 1.3); g.fillStyle = '#ffe48a'; g.fill(); stroke(g, INK, 0.6); g.fillStyle = '#6a4a2a'; g.fillRect(x - 3.1, y - 3.6, 6.2, 1.3); g.fillRect(x - 2.4, y + 3.4, 4.8, 1); };

// ================================================================ Papaya Cove
// ---- the stilt hut
function coveHut10(g, whole) {
  if (!whole) {
    for (const [x, h, lean] of [[-30, 28, 0], [-9, 28, 0], [13, 28, 0], [32, 15, 5]]) beam10(g, x, 0, x + lean, -h, 3.2, '#8a6a3a');
    g.save(); g.rotate(0.05);
    g.fillStyle = '#2a211a'; g.fillRect(-34, -58, 66, 28);
    for (let k = 0; k < 14; k++) {
      if (k === 4 || k === 5 || k === 10) continue;
      const x = -35 + k * 4.9, h = 27 - (k * 7 % 5) - (k > 10 ? 9 : 0);
      g.fillStyle = k % 2 ? '#cbb46c' : '#b59a52'; g.fillRect(x, -30 - h, 4.5, h); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(x, -30 - h, 4.5, h);
      g.beginPath(); g.moveTo(x, -30 - h * 0.45); g.lineTo(x + 4.5, -30 - h * 0.45); stroke(g, rgba('#7a5a2a', 0.6), 0.5);
    }
    planks(g, -40, -31, 80, 5, '#a07a44', false); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(-40, -31, 80, 5);
    g.restore();
    // one slope of thatch still up, the other slid to the ground
    poly10(g, [[-46, -54], [-14, -88], [-2, -80], [5, -67], [-5, -61], [8, -53]]); g.fillStyle = lgrad(g, 0, -88, 0, -52, ['#c2a24c', '#9a7c34', '#766026']); g.fill(); stroke(g, INK, 1);
    g.strokeStyle = rgba('#4a3812', 0.5); g.lineWidth = 0.6; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(-14 + k * 1.2, -85 + k * 2.4); g.lineTo(-42 + k * 5.4, -55); g.stroke(); }
    poly10(g, [[15, -34], [46, -9], [53, 2], [26, 1], [17, -17]]); g.fillStyle = lgrad(g, 14, -34, 50, 2, ['#b2943f', '#86702e']); g.fill(); stroke(g, INK, 1);
    for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(19 + k * 4, -27 + k * 5); g.lineTo(29 + k * 5, -1); stroke(g, rgba('#4a3812', 0.5), 0.6); }
    beam10(g, -14, -88, 22, -64, 1.8, '#8a6a3a');
    beam10(g, -25, 0, -19, -28, 1.4, '#9a7848'); beam10(g, -15, 0, -12, -15, 1.4, '#9a7848'); beam10(g, -24, -6, -14.4, -6, 1, '#b89058'); beam10(g, -22.6, -13, -13, -13, 1, '#b89058');
    for (const [x, y, l] of [[-28, -55, 15], [-3, -60, 20], [9, -51, 11], [-38, -52, 22]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2.4, y + l * 0.5, x - 1, y + l); stroke(g, '#3f8a3c', 1.2); leaf(g, x - 1, y + l, 1.6, 4.4, 2.2, '#4f9a3a'); leaf(g, x + 1, y + l * 0.5, 0.2, 4, 2, '#5aa846'); }
    ivy(g, [[-44, -53, -1], [-37, -64, -0.6], [-29, -74, -0.3], [-36, -34, -0.8], [30, -18, 0.9], [36, -8, 0.4], [0, -64, 0.6], [12, -30, 1.1], [-20, -80, -0.2], [40, -2, 0.8]]);
    gFrond(g, -46, 3, -2.2, 17, '#3f8a3c', 5, 1); gFrond(g, -40, 4, -1.8, 12, '#4a9a40', 4, 1); gFrond(g, 48, 4, -0.9, 15, '#4a9a40', 5, 1);
    blob(g, 4, 0, 2.8, '#e8402a', 0.4, -0.3); ell(g, 4, 0, 0.8, 0.8, '#f2c23a');
    return;
  }
  for (const x of [-32, -11, 11, 32]) beam10(g, x, 0, x, -29, 3.2, '#9a7848');
  beam10(g, -31, -9, -12, -21, 1.2, '#8a6a3a'); beam10(g, 12, -21, 31, -9, 1.2, '#8a6a3a');
  // a hammock slung underneath
  g.beginPath(); g.moveTo(-10, -22); g.quadraticCurveTo(0, -6, 10, -22); stroke(g, INK, 4.4); stroke(g, '#f2e6c8', 2.8); g.beginPath(); g.moveTo(-6.6, -17.6); g.quadraticCurveTo(0, -9.6, 6.6, -17.6); stroke(g, '#e8463a', 1);
  planks(g, -42, -34, 84, 5.4, '#b8904e', false); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(-42, -34, 84, 5.4);
  for (let k = 0; k < 14; k++) {
    const x = -35 + k * 5;
    g.fillStyle = k % 2 ? '#e4cc84' : '#d4b86a'; g.fillRect(x, -63, 5, 29); g.strokeStyle = INK; g.lineWidth = 0.55; g.strokeRect(x, -63, 5, 29);
    for (const y of [-54, -44]) { g.beginPath(); g.moveTo(x, y + (k % 2) * 2); g.lineTo(x + 5, y + (k % 2) * 2); stroke(g, rgba('#7a5a2a', 0.55), 0.5); }
  }
  rrect(g, -15, -59, 13, 25, 2); g.fillStyle = '#3a2a20'; g.fill(); stroke(g, INK, 0.9);
  for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-13.2 + k * 3.2, -59); g.lineTo(-13.2 + k * 3.2, -41 - (k % 2) * 5); stroke(g, ['#e8463a', '#f2c23a', '#4fb0c8', '#f2c23a'][k], 1.2); }
  rrect(g, 8, -57, 16, 13, 2); g.fillStyle = lgrad(g, 8, -57, 24, -44, ['#fff0b0', '#ffd870']); g.fill(); stroke(g, INK, 0.9); g.fillStyle = INK; g.fillRect(15.6, -57, 0.8, 13); g.fillRect(8, -50.9, 16, 0.8);
  g.fillStyle = '#9a7848'; g.fillRect(6, -44, 20, 2.4); g.strokeRect(6, -44, 20, 2.4);
  // new thatch, combed and tied at the ridge
  g.beginPath(); g.moveTo(-51, -58); g.quadraticCurveTo(-22, -72, -4, -96); g.lineTo(4, -96); g.quadraticCurveTo(22, -72, 51, -58); g.lineTo(45, -53); g.lineTo(-45, -53); g.closePath();
  g.fillStyle = lgrad(g, 0, -96, 0, -53, ['#f0d67c', '#cfae54', '#a6863a']); g.fill(); stroke(g, INK, 1.1);
  g.strokeStyle = rgba('#5a4418', 0.45); g.lineWidth = 0.6; for (let k = -7; k <= 7; k++) { g.beginPath(); g.moveTo(k * 0.5, -94); g.quadraticCurveTo(k * 3, -74, k * 6.2, -54); g.stroke(); }
  for (let x = -44; x <= 44; x += 4) { g.beginPath(); g.moveTo(x, -53); g.lineTo(x + 0.6, -49.6); stroke(g, '#a6863a', 1); }
  rrect(g, -7, -99, 14, 5.4, 2.4); g.fillStyle = '#a6863a'; g.fill(); stroke(g, INK, 0.8); g.beginPath(); g.moveTo(-3, -99); g.lineTo(-3, -93.6); g.moveTo(3, -99); g.lineTo(3, -93.6); stroke(g, '#e8463a', 1);
  // ladder, lantern and pots of flowers on the deck
  beam10(g, -27, 0, -22, -31, 1.4, '#b89058'); beam10(g, -18, 0, -13, -31, 1.4, '#b89058'); for (const y of [-6, -13, -20, -27]) beam10(g, -26 - y * 0.16, y, -17 - y * 0.16, y, 1, '#c8a068');
  beam10(g, 35, -57, 42.4, -57, 0.8, '#6a4a2a'); lamp10(g, 42, -49);
  for (const [x, c] of [[30, '#e8402a'], [37, '#f2a020']]) { g.beginPath(); g.moveTo(x - 2.6, -38.6); g.lineTo(x + 2.6, -38.6); g.lineTo(x + 2, -34); g.lineTo(x - 2, -34); g.closePath(); g.fillStyle = '#c8683a'; g.fill(); stroke(g, INK, 0.5); leaf(g, x, -38.6, -2, 3.4, 1.3, '#4f9a3a', false); ell(g, x, -42, 1.9, 1.9, c, rgba(INK, 0.5), 0.3); ell(g, x, -42, 0.6, 0.6, '#f6e04a'); }
  gFrond(g, -48, 4, -2.2, 14, '#3f8a3c', 5, 1); gFrond(g, 50, 4, -0.9, 13, '#4a9a40', 5, 1);
}
// ---- the stone turtle
function coveTurtle10(g, whole) {
  const S3 = whole ? ['#e2e4d2', '#bcc2ac', '#8e967e'] : ['#c2c6b2', '#98a28c', '#6e7866'], cut = whole ? '#5a6a5a' : '#4a5446';
  ell(g, 0, -3, 49, 12, '#6aa84a'); ell(g, -3, -3, 31, 7, whole ? '#8cd06a' : '#7cba58');
  if (whole) { stoneWall(g, -38, -9, 76, 9, '#b8b4a4'); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-38, -9, 76, 9); }
  g.save(); if (whole) g.translate(-4, -9); else { g.translate(-4, -3); g.rotate(-0.08); }
  for (const [x, y, a] of [[-30, -2, 0.45], [20, 0, -0.35]]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 12, 4.8, 0, 0, Math.PI * 2); g.fillStyle = S3[1]; g.fill(); stroke(g, INK, 0.9); g.beginPath(); g.moveTo(-6, -1); g.lineTo(6, -1); stroke(g, rgba(cut, 0.6), 0.6); g.restore(); }
  // head
  g.beginPath(); g.moveTo(24, -11); g.quadraticCurveTo(35, -22, 44, -22); g.quadraticCurveTo(55, -19, 53, -10); g.quadraticCurveTo(49, -3, 39, -4); g.quadraticCurveTo(30, -2, 24, -2); g.closePath(); g.fillStyle = lgrad(g, 24, -22, 53, -2, S3); g.fill(); stroke(g, INK, 1);
  g.beginPath(); g.arc(45, -14, 2.6, 0.6, 5.6); stroke(g, cut, 0.9); ell(g, 45, -14, 0.9, 0.9, cut);
  g.beginPath(); g.moveTo(44, -7); g.lineTo(52, -9.4); stroke(g, cut, 0.8);
  // shell
  const dome = () => { g.beginPath(); g.moveTo(-34, -2); g.bezierCurveTo(-36, -35, -14, -52, 0, -52); g.bezierCurveTo(16, -52, 34, -35, 32, -2); g.closePath(); };
  dome(); g.fillStyle = lgrad(g, -30, -52, 30, 0, S3); g.fill(); stroke(g, INK, 1.1);
  g.save(); dome(); g.clip();
  const P = []; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.52; P.push([Math.cos(a) * 12, -28 + Math.sin(a) * 10]); }
  const lines = () => { g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); P.forEach(([x, y]) => { g.moveTo(x, y); g.lineTo(x * 3.2, -28 + (y + 28) * 3.2); }); g.moveTo(-36, -9); g.quadraticCurveTo(0, -15, 34, -9); };
  if (whole) { lines(); stroke(g, 'rgba(120,236,224,0.45)', 3.2); lines(); stroke(g, '#d8fff8', 1.1); } else { lines(); stroke(g, rgba(cut, 0.8), 1); }
  if (!whole) for (let k = 0; k < 7; k++) blob(g, -22 + k * 7, -45 + Math.abs(k - 3) * 3.6, 6, k % 2 ? '#5a9a3e' : '#4a8a34', 0.25, -0.25);
  g.restore();
  const spiral = () => { g.beginPath(); for (let a = 0; a < 11; a += 0.3) { const rr = 0.62 * a; g.lineTo(Math.cos(a) * rr, -28 + Math.sin(a) * rr * 0.85); } };
  if (whole) { spiral(); stroke(g, 'rgba(120,236,224,0.5)', 2.8); spiral(); stroke(g, '#e8fffb', 1); }
  else { g.beginPath(); g.moveTo(14, -47); g.lineTo(18, -37); g.lineTo(14, -31); g.lineTo(20, -20); stroke(g, '#3a3e36', 0.9); }
  if (whole) for (let k = 0; k < 7; k++) { const a = -2.2 + k * 0.42; ell(g, 28 + Math.cos(a) * 6.4, -8 + Math.sin(a) * 9, 1.7, 1.7, ['#e8402a', '#f6e04a', '#fbe8e0'][k % 3], rgba(INK, 0.5), 0.3); }      // a garland round its neck
  g.restore();
  if (whole) { g.beginPath(); g.ellipse(-26, 1, 6, 2.6, 0, 0, Math.PI); g.closePath(); g.fillStyle = '#c8a040'; g.fill(); stroke(g, INK, 0.7); for (const [x, c] of [[-28, '#f2a020'], [-24.6, '#e8402a'], [-26.4, '#f6e04a']]) ell(g, x, -0.4, 1.9, 1.7, c, INK, 0.35); bloom10(g, 14, 5, '#fbe8e0'); bloom10(g, 34, 3, '#e8402a'); bloom10(g, -44, 3, '#f6e04a', '#e8702a'); }
  else { gFrond(g, 40, 4, -0.8, 14, '#3f8a3c', 5, 1); }
  gFrond(g, -44, 3, -2.4, whole ? 11 : 16, '#3f8a3c', 5, 1); if (!whole) gFrond(g, -37, 4, -1.9, 12, '#4a9a40', 4, 1);
}
// ---- the raft
function coveRaft10(g, whole) {
  ell(g, 0, 0, 50, 7, rgba('#f2e2b0', 0.85));
  for (let k = 0; k < 6; k++) {
    const y = -23 + k * 4.5, skew = whole ? 0 : [0.05, -0.04, 0.11, -0.02, 0.07, -0.09][k], len = whole ? 78 : [70, 76, 46, 74, 58, 72][k], x0 = -39 + (whole ? (k % 2) * 2 : [0, 3, 14, -3, 9, 1][k]);
    g.save(); g.translate(x0, y); g.rotate(skew);
    rrect(g, 0, -2.7, len, 5.4, 2.7); g.fillStyle = lgrad(g, 0, -2.7, 0, 2.7, whole ? ['#f0dc90', '#d8bc64', '#b09444'] : ['#c9ba84', '#a39662', '#7e7348']); g.fill(); stroke(g, INK, 0.8);
    for (let x = 12; x < len - 4; x += 16) { g.beginPath(); g.moveTo(x, -2.7); g.lineTo(x, 2.7); stroke(g, rgba('#6a5420', 0.6), 0.6); }
    g.restore();
  }
  if (!whole) {
    beam10(g, 2, -14, -5, -46, 2.2, '#8a7448');
    poly10(g, [[-5, -46], [-24, -31], [-12, -27], [-19, -13], [-3, -22]]); g.fillStyle = '#d2c8ae'; g.fill(); stroke(g, INK, 0.8); g.beginPath(); g.moveTo(-8, -40); g.lineTo(-17, -29); stroke(g, rgba('#8a7a5a', 0.6), 0.6);
    g.save(); g.translate(36, -8); g.rotate(0.5); rrect(g, -8, -11, 16, 20, 4.4); g.fillStyle = lgrad(g, -8, 0, 8, 0, ['#b08050', '#8a5c34', '#5e3c20']); g.fill(); stroke(g, INK, 0.9); for (const y of [-6, 4]) { g.fillStyle = '#6a6a72'; g.fillRect(-8, y, 16, 2); } g.restore();
    for (const [x, y, l] of [[-22, -24, 12], [8, -22, 15], [24, -14, 10]]) { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 4, y + l * 0.3, x - 4, y + l * 0.6, x + 1, y + l); stroke(g, '#3f8a5a', 1.8); }
    const star = (x, y, r, c) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 - 1.57, d = k % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8); } g.closePath(); g.fillStyle = c; g.fill(); stroke(g, INK, 0.6); };
    star(-43, 2, 5, '#f2803a'); ell(g, 20, 4, 3.4, 2.2, '#fbe8e0', INK, 0.5);
    gFrond(g, 50, 3, -1.1, 12, '#4a9a40', 4, 1);
    return;
  }
  for (const x of [-22, 22]) { g.beginPath(); g.moveTo(x, -26.4); g.lineTo(x, 2.4); stroke(g, INK, 3.4); stroke(g, '#9a6a34', 2); }
  crate(g, -30, -23, 11, '#b8844a', '#f2a020');
  beam10(g, 4, -14, 4, -93, 2.2, '#b89058');
  poly10(g, [[6.4, -89], [42, -71], [42, -35], [6.4, -31]]); g.fillStyle = lgrad(g, 6, 0, 42, 0, ['#fffaf0', '#ecdfc2']); g.fill(); stroke(g, INK, 0.9);
  g.save(); poly10(g, [[6.4, -89], [42, -71], [42, -35], [6.4, -31]]); g.clip(); g.fillStyle = '#e8463a'; g.fillRect(4, -44, 40, 5); ell(g, 24, -60, 8, 8, '#f2a020'); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; g.beginPath(); g.moveTo(24 + Math.cos(a) * 9.6, -60 + Math.sin(a) * 9.6); g.lineTo(24 + Math.cos(a) * 12.6, -60 + Math.sin(a) * 12.6); stroke(g, '#f2a020', 1.3); } g.restore();
  beam10(g, 5, -31, 44, -35, 1, '#9a7848');
  poly10(g, [[4, -93], [-9, -97], [4, -101]]); g.fillStyle = '#4fb0c8'; g.fill(); stroke(g, INK, 0.6);
  lamp10(g, -2.4, -76); beam10(g, 4, -83, -2.4, -83, 0.7, '#6a4a2a');
  // a rod over the side, and a mooring post
  g.beginPath(); g.moveTo(-33, -22); g.quadraticCurveTo(-46, -40, -53, -52); stroke(g, INK, 2); stroke(g, '#b89058', 1); g.beginPath(); g.moveTo(-53, -52); g.lineTo(-52, -2); stroke(g, rgba('#fbf3df', 0.9), 0.5); ell(g, -52, -2, 1.7, 1.7, '#e8463a', INK, 0.4);
  beam10(g, 51, 5, 51, -20, 2.8, '#8a6a3a'); g.beginPath(); g.moveTo(39, -8); g.quadraticCurveTo(46, -2, 51, -14); stroke(g, '#e8dcc0', 1.2);
}
// ---- the great banyan
function coveBanyan10(g, whole) {
  for (const [x, y, r, c] of [[-28, -98, 24, '#2f7a3a'], [24, -100, 26, '#35843e'], [0, -118, 25, '#3f9246'], [-41, -76, 15, '#35843e'], [42, -78, 16, '#2f7a3a'], [-6, -94, 20, '#3f9246']]) blob(g, x, y, r, c);
  g.beginPath(); g.moveTo(-41, 2); g.quadraticCurveTo(-30, -30, -33, -70); g.lineTo(-23, -90); g.lineTo(23, -90); g.lineTo(33, -70); g.quadraticCurveTo(30, -30, 43, 2); g.lineTo(20, 2); g.quadraticCurveTo(17, -30, 12, -45); g.quadraticCurveTo(0, -59, -12, -45); g.quadraticCurveTo(-17, -30, -20, 2); g.closePath();
  g.fillStyle = lgrad(g, -41, 0, 43, 0, ['#8a7458', '#a88c68', '#6e5a42']); g.fill(); stroke(g, INK, 1.1);
  const arch = () => { g.beginPath(); g.moveTo(-20, 2); g.quadraticCurveTo(-17, -30, -12, -45); g.quadraticCurveTo(0, -59, 12, -45); g.quadraticCurveTo(17, -30, 20, 2); g.closePath(); };
  arch(); g.fillStyle = whole ? lgrad(g, 0, -58, 0, 2, ['#24402c', '#4c7a48', '#7cb060']) : '#17241b'; g.fill(); stroke(g, INK, 0.9);
  g.strokeStyle = rgba('#3e2e1c', 0.5); g.lineWidth = 0.8; for (const [x, d] of [[-34, 3], [-28, 2], [-23, 4], [25, -3], [30, -2], [36, -4]]) { g.beginPath(); g.moveTo(x, -4); g.quadraticCurveTo(x + d, -40, x + d * 0.4, -78); g.stroke(); }
  for (const [x, y0, y1] of [[-51, -70, 2], [-46, -80, 2], [48, -76, 2], [53, -66, 2]]) { g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + 1.8, (y0 + y1) / 2, x - 0.6, y1); stroke(g, INK, 2.6); stroke(g, '#9a8060', 1.4); }
  if (!whole) {
    g.save(); arch(); g.clip();
    for (const [x, d] of [[-12, 3], [-5, -2], [3, 2], [10, -3]]) { g.beginPath(); g.moveTo(x, -58); g.quadraticCurveTo(x + d, -28, x - d * 0.6, 3); stroke(g, '#1a1410', 2.6); stroke(g, '#7a664a', 1.5); }
    g.restore();
    ivy(g, [[-14, -40, -0.9], [-6, -30, 0.3], [6, -36, 0.8], [12, -22, 1.2], [-10, -16, -0.6], [2, -12, 0.2], [-24, -52, -1.1], [26, -48, 1], [-30, -30, -1.3], [30, -24, 1.2], [0, -50, 0]]);
    gFrond(g, -22, 3, -2, 12, '#3f8a3c', 4, 1); gFrond(g, 22, 3, -1.1, 12, '#4a9a40', 4, 1);
  } else {
    // a way through, swept and stepped, and lit
    poly10(g, [[-13, 2], [-7, -16], [7, -16], [13, 2]]); g.fillStyle = lgrad(g, 0, -16, 0, 2, ['#b8ae94', '#d8ceb2']); g.fill(); stroke(g, rgba(INK, 0.6), 0.6);
    for (const y of [-10, -4]) { g.beginPath(); g.moveTo(-9 - (y + 16) * 0.33, y); g.lineTo(9 + (y + 16) * 0.33, y); stroke(g, rgba(INK, 0.4), 0.5); }
    for (const [x, y] of [[-31, -60], [31, -62], [0, -46]]) lamp10(g, x, y);
    g.beginPath(); g.moveTo(-24, -36); g.quadraticCurveTo(0, -27, 24, -36); stroke(g, '#6a4a2a', 0.6);
    for (let i = 0; i < 7; i++) { const x = -20 + i * 6.7, y = -34.4 + (1 - Math.pow((i - 3) / 3, 2)) * 3.6; poly10(g, [[x - 2, y], [x + 2, y], [x, y + 4.6]]); g.fillStyle = ['#e8463a', '#f2c23a', '#4fb0c8'][i % 3]; g.fill(); stroke(g, INK, 0.4); }
    // a swing from one bough
    g.beginPath(); g.moveTo(43, -70); g.lineTo(43, -16); g.moveTo(51, -68); g.lineTo(51, -16); stroke(g, '#e8dcc0', 0.9); rrect(g, 41, -17, 12, 2.6, 1); g.fillStyle = '#b8844a'; g.fill(); stroke(g, INK, 0.6);
    bloom10(g, -30, 4, '#e8402a'); bloom10(g, 30, 4, '#fbe8e0');
  }
  blob(g, -12, -108, 13, '#4aa050', 0.3, -0.2); blob(g, 16, -90, 12, '#3f9246', 0.3, -0.2);
  for (const [x, y, l] of [[-18, -84, 10], [8, -80, 13], [20, -82, 8]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.6, y + l); stroke(g, '#8a7458', 0.9); }
}
// ---- the giant clam
function coveClam10(g, whole) {
  const A = whole ? ['#fffaf4', '#f8dcd8', '#dca8b4'] : ['#c8ccb6', '#9aa88e', '#6c7e6c'], rib = whole ? '#c88a9a' : '#55685a';
  const N = 7, R = 47, a0 = Math.PI * 1.07, a1 = Math.PI * 1.93, pt = (k, rr) => { const a = a0 + (a1 - a0) * k / N; return [Math.cos(a) * rr, -12 + Math.sin(a) * rr * 0.98]; };
  // the upper valve, tipped back
  g.beginPath(); g.moveTo(-8, -11); g.lineTo(...pt(0, R));
  for (let k = 0; k < N; k++) { const m = pt(k + 0.5, R * 1.13), e = pt(k + 1, R); g.quadraticCurveTo(m[0], m[1], e[0], e[1]); }
  g.lineTo(8, -11); g.closePath(); g.fillStyle = rgrad(g, 0, -12, R, [A[0], A[1], A[2]], 0, -30); g.fill(); stroke(g, INK, 1.1);
  for (let k = 1; k < N; k++) { const e = pt(k, R * 0.97); g.beginPath(); g.moveTo(e[0] * 0.14, -12 + (e[1] + 12) * 0.14); g.lineTo(e[0], e[1]); stroke(g, rgba(rib, 0.7), 0.9); }
  if (!whole) for (const [x, y, r] of [[-22, -40, 2.4], [-16, -46, 1.7], [18, -44, 2.2], [26, -34, 1.6], [4, -52, 2], [-30, -28, 1.8]]) { ell(g, x, y, r, r, '#8a9080', INK, 0.4); ell(g, x, y, r * 0.4, r * 0.4, '#3a4038'); }
  // the lower valve: a bowl
  g.beginPath(); g.moveTo(-44, -15); g.bezierCurveTo(-42, 7, 42, 7, 44, -15); g.closePath(); g.fillStyle = lgrad(g, 0, -15, 0, 6, [A[1], A[2]]); g.fill(); stroke(g, INK, 1.1);
  for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(k * 11.4, -9); g.quadraticCurveTo(k * 8, -2, k * 4.6, 2.6); stroke(g, rgba(rib, 0.7), 0.9); }
  g.beginPath(); g.ellipse(0, -15, 44, 8.4, 0, 0, Math.PI * 2); g.fillStyle = whole ? lgrad(g, 0, -23, 0, -7, ['#f6d0d8', '#fff2f2']) : lgrad(g, 0, -23, 0, -7, ['#5e7062', '#8a9a84']); g.fill(); stroke(g, INK, 1);
  if (whole) {
    for (let k = 0; k < 7; k++) blob(g, -15 + k * 5, -14 + Math.sin(k * 2) * 1.2, 4.2, k % 2 ? '#3f9a6a' : '#58b07a', 0.25, -0.25);
    ell(g, 0, -22, 8.6, 8.6, '#c8c0d0', INK, 0.9); g.beginPath(); g.arc(0, -22, 8, 0, Math.PI * 2); g.fillStyle = rgrad(g, 0, -22, 9, ['#ffffff', '#f4ecf6', '#c4b8d4'], -3, -25); g.fill(); ell(g, -2.8, -25, 2.4, 1.6, 'rgba(255,255,255,0.95)');
    for (let k = 0; k <= N * 2; k++) { const e = pt(k / 2, R * (k % 2 ? 1.07 : 1.01)); ell(g, e[0], e[1], 2, 2, ['#e8402a', '#f6e04a', '#fbe8e0'][k % 3], rgba(INK, 0.5), 0.3); }
    for (const x of [-49, 49]) { g.beginPath(); g.ellipse(x, 1, 5, 2.4, 0, 0, Math.PI); g.closePath(); g.fillStyle = '#f6e6dc'; g.fill(); stroke(g, INK, 0.6); g.fillStyle = '#fbf3df'; g.fillRect(x - 1.1, -5, 2.2, 6); g.strokeStyle = INK; g.lineWidth = 0.4; g.strokeRect(x - 1.1, -5, 2.2, 6); }
  } else {
    for (let k = 0; k < 5; k++) blob(g, -18 + k * 8, -14 + (k % 2), 4, k % 2 ? '#4a7a4e' : '#5a8a5a', 0.2, -0.3);
    for (const [x, l] of [[-34, 14], [30, 12], [38, 9]]) { g.beginPath(); g.moveTo(x, -14); g.bezierCurveTo(x + 4, -14 + l * 0.4, x - 4, -14 + l * 0.7, x + 1, -14 + l); stroke(g, '#3f8a5a', 1.8); }
    g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 - 1.57, d = k % 2 ? 2.2 : 5; g.lineTo(-46 + Math.cos(a) * d, 3 + Math.sin(a) * d * 0.8); } g.closePath(); g.fillStyle = '#f2803a'; g.fill(); stroke(g, INK, 0.6);
    beam10(g, 46, 4, 50, -8, 1, '#e8708a'); beam10(g, 48.4, -3, 53, -6, 0.8, '#e8708a');
  }
}

// ================================================================ Rhubarb Ridge
// ---- the mountain forge
function ridgeForge10(g, whole) {
  drift10(g, 4, 3, 50, 6);
  if (whole) { stoneWall(g, -27, -94, 20, 62, '#a09c98'); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-27, -94, 20, 62); g.fillStyle = '#7e7a76'; g.fillRect(-30, -98, 26, 5); g.strokeRect(-30, -98, 26, 5); }
  else { const st = [[-27, -32], [-27, -57], [-21, -64], [-15, -55], [-7, -61], [-7, -32]]; g.save(); poly10(g, st); g.clip(); stoneWall(g, -27, -66, 20, 36, '#94949c'); g.restore(); poly10(g, st); stroke(g, INK, 0.9); }
  stoneWall(g, -36, -34, 46, 34, whole ? '#aca8a2' : '#9a9aa2'); g.strokeStyle = INK; g.lineWidth = 1; g.strokeRect(-36, -34, 46, 34);
  g.fillStyle = whole ? '#8a8680' : '#80808a'; g.fillRect(-39, -38, 52, 5); g.strokeRect(-39, -38, 52, 5);
  g.beginPath(); g.moveTo(-26, -3); g.lineTo(-26, -17); g.quadraticCurveTo(-13, -30, 0, -17); g.lineTo(0, -3); g.closePath(); g.fillStyle = whole ? rgrad(g, -13, -6, 17, ['#fff2a8', '#f6922c', '#7a2a12']) : '#1e1a1c'; g.fill(); stroke(g, INK, 0.9);
  if (whole) {
    for (const x of [-20, -13, -6]) ell(g, x, -4.4, 3.2, 2.2, '#3a2a26', INK, 0.4);
    beam10(g, 16, 0, 16, -45, 2.6, '#7a5a3a'); beam10(g, 46, 0, 46, -37, 2.6, '#7a5a3a');
    poly10(g, [[-8, -55], [52, -40], [52, -34], [-8, -48]]); g.fillStyle = lgrad(g, 0, -55, 0, -34, ['#7a5e44', '#5a4230']); g.fill(); stroke(g, INK, 1);
    poly10(g, [[-8, -55], [52, -40], [52, -42.6], [40, -48], [30, -46.4], [18, -52], [6, -51], [-8, -57.6]]); g.fillStyle = '#f8fcff'; g.fill(); stroke(g, rgba('#8aa0b8', 0.75), 0.5);
    // tongs and a horseshoe on the chimney, a bucket of coal
    g.beginPath(); g.moveTo(-22, -80); g.lineTo(-20, -66); g.moveTo(-18, -80); g.lineTo(-20, -66); stroke(g, '#3a3a42', 1.1);
    g.beginPath(); g.arc(-13, -72, 3.2, Math.PI * 0.15, Math.PI * 0.85, true); stroke(g, INK, 2.4); stroke(g, '#8a8a94', 1.2);
    poly10(g, [[-49, -11], [-39, -11], [-40.6, 0], [-47.4, 0]]); g.fillStyle = lgrad(g, -49, 0, -39, 0, ['#9a9aa4', '#5e5e68']); g.fill(); stroke(g, INK, 0.7); for (const [x, y] of [[-46.6, -11.6], [-43.4, -12.6], [-41, -11.4]]) ell(g, x, y, 1.9, 1.5, '#2a2428', INK, 0.3);
  } else {
    beam10(g, 46, 0, 49, -34, 2.6, '#6e5438'); beam10(g, 9, -42, 49, -5, 2.8, '#6e5438'); beam10(g, 14, -3, 40, -24, 2.2, '#7e6244');
    drift10(g, -13, -3, 12, 7); drift10(g, -19, -37.6, 16, 4);
    for (const [x, l] of [[-34, 6], [-28, 9], [4, 7], [9, 5]]) { poly10(g, [[x - 1.3, -33], [x + 1.3, -33], [x, -33 + l]]); g.fillStyle = '#e8f6ff'; g.fill(); stroke(g, rgba('#6a90b0', 0.8), 0.4); }
  }
  // the anvil on its stump
  rrect(g, 21, -13, 17, 13, 2); g.fillStyle = lgrad(g, 21, 0, 38, 0, ['#a87a48', '#7a5430']); g.fill(); stroke(g, INK, 0.8); ell(g, 29.5, -13, 8.5, 2.6, '#d0a878', INK, 0.6);
  poly10(g, [[13, -24], [42, -24], [38, -19.6], [34, -19.6], [34, -16], [38, -13.6], [22, -13.6], [26, -16], [26, -19.6], [21, -19.6]]); g.fillStyle = lgrad(g, 0, -24, 0, -13, ['#8a8a96', '#4c4c58', '#2c2c36']); g.fill(); stroke(g, INK, 0.9);
  if (whole) { beam10(g, 28, -27, 40, -30, 1.1, '#b8844a'); rrect(g, 24, -30.4, 6, 4.6, 1); g.fillStyle = '#5a5a66'; g.fill(); stroke(g, INK, 0.6); g.beginPath(); g.moveTo(15, -24.6); g.lineTo(40, -24.6); stroke(g, 'rgba(255,255,255,0.5)', 0.7); }
  else { drift10(g, 29, -23.6, 12, 4.4); drift10(g, 36, 3, 14, 5); }
}
// ---- the mammoth tusks
function ridgeTusk10(g, x, y, sx, h, ang, lit) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(sx, 1);
  g.beginPath(); g.moveTo(-7, 0); g.bezierCurveTo(-11, -h * 0.5, -3, -h * 0.96, 22, -h); g.bezierCurveTo(7, -h * 0.84, 3, -h * 0.5, 7, 0); g.closePath();
  g.fillStyle = lgrad(g, -9, 0, 10, 0, lit ? ['#fffaea', '#f0e4c6', '#c2b08c'] : ['#ece4cc', '#cfc4a4', '#9c8e70']); g.fill(); stroke(g, INK, 1);
  for (const f of [0.14, 0.26, 0.38, 0.5]) {
    const band = () => { g.beginPath(); g.moveTo(-7.6 - f * 3, -h * f); g.quadraticCurveTo(-1, -h * f - 2.6, 6.4 - f * 5, -h * f); };
    if (lit) { band(); stroke(g, 'rgba(120,220,255,0.45)', 3.2); band(); stroke(g, '#dff8ff', 1.1); } else { band(); stroke(g, '#8a7a5a', 1); }
  }
  g.restore();
}
function ridgeTusks10(g, whole) {
  drift10(g, 0, 4, 51, 9);
  if (whole) {
    ridgeTusk10(g, -27, 0, 1, 88, 0, 1); ridgeTusk10(g, 27, 0, -1, 88, 0, 1);
    for (const [x, y, rx, ry, c] of [[-38, 1, 6, 4, '#9a9aa4'], [-18, 2, 5, 3.4, '#8a8a94'], [18, 2, 5.4, 3.6, '#9a9aa4'], [38, 1, 6, 4, '#8a8a94'], [0, 4, 6, 3.4, '#a4a4ae']]) ell(g, x, y, rx, ry, c, INK, 0.7);
    g.beginPath(); g.moveTo(-25, -46); g.quadraticCurveTo(0, -34, 25, -46); stroke(g, '#6a4a2a', 0.6);
    for (let i = 0; i < 8; i++) { const u = (i + 0.5) / 8, x = -25 + u * 50, y = -46 + (1 - Math.pow(u * 2 - 1, 2)) * 6; poly10(g, [[x - 2.2, y], [x + 2.2, y], [x, y + 5.4]]); g.fillStyle = ['#c8402e', '#f2c23a', '#2a5a7a', '#f2e6c8'][i % 4]; g.fill(); stroke(g, INK, 0.4); }
    for (const [x, y, c] of [[-46, 5, '#a070d8'], [-30, 7, '#f6f4ea'], [-8, 8, '#3a5ae0'], [10, 8, '#e0489a'], [28, 7, '#a070d8'], [46, 5, '#f6f4ea']]) bloom10(g, x, y, c);
  } else {
    ridgeTusk10(g, -20, 0, 1, 74, -0.14, 0);
    ridgeTusk10(g, -6, -6, 1, 78, 1.36, 0);
    drift10(g, 24, 1, 20, 9); drift10(g, -24, 3, 14, 6);
    for (const [x, y, c] of [[-44, 5, '#a070d8'], [6, 7, '#f6f4ea'], [44, 5, '#3a5ae0']]) bloom10(g, x, y, c);
  }
}
// ---- the ice-fishing hut
function ridgeHut10(g, whole) {
  drift10(g, 0, 4, 50, 7);
  g.save(); if (!whole) { g.translate(4, 0); g.rotate(-0.13); }
  g.beginPath(); g.moveTo(-30, 0); g.lineTo(26, 0); g.quadraticCurveTo(33, 0, 33, -7); stroke(g, INK, 3.4); stroke(g, '#7a5a3a', 2);
  planks(g, -23, -46, 46, 44, whole ? '#c8402e' : '#8c7c6a'); g.strokeStyle = INK; g.lineWidth = 1; g.strokeRect(-23, -46, 46, 44);
  if (whole) { g.strokeStyle = '#fbf3df'; g.lineWidth = 1.8; g.strokeRect(-21.4, -44.4, 42.8, 40.8); }
  if (whole) {
    rrect(g, -15, -36, 14, 34, 1.5); g.fillStyle = '#f2e6c8'; g.fill(); stroke(g, INK, 0.9); g.beginPath(); g.moveTo(-15, -19); g.lineTo(-1, -19); stroke(g, rgba(INK, 0.4), 0.6); ell(g, -3.6, -17, 1.1, 1.1, '#f2c23a', INK, 0.3);
    rrect(g, 5, -37, 12, 11, 1.5); g.fillStyle = lgrad(g, 5, -37, 17, -26, ['#fff0b0', '#ffd870']); g.fill(); stroke(g, INK, 0.8); g.fillStyle = INK; g.fillRect(10.6, -37, 0.8, 11); g.fillRect(5, -31.9, 12, 0.8);
    g.fillStyle = '#4a4a54'; g.fillRect(9, -74, 5, 22); g.strokeStyle = INK; g.lineWidth = 0.7; g.strokeRect(9, -74, 5, 22); g.fillStyle = '#34343c'; g.fillRect(7.4, -77, 8.2, 3.4); g.strokeRect(7.4, -77, 8.2, 3.4);
  } else {
    g.fillStyle = '#1e1814'; g.fillRect(-15, -36, 14, 34); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-15, -36, 14, 34);
    poly10(g, [[-15, -36], [-27, -31], [-26, 1], [-15, -2]]); g.fillStyle = '#a89880'; g.fill(); stroke(g, INK, 0.9);      // the door, hanging open
    g.fillStyle = '#1e1814'; g.fillRect(6, -36, 10, 9); g.strokeRect(6, -36, 10, 9);
  }
  poly10(g, [[-29, -45], [0, -64], [29, -45]]); g.fillStyle = lgrad(g, 0, -64, 0, -45, ['#6a5444', '#48382c']); g.fill(); stroke(g, INK, 1);
  if (!whole) { poly10(g, [[4, -60], [16, -52], [10, -46.6], [0, -50]]); g.fillStyle = '#17120f'; g.fill(); stroke(g, INK, 0.7); }
  poly10(g, whole ? [[-22, -50], [0, -64.6], [22, -50], [15, -51], [8, -47.6], [0, -52], [-8, -48], [-15, -51.6]] : [[-22, -50], [0, -64.6], [4, -62], [-3, -52], [-9, -48], [-15, -51.6]]); g.fillStyle = '#f8fcff'; g.fill(); stroke(g, rgba('#8aa0b8', 0.75), 0.5);
  g.restore();
  if (whole) {
    lamp10(g, 28, -31); beam10(g, 23, -38, 28, -38, 0.8, '#6a4a2a');
    // a rack of the day's catch
    beam10(g, 36, 2, 36, -26, 1.4, '#8a6a3a'); beam10(g, 52, 3, 52, -24, 1.4, '#8a6a3a'); beam10(g, 35, -24, 53, -22, 0.8, '#6a4a2a');
    for (const [x, c] of [[40, '#b8c8d4'], [44.4, '#c8b8a0'], [48.6, '#a8c0cc']]) { g.beginPath(); g.ellipse(x, -15, 1.9, 5.4, 0, 0, Math.PI * 2); g.fillStyle = c; g.fill(); stroke(g, INK, 0.5); poly10(g, [[x - 1.8, -8.4], [x + 1.8, -8.4], [x, -10.6]]); g.fill(); stroke(g, INK, 0.4); }
    // the hole in the ice, and a rod set over it
    ell(g, -41, 3, 9, 3.2, '#2f6a8a', '#dfeef8', 1.4); beam10(g, -31, -3, -44, -22, 0.9, '#b8844a'); g.beginPath(); g.moveTo(-44, -22); g.lineTo(-41.6, 3); stroke(g, rgba('#fbf3df', 0.9), 0.5); ell(g, -41.6, 1, 1.4, 1.4, '#e8463a', INK, 0.4);
  } else {
    drift10(g, -27, 3, 17, 9);
    beam10(g, 30, 2, 49, -3, 0.9, '#8a6238'); beam10(g, 49, -3, 53, 3, 0.8, '#8a6238');
    for (const [x, h] of [[38, 22], [42, 28], [46, 18]]) { g.beginPath(); g.moveTo(x, 4); g.quadraticCurveTo(x + 1, -h * 0.5, x + 2, -h); stroke(g, '#a89860', 1); ell(g, x + 2, -h - 3, 1.3, 3.6, '#7a4a2a', INK, 0.4); }
  }
}
// ---- the waymark
function ridgeCairn10(g, whole) {
  drift10(g, 0, 4, 48, 7);
  const r = mulberry(77), stone = (x, y, rx, ry, k) => { const c = ['#a2a2ac', '#8e8e98', '#b0aca6', '#96989e'][k % 4]; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = lgrad(g, x - rx, y - ry, x + rx, y + ry, [shade(c, 0.25), c, shade(c, -0.3)]); g.fill(); stroke(g, INK, 0.8); };
  const rows = whole ? 8 : 3;
  for (let j = 0; j < rows; j++) {
    const y = -3 - j * 7.4, hw = 30 - j * 3.3, n = Math.max(1, 5 - Math.floor(j * 0.62));
    for (let i = 0; i < n; i++) { const u = n === 1 ? 0 : i / (n - 1) * 2 - 1; stone(u * (hw - 6) + (r() - 0.5) * 2, y + (r() - 0.5) * 1.2, (hw / n) * 1.12 + 1.5, 4.6, i + j); }
  }
  const arm = (x, y, dir, len, tip, ang) => { g.save(); g.translate(x, y); g.rotate(ang || 0); g.scale(dir, 1); poly10(g, [[0, -3], [len - 4, -3], [len, 0], [len - 4, 3], [0, 3]]); g.fillStyle = lgrad(g, 0, -3, 0, 3, ['#c89a62', '#9a6e3e']); g.fill(); stroke(g, INK, 0.8); poly10(g, [[len - 8, -3], [len - 4, -3], [len, 0], [len - 4, 3], [len - 8, 3]]); g.fillStyle = tip; g.fill(); stroke(g, INK, 0.6); g.restore(); };
  if (whole) {
    beam10(g, 0, -54, 0, -118, 2.6, '#7a5a3a');
    arm(1, -108, 1, 30, '#c8402e'); arm(-1, -98, -1, 28, '#2a5a7a'); arm(1, -88, 1, 24, '#f2c23a', 0.1); arm(-1, -78, -1, 26, '#3f9a5e', -0.08);
    rrect(g, -3.4, -127, 6.8, 8.4, 1.6); g.fillStyle = '#ffe48a'; g.fill(); stroke(g, INK, 0.7); poly10(g, [[-5, -127], [0, -132], [5, -127]]); g.fillStyle = '#6a4a2a'; g.fill(); stroke(g, INK, 0.6);
    g.beginPath(); g.moveTo(0, -68); g.bezierCurveTo(8, -72, 12, -62, 20, -66); g.lineTo(20, -61); g.bezierCurveTo(12, -57, 8, -67, 0, -63); g.closePath(); g.fillStyle = '#c8402e'; g.fill(); stroke(g, INK, 0.6);
    for (const [x, y, rx] of [[-20, -12, 8], [16, -26, 7], [-8, -42, 6], [0, -58.6, 5]]) drift10(g, x, y, rx, 2.6);
  } else {
    for (const [x, y, rx, ry, k] of [[38, 0, 7, 4.4, 1], [28, -4, 6, 4, 2], [44, -6, 5, 3.4, 3], [-40, 1, 6.4, 4, 0], [20, 2, 5, 3.4, 1]]) stone(x, y, rx, ry, k);
    beam10(g, 2, -18, 24, -62, 2.6, '#6e5438');
    arm(21, -55, 1, 26, '#c8402e', 1.1); arm(-34, -2, 1, 26, '#2a5a7a', -0.12);
    poly10(g, [[21.4, -62], [27, -66], [24, -58]]); g.fillStyle = '#4a3828'; g.fill();
    drift10(g, -20, 0, 14, 6); drift10(g, -2, -19.6, 13, 4); drift10(g, 34, -8.4, 9, 3);
  }
}
// ---- the pass bell
function ridgeBellShape10(g, x, y, s, ang, col, crack) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.beginPath(); g.arc(0, -24.6, 3, 0, Math.PI * 2); stroke(g, INK, 2.8); stroke(g, col[1], 1.5);
  g.beginPath(); g.moveTo(-5, -22); g.quadraticCurveTo(-9.4, -20, -10, -8); g.quadraticCurveTo(-11, -2, -15, 2); g.lineTo(15, 2); g.quadraticCurveTo(11, -2, 10, -8); g.quadraticCurveTo(9.4, -20, 5, -22); g.closePath();
  g.fillStyle = lgrad(g, -15, 0, 15, 0, col); g.fill(); stroke(g, INK, 1 / s + 0.3);
  for (const [yy, w] of [[-16, 8.6], [-5, 11]]) { g.beginPath(); g.moveTo(-w, yy); g.quadraticCurveTo(0, yy + 1.6, w, yy); stroke(g, rgba(col[2], 0.8), 0.7); }
  rrect(g, -16, 0.6, 32, 3.4, 1.7); g.fillStyle = col[1]; g.fill(); stroke(g, INK, 0.7);
  g.beginPath(); g.moveTo(-5.6, -18); g.quadraticCurveTo(-7.6, -10, -8, -3); stroke(g, 'rgba(255,255,255,0.55)', 1.2);
  if (crack) { g.beginPath(); g.moveTo(4, 2); g.lineTo(2, -4); g.lineTo(6, -8); g.lineTo(3, -13); stroke(g, '#1e2a26', 0.9); }
  g.restore();
}
function ridgeBell10(g, whole) {
  drift10(g, 0, 4, 50, 7);
  if (whole) {
    stoneWall(g, -38, -9, 76, 9, '#a4a4ac'); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-38, -9, 76, 9);
    for (const x of [-29, 29]) { g.fillStyle = lgrad(g, x - 3, 0, x + 3, 0, ['#a47a4c', '#7a5634']); g.fillRect(x - 3, -82, 6, 73); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(x - 3, -82, 6, 73); beam10(g, x, -62, x - Math.sign(x) * 12, -77, 1.4, '#8a6238'); }
    g.fillStyle = lgrad(g, 0, -80, 0, -73, ['#a47a4c', '#7a5634']); g.fillRect(-36, -80, 72, 7); g.strokeRect(-36, -80, 72, 7);
    poly10(g, [[-45, -82], [0, -103], [45, -82]]); g.fillStyle = lgrad(g, 0, -103, 0, -82, ['#66788a', '#46566a']); g.fill(); stroke(g, INK, 1);
    poly10(g, [[-35, -87], [0, -103.6], [35, -87], [25, -88], [14, -84], [0, -89.6], [-13, -84.4], [-24, -88.6]]); g.fillStyle = '#f8fcff'; g.fill(); stroke(g, rgba('#8aa0b8', 0.75), 0.5);
    g.beginPath(); g.moveTo(0, -73); g.lineTo(0, -66); stroke(g, INK, 2.2);
    ridgeBellShape10(g, 0, -30, 1.42, 0, ['#fbe08a', '#dca634', '#96680e'], 0);
    ell(g, 0, -24.6, 3, 3, '#5a4a3a', INK, 0.6); g.beginPath(); g.moveTo(0, -22); g.lineTo(0, -12); stroke(g, '#c8402e', 1.5); poly10(g, [[-2.2, -12], [2.2, -12], [0, -6]]); g.fillStyle = '#c8402e'; g.fill(); stroke(g, INK, 0.4);
    for (const [x, c] of [[-29, '#c8402e'], [29, '#2a5a7a']]) { g.beginPath(); g.moveTo(x, -50); g.bezierCurveTo(x + 5, -47, x + 3, -42, x + 8, -40); stroke(g, c, 1.8); g.fillStyle = c; g.fillRect(x - 3.4, -52, 6.8, 2.6); }
  } else {
    beam10(g, -29, 2, -31, -72, 4.4, '#6e5438');
    beam10(g, -30, -70, 26, -15, 4, '#7a5e40');
    beam10(g, 4, -2, 51, -9, 4.2, '#6e5438');
    for (const [u, l] of [[0.2, 8], [0.36, 11], [0.52, 7], [0.66, 9]]) { const x = -30 + 56 * u, y = -70 + 55 * u + 2.6; poly10(g, [[x - 1.3, y], [x + 1.3, y], [x, y + l]]); g.fillStyle = '#e8f6ff'; g.fill(); stroke(g, rgba('#6a90b0', 0.8), 0.4); }
    ridgeBellShape10(g, -2, -4, 1.3, 0.42, ['#b4d8c2', '#6e9e88', '#3e6a5a'], 1);
    drift10(g, 10, 3, 18, 8); drift10(g, -31, -72, 5, 2.4); drift10(g, 34, -9.4, 11, 3); drift10(g, -34, 3, 12, 5);
  }
}

// ---------------------------------------------------------------- hooking them in
const LM_ART10 = {
  cove: { lm_cottage: coveHut10, lm_stones: coveTurtle10, lm_boat: coveRaft10, lm_tree: coveBanyan10, lm_shrine: coveClam10 },
  ridge: { lm_cottage: ridgeForge10, lm_stones: ridgeTusks10, lm_boat: ridgeHut10, lm_tree: ridgeCairn10, lm_shrine: ridgeBell10 },
};
const PLACE_RESTORED = {};
for (const w in LM_ART10) { PLACE_RESTORED[w] = {}; for (const t in LM_ART10[w]) { const f = LM_ART10[w][t]; PLACE_DRAW[w][t] = g => f(g, 0); PLACE_RESTORED[w][t] = g => f(g, 1); } }
const _rsLm10 = restoredSprite;
restoredSprite = function (type) {
  const D = PLACE_RESTORED[WORLD];
  if (!D || !D[type]) return _rsLm10(type);
  const key = 'b' + WORLD + '_' + type + '_r';
  if (ART.sprites[key]) return ART.sprites[key];
  const def = BUILDINGS[type], W = def.w * T, Hh = Math.max(124, def.h * T + 64);
  return ART.sprites[key] = makeSprite(W + 20, Hh, (W + 20) / 2, Hh - 6, D[type], { edge: 1.6 });
};
// A restored landmark is drawn by handing the scene its restored picture in place of the ruin's (fx4.js does this by
// swapping the meadow's picture for a moment). A place's pictures are kept under their own names, so the swap is
// made here instead, and the meadow's picture is put back exactly as it was.
let _lmShown10 = null;
const _bsLm10 = buildingSprite;
buildingSprite = function (type) { return _lmShown10 === type ? restoredSprite(type) : _bsLm10(type); };
const glow10 = (ctx, x, y, r, col, a) => { if (a <= 0.01) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, a); stampAt(ctx, glowCell(col), x, y, r); ctx.restore(); };
const gleam10 = (ctx, x, y, t, sp, a) => { const k = (t * sp) % 1; ctx.globalAlpha = Math.sin(k * Math.PI) * a; drawSprite(ctx, ART.icons.ui_star, x - 5, y - 6, 0.2); ctx.globalAlpha = 1; };
// what each does once it is found (and, with `up`, once it is built back up)
const LM_LIVE10 = {
  cove: {
    lm_cottage(ctx, bx, by, t, night, up) {
      if (!up) { if (Math.random() < 0.012 * R.q.parts) addPart({ type: 'leaf', x: bx - 30 + Math.random() * 60, y: by - 70, vy: 12, max: 3, col: '#4f9a3a', size: Math.random() * 6 }); return; }
      glow10(ctx, bx + 42, by - 48, 16, '#ffe48a', night * 0.6); glow10(ctx, bx + 16, by - 50, 15, '#ffd870', night * 0.45);
    },
    lm_stones(ctx, bx, by, t, night, up) {
      glow10(ctx, bx - 4, by - 30, 50, '#6ee0d6', (up ? 0.16 : 0) + night * 0.3 * (0.7 + 0.3 * Math.sin(t * 1.6)));
      if (up && Math.random() < 0.05 * R.q.parts) addPart({ type: 'spark', x: bx + (Math.random() - 0.5) * 70, y: by - 14 - Math.random() * 46, vy: -14, max: 1.2, size: 3 + Math.random() * 2 });
    },
    lm_boat(ctx, bx, by, t, night, up) { if (up) glow10(ctx, bx - 2.4, by - 75, 16, '#ffe48a', night * 0.6); },
    lm_tree(ctx, bx, by, t, night, up) {
      if (up) for (const [x, y] of [[-31, -59], [31, -61], [0, -45]]) glow10(ctx, bx + x, by + y, 14, '#ffe48a', night * 0.55);
      else if (Math.random() < 0.01 * R.q.parts) addPart({ type: 'leaf', x: bx - 40 + Math.random() * 80, y: by - 96, vy: 11, max: 3.4, col: '#3f9246', size: Math.random() * 6 });
    },
    lm_shrine(ctx, bx, by, t, night, up) {
      if (!up) return;
      flame(ctx, bx - 49, by - 7, t + 1, 0.24); flame(ctx, bx + 49, by - 7, t + 2, 0.24);
      glow10(ctx, bx, by - 22, 24, '#fff0f6', 0.2 + night * 0.4 * (0.75 + 0.25 * Math.sin(t * 1.4)));
      gleam10(ctx, bx - 3, by - 25, t, 0.5, 0.9);
    },
  },
  ridge: {
    lm_cottage(ctx, bx, by, t, night, up) {
      if (!up) return;
      flame(ctx, bx - 13, by - 6, t, 0.5);
      glow10(ctx, bx - 13, by - 12, 34, '#ff9a3a', (0.22 + night * 0.45) * (0.8 + 0.2 * Math.sin(t * 9)));
      const pq = R.q.parts;
      if (Math.random() < 0.05 * pq) addPart({ type: 'smoke', x: bx - 17, y: by - 100, vy: -14, vx: 4, max: 3, size: 5 });
      if (Math.random() < 0.03 * pq) addPart({ type: 'spark', x: bx - 13 + (Math.random() - 0.5) * 14, y: by - 16, vy: -22, max: 0.7, size: 2 + Math.random() * 2 });
    },
    lm_stones(ctx, bx, by, t, night, up) {
      glow10(ctx, bx, by - 34, 52, '#78dcff', (up ? 0.14 : 0) + night * 0.3 * (0.7 + 0.3 * Math.sin(t * 1.6)));
      if (up && Math.random() < 0.05 * R.q.parts) addPart({ type: 'spark', x: bx + (Math.random() - 0.5) * 60, y: by - 10 - Math.random() * 70, vy: -14, max: 1.2, size: 3 + Math.random() * 2 });
    },
    lm_boat(ctx, bx, by, t, night, up) {
      if (!up) return;
      if (Math.random() < 0.04 * R.q.parts) addPart({ type: 'smoke', x: bx + 11.5, y: by - 79, vy: -13, vx: 3, max: 2.8, size: 4 });
      glow10(ctx, bx + 28, by - 30, 15, '#ffe48a', night * 0.6); glow10(ctx, bx + 11, by - 31, 13, '#ffd870', night * 0.45);
    },
    lm_tree(ctx, bx, by, t, night, up) { if (up) glow10(ctx, bx, by - 123, 20, '#ffe48a', night * 0.65); },
    lm_shrine(ctx, bx, by, t, night, up) { if (up) gleam10(ctx, bx - 8, by - 44, t, 0.35, 0.9); },
  },
};
const _dbLm10 = drawBuilding;
drawBuilding = function (ctx, b, t, dt) {
  const D = PLACE_RESTORED[WORLD];
  if (!D || !D[b.type]) return _dbLm10(ctx, b, t, dt);
  const key = 'b_' + b.type, had = key in ART.sprites, keep = ART.sprites[key], up = b.restored && !b.fix;
  _lmShown10 = up ? b.type : null;
  try { _dbLm10(ctx, b, t, dt); } finally { _lmShown10 = null; if (had) ART.sprites[key] = keep; else delete ART.sprites[key]; }
  LM_LIVE10[WORLD][b.type](ctx, (b.x + 1) * T, (b.y + 2) * T, t, sunInfo().night, up ? 1 : 0);
};
;(window.__stage = window.__stage || []).push('fx10.js loaded');
