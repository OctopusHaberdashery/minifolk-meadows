// Minifolk Meadows — feel, part 14: the landmarks of Wobblefruit World. The planet hides five of its own in its
// wilds: the same finds and the same rewards as the meadow's five, but things somebody left here long before the
// settlers came, drawn both as they are found and as they look once the Minifolk have built them back up. They are
// hooked in the way the cove's, the ridge's and the dome's are (fx10.js, fx12.js).
'use strict';

// ---------------------------------------------------------------- shared pieces
// a patch of the planet's lilac moss, a mound of it, and what grows wild here: coilweed, glowcaps, crystal, lightbulbs
const moss14 = g => {
  ell(g, 0, 1, 50, 6.4, rgba('#a88ad8', 0.9)); ell(g, -5, 0.4, 33, 3.7, rgba('#c0a6ea', 0.9));
  for (const [x, y, r] of [[-37, 2, 3], [31, 3, 2.4], [9, 4.6, 2]]) ell(g, x, y, r, r * 0.45, rgba('#7e62b8', 0.55));
  for (const [x, y] of [[-22, 3.4], [20, 1.4], [42, 1.2], [-44, 0.6]]) ell(g, x, y, 1.1, 0.7, rgba('#f0e4ff', 0.8));
};
const mound14 = (g, x, y, rx, ry, col) => {
  const c = col || '#b094e0';
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, Math.PI, 0); g.closePath(); g.fillStyle = lgrad(g, 0, y - ry, 0, y, [shade(c, 0.25), c, shade(c, -0.3)]); g.fill(); stroke(g, rgba('#4a3478', 0.75), 0.6);
  for (let k = 0; k < 3; k++) ell(g, x - rx * 0.5 + k * rx * 0.45, y - ry * (0.42 + (k % 2) * 0.28), 0.9, 0.6, rgba('#f0e4ff', 0.7));
};
const line14 = (g, pts) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); };
// coilweed: a stalk that winds itself into a spiral at the tip
const coil14 = (g, x, y, h, dir, col) => {
  const c = col || '#2fa89a', r = h * 0.2, tx = x + dir * h * 0.16, ty = y - h, cx = tx + dir * r;
  const path = () => {
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - dir * h * 0.16, y - h * 0.55, tx, ty);
    for (let k = 1; k <= 14; k++) { const a = k / 14 * 7.85, rr = r * (1 - k / 15); g.lineTo(cx - dir * Math.cos(a) * rr, ty - Math.sin(a) * rr); }
  };
  g.lineCap = 'round'; path(); stroke(g, shade(c, -0.5), 2.2); path(); stroke(g, c, 1.1); g.lineCap = 'butt';
  ell(g, x - dir * h * 0.06, y - h * 0.38, 1.2, 1.2, shade(c, 0.4), shade(c, -0.5), 0.4); ell(g, x + dir * h * 0.02, y - h * 0.7, 1, 1, shade(c, 0.4), shade(c, -0.5), 0.4);
};
// a glowcap: a pale stem under a pointed, spotted cap
const cap14 = (g, x, y, s, col) => {
  const c = col || '#3ad8c0';
  g.beginPath(); g.moveTo(x - 1.2 * s, y); g.quadraticCurveTo(x - 0.5 * s, y - 3 * s, x - 0.8 * s, y - 6 * s); g.lineTo(x + 0.8 * s, y - 6 * s); g.quadraticCurveTo(x + 0.5 * s, y - 3 * s, x + 1.2 * s, y); g.closePath();
  g.fillStyle = '#efe6ff'; g.fill(); stroke(g, rgba('#4a3478', 0.8), 0.5);
  g.beginPath(); g.moveTo(x - 4.6 * s, y - 5.2 * s); g.quadraticCurveTo(x - 3.6 * s, y - 9.6 * s, x, y - 10.6 * s); g.quadraticCurveTo(x + 3.6 * s, y - 9.6 * s, x + 4.6 * s, y - 5.2 * s); g.quadraticCurveTo(x, y - 6.8 * s, x - 4.6 * s, y - 5.2 * s); g.closePath();
  g.fillStyle = lgrad(g, 0, y - 10.6 * s, 0, y - 5.2 * s, [shade(c, 0.55), c, shade(c, -0.3)]); g.fill(); stroke(g, shade(c, -0.6), 0.6);
  ell(g, x - 1.5 * s, y - 8 * s, 0.9 * s, 0.6 * s, 'rgba(255,255,255,0.85)'); ell(g, x + 1.7 * s, y - 7.2 * s, 0.6 * s, 0.45 * s, 'rgba(255,255,255,0.75)'); ell(g, x + 0.2 * s, y - 9.4 * s, 0.45 * s, 0.35 * s, 'rgba(255,255,255,0.7)');
};
// a shard of crystal standing at x,y and leaning by ang; dull until it is lit
const xtal14 = (g, x, y, h, w, ang, col, lit) => {
  g.save(); g.translate(x, y); g.rotate(ang);
  g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w * 1.1, -h * 0.62); g.lineTo(0, -h); g.lineTo(w * 1.1, -h * 0.62); g.lineTo(w, 0); g.closePath();
  g.fillStyle = lit ? lgrad(g, -w, 0, w, 0, [shade(col, 0.6), col, shade(col, -0.35)]) : lgrad(g, -w, 0, w, 0, ['#a79fb8', '#7f7894', '#575070']); g.fill(); stroke(g, lit ? shade(col, -0.65) : INK, 0.6);
  g.beginPath(); g.moveTo(-w * 0.3, -1); g.lineTo(-w * 0.35, -h * 0.6); g.lineTo(0, -h); stroke(g, rgba('#ffffff', lit ? 0.85 : 0.35), 0.5);
  g.restore();
};
// a lightbulb flower, the kind the settlers plant by a doorstep
const bulb14 = (g, x, y, h, col) => {
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 1.6, y - h * 0.5, x, y - h); stroke(g, '#1e6a64', 1.3); stroke(g, '#3ab8a8', 0.6);
  leaf(g, x, y - h * 0.3, -0.5, 3.6, 1.3, '#3ab8a8', false);
  ell(g, x, y - h - 1.8, 2.1, 2.4, col, rgba(INK, 0.6), 0.4); ell(g, x - 0.6, y - h - 2.5, 0.7, 0.8, 'rgba(255,255,255,0.85)');
};
const coin14 = (g, x, y) => { ell(g, x, y, 2.6, 1.5, '#ffd24a', INK, 0.5); ell(g, x - 0.6, y - 0.4, 1, 0.45, 'rgba(255,255,255,0.75)'); };
const twinkle14 = (g, x, y, r) => { g.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283 - 1.571, d = k % 2 ? r * 0.28 : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.closePath(); g.fillStyle = '#ffffff'; g.fill(); stroke(g, 'rgba(120,230,240,0.7)', 0.3); };

// ---- the shell workshop
function xenoShell14(g, whole) {
  moss14(g);
  const body = () => { g.beginPath(); g.moveTo(-38, 0); g.bezierCurveTo(-46, -30, -30, -62, 2, -64); g.bezierCurveTo(30, -66, 46, -42, 41, -18); g.bezierCurveTo(40, -8, 35, -2, 30, 0); g.closePath(); };
  const whorl = (w, col) => { g.beginPath(); for (let k = 0; k <= 64; k++) { const a = 0.6 + k / 64 * 14.2, rr = 2.5 + k * 0.6, px = 10 + Math.cos(a) * rr * 1.06, py = -36 + Math.sin(a) * rr * 0.94; if (k) g.lineTo(px, py); else g.moveTo(px, py); } stroke(g, col, w); };
  const above = () => { g.save(); g.beginPath(); g.rect(-60, -120, 120, 120.6); g.clip(); };       // nothing below the doorstep
  const WIN = [[10, -36, 6.4], [29, -20, 4.2]];
  if (whole) {
    // a chimney of coral
    beam10(g, -9, -60, -9, -77, 2.6, '#f07aa8'); beam10(g, -9, -70, -15, -80, 1.8, '#f07aa8'); beam10(g, -9, -73, -3, -82, 1.8, '#f48cb6');
    for (const [x, y] of [[-9, -78.6], [-15.4, -81], [-2.6, -83]]) ell(g, x, y, 1.9, 1.9, '#ffc0d8', INK, 0.5);
    body(); g.fillStyle = rgrad(g, 0, -30, 54, ['#fffaf6', '#f8dcee', '#cdbcf2', '#8e9ee0'], -12, -48); g.fill();
    g.save(); body(); g.clip(); whorl(5.5, 'rgba(240,140,200,0.22)'); whorl(1, rgba('#6a4a9a', 0.7));
    g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-16, -48, 15, 4.6, -0.6, 0, 6.283); g.fill();
    g.restore();
    body(); stroke(g, INK, 1.1);
    // the doorway is the shell's own lip, with a round door hung in it
    above();
    ell(g, -21, -14, 11.5, 15, '#f8e6f2', INK, 0.9);
    g.beginPath(); g.ellipse(-21, -13, 8.6, 12.4, 0, 0, 6.283); g.fillStyle = lgrad(g, -30, -25, -12, 0, ['#4ad0c0', '#1f8a84']); g.fill(); stroke(g, INK, 0.7);
    g.restore();
    ell(g, -21, -19, 3.2, 3.2, '#ffe9a0', INK, 0.5); ell(g, -22, -20, 1, 0.7, 'rgba(255,255,255,0.8)');
    g.beginPath(); g.arc(-16.4, -9.4, 1.5, 0.4, 5.4); stroke(g, INK, 1.3); stroke(g, '#ffd24a', 0.6);
    // round windows, lit
    for (const [x, y, r] of WIN) {
      ell(g, x, y, r + 1.8, r + 1.8, '#eedcf6', INK, 0.8);
      g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fillStyle = lgrad(g, x - r, y - r, x + r, y + r, ['#fff6c8', '#ffd66a']); g.fill(); stroke(g, INK, 0.6);
      g.beginPath(); g.moveTo(x - r, y); g.lineTo(x + r, y); g.moveTo(x, y - r); g.lineTo(x, y + r); stroke(g, rgba(INK, 0.55), 0.5);
      ell(g, x - r * 0.35, y - r * 0.4, r * 0.28, r * 0.18, 'rgba(255,255,255,0.8)');
    }
    // a lamp on a coral hook by the door
    g.beginPath(); g.moveTo(-36, -31); g.quadraticCurveTo(-42, -35, -41, -26.4); stroke(g, INK, 1.9); stroke(g, '#f07aa8', 0.9);
    ell(g, -41, -23.4, 2.6, 3, '#8af6de', INK, 0.5); ell(g, -41.8, -24.4, 0.8, 0.9, 'rgba(255,255,255,0.85)');
    // stepping stones, a workbench with the day's job on it, and something planted
    for (const [x, y, r] of [[-30, 3.6, 5], [-41, 5, 4.2], [-20, 5.2, 3.6]]) ell(g, x, y, r, r * 0.36, '#dcd3f0', rgba(INK, 0.6), 0.5);
    for (const x of [42.4, 52.6]) { g.beginPath(); g.moveTo(x, -8); g.lineTo(x, 1.6); stroke(g, INK, 1.8); stroke(g, '#a99fca', 0.9); }
    rrect(g, 39.6, -11, 15.6, 3.2, 1); g.fillStyle = '#dcd3f0'; g.fill(); stroke(g, INK, 0.6);
    xtal14(g, 44, -11, 7.4, 1.8, -0.1, '#6af0f8', 1); beam10(g, 48, -12.2, 53.4, -13.6, 0.8, '#f07aa8');
    bulb14(g, 33, 4.4, 7, '#ff8ad0'); bulb14(g, 37.4, 5.2, 5, '#8af6ff');
    return;
  }
  g.save(); g.translate(0, 2); g.rotate(-0.05);
  beam10(g, -9, -60, -9, -67, 2.6, '#a88a9a');                                                   // the stump of its chimney
  body(); g.fillStyle = rgrad(g, 0, -30, 54, ['#cfc4cc', '#a89aae', '#7c7290', '#544c6c'], -12, -48); g.fill();
  g.save(); body(); g.clip(); whorl(1, rgba('#3a2e56', 0.6));
  g.fillStyle = rgba('#4a3e66', 0.3); for (const [x, w, h] of [[-27, 7, 36], [-3, 5, 42], [17, 8, 32]]) { g.beginPath(); g.moveTo(x, -66); g.lineTo(x + w, -66); g.lineTo(x + w * 0.5, -66 + h); g.closePath(); g.fill(); }     // stains run down from the top
  g.restore();
  body(); stroke(g, INK, 1.1);
  poly10(g, [[20, -56], [27, -52], [31, -45], [25, -42], [19, -46], [16, -52]]); g.fillStyle = '#17131f'; g.fill(); stroke(g, INK, 0.8);          // a hole broken through
  line14(g, [[25, -42], [27, -34], [23, -28]]); stroke(g, rgba('#221a30', 0.8), 0.7); line14(g, [[-30, -40], [-24, -34], [-27, -28]]); stroke(g, rgba('#221a30', 0.7), 0.6);
  above(); ell(g, -21, -14, 11.5, 15, '#a898a8', INK, 0.9); ell(g, -21, -13, 8.6, 12.4, '#15111c', INK, 0.7); g.restore();
  for (const [x, y, r] of WIN) { ell(g, x, y, r + 1.8, r + 1.8, '#8e8298', INK, 0.8); ell(g, x, y, r, r, '#1b1724', INK, 0.6); }
  g.restore();
  // grown over, and through: coilweed out of the windows, the hole and the door
  coil14(g, 9, -33, 27, -1); coil14(g, 12, -34, 16, 1, '#3ac8b0'); coil14(g, 25, -45, 21, 1); coil14(g, 30, -17, 13, 1, '#3ac8b0');
  coil14(g, -24, 1, 22, -1); coil14(g, -17, 2, 12, 1, '#3ac8b0');
  mound14(g, -36, 4.6, 13, 6); mound14(g, 38, 4.6, 12, 5);
  for (const [x, y, a] of [[47, -3, 0.4], [16, 4.6, -0.3]]) { g.save(); g.translate(x, y); g.rotate(a); poly10(g, [[-4, 1.6], [-1, -3.4], [4.4, 0.8]]); g.fillStyle = '#b8aab8'; g.fill(); stroke(g, INK, 0.6); g.restore(); }     // flakes of shell
  cap14(g, -4, 4.4, 1.1); cap14(g, 4.4, 5.2, 0.75, '#6ae8f8'); cap14(g, 27, 5, 0.8);
}

// ---- the monoliths
// the lines of light that run over each slab, as fractions of its face (across, then up)
const TRACE14 = [
  [[[-0.2, 0.06], [-0.2, 0.5], [0.16, 0.5], [0.16, 0.86]], [[0.26, 0.1], [0.26, 0.32]]],
  [[[0, 0.08], [0, 0.36], [-0.25, 0.36], [-0.25, 0.72]], [[0, 0.36], [0.22, 0.36], [0.22, 0.9]]],
  [[[-0.25, 0.14], [0.2, 0.14], [0.2, 0.6], [-0.1, 0.6], [-0.1, 0.9]]],
];
// one slab, the middle of its foot at x,y. lie: it is on its side, so its lines run along it
function slab14(g, x, y, w, h, ang, lit, n, lie) {
  const d = Math.min(w, h) * 0.36, e = d * 0.55, over = Math.abs(ang) > 0.8;
  g.save(); g.translate(x, y); g.rotate(ang);
  poly10(g, [[w / 2, -h], [w / 2 + d, -h - e], [w / 2 + d, -e], [w / 2, 0]]); g.fillStyle = over ? '#6a6488' : lit ? '#231f31' : '#1d1a27'; g.fill(); stroke(g, INK, 0.9);
  poly10(g, [[-w / 2, -h], [-w / 2 + d, -h - e], [w / 2 + d, -h - e], [w / 2, -h]]); g.fillStyle = over ? '#3a3550' : lit ? '#7a739c' : '#5e5878'; g.fill(); stroke(g, INK, 0.9);
  g.beginPath(); g.rect(-w / 2, -h, w, h); g.fillStyle = lgrad(g, -w / 2, -h, w / 2, 0, lit ? ['#5a5478', '#363148', '#211d2d'] : ['#4a4560', '#2f2b3d', '#1d1a27']); g.fill(); stroke(g, INK, 1);
  const at = ([u, v]) => lie ? [(v - 0.5) * w * 0.9, -(u + 0.5) * h] : [u * w, -v * h];
  for (const tr of TRACE14[n % 3]) {
    const path = () => line14(g, tr.map(at));
    if (lit) { path(); stroke(g, 'rgba(90,240,230,0.4)', 3); path(); stroke(g, '#cffff6', 0.9); } else { path(); stroke(g, rgba('#7a8ab8', 0.75), 0.7); }
    const [ex, ey] = at(tr[tr.length - 1]);
    ell(g, ex, ey, 1.3, 1.3, lit ? '#eafffb' : '#7a8ab8', lit ? 'rgba(90,240,230,0.7)' : null, 0.8);
  }
  g.restore();
}
function xenoMonolith14(g, whole) {
  moss14(g);
  if (whole) {
    g.beginPath(); g.ellipse(0, -3, 45, 8.4, 0, 0, 6.283); stroke(g, rgba('#4a3478', 0.6), 2.2); stroke(g, 'rgba(140,250,236,0.8)', 0.8);      // a ring cut in the ground joins the three
    slab14(g, 2, -9, 20, 80, 0, 1, 0);
    slab14(g, -31, 1, 17, 58, 0, 1, 1); slab14(g, 28, 2, 17, 52, 0, 1, 2);
    for (const a of [0.5, 1.15, 1.57, 2, 2.64]) ell(g, Math.cos(a) * 45, -3 + Math.sin(a) * 8.4, 1.5, 1, '#eafffb', 'rgba(90,240,230,0.8)', 0.7);
    coil14(g, -49, 4, 9, 1, '#3ac8b0'); coil14(g, 50, 4, 9, -1, '#3ac8b0'); bulb14(g, -11, 5.4, 6, '#8af6ff'); bulb14(g, 9, 5.4, 5, '#ff8ad0');      // everything near leans its way
    return;
  }
  slab14(g, -34, 1, 16, 36, -0.38, 0, 2);                    // one still half standing
  slab14(g, -10, 3, 58, 14, 0.04, 0, 0, 1);                  // one flat on its side
  slab14(g, 42, -1, 15, 58, -1.2, 0, 1);                     // and one fallen across it
  mound14(g, -39, 4.6, 13, 6.4); mound14(g, 16, 5.6, 10, 4);
  coil14(g, -52, 4, 14, 1); coil14(g, 2, -13, 12, -1, '#3ac8b0');
  for (const [x, y, a] of [[50, 2, 0.3], [-20, 2.4, 1.1], [30, 3, -0.2]]) { g.save(); g.translate(x, y); g.rotate(a); poly10(g, [[-3.6, 1.6], [-2.6, -2.6], [3.4, -2.2], [4, 1.4]]); g.fillStyle = '#2f2b3d'; g.fill(); stroke(g, INK, 0.6); g.restore(); }     // chips knocked off in the fall
  cap14(g, 31, 4.6, 0.9); cap14(g, -22, 5.6, 0.7, '#6ae8f8');
}

// ---- the bubble boat
function bubbleBoat14(g, whole) {       // its keel at 0,0 and its prow to the left
  const hull = () => { g.beginPath(); g.moveTo(-31, -17); g.bezierCurveTo(-30, -4, -16, 0, 0, 0); g.bezierCurveTo(16, 0, 30, -4, 31, -17); g.closePath(); };
  const dome = () => { g.beginPath(); g.ellipse(0, -17, 26, 27, 0, Math.PI, 0); g.closePath(); };
  poly10(g, [[29, -14], [41, -21], [39, -6], [30, -6]]); g.fillStyle = whole ? '#8af0d0' : '#8a9894'; g.fill(); stroke(g, INK, 0.8);            // the rudder fin
  g.beginPath(); g.moveTo(31, -12); g.lineTo(39, -14); stroke(g, rgba(INK, 0.5), 0.5);
  const curl = () => { g.beginPath(); g.moveTo(-28, -13); g.quadraticCurveTo(-41, -15, -41, -25); g.arc(-37.5, -25, 3.5, Math.PI, Math.PI * 2.6); };      // the prow winds up into a curl
  g.lineCap = 'round'; curl(); stroke(g, INK, 4); curl(); stroke(g, whole ? '#2aa89c' : '#78868a', 2.2); g.lineCap = 'butt';
  // the seat and the tiller, seen through the lid
  rrect(g, -9, -29, 13, 11, 3); g.fillStyle = whole ? '#f07aa8' : '#7a6e7c'; g.fill(); stroke(g, INK, 0.6);
  g.beginPath(); g.moveTo(12, -17); g.lineTo(15, -28); stroke(g, INK, 1.6); stroke(g, whole ? '#e8d8f4' : '#8a8494', 0.8); ell(g, 15, -29, 1.5, 1.5, whole ? '#ffd24a' : '#8a8494', INK, 0.4);
  if (whole) {
    dome(); g.fillStyle = lgrad(g, -26, -44, 26, -17, ['rgba(226,255,250,0.55)', 'rgba(120,230,235,0.3)', 'rgba(90,170,230,0.4)']); g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.ellipse(0, -17, 21, 22, 0, Math.PI * 1.12, Math.PI * 1.42); stroke(g, 'rgba(255,255,255,0.9)', 1.7);
    ell(g, 9, -36, 2.6, 1.5, 'rgba(255,255,255,0.7)');
    // a fin for a sail
    poly10(g, [[1, -43.6], [3, -68], [18, -48], [10, -42]]); g.fillStyle = lgrad(g, 3, -68, 14, -44, ['#b8ffe6', '#6ae0c8', '#f0a0d0']); g.fill(); stroke(g, INK, 0.8);
    for (const [x, y] of [[6, -44], [11, -45], [15, -47.6]]) { g.beginPath(); g.moveTo(3, -67); g.lineTo(x, y); stroke(g, rgba('#1f6a64', 0.55), 0.5); }
    ell(g, 3, -69, 1.6, 1.6, '#ffd66a', INK, 0.4);
  } else {
    dome(); g.fillStyle = lgrad(g, -26, -44, 26, -17, ['rgba(206,200,220,0.85)', 'rgba(160,154,182,0.8)', 'rgba(118,112,146,0.8)']); g.fill(); stroke(g, INK, 1);
    poly10(g, [[6, -41], [14, -37], [17, -29], [10, -26], [4, -33]]); g.fillStyle = '#1d1927'; g.fill(); stroke(g, INK, 0.7);                 // stove in on one side
    line14(g, [[4, -33], [-4, -30], [-8, -36]]); stroke(g, 'rgba(240,236,250,0.8)', 0.6); line14(g, [[-4, -30], [-6, -23]]); stroke(g, 'rgba(240,236,250,0.8)', 0.6);
    line14(g, [[-18, -36], [-15, -28], [-20, -22]]); stroke(g, 'rgba(240,236,250,0.7)', 0.5);
  }
  hull(); g.fillStyle = lgrad(g, 0, -17, 0, 0, whole ? ['#4ad8c4', '#2aa89c', '#17706c'] : ['#9aa6a4', '#78868a', '#525c68']); g.fill();
  g.save(); hull(); g.clip();
  g.fillStyle = whole ? '#f07aa8' : '#a88a98'; g.fillRect(whole ? -32 : -10, -14.6, whole ? 64 : 30, 3.6);                                    // a band round it (what is left of one)
  if (whole) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-32, -10.4, 64, 1); }
  else { g.fillStyle = rgba('#3e4650', 0.4); for (const [x, w] of [[-22, 6], [-4, 4], [14, 7]]) g.fillRect(x, -17, w, 13); }
  g.restore();
  hull(); stroke(g, INK, 1.1);
  for (const x of [-19, -11, -3, 21]) ell(g, x, -6 + Math.abs(x) * 0.06, 1.1, 1.1, whole ? '#d8fff6' : '#5e6872', rgba(INK, 0.6), 0.4);
  ell(g, 10, -7.6, 4.2, 4.2, whole ? '#d8f6f0' : '#6e7880', INK, 0.7); ell(g, 10, -7.6, 2.8, 2.8, whole ? '#ffe48a' : '#20242c', INK, 0.5);    // a porthole
  rrect(g, -32.4, -19.4, 64.8, 4.4, 2.2); g.fillStyle = whole ? lgrad(g, 0, -19.4, 0, -15, ['#ffffff', '#c8ece6']) : '#a9a4b4'; g.fill(); stroke(g, INK, 0.9);     // the rim the lid sits on
}
function xenoBoat14(g, whole) {
  moss14(g);
  if (whole) {
    for (const x of [-15, 15]) { beam10(g, x, 2.6, x, -4, 2.2, '#f07aa8'); beam10(g, x, -3, x - 6, -10, 1.8, '#f07aa8'); beam10(g, x, -3, x + 6, -10, 1.8, '#f48cb6'); }     // on a cradle of coral
    g.save(); g.translate(0, -9); bubbleBoat14(g, 1); g.restore();
    g.beginPath(); g.moveTo(-41, -32.6); g.lineTo(-41, -29.4); stroke(g, INK, 0.7);                                // a lamp hangs from the prow
    ell(g, -41, -26.6, 2.6, 3, '#ffe48a', INK, 0.5); ell(g, -41.8, -27.6, 0.8, 0.9, 'rgba(255,255,255,0.85)');
    beam10(g, 46, 2.6, 50, -29, 1, '#e8d8f4'); ell(g, 50.6, -33.6, 2.8, 5.4, '#8af0d0', INK, 0.6);                 // its paddle
    beam10(g, -51, 3.4, -51, -8, 1.8, '#a99fca');                                                                  // moored, though it is dry land
    g.beginPath(); g.moveTo(-51, -6.6); g.quadraticCurveTo(-42, 2, -30, -21); stroke(g, INK, 1.6); stroke(g, '#f0e2a8', 0.8);
    bulb14(g, 27, 5.4, 5, '#ff8ad0'); bulb14(g, -34, 5.4, 4.4, '#8af6ff');
    return;
  }
  g.save(); g.translate(1, 3); g.rotate(0.3); bubbleBoat14(g, 0); g.restore();
  mound14(g, 24, 6, 17, 7.4); mound14(g, -30, 5.4, 11, 4.6);                                     // settling into the moss
  coil14(g, 21, -24, 21, 1); coil14(g, 17, -22, 12, -1, '#3ac8b0');                              // coilweed has found the hole
  coil14(g, -45, 4, 13, 1);
  beam10(g, -50, 4.6, -30, 1.6, 1, '#a89aae'); poly10(g, [[-31, 0], [-24, -1], [-25, 3.6], [-31, 3.4]]); g.fillStyle = '#8a9894'; g.fill(); stroke(g, INK, 0.6);     // a snapped paddle
  cap14(g, 44, 4.6, 1); cap14(g, -14, 5.6, 0.75, '#6ae8f8'); cap14(g, 50, 5.4, 0.6, '#6ae8f8');
}

// ---- the star gate
const sector14 = (g, cx, cy, r0, r1, a0, a1) => { g.beginPath(); g.arc(cx, cy, r0, a0, a1); g.arc(cx, cy, r1, a1, a0, true); g.closePath(); };
// the ring, or the part of it from angle a0 round to a1, with the map cut into its rim
function gateRing14(g, cx, cy, a0, a1, whole) {
  const r0 = 40, r1 = 29, rm = 34.5;
  const inArc = a => (a > a0 + 0.06 && a < a1 - 0.06) || (a - 6.283 > a0 + 0.06 && a - 6.283 < a1 - 0.06);
  sector14(g, cx + 3.6, cy - 1.6, r0, r1, a0, a1); g.fillStyle = whole ? '#575078' : '#3e3955'; g.fill(); stroke(g, INK, 1);       // how thick it is
  sector14(g, cx, cy, r0, r1, a0, a1); g.fillStyle = lgrad(g, cx - r0, cy - r0, cx + r0, cy + r0, whole ? ['#dcd3f0', '#a79dc8', '#6c6294'] : ['#a39cb2', '#7b748f', '#4f4967']); g.fill(); stroke(g, INK, 1.1);
  for (let k = 0; k < 12; k++) { const a = k * 0.5236 + 0.13; if (!inArc(a)) continue; g.beginPath(); g.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.lineTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); stroke(g, rgba('#3a3058', 0.5), 0.6); }     // the blocks it is built of
  if (inArc(3.3) && inArc(4.5)) { g.beginPath(); g.arc(cx, cy, r0 - 2, 3.3, 4.5); stroke(g, 'rgba(255,255,255,0.45)', 1); }
  // the map: every path across this country, as dots and the ways between them
  const node = k => { const a = k * 0.5236 + 0.39, r = rm + (k % 3 - 1) * 2.2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, a]; };
  for (let k = 0; k < 12; k++) {
    const [x, y, a] = node(k), [x2, y2, a2] = node(k + 1);
    if (!inArc(a)) continue;
    if (k % 4 !== 3 && inArc(a2)) {
      g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2);
      if (whole) { stroke(g, 'rgba(90,240,230,0.4)', 2.4); stroke(g, '#d4fff8', 0.7); } else stroke(g, rgba('#352c50', 0.7), 0.8);
    }
    ell(g, x, y, 1.5, 1.5, whole ? '#eafffb' : '#453c62', whole ? 'rgba(90,240,230,0.7)' : null, 0.8);
  }
}
function xenoGate14(g, whole) {
  moss14(g);
  if (whole) {
    const cy = -52;
    g.beginPath(); g.arc(0, cy, 29.5, 0, 6.283); g.fillStyle = rgrad(g, 0, cy, 30, ['rgba(176,255,242,0.42)', 'rgba(120,200,250,0.24)', 'rgba(176,138,240,0.16)']); g.fill();     // the shimmer it holds
    for (const [x, y, r] of [[-10, -60, 2.2], [9, -44, 1.6], [14, -63, 1.4], [-5, -39, 1.3], [1, -68, 1.8]]) twinkle14(g, x, y, r);
    gateRing14(g, 0, cy, 0, 6.2832, 1);
    const step = (x, y, w, h) => { rrect(g, x, y, w, h, 2.5); g.fillStyle = lgrad(g, x, y, x + w, y + h, ['#e2daf4', '#a99fca', '#7268a0']); g.fill(); stroke(g, INK, 1); };
    step(-30, -15, 60, 9); step(-39, -7, 78, 8.6);
    line14(g, [[-24, -10.6], [-8, -10.6], [-5, -12.6], [5, -12.6], [8, -10.6], [24, -10.6]]); stroke(g, 'rgba(90,240,230,0.4)', 2.2); stroke(g, '#d4fff8', 0.7);
    bulb14(g, -46, 4.4, 9, '#8af6ff'); bulb14(g, 46, 4.4, 9, '#8af6ff');
    for (const [x, y, r] of [[-12, 5, 4.4], [2, 5.6, 3.6], [14, 5, 4]]) ell(g, x, y, r, r * 0.34, '#dcd3f0', rgba(INK, 0.6), 0.5);
    return;
  }
  // half sunk and leaning, with a piece out of it
  g.save(); g.beginPath(); g.rect(-60, -150, 120, 153); g.clip();
  g.translate(-5, -24); g.rotate(-0.2); gateRing14(g, 0, 0, -0.5, 5, 0);
  g.restore();
  gateRing14(g, 38, -37, 1.25, 1.9, 0);                                                         // the piece, where it landed
  // moss lies along the top of it, and hangs
  for (const [x, y, n] of [[-20, -60, 9], [-13, -61, 13], [-6, -59, 7], [-37, -43, 6]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 1.4, y + n * 0.5, x - 0.6, y + n); stroke(g, '#1e6a64', 1.3); stroke(g, '#3ab8a8', 0.6); }
  mound14(g, -14, -60.6, 13, 5.4); mound14(g, -38, -44, 8, 4); mound14(g, 20, -52, 6, 3);
  mound14(g, -8, 5.4, 31, 7.4); mound14(g, 40, 5.6, 12, 4.4);
  coil14(g, -46, 4, 18, 1); coil14(g, 10, 4, 14, -1, '#3ac8b0'); coil14(g, 22, 3, 9, 1);
  cap14(g, -27, 5.6, 1); cap14(g, -19, 6, 0.7, '#6ae8f8'); cap14(g, 51, 4.6, 0.7);
}

// ---- the wishing geode
// the stone itself, its cut face to the front and its foot at x,y
function geode14(g, x, y, lit) {
  const cy = y - 23;
  poly10(g, [[x - 20, y - 6], [x - 23, cy - 2], [x - 18, cy - 17], [x - 6, cy - 25], [x + 9, cy - 24], [x + 20, cy - 13], [x + 23, cy + 3], [x + 17, y - 4], [x + 4, y], [x - 10, y]]);
  g.fillStyle = lgrad(g, x - 23, cy - 25, x + 23, y, lit ? ['#8a809e', '#5e5674', '#383248'] : ['#77708a', '#524c66', '#322d42']); g.fill(); stroke(g, INK, 1.1);
  for (const [dx, dy, r] of [[-17, -8, 1.8], [17, 12, 2], [-13, 16, 1.4], [14, -17, 1.3]]) ell(g, x + dx, cy + dy, r, r * 0.8, rgba('#221d30', 0.5));
  ell(g, x + 1, cy, 16.5, 18.5, lit ? '#f4ecfc' : '#b4acc2', INK, 0.8);                              // the rind, in bands
  ell(g, x + 1, cy, 14.6, 16.6, lit ? '#c9a8f0' : '#8c84a2', rgba(INK, 0.5), 0.5);
  g.beginPath(); g.ellipse(x + 1, cy, 12.6, 14.6, 0, 0, 6.283); g.fillStyle = lit ? rgrad(g, x + 1, cy, 15, ['#6a34b0', '#3e1c72', '#22103e']) : '#221d30'; g.fill(); stroke(g, rgba(INK, 0.7), 0.5);     // the hollow
  for (let k = 0; k < 11; k++) {                                                                     // crystals grow in from all round
    const a = k / 11 * 6.283 + 0.3;
    xtal14(g, x + 1 + Math.cos(a) * 12.4, cy + Math.sin(a) * 14.4, 6 + (k * 7 % 5), 2.1, a - 1.571, ['#ff7ac8', '#6af0f8', '#c08aff'][k % 3], lit);
  }
}
function xenoGeode14(g, whole) {
  moss14(g);
  const st = whole ? ['#e2daf4', '#a99fca', '#7268a0'] : ['#a59eb4', '#7d7691', '#514b69'];
  const tier = (x, y, w, h) => { rrect(g, x, y, w, h, 2); g.fillStyle = lgrad(g, x, y, x + w, y + h, st); g.fill(); stroke(g, INK, 1); };
  g.save(); if (!whole) { g.translate(-2, 2); g.rotate(-0.06); }
  tier(-24, -7, 48, 9); tier(-15, -25, 30, 19); tier(-20, -30, 40, 6.4);
  for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(-10.5 + k * 7, -15.5, 2.2, 0.6, 5.6); if (whole) { stroke(g, 'rgba(90,240,230,0.4)', 2); stroke(g, '#d4fff8', 0.7); } else stroke(g, rgba('#3a3058', 0.6), 0.8); }     // a band cut round it
  geode14(g, 0, -30, whole);
  if (!whole) {
    line14(g, [[6, -25], [3, -18], [7, -12], [4, -6]]); stroke(g, '#1b1724', 0.9);                   // cracked down the front
    line14(g, [[-12, -76], [-8, -66], [-13, -58]]); stroke(g, '#1b1724', 0.8);
    mound14(g, -13, -30, 8, 3.4); mound14(g, 15, -7, 9, 3.6);
  }
  g.restore();
  if (whole) {
    for (const [x, y, r] of [[-9, -64, 2.6], [12, -46, 2], [3, -57, 1.5], [-6, -43, 1.7]]) twinkle14(g, x, y, r);
    for (let k = 0; k < 3; k++) coin14(g, -19, -8.4 - k * 1.5);                                      // a coin for luck, and plenty have
    for (const [x, y] of [[-31, 3], [-25.6, 5], [21, 4.4], [28, 2.6], [32, 5.2], [-6, 5.6], [9, 4.2]]) coin14(g, x, y);
    bulb14(g, -43, 4.4, 7, '#ff8ad0'); bulb14(g, 43, 4.4, 6, '#8af6ff');
    return;
  }
  // a piece of it at the foot, and one last coin
  g.save(); g.translate(31, 1); g.rotate(0.5); poly10(g, [[-8, 2], [-6, -6], [3, -8], [9, -1], [5, 3]]); g.fillStyle = '#524c66'; g.fill(); stroke(g, INK, 0.9); xtal14(g, -2, -5, 6, 1.8, -0.2, '', 0); xtal14(g, 3, -5, 4.4, 1.6, 0.4, '', 0); g.restore();
  ell(g, -30, 4.6, 2.6, 1.4, '#8a8470', INK, 0.5);
  mound14(g, -27, 5.6, 10, 4.4);
  coil14(g, -40, 4, 16, 1); coil14(g, 19, 2, 12, -1, '#3ac8b0'); coil14(g, -21, -6, 11, -1, '#3ac8b0');
  cap14(g, 44, 5, 0.9); cap14(g, 4, 6, 0.7, '#6ae8f8');
}

// ---------------------------------------------------------------- hooking them in
// fx10.js keeps every place's landmarks in LM_ART10 (the drawings), PLACE_DRAW (as found), PLACE_RESTORED (rebuilt)
// and LM_LIVE10 (what moves). The planet's go in beside the cove's, the ridge's and the dome's.
const XENO_LM14 = { lm_cottage: xenoShell14, lm_stones: xenoMonolith14, lm_boat: xenoBoat14, lm_tree: xenoGate14, lm_shrine: xenoGeode14 };
LM_ART10.xeno = XENO_LM14;
PLACE_DRAW.xeno = PLACE_DRAW.xeno || {};
PLACE_RESTORED.xeno = PLACE_RESTORED.xeno || {};
for (const t in XENO_LM14) { const f = XENO_LM14[t]; PLACE_DRAW.xeno[t] = g => f(g, 0); PLACE_RESTORED.xeno[t] = g => f(g, 1); }
// what each does once it is found (and, with `up`, once it is built back up)
LM_LIVE10.xeno = Object.assign(LM_LIVE10.xeno || {}, {
  lm_cottage(ctx, bx, by, t, night, up) {
    if (!up) {
      glow10(ctx, bx, by - 4, 13, '#3ad8c0', night * 0.42);                                         // the glowcaps at its foot
      if (Math.random() < 0.012 * R.q.parts) addPart({ type: 'gleaf', x: bx - 30 + Math.random() * 60, y: by - 30 - Math.random() * 30, vx: 3, vy: -6, max: 3.2, col: '#8af0e0', size: Math.random() * 6 });     // spores on the air
      return;
    }
    glow10(ctx, bx + 10, by - 36, 15, '#ffe48a', 0.08 + night * 0.6); glow10(ctx, bx + 29, by - 20, 10, '#ffe48a', 0.06 + night * 0.5);
    glow10(ctx, bx - 41, by - 23, 9, '#7af0d0', (0.25 + night * 0.5) * (0.7 + 0.3 * Math.sin(t * 2)));
    if (Math.random() < 0.03 * R.q.parts) addPart({ type: 'steam', x: bx - 9 + (Math.random() - 0.5) * 8, y: by - 86, vy: -10, max: 2.2, size: 3 + Math.random() * 2 });      // somebody is at work again
  },
  lm_stones(ctx, bx, by, t, night, up) {
    const p = 0.65 + 0.35 * Math.sin(t * 1.1);                                                      // the lines breathe
    if (!up) { glow10(ctx, bx - 8, by - 10, 34, '#5af0e6', (0.02 + night * 0.16) * p); return; }
    glow10(ctx, bx, by - 30, 50, '#5af0e6', (0.05 + night * 0.18) * p);
    for (const [x, y0, h, ph] of [[2, -9, 80, 0], [-31, 1, 58, 0.37], [28, 2, 52, 0.71]]) {         // and light climbs each stone in turn
      const u = (t * 0.3 + ph) % 1;
      glow10(ctx, bx + x, by + y0 - h * (0.08 + u * 0.84), 10, '#5af0e6', (0.2 + night * 0.4) * Math.sin(u * Math.PI));
    }
    if (Math.random() < 0.02 * R.q.parts) addPart({ type: 'spark', x: bx + (Math.random() - 0.5) * 72, y: by - 8 - Math.random() * 50, vy: -11, max: 1.4, size: 3 + Math.random() * 2 });
  },
  lm_boat(ctx, bx, by, t, night, up) {
    if (!up) { gleam10(ctx, bx - 8, by - 34, t, 0.12, 0.35 + night * 0.2); return; }                // the old lid still catches the light
    glow10(ctx, bx - 41, by - 26.6, 13, '#ffe48a', (0.2 + night * 0.55) * (0.8 + 0.2 * Math.sin(t * 2.6)));
    glow10(ctx, bx + 10, by - 16.6, 7, '#ffe48a', night * 0.5);
    gleam10(ctx, bx - 10 + ((t * 0.25) | 0) % 3 * 9, by - 46 + ((t * 0.25) | 0) % 2 * 7, t, 0.25, 0.85);
  },
  lm_tree(ctx, bx, by, t, night, up) {
    if (!up) { glow10(ctx, bx - 30, by - 40, 12, '#5af0e6', night * 0.3 * Math.pow(Math.max(0, Math.sin(t * 0.7)), 8)); return; }     // now and then the map remembers itself
    const cx = bx, cy = by - 52, a = 0.16 + night * 0.3;
    glow10(ctx, cx, cy, 31, '#7af0e0', a * (0.7 + 0.3 * Math.sin(t * 0.9)));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 1.2;                      // ripples spread across the shimmer
    for (let k = 0; k < 3; k++) { const u = (t * 0.22 + k / 3) % 1; ctx.strokeStyle = `rgba(150,250,238,${((1 - u) * Math.min(1, u * 5) * a).toFixed(3)})`; ctx.beginPath(); ctx.arc(cx, cy, 3 + u * 25, 0, 6.283); ctx.stroke(); }
    ctx.restore();
    for (let k = 0; k < 3; k++) { const ph = t * 0.5 + k * 2.094; glow10(ctx, cx + Math.cos(ph) * 20, cy + Math.sin(ph) * 20, 4.4, k === 1 ? '#f0a0ff' : '#c8fff6', a * 1.4); }      // and three lights go round
  },
  lm_shrine(ctx, bx, by, t, night, up) {
    if (!up) { glow10(ctx, bx - 1, by - 50, 10, '#c08aff', night * 0.3 * Math.pow(Math.max(0, Math.sin(t * 0.8)), 6)); return; }
    glow10(ctx, bx + 1, by - 53, 22, '#ff7ac8', (0.12 + night * 0.34) * (0.7 + 0.3 * Math.sin(t * 1.3)));
    glow10(ctx, bx + 1, by - 53, 13, '#6af0f8', (0.1 + night * 0.3) * (0.7 + 0.3 * Math.sin(t * 1.3 + 2)));
    const n = (t * 0.6) | 0;                                                                        // a twinkle, never twice in the same place
    gleam10(ctx, bx + 1 + Math.cos(n * 2.4) * 10, by - 53 + Math.sin(n * 2.4) * 11, t, 0.6, 0.95);
    gleam10(ctx, bx - 30 + (n % 3) * 29, by + 3, t + 0.5, 0.3, 0.7);                                // and the coins glint
  },
});
;(window.__stage = window.__stage || []).push('fx14.js loaded');
