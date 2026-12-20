// Minifolk Meadows — art, part 14: everything that grows in Dragonmelon Dome. An icon for each of its 35 crops
// (a Minifolk made from one wears it as a head) and the way each plant grows from a seed to ripe. Every one was
// spliced from two plants that grow on Earth, and both of them show: a carrot banded like a beetroot, a wheat ear
// with a spray of rice, a pumpkin with an aubergine's skin and cap.
'use strict';

// ---------------------------------------------------------------- pieces
const TAU14 = Math.PI * 2;
// a five-pointed star
function star14(g, x, y, r, fill, rot, lw) {
  g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU14 - Math.PI / 2 + (rot || 0), d = k % 2 ? r * 0.5 : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.closePath();
  g.fillStyle = fill; g.fill(); if (lw) stroke(g, INK, lw);
}
// a jointed cane from the ground up, leaning a little
function gCane14(g, x, h, w, col, lean) {
  const n = Math.max(1, Math.round(h / 5));
  g.save(); g.translate(x, 0); g.rotate(lean || 0);
  for (let k = 0; k < n; k++) {
    const y0 = -h * k / n, y1 = -h * (k + 1) / n;
    g.fillStyle = lgrad(g, -w / 2, 0, w / 2, 0, [shade(col, 0.25), col, shade(col, -0.3)]); g.fillRect(-w / 2, y1, w, y0 - y1);
    g.strokeStyle = INK; g.lineWidth = 0.4; g.strokeRect(-w / 2, y1, w, y0 - y1);
    g.fillStyle = shade(col, -0.4); g.fillRect(-w / 2 - 0.3, y0 - 0.5, w + 0.6, 0.6);
  }
  g.restore();
}
// a scale of an artichoke: rounded at the foot, pointed at the top, purple at the tip
function gScale14(g, x, y, w, h, col, tip, lw) {
  g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w, y - h * 0.7, x, y - h); g.quadraticCurveTo(x + w, y - h * 0.7, x + w, y); g.quadraticCurveTo(x, y + h * 0.34, x - w, y); g.closePath();
  g.fillStyle = lgrad(g, 0, y - h, 0, y + 1, [tip, col, col, shade(col, -0.2)]); g.fill(); stroke(g, INK, lw);
}
// a point on a curve from (x0, y0) to (x2, y2), bent towards (x1, y1)
const gBend14 = (t, x0, y0, x1, y1, x2, y2) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2]; };

// ---------------------------------------------------------------- icons (32x32, centre 16,16)
Object.assign(ICON_DRAW, {
  carrobeet(g) {                                  // a carrot banded like a beetroot, under beet leaves with red ribs
    g.translate(16, 18);
    for (const [a, L, c] of [[-2.25, 9, '#4f9a3a'], [-0.9, 9, '#5aa846'], [-1.57, 8, '#66b450']]) {
      const x = Math.cos(a), y = Math.sin(a);
      g.beginPath(); g.moveTo(0, -7); g.lineTo(x * 4, -7 + y * 4); stroke(g, INK, 2.2); stroke(g, '#d8387a', 1.3);
      leaf(g, x * 2.6, -7 + y * 2.6, a, L, 3.8, c, false);
      g.beginPath(); g.moveTo(x * 3, -7 + y * 3); g.lineTo(x * (L + 1), -7 + y * (L + 1)); stroke(g, rgba('#e8487a', 0.9), 0.7);
    }
    const P = () => { g.beginPath(); g.moveTo(-7.6, -5); g.quadraticCurveTo(0, -10.5, 7.6, -5); g.quadraticCurveTo(6.4, 5, 0.8, 12.4); g.quadraticCurveTo(0, 13.4, -0.8, 12.4); g.quadraticCurveTo(-6.4, 5, -7.6, -5); g.closePath(); };
    P(); g.fillStyle = '#d8387a'; g.fill();
    g.save(); P(); g.clip();
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(0, -5.6 + k * 5.4, 10, 1.6, 0, 0, TAU14); g.fillStyle = '#f28a2a'; g.fill(); }
    g.fillStyle = lgrad(g, -8, 0, 8, 0, [rgba('#ffffff', 0.28), rgba('#ffffff', 0), rgba('#4a0a2a', 0.32)]); g.fillRect(-9, -11, 18, 26);
    g.restore();
    P(); stroke(g, INK, 0.9);
    ell(g, -3.4, -3.6, 1.8, 1.1, 'rgba(255,255,255,0.55)');
  },
  whice(g) {                                      // an upright ear of wheat and a bowed spray of pearly rice on one stem
    g.translate(16, 30);
    g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(-4.4, -8, -4, -14); stroke(g, '#a8b060', 1.4);
    g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(1, -24, 11, -17); stroke(g, '#a8b060', 1.1);
    leaf(g, -1.4, -3, -2.6, 9, 1.8, '#9ab45a', false); leaf(g, -0.6, -5, -0.5, 8, 1.8, '#a8c066', false);
    g.save(); g.translate(-4, -13); g.rotate(-0.1);
    for (let j = 0; j < 6; j++) for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 1.4, -j * 1.9); g.lineTo(sd * 3.8, -j * 1.9 - 4.6); stroke(g, rgba('#c8a84a', 0.95), 0.45); }
    for (let j = 0; j < 6; j++) for (const sd of [-1, 1]) ell(g, sd * 1.4, -j * 1.9, 1.6, 1.3, j % 2 ? '#f0cc5a' : '#e0b848', rgba('#7a5a1a', 0.8), 0.4);
    ell(g, 0, -11.4, 1.3, 1.5, '#e8c250', rgba('#7a5a1a', 0.8), 0.4);
    g.restore();
    for (let k = 0; k < 6; k++) {
      const [x, y] = gBend14(0.5 + k * 0.1, -1, 0, 1, -24, 11, -17), d = 2.4 + (k % 2) * 1.6;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.4, y + d); stroke(g, '#a8b060', 0.45);
      ell(g, x + 0.5, y + d + 1.4, 1.35, 1.9, '#fbf6e4', rgba('#8a7a4a', 0.85), 0.45); ell(g, x + 0.1, y + d + 0.8, 0.45, 0.6, 'rgba(255,255,255,0.9)');
    }
  },
  spudnut(g) {                                    // a potato pinched at the waist and netted like a peanut shell
    g.translate(16, 16); g.rotate(-0.45);
    const P = () => { g.beginPath(); g.moveTo(-13, 0.4); g.bezierCurveTo(-13, -9.6, -3.4, -8.6, 0, -5.2); g.bezierCurveTo(3.4, -8.8, 13, -9.4, 13, 0); g.bezierCurveTo(13, 9.4, 3.4, 8.8, 0, 5.4); g.bezierCurveTo(-3.4, 8.8, -13, 9.8, -13, 0.4); g.closePath(); };
    P(); g.fillStyle = rgrad(g, 0, 0, 15, ['#ecd0a0', '#c89a5a', '#96693a'], -4, -5); g.fill();
    g.save(); P(); g.clip(); g.strokeStyle = rgba('#7a5226', 0.5); g.lineWidth = 0.55;
    for (let k = -8; k <= 8; k++) { g.beginPath(); g.moveTo(k * 3.2 - 9, -10); g.lineTo(k * 3.2 + 9, 10); g.moveTo(k * 3.2 + 9, -10); g.lineTo(k * 3.2 - 9, 10); g.stroke(); }
    g.restore();
    P(); stroke(g, INK, 0.9);
    [[-7, -2.4], [6.4, 2.6], [8.6, -3.4], [-4.6, 4]].forEach(([x, y]) => { ell(g, x, y, 1.3, 0.9, '#7a5226'); ell(g, x - 0.3, y - 0.3, 0.5, 0.35, '#e8c890'); });
    ell(g, -7.4, -5, 2.4, 1.1, 'rgba(255,255,255,0.4)');
  },
  gingersnip(g) {                                 // a parsnip's pale taproot with knuckles of ginger down its sides
    g.translate(16, 18);
    for (const a of [-2.3, -0.85, -1.57]) gFrond(g, 0, -8, a, 9, a === -1.57 ? '#66b052' : '#5aa04a', 2, 1.3);
    const K = [[-7.4, -2.6, 4, 3], [-11.4, 0.6, 2.8, 2.4], [7.4, -0.6, 4, 3], [11.2, -3.4, 2.8, 2.4], [5.6, 5.4, 2.8, 2.3], [-5, 4, 2.6, 2.2]];
    K.forEach(([x, y, rx, ry]) => ell(g, x, y, rx, ry, INK));
    K.forEach(([x, y, rx, ry]) => { g.beginPath(); g.ellipse(x, y, rx - 0.8, ry - 0.8, 0, 0, TAU14); g.fillStyle = rgrad(g, x, y, rx, ['#f6e8c0', '#e0c488', '#b89858'], x - 1, y - 1); g.fill(); });
    g.beginPath(); g.moveTo(-6, -6); g.quadraticCurveTo(0, -10.4, 6, -6); g.quadraticCurveTo(5, 5, 0.7, 12.4); g.quadraticCurveTo(0, 13.2, -0.7, 12.4); g.quadraticCurveTo(-5, 5, -6, -6); g.closePath();
    g.fillStyle = lgrad(g, -6, 0, 6, 0, ['#fbf2d4', '#ecd9a0', '#c8a868']); g.fill(); stroke(g, INK, 0.9);
    for (const y of [-3, 1, 5]) { g.beginPath(); g.arc(0, y - 7, 8.4, 1.15, 1.99); stroke(g, rgba('#9a7a3a', 0.6), 0.55); }
    [[-12.6, 0], [12.4, -4.4]].forEach(([x, y]) => ell(g, x, y, 0.9, 0.8, '#e88a9a'));
  },
  cabbichoke(g) {                                 // a cabbage-green globe built of an artichoke's pointed, purple-tipped scales
    g.translate(16, 17);
    g.fillStyle = '#7aa85a'; g.fillRect(-2.6, 8, 5.2, 6); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(-2.6, 8, 5.2, 6);
    ell(g, 0, 0, 11.6, 11.2, '#6aa058', INK, 0.9);
    [[-4, [-5.6, 0, 5.6]], [1.4, [-8.4, -2.8, 2.8, 8.4]], [6.4, [-5.8, 0, 5.8]], [10.6, [-3, 3]]].forEach(([y, X], j) => X.forEach((x, i) => gScale14(g, x, y, 4.3, 8.4, (i + j) % 2 ? '#8fbf6a' : '#a2cc7c', '#8a5aa0', 0.6)));
    ell(g, -5, -6, 1.4, 2, 'rgba(255,255,255,0.3)');
  },
  lettupea(g) {                                   // a frilly head of lettuce with pea pods and tendrils
    g.translate(16, 16);
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * TAU14 + 0.3, x = Math.cos(a) * 7.4, y = Math.sin(a) * 6.4 - 1;
      blob(g, x, y, 6, k % 2 ? '#8ccc54' : '#9ad860', 0.3, -0.25); g.beginPath(); g.arc(x, y, 6, a - 1.3, a + 1.3); stroke(g, INK, 0.8);
      g.beginPath(); g.moveTo(x * 0.3, y * 0.3); g.lineTo(x * 1.3, y * 1.3 + 0.3); stroke(g, rgba('#e8f8c0', 0.7), 0.5);
    }
    blob(g, 0, -1, 5.4, '#c8ec8a', 0.3, -0.15); g.beginPath(); g.arc(0, -1, 5.4, 0, TAU14); stroke(g, rgba(INK, 0.6), 0.6);
    const pod = (x, y, a) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(-7.4, 0); g.quadraticCurveTo(0, -4.4, 7.4, 0); g.quadraticCurveTo(0, 3.4, -7.4, 0); g.closePath(); g.fillStyle = lgrad(g, 0, -3, 0, 3, ['#8ad050', '#5aa832']); g.fill(); stroke(g, INK, 0.8);
      for (const d of [-3.6, -1.2, 1.2, 3.6]) ell(g, d, -0.4, 1.25, 1.25, '#b8ec78', rgba('#3a7a1e', 0.7), 0.35);
      g.beginPath(); g.moveTo(7.4, 0); g.lineTo(9.2, -1); stroke(g, '#5aa832', 0.8);
      g.restore();
    };
    pod(-3, 5.4, 0.35); pod(4, 9.4, -0.2);
    g.beginPath(); g.arc(10.6, -9.4, 2.2, 0.6, 5.4); stroke(g, '#6ab84a', 0.8); g.beginPath(); g.arc(-11, 3, 1.8, 2, 7); stroke(g, '#6ab84a', 0.7);
  },
  beetcane(g) {                                   // a jointed purple cane growing out of a white sugar beet
    g.translate(16, 31);
    for (const [a, c] of [[-2.5, '#6aa84a'], [-2.0, '#78b656'], [-1.15, '#6aa84a'], [-0.65, '#78b656']]) leaf(g, 0, -22.4, a, 8.6, 1.9, c, false);
    for (let k = 0; k < 4; k++) { const y = -10.4 - (k + 1) * 3.1; rrect(g, -2.7, y, 5.4, 3.3, 1.1); g.fillStyle = lgrad(g, -2.7, 0, 2.7, 0, ['#e0a0d0', '#c070b0', '#8a3a7a']); g.fill(); stroke(g, INK, 0.7); g.fillStyle = '#f0d0e8'; g.fillRect(-2.4, y + 2.7, 4.8, 0.7); }
    g.beginPath(); g.moveTo(-8.4, -7); g.quadraticCurveTo(-7, -11.8, 0, -11.4); g.quadraticCurveTo(7, -11.8, 8.4, -7); g.quadraticCurveTo(7, -2.2, 0.8, 0.2); g.quadraticCurveTo(0, 0.8, -0.8, 0.2); g.quadraticCurveTo(-7, -2.2, -8.4, -7); g.closePath();
    g.fillStyle = lgrad(g, 0, -12, 0, 0, ['#f0c8e0', '#fbf6ee', '#e8dcc8']); g.fill(); g.fillStyle = lgrad(g, -8, 0, 8, 0, [rgba('#ffffff', 0.3), rgba('#ffffff', 0), rgba('#6a4a3a', 0.25)]); g.fill(); stroke(g, INK, 0.9);
    for (const y of [-8.4, -5.4, -2.6]) { g.beginPath(); g.arc(0, y - 9, 10, 1.2, 1.94); stroke(g, rgba('#b88aa0', 0.6), 0.5); }
  },
  strawnana(g) {                                  // a hand of bananas in strawberry red, seeded, with yellow tips
    g.translate(16, 16);
    const nana = a => {
      g.save(); g.translate(0, -9); g.rotate(a);
      g.beginPath(); g.moveTo(-2.6, 0); g.quadraticCurveTo(-8.4, 12, -1.6, 22.4); g.lineTo(1.2, 21.6); g.quadraticCurveTo(-0.6, 11, 2.6, 0); g.closePath();
      g.fillStyle = lgrad(g, 0, 0, 0, 22, ['#e83a34', '#f2503a', '#f2503a', '#f8d040']); g.fill(); stroke(g, INK, 0.85);
      for (let k = 0; k < 7; k++) { const t = (k + 1) / 8.6, l = gBend14(t, -2.6, 0, -8.4, 12, -1.6, 22.4), r = gBend14(t, 2.6, 0, -0.6, 11, 1.2, 21.6); ell(g, l[0] + (r[0] - l[0]) * (k % 2 ? 0.34 : 0.68), (l[1] + r[1]) / 2, 0.5, 0.7, '#fbe890'); }
      g.restore();
    };
    nana(0.72); nana(-0.62); nana(0.05);
    for (let k = 0; k < 5; k++) leaf(g, 0, -9.4, -Math.PI / 2 + (k - 2) * 0.75, 5.6, 2, k % 2 ? '#4f9a3e' : '#5cab4a', false);
    g.beginPath(); g.moveTo(0, -9.4); g.lineTo(0.6, -14.4); stroke(g, INK, 2.2); stroke(g, '#6a8a3a', 1.2);
  },
  garlemon(g) {                                   // a bulb of garlic in lemon yellow, cloves and all, with a lemon's nub
    g.translate(16, 18);
    g.beginPath(); g.moveTo(-2, -8); g.quadraticCurveTo(-1, -13, -2.4, -15.4); g.lineTo(1.6, -15.8); g.quadraticCurveTo(1.4, -12, 2, -8); g.closePath(); g.fillStyle = '#e8dcb0'; g.fill(); stroke(g, INK, 0.8);
    leaf(g, 1, -12.4, -0.45, 7.4, 2.6, '#6aa85a');
    g.beginPath(); g.moveTo(0, -9.5); g.bezierCurveTo(13.4, -9, 13.4, 7, 2.4, 9.6); g.quadraticCurveTo(1.6, 12.4, 0, 12.8); g.quadraticCurveTo(-1.6, 12.4, -2.4, 9.6); g.bezierCurveTo(-13.4, 7, -13.4, -9, 0, -9.5); g.closePath();
    g.fillStyle = rgrad(g, 0, 0, 14, ['#fff8b0', '#f2e46a', '#c8b030'], -4, -4); g.fill(); stroke(g, INK, 0.9);
    for (const x of [-5, 0, 5]) { g.beginPath(); g.moveTo(x * 0.3, -9); g.quadraticCurveTo(x * 1.6, 0, x * 0.4, 9.6); stroke(g, rgba('#a89020', 0.7), 0.7); }
    for (let k = 0; k < 16; k++) ell(g, (hash2(k, 1, 44) - 0.5) * 18, (hash2(k, 2, 44) - 0.5) * 14, 0.45, 0.35, rgba('#a89020', 0.5));
    ell(g, -5, -4.4, 2.4, 1.4, 'rgba(255,255,255,0.6)');
  },
  tomango(g) {                                    // a mango's shape, a tomato's red and a tomato's green star on top
    g.translate(16, 17);
    const P = () => { g.beginPath(); g.moveTo(-3, -10); g.bezierCurveTo(8, -13, 13.4, -2, 9.4, 6); g.bezierCurveTo(6, 12.8, -4, 13.2, -8.8, 7); g.bezierCurveTo(-13.4, 1, -10, -8, -3, -10); g.closePath(); };
    P(); g.fillStyle = lgrad(g, -8, -10, 8, 12, ['#e8302a', '#f2702a', '#f8b030']); g.fill();
    g.fillStyle = rgrad(g, 0, 1, 14, [rgba('#ffffff', 0.25), rgba('#ffffff', 0), rgba('#6a1408', 0.3)], -5, -4); g.fill(); stroke(g, INK, 0.9);
    for (let k = 0; k < 5; k++) leaf(g, -3, -10, -Math.PI / 2 + 0.3 + (k - 2) * 0.95, 6.4, 1.7, k % 2 ? '#4f9a3a' : '#5cab46', false);
    g.beginPath(); g.moveTo(-3, -10); g.lineTo(-2, -14.4); stroke(g, INK, 2.2); stroke(g, '#5a8a3a', 1.2);
    ell(g, -5.4, -1.6, 2.2, 3.2, 'rgba(255,255,255,0.45)');
  },
  chilime(g) {                                    // a round lime with a chili's curled tail and a red blush
    g.translate(16, 15);
    g.beginPath(); g.moveTo(4.6, 5.4); g.bezierCurveTo(12, 8, 14.4, 14, 8, 15.4); g.bezierCurveTo(10.6, 13, 8.6, 9.6, 1.6, 9.4); g.closePath(); g.fillStyle = lgrad(g, 3, 7, 10, 15, ['#8ad82a', '#e8402a', '#c82a1e']); g.fill(); stroke(g, INK, 0.85);
    const P = () => { g.beginPath(); g.arc(-1, -0.6, 10.2, 0, TAU14); };
    P(); g.fillStyle = rgrad(g, -1, -0.6, 11, ['#c8f060', '#8ad82a', '#4a9a1a'], -4.6, -4.6); g.fill();
    g.save(); P(); g.clip(); g.fillStyle = rgrad(g, 5, 6, 9, [rgba('#e8402a', 0.8), rgba('#e8402a', 0)]); g.fillRect(-4, -3, 16, 16);
    for (let k = 0; k < 20; k++) ell(g, -1 + (hash2(k, 1, 51) - 0.5) * 19, -0.6 + (hash2(k, 2, 51) - 0.5) * 19, 0.5, 0.4, rgba('#3a7a12', 0.5));
    g.restore();
    P(); stroke(g, INK, 0.9);
    ell(g, -1, -10.6, 3.2, 1.6, '#3f8a3a', INK, 0.6); g.beginPath(); g.moveTo(-1, -11); g.quadraticCurveTo(-0.4, -13.6, 2, -14.4); stroke(g, INK, 2); stroke(g, '#4f8a3a', 1);
    ell(g, -5, -4.6, 2.4, 1.5, 'rgba(255,255,255,0.55)');
  },
  kiwicumber(g) {                                 // a cucumber in a kiwi's brown fuzz, sliced to show the green inside
    g.translate(16, 16); g.rotate(-0.6);
    rrect(g, -14, -5.6, 24, 11.2, 5.6); g.fillStyle = lgrad(g, 0, -5.6, 0, 5.6, ['#b08a56', '#8a6a3a', '#5e4424']); g.fill(); stroke(g, INK, 0.9);
    g.strokeStyle = rgba('#4a3418', 0.65); g.lineWidth = 0.45;
    for (let k = 0; k < 26; k++) { const x = -12.4 + hash2(k, 1, 61) * 19, y = -4.4 + hash2(k, 2, 61) * 8.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1.2, y - 0.9); g.stroke(); }
    for (let k = 0; k < 9; k++) { const x = -12 + k * 2.4; g.beginPath(); g.moveTo(x, -5.6); g.lineTo(x + 0.8, -6.8); g.moveTo(x, 5.6); g.lineTo(x + 0.8, 6.6); g.stroke(); }
    g.beginPath(); g.ellipse(10, 0, 3.8, 5.6, 0, 0, TAU14); g.fillStyle = rgrad(g, 10, 0, 5.6, ['#fbfbe0', '#c8e870', '#7ab830']); g.fill(); stroke(g, INK, 0.8);
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAU14; ell(g, 10 + Math.cos(a) * 1.9, Math.sin(a) * 3, 0.45, 0.6, '#1e1a14'); }
    ell(g, -8, -3, 3, 0.9, 'rgba(255,255,255,0.3)');
  },
  amarley(g) {                                    // bearded barley ears in amaranth magenta
    g.translate(16, 30);
    leaf(g, -1, -3, -2.7, 9, 1.8, '#8aa85a', false); leaf(g, 1, -4, -0.45, 9, 1.8, '#98b666', false);
    [[-4, -0.28, '#c8388a'], [4, 0.26, '#d84a9a']].forEach(([x, a, c]) => {
      g.beginPath(); g.moveTo(x * 0.3, 0); g.quadraticCurveTo(x * 0.5, -7, x, -11); stroke(g, '#8aa85a', 1.3);
      g.save(); g.translate(x, -11); g.rotate(a);
      for (let j = 0; j < 6; j++) for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 1.3, -j * 1.8); g.lineTo(sd * 4.6, -j * 1.8 - 7.4); stroke(g, rgba('#e06aa8', 0.95), 0.45); }
      for (let j = 0; j < 6; j++) for (const sd of [-1, 1]) ell(g, sd * 1.3, -j * 1.8, 1.55, 1.3, j % 2 ? c : shade(c, 0.18), rgba('#5a0a3a', 0.8), 0.4);
      ell(g, 0, -10.8, 1.2, 1.4, c, rgba('#5a0a3a', 0.8), 0.4);
      g.restore();
    });
  },
  passionhop(g) {                                 // a purple hop cone wearing a passion flower's fringe
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-11, -13); g.quadraticCurveTo(-3, -15, 0, -9); stroke(g, INK, 2); stroke(g, '#4f9a44', 1.1);
    gPalmate(g, -9.6, -12.6, 2.2, 8, '#4f9a44', 3);
    for (let k = 0; k < 15; k++) {
      const a = Math.PI + (k + 0.5) / 15 * Math.PI, x = Math.cos(a), y = Math.sin(a);
      g.beginPath(); g.moveTo(x * 3, -6 + y * 2); g.lineTo(x * 11.6, -6 + y * 8.6); stroke(g, k % 2 ? '#7a3a9a' : '#fbf6ff', 1);
      g.beginPath(); g.moveTo(x * 7, -6 + y * 5); g.lineTo(x * 9, -6 + y * 6.6); stroke(g, k % 2 ? '#fbf6ff' : '#b070d0', 1);
    }
    for (let j = 4; j >= 0; j--) {
      const y = -5 + j * 3.3, w = [4.4, 6.8, 7.2, 5.6, 2.6][j], X = j === 4 ? [0] : j % 2 ? [-0.5, 0.5] : [-1, 0, 1];
      for (const d of X) {
        const x = d * w * 0.9, c = (j + (d > 0 ? 1 : 0)) % 2 ? '#7a3a9a' : '#8e4eb0';
        g.beginPath(); g.moveTo(x - 3.6, y - 1.6); g.quadraticCurveTo(x - 3.8, y + 3.4, x, y + 5.2); g.quadraticCurveTo(x + 3.8, y + 3.4, x + 3.6, y - 1.6); g.closePath();
        g.fillStyle = lgrad(g, 0, y - 1.6, 0, y + 5.2, [shade(c, 0.25), c, shade(c, -0.25)]); g.fill(); stroke(g, INK, 0.6);
      }
    }
    ell(g, 0, -6.4, 3, 1.8, '#f2d23a', INK, 0.6);
  },
  sunsame(g) {                                    // a sunflower's head on a stalk hung with sesame pods
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-5, 15); g.quadraticCurveTo(-6, 5, 0, -1); stroke(g, INK, 2.6); stroke(g, '#5a9a44', 1.5);
    [[-7, 10, -0.5], [-3, 6, 0.9], [-7.6, 4, -0.9]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); rrect(g, -1.7, -4.4, 3.4, 8.4, 1.5); g.fillStyle = lgrad(g, -1.7, 0, 1.7, 0, ['#e0e890', '#b8c860', '#8a9a3a']); g.fill(); stroke(g, INK, 0.7); g.beginPath(); g.moveTo(0, -3.6); g.lineTo(0, 3.4); stroke(g, rgba('#5a6a1e', 0.7), 0.45); g.restore(); });
    for (let i = 0; i < 13; i++) { g.save(); g.translate(3, -3); g.rotate(i / 13 * TAU14); g.beginPath(); g.ellipse(0, -8.2, 2.3, 3.8, 0, 0, TAU14); g.fillStyle = i % 2 ? '#f6c82a' : '#fbd848'; g.fill(); stroke(g, shade('#f6c81a', -0.5), 0.5); g.restore(); }
    g.beginPath(); g.arc(3, -3, 6.2, 0, TAU14); g.fillStyle = rgrad(g, 3, -3, 6.4, ['#8a5a26', '#6a3e16', '#4a2a0e'], 1.6, -4.6); g.fill(); stroke(g, INK, 0.8);
    for (let k = 0; k < 14; k++) { const a = k * 2.4, d = Math.sqrt((k + 0.5) / 14) * 5; ell(g, 3 + Math.cos(a) * d, -3 + Math.sin(a) * d, 0.75, 0.5, '#fbf2d0'); }
  },
  kalp(g) {                                       // ruffled kale in sea-teal, with a kelp's floats along the ribs
    g.translate(16, 30);
    g.save(); g.translate(-1.6, 0); gKaleLeaf(g, -0.6, 1.3, '#27786a'); g.restore();
    g.save(); g.translate(1.6, 0); gKaleLeaf(g, 0.6, 1.3, '#2f8a7a'); g.restore();
    gKaleLeaf(g, 0, 1.75, '#38a08c');
    [[-5.6, -8], [5.6, -8], [0, -6], [-0.6, -13.4], [0.6, -20.4], [-9, -13], [9, -13.4]].forEach(([x, y]) => { ell(g, x, y, 2, 2.4, '#c8b84a', INK, 0.6); ell(g, x - 0.6, y - 0.8, 0.6, 0.7, 'rgba(255,255,255,0.65)'); });
  },
  orapple(g) {                                    // an apple with an orange's dimpled peel and one red cheek
    g.translate(16, 18);
    const P = () => { g.beginPath(); g.moveTo(0, -6.4); g.bezierCurveTo(-4, -11.4, -13, -8.4, -12, 1); g.bezierCurveTo(-11.4, 8, -5.4, 12.4, 0, 10.6); g.bezierCurveTo(5.4, 12.4, 11.4, 8, 12, 1); g.bezierCurveTo(13, -8.4, 4, -11.4, 0, -6.4); g.closePath(); };
    P(); g.fillStyle = rgrad(g, 0, 1, 14, ['#ffc060', '#f08a2a', '#c85a12'], -4, -4); g.fill();
    g.save(); P(); g.clip(); g.fillStyle = rgrad(g, 8, 4, 9, [rgba('#e02a2a', 0.75), rgba('#e02a2a', 0)]); g.fillRect(-2, -8, 16, 22);
    for (let k = 0; k < 26; k++) ell(g, (hash2(k, 1, 14) - 0.5) * 24, (hash2(k, 2, 14) - 0.5) * 22 + 1, 0.5, 0.4, rgba('#a8480a', 0.55));
    g.restore();
    P(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(0, -6.4); g.quadraticCurveTo(0.6, -11, 2.6, -13.4); stroke(g, INK, 2.2); stroke(g, '#6a4a2a', 1.2);
    leaf(g, 1.6, -11, -0.35, 8.4, 3, '#4b9a3c');
    ell(g, -5.6, -3, 2.4, 1.5, 'rgba(255,255,255,0.5)');
  },
  cottondelion(g) {                               // a dandelion clock whose every seed is a tuft of cotton
    g.translate(16, 13);
    g.beginPath(); g.moveTo(0, 2); g.quadraticCurveTo(1, 10, 0, 18); stroke(g, INK, 2.2); stroke(g, '#7aa85a', 1.2);
    gTooth(g, 0, 17.4, -2.7, 9.4, 2.6, '#5a9a4a'); gTooth(g, 0, 17.4, -0.45, 9.4, 2.6, '#68aa56');
    ell(g, 0, 0, 12, 12, rgba('#ffffff', 0.55), rgba(INK, 0.45), 0.6);
    for (let k = 0; k < 14; k++) { const a = k / 14 * TAU14; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 9.6, Math.sin(a) * 9.6); stroke(g, rgba('#a8a898', 0.8), 0.45); }
    for (let k = 0; k < 14; k++) { const a = k / 14 * TAU14, x = Math.cos(a) * 9.4, y = Math.sin(a) * 9.4; blob(g, x, y, 2.9, '#fbfbf2', 0.1, -0.14); g.beginPath(); g.arc(x, y, 2.9, a - 1.5, a + 1.5); stroke(g, rgba(INK, 0.55), 0.5); }
    for (let k = 0; k < 7; k++) { const a = k / 7 * TAU14 + 0.3; blob(g, Math.cos(a) * 4.6, Math.sin(a) * 4.6, 2.8, '#ffffff', 0.05, -0.1); }
    ell(g, 0, 0, 2, 2, '#c8b88a', rgba(INK, 0.6), 0.5);
  },
  bluefig(g) {                                    // figs in blueberry blue with the bloom on them; one cut to show its pink middle
    g.translate(16, 17);
    gPalmate(g, -3, -9, -2.3, 9, '#4f9a46', 3);
    const fig = (x, y, r, a, cut) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(0, -r * 1.5); g.lineTo(0, -r * 1.5 - 2.4); stroke(g, INK, 2); stroke(g, '#6a8a3a', 1);
      g.beginPath(); g.moveTo(0, -r * 1.5); g.bezierCurveTo(r * 0.5, -r * 1.3, r * 1.25, -r * 0.2, r * 1.05, r * 0.5); g.bezierCurveTo(r * 0.8, r * 1.2, -r * 0.8, r * 1.2, -r * 1.05, r * 0.5); g.bezierCurveTo(-r * 1.25, -r * 0.2, -r * 0.5, -r * 1.3, 0, -r * 1.5); g.closePath();
      g.fillStyle = rgrad(g, 0, 0, r * 1.5, ['#8a96f0', '#4a5ad8', '#2a2e8a'], -r * 0.4, -r * 0.3); g.fill(); stroke(g, INK, 0.9);
      if (cut) {
        g.beginPath(); g.ellipse(0, r * 0.2, r * 0.74, r * 0.8, 0, 0, TAU14); g.fillStyle = rgrad(g, 0, r * 0.2, r * 0.8, ['#fbd0d8', '#f06a8a', '#c83a6a']); g.fill(); stroke(g, '#fbf0e0', 0.9);
        for (let k = 0; k < 10; k++) { const q = k / 10 * TAU14; ell(g, Math.cos(q) * r * 0.42, r * 0.2 + Math.sin(q) * r * 0.46, 0.5, 0.5, '#fbe8b0'); }
      } else { ell(g, -r * 0.4, -r * 0.1, r * 0.22, r * 0.4, 'rgba(255,255,255,0.4)'); ell(g, 0, r * 0.95, 0.9, 0.6, '#1e2060'); }
      g.restore();
    };
    fig(-5.4, 3, 6.8, -0.25, 0); fig(6, 4.6, 6.4, 0.3, 1);
  },
  hibistea(g) {                                   // a crimson hibiscus flower on a sprig of glossy tea leaves
    g.translate(16, 17);
    gTooth(g, 0, 4, 2.4, 13, 3.6, '#3f8a4a'); gTooth(g, 0, 4, 0.75, 13, 3.6, '#4a9a56'); gTooth(g, 0, 4, 1.57, 11, 3.4, '#56a662');
    for (let k = 0; k < 5; k++) {
      g.save(); g.translate(0, -3); g.rotate(k / 5 * TAU14 + 0.2);
      g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-7.4, -4, -6, -12.4, 0, -11.6); g.bezierCurveTo(6, -12.4, 7.4, -4, 0, 0); g.fillStyle = lgrad(g, 0, 0, 0, -12, ['#8a0a2a', '#d82a5a', '#f05a80']); g.fill(); stroke(g, INK, 0.7);
      g.beginPath(); g.moveTo(0, -1.6); g.lineTo(0, -9.4); stroke(g, rgba('#fbb0c8', 0.6), 0.5);
      g.restore();
    }
    g.beginPath(); g.moveTo(0, -3); g.quadraticCurveTo(3, -7, 7, -10.4); stroke(g, INK, 2.2); stroke(g, '#f6d03a', 1.2);
    for (const [x, y] of [[7.4, -11], [5, -9.6], [6.8, -8.2], [8.6, -9.4]]) ell(g, x, y, 0.9, 0.9, '#f8e060', rgba(INK, 0.6), 0.3);
  },
  pinecorn(g) {                                   // a cob of corn shaped like a pineapple, under a pineapple's crown
    g.translate(16, 19);
    for (const [a, L] of [[-2.5, 8], [-0.64, 8], [-2.05, 10], [-1.1, 10], [-1.57, 11]]) leaf(g, 0, -8, a, L, 2.4, a === -1.57 ? '#6ab05a' : '#5a9a4a');
    const P = () => { g.beginPath(); g.ellipse(0, 1.6, 8.8, 10.8, 0, 0, TAU14); };
    P(); g.fillStyle = rgrad(g, 0, 1.6, 12, ['#ffe680', '#f2c83a', '#c08a1a'], -3, -3); g.fill();
    g.save(); P(); g.clip();
    for (let j = 0; j < 9; j++) for (let i = -3; i <= 3; i++) { const x = i * 3.6 + (j % 2 ? 1.8 : 0), y = -8.6 + j * 2.7; ell(g, x, y, 1.75, 1.3, j % 2 ? '#f8d850' : '#f2c83a', rgba('#8a5a0a', 0.75), 0.4); ell(g, x - 0.4, y - 0.3, 0.5, 0.35, 'rgba(255,255,255,0.6)'); }
    g.fillStyle = lgrad(g, -9, 0, 9, 0, [rgba('#ffffff', 0.15), rgba('#ffffff', 0), rgba('#6a3a00', 0.35)]); g.fillRect(-10, -10, 20, 24);
    g.restore();
    P(); stroke(g, INK, 0.9);
  },
  bamboflax(g) {                                  // bamboo canes, each topped with a blue flax flower
    g.translate(16, 31);
    [[-5, -0.1, 19, '#9ac860'], [4.6, 0.12, 22, '#a8d06a']].forEach(([x, a, h, c]) => {
      g.save(); g.translate(x, 0); g.rotate(a);
      leaf(g, 1.6, -h * 0.5, -0.5, 7, 1.5, '#8ab85a', false); leaf(g, -1.6, -h * 0.75, Math.PI + 0.5, 7, 1.5, '#7aaa4e', false);
      for (let k = 0; k < 4; k++) { rrect(g, -2, -(k + 1) * h / 4, 4, h / 4 + 0.3, 1); g.fillStyle = lgrad(g, -2, 0, 2, 0, [shade(c, 0.25), c, shade(c, -0.3)]); g.fill(); stroke(g, INK, 0.7); g.fillStyle = shade(c, -0.4); g.fillRect(-2.3, -(k + 1) * h / 4 - 0.2, 4.6, 0.8); }
      gFlower(g, 0, -h - 3, 5.4, '#6a9ad8', '#f6e060', 1, 5); g.beginPath(); g.arc(0, -h - 3, 4.9, 0, TAU14); stroke(g, rgba(INK, 0.3), 0.4);
      g.restore();
    });
  },
  pomegrape(g) {                                  // a bunch of grapes, every one a ruby pomegranate with its little crown
    g.translate(16, 17);
    g.beginPath(); g.moveTo(0, -8); g.lineTo(1, -14); stroke(g, INK, 2.2); stroke(g, '#6a4a2a', 1.2);
    gPalmate(g, 1, -11, -0.4, 9, '#4f9a3a', 3);
    [[-6, -5], [0, -6], [6, -5], [-3, 0.4], [3.2, 0.4], [-6.6, 1.4], [0, 5.6], [-4, 7], [4.4, 6.4], [0.4, 11]].forEach(([x, y], k) => {
      g.beginPath(); g.moveTo(x - 1.6, y + 2.6); g.lineTo(x - 1.9, y + 5.2); g.lineTo(x - 0.6, y + 4); g.lineTo(x, y + 5.6); g.lineTo(x + 0.6, y + 4); g.lineTo(x + 1.9, y + 5.2); g.lineTo(x + 1.6, y + 2.6); g.closePath(); g.fillStyle = '#8a1030'; g.fill(); stroke(g, INK, 0.5);
      ball12(g, x, y, 3.5, k % 3 ? '#b01a4a' : '#c82a5a');
    });
  },
  cranquat(g) {                                   // little oval kumquats in cranberry red, in a spray
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-11, -11); g.quadraticCurveTo(0, -10, 8, -3); stroke(g, INK, 2); stroke(g, '#6a4a2a', 1.1);
    leaf(g, -9, -11, 0.9, 9, 2.8, '#3f7a44'); leaf(g, -2, -10, -0.7, 8.4, 2.6, '#4a8a4e'); leaf(g, 6, -5, -0.9, 7.4, 2.4, '#3f7a44');
    [[-6, -1, -0.3], [2.6, -0.6, 0.2], [-2.4, 7.4, 0.1], [7.4, 6.4, -0.25]].forEach(([x, y, a], k) => {
      g.beginPath(); g.moveTo(x, y - 5); g.lineTo(x * 0.6, y - 8.4); stroke(g, '#6a8a3a', 0.8);
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.ellipse(0, 0, 4.4, 5.8, 0, 0, TAU14); g.fillStyle = rgrad(g, 0, 0, 6.4, ['#ffa060', k % 2 ? '#f0502a' : '#f26a2a', '#b82a12'], -1.6, -2.4); g.fill(); stroke(g, INK, 0.85);
      ell(g, -1.4, -2.4, 1.2, 1.7, 'rgba(255,255,255,0.55)'); ell(g, 0, 5.2, 0.8, 0.5, '#6a1a0a');
      for (let q = 0; q < 6; q++) ell(g, (hash2(q, k, 71) - 0.5) * 5.4, (hash2(q, k, 72) - 0.3) * 7, 0.35, 0.3, rgba('#8a2008', 0.5));
      g.restore();
    });
  },
  auberkin(g) {                                   // a ribbed pumpkin in an aubergine's glossy purple, with its green cap
    g.translate(16, 19);
    for (const [x, rx] of [[-8, 5], [8, 5], [-4.2, 5.4], [4.2, 5.4], [0, 5.6]]) { g.beginPath(); g.ellipse(x, 1, rx, 9.4, 0, 0, TAU14); g.fillStyle = lgrad(g, x - rx, 0, x + rx, 0, ['#9a62c0', '#6a3a8a', '#3a1a56']); g.fill(); stroke(g, INK, 0.8); }
    for (const [x, y] of [[-5.4, -3.4], [2, -4]]) ell(g, x, y, 1.2, 2.6, 'rgba(255,255,255,0.5)');
    for (let k = 0; k < 5; k++) leaf(g, 0, -8.4, Math.PI / 2 + (k - 2) * 0.62, 7 - Math.abs(k - 2) * 0.6, 2.4, k % 2 ? '#5a9a5a' : '#68aa66', false);
    g.beginPath(); g.moveTo(0, -8.4); g.quadraticCurveTo(0.4, -12, 3, -13.6); stroke(g, INK, 3.4); stroke(g, '#6a9a4a', 2.2);
  },
  lotice(g) {                                     // a lotus pad and bud, and over them a spray of rice in pink pearls
    g.translate(16, 17);
    g.beginPath(); g.moveTo(0, 9); g.ellipse(0, 9, 13.4, 5, 0, 1.2, 1.2 + TAU14 - 0.45); g.closePath(); g.fillStyle = lgrad(g, 0, 4, 0, 14, ['#7aba6a', '#4f8a44']); g.fill(); stroke(g, INK, 0.8);
    for (let k = 0; k < 7; k++) { const a = 2 + k * 0.8; g.beginPath(); g.moveTo(0, 9); g.lineTo(Math.cos(a) * 11.6, 9 + Math.sin(a) * 4.2); stroke(g, rgba('#c8f0b0', 0.6), 0.45); }
    g.beginPath(); g.moveTo(-5, 8); g.quadraticCurveTo(-6, 2, -7, -1); stroke(g, INK, 1.9); stroke(g, '#7aaa5a', 1);
    for (const d of [-0.5, 0.5, 0]) leaf(g, -7, -0.4, -Math.PI / 2 + d, 8.4, 2.8, d ? '#f890b8' : '#fbb8d0', false);
    g.beginPath(); g.moveTo(1, 8); g.quadraticCurveTo(2, -18, 12, -9); stroke(g, INK, 1.9); stroke(g, '#a8c06a', 1);
    for (let k = 0; k < 6; k++) {
      const [x, y] = gBend14(0.45 + k * 0.11, 1, 8, 2, -18, 12, -9), d = 2 + (k % 2) * 1.6;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.3, y + d); stroke(g, '#a8c06a', 0.45);
      ell(g, x + 0.4, y + d + 1.6, 1.6, 2.1, '#f6c8d8', rgba('#9a5a7a', 0.9), 0.5); ell(g, x - 0.1, y + d + 0.9, 0.5, 0.65, 'rgba(255,255,255,0.9)');
    }
  },
  avolive(g) {                                    // an olive the shape of an avocado; one halved, green inside round its stone
    g.translate(16, 17);
    const P = (r) => { g.beginPath(); g.moveTo(0, -1.5 * r); g.bezierCurveTo(0.55 * r, -1.5 * r, 1.1 * r, -0.2 * r, r, 0.5 * r); g.bezierCurveTo(0.85 * r, 1.3 * r, -0.85 * r, 1.3 * r, -r, 0.5 * r); g.bezierCurveTo(-1.1 * r, -0.2 * r, -0.55 * r, -1.5 * r, 0, -1.5 * r); g.closePath(); };
    g.save(); g.translate(-5.6, 1.4); g.rotate(-0.3);
    g.beginPath(); g.moveTo(0, -11); g.lineTo(0.6, -13.6); stroke(g, INK, 2); stroke(g, '#6a4a2a', 1);
    P(7.6); g.fillStyle = rgrad(g, 0, 1, 11, ['#7a8a4a', '#4a5a2a', '#262e14'], -3, -3); g.fill(); stroke(g, INK, 0.9);
    ell(g, -3, -1.6, 1.4, 3, 'rgba(255,255,255,0.35)');
    g.restore();
    g.save(); g.translate(6, 3); g.rotate(0.25);
    P(7.4); g.fillStyle = '#4a5a2a'; g.fill(); stroke(g, INK, 0.9);
    P(6.2); g.fillStyle = lgrad(g, 0, -9, 0, 8, ['#f4f4a8', '#c8dc60', '#9ac040']); g.fill();
    g.beginPath(); g.arc(0, 2.8, 3.3, 0, TAU14); g.fillStyle = rgrad(g, 0, 2.8, 3.6, ['#b8824a', '#8a5a2a', '#5a3414'], -1, 1.8); g.fill(); stroke(g, INK, 0.7);
    ell(g, -1, 1.8, 0.9, 0.6, 'rgba(255,255,255,0.5)');
    g.restore();
  },
  lavanilla(g) {                                  // spikes of lavender with long dark vanilla pods hanging among them
    g.translate(16, 30);
    leaf(g, 0, -2, -2.8, 8, 1.6, '#6a9a6a', false); leaf(g, 0, -2, -0.34, 8, 1.6, '#7aaa7a', false);
    [[-0.3, 22], [0, 26], [0.3, 22]].forEach(([a, L], i) => {
      g.save(); g.rotate(a);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L); stroke(g, '#6a9a6a', 1.1);
      for (let k = 0; k < 6; k++) for (const sd of [-1, 1]) ell(g, sd * 1.6, -L + k * 2.2, 1.7, 1.4, (k + i) % 2 ? '#b08ae0' : '#9a70d0', rgba('#4a2a7a', 0.8), 0.4);
      ell(g, 0, -L - 1.4, 1.4, 1.6, '#c8a8f0', rgba('#4a2a7a', 0.8), 0.4);
      g.restore();
    });
    [[-3.4, 0.5], [3, -0.42]].forEach(([x, a]) => {
      g.save(); g.translate(x, -12.4); g.rotate(a);
      g.beginPath(); g.moveTo(-1.1, 0); g.quadraticCurveTo(-2.6, 6, -0.6, 12.4); g.lineTo(0.6, 12.4); g.quadraticCurveTo(2.2, 6, 1.1, 0); g.closePath(); g.fillStyle = lgrad(g, -2, 0, 2, 0, ['#6a4a3a', '#3a2418', '#1e1008']); g.fill(); stroke(g, INK, 0.7);
      g.beginPath(); g.moveTo(-0.6, 1.6); g.quadraticCurveTo(-1.5, 6, -0.4, 10.6); stroke(g, rgba('#c8a080', 0.6), 0.4);
      g.restore();
    });
  },
  dragonmelon(g) {                                // a striped melon in a dragon fruit's hot pink, with its green-tipped scales
    g.translate(16, 17);
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU14 + 0.2; leaf(g, Math.cos(a) * 8.6, Math.sin(a) * 7.4, a + 0.5, 6.4, 2.4, '#6ab84a', false); }
    const P = () => { g.beginPath(); g.ellipse(0, 0, 11.4, 10, 0, 0, TAU14); };
    P(); g.fillStyle = rgrad(g, 0, 0, 13, ['#ff8ac0', '#e83a8a', '#a81a5a'], -4, -4); g.fill();
    g.save(); P(); g.clip(); g.strokeStyle = rgba('#8a0a4a', 0.7); g.lineWidth = 1.5; for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(i * 4.4, 0, 1.6, 11, 0, 0, TAU14); g.stroke(); } g.restore();
    P(); stroke(g, INK, 0.9);
    [[-5.4, -2.4, 0.5], [3, -4, -0.2], [-1, 3.4, 0.3], [6.4, 2.6, -0.4]].forEach(([x, y, a]) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(-2.6, -1); g.quadraticCurveTo(0, -1.6, 2.6, -1); g.quadraticCurveTo(1.6, 2.6, 0, 4.4); g.quadraticCurveTo(-1.6, 2.6, -2.6, -1); g.closePath(); g.fillStyle = lgrad(g, 0, -1, 0, 4.4, ['#f66aa8', '#f66aa8', '#7ac850']); g.fill(); stroke(g, INK, 0.55);
      g.restore();
    });
    ell(g, -5, -5.6, 2.2, 1.3, 'rgba(255,255,255,0.5)');
  },
  junipepper(g) {                                 // one spiky sprig, blue juniper berries at one end and red peppercorns at the other
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-12, 12); g.quadraticCurveTo(-2, 2, 10, -11); stroke(g, INK, 2.2); stroke(g, '#6a4a2a', 1.2);
    for (let k = 0; k < 9; k++) { const [x, y] = gBend14(k / 8, -12, 12, -2, 2, 10, -11); for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + sd * 4 + 1.6, y + sd * 3.4 - 1.6); stroke(g, INK, 1.7); stroke(g, k % 2 ? '#4a8a5a' : '#5a9a6a', 0.9); } }
    [[-6.4, -3.4], [-1.4, -7.4], [-8, -9]].forEach(([x, y]) => { ball12(g, x, y, 3.6, '#3a5ab0'); for (let q = 0; q < 3; q++) { g.beginPath(); g.moveTo(x + 0.6, y + 0.8); g.lineTo(x + 0.6 + Math.cos(q * 2.1 + 0.5) * 1.3, y + 0.8 + Math.sin(q * 2.1 + 0.5) * 1.3); stroke(g, rgba('#c8d8f8', 0.8), 0.4); } });
    [[3.4, 5], [8, 2], [7.4, 8], [2.6, 10], [11, 6.4]].forEach(([x, y], k) => ball12(g, x, y, 2.5, k % 2 ? '#e02a2a' : '#f04a3a'));
  },
  peacherry(g) {                                  // a pair of little peaches on a cherry's long stalks
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-6, 2); g.quadraticCurveTo(-5, -8, 1, -13); g.moveTo(6.4, 3); g.quadraticCurveTo(5, -7, 1, -13); stroke(g, INK, 2); stroke(g, '#6a8a3a', 1);
    leaf(g, 1, -13, -0.2, 9.4, 3.2, '#4b9a3c');
    [[-6, 5.4, 7], [6.6, 6.4, 6.6]].forEach(([x, y, r]) => {
      g.beginPath(); g.arc(x, y, r, 0, TAU14); g.fillStyle = rgrad(g, x, y, r * 1.2, ['#ffd0a8', '#f8907a', '#e0506a'], x - r * 0.4, y - r * 0.45); g.fill(); stroke(g, INK, 0.9);
      g.beginPath(); g.moveTo(x - 0.6, y - r + 0.6); g.quadraticCurveTo(x - r * 0.4, y, x - 0.4, y + r - 1.4); stroke(g, rgba('#b03a4a', 0.6), 0.7);
      ell(g, x + r * 0.35, y - r * 0.45, r * 0.24, r * 0.16, 'rgba(255,255,255,0.6)');
    });
  },
  cocoamond(g) {                                  // a cocoa pod split open on a row of almonds
    g.translate(16, 16); g.rotate(-0.5);
    g.beginPath(); g.moveTo(-13.4, 0); g.lineTo(-15.4, 0.4); stroke(g, INK, 2.4); stroke(g, '#6a4a2a', 1.3);
    const P = () => { g.beginPath(); g.moveTo(-13.4, 0); g.bezierCurveTo(-9, -8.6, 7, -8.8, 13.6, 0); g.bezierCurveTo(7, 8.8, -9, 8.6, -13.4, 0); g.closePath(); };
    P(); g.fillStyle = lgrad(g, 0, -8, 0, 8, ['#c88a4a', '#8a5a3a', '#5a3420']); g.fill();
    g.save(); P(); g.clip(); for (const y of [-4.6, 4.6]) { g.beginPath(); g.moveTo(-14, y * 0.2); g.quadraticCurveTo(0, y * 1.8, 14, y * 0.2); stroke(g, rgba('#3a1e0e', 0.55), 0.7); } g.restore();
    P(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(0, -5.6, 9.4, 0); g.quadraticCurveTo(0, 5.6, -9, 0); g.closePath(); g.fillStyle = '#fbf0dc'; g.fill(); stroke(g, INK, 0.7);
    for (const x of [-4.8, 0.2, 5.2]) {
      g.beginPath(); g.moveTo(x - 2.3, 0); g.quadraticCurveTo(x - 1.4, -2.7, x + 2.5, 0); g.quadraticCurveTo(x - 1.4, 2.7, x - 2.3, 0); g.closePath(); g.fillStyle = lgrad(g, 0, -2.4, 0, 2.4, ['#d8a060', '#a8703a']); g.fill(); stroke(g, INK, 0.55);
      g.beginPath(); g.moveTo(x - 1.4, 0); g.lineTo(x + 1.4, 0); stroke(g, rgba('#6a3a14', 0.6), 0.35);
    }
  },
  wasacress(g) {                                  // a knobbly green wasabi stem with a head of watercress leaves
    g.translate(16, 17);
    [[-7, -8, -2.2], [7, -8, -0.95], [-2.4, -11.4, -1.8], [3.4, -11, -1.3], [-10, -3, -2.7], [10, -3.4, -0.45]].forEach(([x, y, a], k) => {
      g.beginPath(); g.moveTo(x * 0.25, -3); g.lineTo(x, y); stroke(g, INK, 1.7); stroke(g, '#8ad060', 0.9);
      ell(g, x + Math.cos(a) * 2, y + Math.sin(a) * 2, 4, 3.6, k % 2 ? '#4fa83a' : '#5eb848', shade('#4fa83a', -0.5), 0.7);
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 4.4, y + Math.sin(a) * 4.4); stroke(g, rgba('#c8f0a0', 0.7), 0.45);
    });
    rrect(g, -5.4, -4, 10.8, 17, 4.6); g.fillStyle = lgrad(g, -5.4, 0, 5.4, 0, ['#a8e070', '#7ad04a', '#4a9a2a']); g.fill(); stroke(g, INK, 0.9);
    for (let k = 0; k < 9; k++) { const x = (k % 3 - 1) * 3.2 + (Math.floor(k / 3) % 2 ? 1 : -0.6), y = -1 + Math.floor(k / 3) * 4.6 + (k % 2) * 1.2; g.beginPath(); g.arc(x, y, 1.5, 0.3, 2.9); stroke(g, rgba('#2e6a1a', 0.75), 0.6); ell(g, x, y - 0.6, 0.7, 0.5, '#c8f098'); }
    for (const x of [-2.4, 0, 2.4]) { g.beginPath(); g.moveTo(x, 13); g.lineTo(x * 1.6, 14.6); stroke(g, '#b8a880', 0.5); }
  },
  papyreed(g) {                                   // reeds, each ending in a papyrus's umbrella of fine rays
    g.translate(16, 31);
    leaf(g, -2, 0, -2.2, 12, 1.4, '#6a9a4a', false); leaf(g, 2, 0, -0.9, 12, 1.4, '#7aac56', false);
    [[-2.4, -0.2, 19], [2, 0.22, 17], [0, 0, 24]].forEach(([x, a, L], i) => {
      g.save(); g.translate(x, 0); g.rotate(a);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L); stroke(g, INK, 2); stroke(g, '#8aa85a', 1.1);
      for (let k = 0; k < 11; k++) {
        const q = -Math.PI / 2 + (k - 5) * 0.3, r = 6.6 - Math.abs(k - 5) * 0.3, ex = Math.cos(q) * r, ey = -L + Math.sin(q) * r * 0.7 + Math.abs(k - 5) * 0.5;
        g.beginPath(); g.moveTo(0, -L); g.quadraticCurveTo(Math.cos(q) * r * 0.6, -L + Math.sin(q) * r * 0.9, ex, ey); stroke(g, INK, 1.5); stroke(g, (k + i) % 2 ? '#c8b86a' : '#a8c060', 0.8);
        ell(g, ex, ey, 0.75, 0.75, '#e8d88a', rgba(INK, 0.6), 0.3);
      }
      g.restore();
    });
  },
  starberry(g) {                                  // golden berries, each one a five-pointed star
    g.translate(16, 17);
    leaf(g, 0, -9, -2.6, 9, 3.2, '#5a9a5a'); leaf(g, 0, -9, -0.5, 9, 3.2, '#68aa66');
    g.beginPath(); g.moveTo(0, -11); g.lineTo(0, -5); stroke(g, INK, 2); stroke(g, '#6a8a4a', 1);
    [[-5.6, 0.4, 7.2, 0.2], [6.2, 2.4, 6.6, -0.3], [0, 8.6, 5.6, 0.1]].forEach(([x, y, r, rot]) => {
      star14(g, x, y, r, rgrad(g, x, y, r, ['#fff4a0', '#f6d23a', '#d89a1a'], x - r * 0.3, y - r * 0.3), rot, 0.9);
      for (let k = 0; k < 5; k++) { const a = k / 5 * TAU14 - Math.PI / 2 + rot; ell(g, x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, r * 0.11, r * 0.11, rgba('#a86a0a', 0.6)); }
      ell(g, x, y, r * 0.16, r * 0.16, rgba('#a86a0a', 0.6)); ell(g, x - r * 0.2, y - r * 0.22, r * 0.16, r * 0.1, 'rgba(255,255,255,0.8)');
    });
  },
});

// ---------------------------------------------------------------- how they grow
// (0,0) is where the stem leaves the soil; up is -y. v runs 0..1; "ripe" is the plant ready to pick.
Object.assign(GRASSY, { whice: 1, amarley: 1, garlemon: 1, beetcane: 1, bamboflax: 1, papyreed: 1, pinecorn: 1, lotice: 1 });
Object.assign(SINGLE_PLANT, { orapple: 1, peacherry: 1, avolive: 1, cocoamond: 1, pomegrape: 1, bluefig: 1, passionhop: 1, kiwicumber: 1, tomango: 1, sunsame: 1, dragonmelon: 1, auberkin: 1, pinecorn: 1, junipepper: 1, starberry: 1, strawnana: 1, hibistea: 1, lotice: 1 });
Object.assign(REGROW_FROM, { lettupea: 0.42, kalp: 0.45, tomango: 0.46, chilime: 0.46, kiwicumber: 0.46, strawnana: 0.46, cottondelion: 0.4, dragonmelon: 0.46, lotice: 0.4, passionhop: 0.3, pomegrape: 0.46, bluefig: 0.46, cranquat: 0.46, lavanilla: 0.42, wasacress: 0.45, papyreed: 0.4, starberry: 0.46 });
Object.assign(GROW, {
  carrobeet(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 4), sh = ripe ? 1 : gPh(v, 0.5, 0.97), r = 1 + 3.1 * sh, cy = 1.2 - sh * 0.8, top = sh > 0 ? cy - r * 0.6 : 0;
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 0.3 + 0.55 * s), L = (4 + 12 * s) * (1 - 0.1 * Math.abs(i - (n - 1) / 2)), x = Math.cos(a), y = Math.sin(a);
      g.beginPath(); g.moveTo(0, top); g.lineTo(x * L * 0.5, top + y * L * 0.5); stroke(g, '#c2306a', 0.9);
      leaf(g, x * L * 0.3, top + y * L * 0.3, a, L * 0.75, 1.2 + 2.6 * s, i % 2 ? '#4f9a3a' : '#5cab46', false);
      g.beginPath(); g.moveTo(x * L * 0.4, top + y * L * 0.4); g.lineTo(x * L * 0.95, top + y * L * 0.95); stroke(g, rgba('#e8487a', 0.8), 0.35);
    }
    if (sh > 0) {
      gCrown(g, 0, cy, r, mix('#f0b0c8', '#d8387a', gSm(sh)), ripe);
      if (r > 2.4) { g.beginPath(); g.ellipse(0, cy, r * 0.66, r * 0.5, 0, Math.PI * 1.1, Math.PI * 1.9); stroke(g, '#f28a2a', 0.8); }      // the first orange band
    }
  },
  whice(g, v, ripe) {
    gCereal(g, v, ripe, { n: 4, h: 22, green: '#8aaa4a', gold: '#d0b860', eg: '#a8c860', ec: '#f0cc5a', nod: 0.35, el: 7, awn: 2.4 });
    const pan = ripe ? 1 : gPh(v, 0.62, 0.92), gold = ripe ? 1 : gSm(gPh(v, 0.8, 1));
    if (pan <= 0) return;
    for (const sd of [-1, 1]) {                   // and from the same clump, two sprays of rice that bow under their pearls
      const x1 = sd * (7 + 3 * pan), y1 = -15 + 5 * pan;
      g.beginPath(); g.moveTo(sd * 0.8, 0); g.quadraticCurveTo(sd * 2, -22, x1, y1); stroke(g, mix('#8aaa4a', '#d0b860', gold), 0.8);
      for (let k = 0; k < 5; k++) { const [x, y] = gBend14(0.55 + k * 0.11, sd * 0.8, 0, sd * 2, -22, x1, y1); ell(g, x, y + 1.2 + (k % 2) * 0.8, 0.75 + 0.35 * pan, 1 + 0.5 * pan, mix('#b8d878', '#fbf6e4', gold), rgba('#8a7a4a', 0.8), 0.3); }
    }
  },
  spudnut(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), fl = gPh(v, 0.5, 0.62) * (1 - gPh(v, 0.76, 0.86)), tb = ripe ? 1 : gPh(v, 0.66, 0.98);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.1), L = (4 + 9 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.06), x = Math.cos(a) * L, y = Math.sin(a) * L;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y); stroke(g, '#6a9a44', 0.8);
      for (const t of [0.55, 1]) for (const d of [-1, 1]) { g.save(); g.translate(x * t, y * t); g.rotate(a + d * 0.9); ell(g, 1.4 + 0.9 * s, 0, 1.2 + 1.3 * s, 0.8 + 0.8 * s, (i + (d > 0 ? 1 : 0)) % 2 ? '#5a9a44' : '#68aa50', shade('#5a9a44', -0.45), 0.35); g.restore(); }      // a peanut's paired leaflets
    }
    if (fl > 0 && !ripe) [[-3.4, -6], [3, -8]].forEach(([x, y]) => gFlower(g, x * s, y * s, 2.2, '#f6d83a', '#e88a1a', fl, 4));
    if (tb > 0) [[-4.4, 1.2], [4.2, 1.4], [0, 2]].forEach(([x, y], k) => {
      if (tb <= k * 0.2) return;
      const r = 0.8 + 1.5 * tb;
      for (const d of [-0.7, 0.7]) ell(g, x + d * r, y, r, r * 0.85, '#c89a5a', INK, 0.45);
      g.beginPath(); g.moveTo(x - r, y - r * 0.5); g.lineTo(x + r, y + r * 0.5); g.moveTo(x + r, y - r * 0.5); g.lineTo(x - r, y + r * 0.5); stroke(g, rgba('#7a5226', 0.55), 0.3);
    });
  },
  gingersnip(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 2), sh = ripe ? 1 : gPh(v, 0.5, 0.97);
    for (let i = 0; i < n; i++) {                 // ginger's leafy canes
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, h = (6 + 16 * s) * (1 - Math.abs(rel) * 0.25), x = rel * 5, tx = x + rel * h * 0.5, m = Math.floor(h / 3.4);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(tx, -h); stroke(g, '#7aaa4a', 0.9);
      for (let k = 0; k < m; k++) { const t = (k + 1) / (m + 0.6), d = (k + i) % 2 ? 1 : -1; leaf(g, x + (tx - x) * t, -h * t, d > 0 ? -0.55 : Math.PI + 0.55, 3 + 4 * s, 0.9 + 0.5 * s, k % 2 ? '#5aa04a' : '#68ae56', false); }
    }
    if (sh > 0) {
      const r = 1 + 2.8 * sh;
      if (sh > 0.4) for (const d of [-1, 1]) ell(g, d * (r + 1.2 * sh), 1.4, 1.1 * sh + 0.4, 0.9 * sh + 0.3, '#e0c488', INK, 0.4);
      gCrown(g, 0, 1, r, mix('#f8f0d8', '#ecd9a0', gSm(sh)), ripe);
    }
  },
  cabbichoke(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), hd = ripe ? 1 : gPh(v, 0.42, 0.95), r = 1 + 5 * gSm(hd);
    for (let i = 0; i < n; i++) gTooth(g, 0, -0.6, gFan(i, n, 1.25), 4 + 8 * s, 1.4 + 1.8 * s, i % 2 ? '#5a9a6a' : '#68aa76');
    if (hd <= 0) return;
    const cy = -r * 0.85 - 0.6;
    ell(g, 0, cy, r, r * 0.95, '#6aa058', INK, 0.5);
    if (r > 2.6) [[-0.2, [-0.5, 0.5]], [0.35, [-0.8, 0, 0.8]], [0.9, [-0.45, 0.45]]].forEach(([yy, X], j) => X.forEach((x, i) => gScale14(g, x * r, cy + yy * r, r * 0.42, r * 0.8, (i + j) % 2 ? '#8fbf6a' : '#a2cc7c', mix('#a2cc7c', '#8a5aa0', hd), 0.35)));
  },
  lettupea(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 5), pod = ripe ? 1 : gPh(v, 0.62, 0.96);
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.2), L = 2.4 + 5.4 * s, x = Math.cos(a) * L, y = -1 + Math.sin(a) * L * 0.8, r = 2 + 2.8 * s;
      blob(g, x, y, r, i % 2 ? '#8ccc54' : '#9ad860', 0.3, -0.25); g.beginPath(); g.arc(x, y, r, a - 1.2, a + 1.2); stroke(g, rgba('#3a7a1e', 0.7), 0.35);
    }
    if (s > 0.5) blob(g, 0, -2.4 * s, 1.4 + 2 * s, '#c8ec8a', 0.3, -0.15);
    if (s > 0.6) for (const sd of [-1, 1]) {      // a pea's tendrils, feeling for something to climb
      const h = 9 * gPh(s, 0.6, 1);
      g.beginPath(); g.moveTo(sd * 2, -4); g.quadraticCurveTo(sd * 5, -6 - h * 0.6, sd * 6.4, -5 - h); stroke(g, '#6ab84a', 0.6);
      g.beginPath(); g.arc(sd * 7.5, -5.6 - h, 1.1, 0.5, 5.6); stroke(g, '#8ad060', 0.45);
    }
    if (pod > 0) [[-6.4, -6.6, -0.5], [6.6, -7.6, 0.4], [-5.4, -11, -0.2]].forEach(([x, y, a], k) => {
      const q = gPh(pod, k * 0.15, 0.6 + k * 0.15); if (q <= 0) return;
      const L = 1 + 3.4 * q;
      g.save(); g.translate(x, y); g.rotate(Math.PI / 2 + a);
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.6, -1.3 * q - 0.3, L * 1.3, 0); g.quadraticCurveTo(L * 0.6, 1.1 * q + 0.3, 0, 0); g.fillStyle = mix('#b8e880', '#6ab83a', q); g.fill(); stroke(g, INK, 0.35);
      g.restore();
    });
  },
  beetcane(g, v, ripe) {
    const s = gFol(v), h = 4 + 20 * gSm(gPh(v, 0.16, 0.8)), sh = ripe ? 1 : gPh(v, 0.5, 0.97), col = mix('#a8c860', '#c070b0', ripe ? 1 : gSm(gPh(v, 0.45, 0.9)));
    for (const [x, lean, q] of [[-1.8, -0.1, 0.84], [1.6, 0.08, 1]]) {
      const hh = h * q, tx = x + Math.sin(lean) * hh, ty = -Math.cos(lean) * hh, m = 2 + Math.round(s * 2);
      gCane14(g, x, hh, 1.5 + 0.8 * s, col, lean);
      for (let k = 0; k < m; k++) leaf(g, tx, ty + k * 1.2, -Math.PI / 2 + (k % 2 ? 1 : -1) * (0.5 + k * 0.22), 5 + 6 * s, 1 + 0.5 * s, k % 2 ? '#6aa84a' : '#78b656', false);
    }
    if (sh > 0) gCrown(g, 0, 1.2, 1 + 3 * sh, mix('#f4e8e0', '#fbf6ee', sh), ripe);       // the white beet it grows from
  },
  strawnana(g, v, ripe) {
    const s = gFol(v), h = 3 + 13 * s, n = 2 + Math.round(s * 3);
    g.beginPath(); g.moveTo(-1.2 - s, 0); g.lineTo(-0.7, -h); g.lineTo(0.7, -h); g.lineTo(1.2 + s, 0); g.closePath(); g.fillStyle = lgrad(g, -2, 0, 2, 0, ['#a8c870', '#7aa848', '#4f8a2e']); g.fill(); stroke(g, INK, 0.5);
    for (let i = 0; i < n; i++) {                 // a banana's great paddles of leaf
      const a = gFan(i, n, 1.15), L = 5 + 9 * s, w = 2 + 1.8 * s;
      g.save(); g.translate(0, -h); g.rotate(a);
      g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * 0.3, -w, L * 0.9, -w * 0.9, L, 0); g.bezierCurveTo(L * 0.9, w * 0.9, L * 0.3, w, 0, 0); g.fillStyle = i % 2 ? '#4f9a3e' : '#5cab4a'; g.fill(); stroke(g, shade('#4f9a3e', -0.45), 0.45);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(L * 0.92, 0); stroke(g, rgba('#c8e8a0', 0.7), 0.4);
      g.restore();
    }
    const o = { p: '#ffffff', m: '#f2d23a', fs: 2.4, r: 1, g: '#c8dc7a', mid: '#f8c040', c: '#f2503a', draw(g2, x, y, r, col, rp) {
      for (const d of [-1, 0, 1]) {
        g2.save(); g2.translate(x, y); g2.rotate(d * 0.5);
        g2.beginPath(); g2.moveTo(-0.9 * r, 0); g2.quadraticCurveTo(-2.4 * r, 3.4 * r, -0.4 * r, 6.2 * r); g2.lineTo(0.4 * r, 6 * r); g2.quadraticCurveTo(-0.2 * r, 3 * r, 0.9 * r, 0); g2.closePath(); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.4);
        if (rp > 0.6) ell(g2, -0.1 * r, 5.7 * r, 0.5 * r, 0.5 * r, '#f8d040');
        g2.restore();
      }
    } };
    if (s >= 0.75) [[5.4, -h + 1.4], [-6, -h + 2.6]].forEach(([x, y], k) => gSet(g, x, y, gK(v, k, 2), ripe, o));
  },
  garlemon(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 4), sh = ripe ? 1 : gPh(v, 0.5, 0.97), bl = gPh(v, 0.5, 0.64) * (1 - gPh(v, 0.8, 0.9));
    for (let i = 0; i < n; i++) leaf(g, (i - (n - 1) / 2) * 0.6, -0.6, gFan(i, n, 0.7), (6 + 12 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.1), 1 + 0.6 * s, i % 2 ? '#6aa85a' : '#7ab868', false);
    if (bl > 0 && !ripe) { g.beginPath(); g.moveTo(0, -1); g.lineTo(0.6, -17 * s); stroke(g, '#7ab868', 0.7); gFlower(g, 0.6, -17 * s - 1, 2.8, '#ffffff', '#f6d83a', bl, 5); }      // a lemon blossom on a garlic scape
    if (sh > 0) {
      const r = 1 + 3.2 * sh;
      gCrown(g, 0, 1, r, mix('#f6f0d0', '#f2e46a', gSm(sh)), ripe);
      if (r > 2.6) for (const d of [-0.45, 0, 0.45]) { g.beginPath(); g.moveTo(d * r * 0.4, 1 - r * 0.8); g.quadraticCurveTo(d * r * 1.3, 1 - r * 0.4, d * r * 1.5, 1); stroke(g, rgba('#a89020', 0.6), 0.3); }
    }
  },
  tomango(g, v, ripe) {
    const s = gFol(v), h = 4 + 23 * s;
    gPost(g, -1.6, 28, 1.6);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(1.6, -h * 0.5, 0, -h); stroke(g, INK, 2); stroke(g, '#4a8a2a', 1.2);
    for (let k = 0; k < Math.floor(h / 4); k++) { const sd = k % 2 ? 1 : -1, y = -2.5 - k * 4; leaf(g, sd * 0.6, y, sd > 0 ? -0.3 : Math.PI + 0.3, 3.6 + 4.6 * Math.min(1, (h + y) / 9 + 0.25), 1.7, k % 3 ? '#4f9a3a' : '#5ca846'); }      // long mango leaves
    const o = { p: '#f6e0a0', m: '#e8a020', fs: 2.1, r: 1, g: '#8cba40', mid: '#f0b030', c: '#f2602a', draw(g2, x, y, r, col, rp) {
      g2.beginPath(); g2.moveTo(x - 0.6 * r, y - 0.6 * r); g2.bezierCurveTo(x + 2.4 * r, y - 1.6 * r, x + 3 * r, y + 2.6 * r, x + 0.4 * r, y + 4.6 * r); g2.bezierCurveTo(x - 2.6 * r, y + 4.6 * r, x - 2.6 * r, y + 0.4 * r, x - 0.6 * r, y - 0.6 * r); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.45);
      if (rp > 0.5) ell(g2, x + 1 * r, y + 1.6 * r, 0.9 * r, 1.3 * r, rgba('#e8302a', 0.55 * rp));
      for (const a of [-2.4, -1.57, -0.7]) leaf(g2, x - 0.4 * r, y - 0.6 * r, a, 1.6 * r + 0.4, 0.5, '#4f9a3a', false);
    } };
    [[4.6, -7], [-4.8, -10.5], [4.4, -15], [-4.2, -20]].forEach(([x, y], k) => { if (-y < h + 1) gSet(g, x, y, gK(v, k, 4), ripe, o); });
  },
  chilime(g, v, ripe) {
    gBush12(g, v, ripe, '#3f8a3a', { p: '#ffffff', m: '#f2e8a0', fs: 1.9, r: 1, g: '#5a9a2a', mid: '#8ad82a', c: '#8ad82a', draw(g2, x, y, r, col, rp) {
      g2.beginPath(); g2.moveTo(x + 0.8 * r, y + 2.6 * r); g2.quadraticCurveTo(x + 2.6 * r, y + 4.4 * r, x + 1 * r, y + 5.6 * r); g2.quadraticCurveTo(x + 1.2 * r, y + 4 * r, x - 0.4 * r, y + 3 * r); g2.closePath(); g2.fillStyle = mix(col, '#e8402a', rp); g2.fill(); stroke(g2, INK, 0.35);      // the tail colours first
      ell(g2, x, y + 1.6 * r, 1.9 * r + 0.2, 1.8 * r + 0.2, col, INK, 0.4);
      if (rp > 0.5) ell(g2, x - 0.6 * r, y + 1 * r, 0.5 * r, 0.35 * r, 'rgba(255,255,255,0.6)');
    } }, '#6a7a3a');
  },
  kiwicumber(g, v, ripe) {
    const s = gFol(v), h = 3 + 22 * s;
    [-9, 9].forEach(x => gPost(g, x, 26, 1.8));
    g.strokeStyle = '#8a6a42'; g.lineWidth = 0.8; for (const y of [-24, -16, -8]) { g.beginPath(); g.moveTo(-9, y); g.lineTo(9, y); g.stroke(); }
    g.beginPath(); g.moveTo(-8, 0); for (let y = 0; y <= h; y += 2) g.lineTo(Math.sin(y * 0.36 - 1.4) * 8, -y); stroke(g, '#6a8a3a', 1);
    for (let k = 0; k < Math.round(9 * s); k++) gHeart(g, -8 + (k % 3) * 8, -4 - Math.floor(k / 3) * 7, 2.6, k % 2 ? '#4f9a3a' : '#5aa846', k % 2 ? 0.4 : -0.4);      // a kiwi vine's heart-shaped leaves
    const o = { p: '#fbf6d8', m: '#e8c040', fs: 2.2, r: 1, g: '#a8c060', c: '#8a6a3a', draw(g2, x, y, r, col, rp) {
      rrect(g2, x - 1.3 * r - 0.2, y, 2.6 * r + 0.4, 6 * r + 0.6, 1.3 * r + 0.2); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.4);
      if (rp > 0.4) for (let k = 0; k < 4; k++) { g2.beginPath(); g2.moveTo(x - 1.2 * r, y + (1 + k * 1.3) * r); g2.lineTo(x - 1.9 * r, y + (0.7 + k * 1.3) * r); g2.moveTo(x + 1.2 * r, y + (1.4 + k * 1.3) * r); g2.lineTo(x + 1.9 * r, y + (1.1 + k * 1.3) * r); stroke(g2, rgba('#5a4020', 0.7), 0.25); }
    } };
    [[-4.4, -19], [4.6, -13], [-0.6, -8]].forEach(([x, y], k) => { if (-y < h) gSet(g, x, y, gK(v, k, 3), ripe, o); });
  },
  amarley(g, v, ripe) { gCereal(g, v, ripe, { n: 5, h: 21, green: '#8aa85a', gold: '#b8708a', eg: '#b8c870', ec: '#c8388a', nod: 0.6, el: 7, awn: 4.5 }); },
  passionhop(g, v, ripe) {
    const s = gFol(v), h = 3 + 27 * s;
    gPost(g, 0, 31, 2);
    g.beginPath(); g.moveTo(0, 0); for (let y = 0; y <= h; y += 1.2) g.lineTo(Math.sin(y * 0.75) * 2.3, -y); stroke(g, '#4a8a2a', 1.1);
    for (let k = 0; k < Math.floor(h / 4.2); k++) { const sd = k % 2 ? 1 : -1; gPalmate(g, sd, -2.4 - k * 4.2, sd > 0 ? -0.3 : Math.PI + 0.3, 5.6, k % 2 ? '#4f9a44' : '#5aa850', 3); }
    const o = { p: '#fbf6ff', m: '#7a3a9a', n: 10, fs: 3, r: 1, g: '#a8c870', mid: '#b88ac0', c: '#7a3a9a', draw(g2, x, y, r, col) {
      for (let k = 0; k < 7; k++) { const a = Math.PI + (k + 0.5) / 7 * Math.PI; g2.beginPath(); g2.moveTo(x, y - 1 * r); g2.lineTo(x + Math.cos(a) * 3.2 * r, y - 1 * r + Math.sin(a) * 2.2 * r); stroke(g2, k % 2 ? '#fbf6ff' : '#b070d0', 0.35); }      // the fringe stays on over the cone
      for (let j = 2; j >= 0; j--) for (const d of [[-0.8, 0, 0.8], [-0.55, 0.55], [0]][j]) ell(g2, x + d * 1.5 * r, y + (j * 1.5 - 0.2) * r, 1 * r + 0.2, 1.15 * r + 0.2, (j + (d > 0 ? 1 : 0)) % 2 ? col : shade(col, 0.18), rgba(INK, 0.6), 0.3);
    } };
    for (let k = 0; k < 5; k++) { const y = -6 - k * 4.6; if (-y < h) gSet(g, k % 2 ? 4.4 : -4.4, y, gK(v, k, 5), ripe, o); }
  },
  sunsame(g, v, ripe) {
    const s = gFol(v), h = 5 + 27 * gSm(gPh(v, 0.14, 0.7)), bud = gPh(v, 0.48, 0.6), open = gPh(v, 0.6, 0.82), seed = ripe ? 1 : gPh(v, 0.8, 1);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(2, -h / 2, 0.6, -h); stroke(g, INK, 2.7); stroke(g, '#5a9a44', 1.7);
    for (let k = 0; k < Math.floor(h / 6); k++) {
      const sd = k % 2 ? 1 : -1, y = -4 - k * 6;
      leaf(g, 0.9, y, sd > 0 ? -0.35 : Math.PI + 0.35, 4 + 5 * s, 1.5 + 1.2 * s, k % 2 ? '#5a9a44' : '#66a850');
      if (seed > 0 && k > 0) { g.save(); g.translate(0.9 - sd * 1.4, y + 1.6); g.rotate(-sd * 0.45); rrect(g, -0.9, -1.4 - 2.6 * seed, 1.8, 1.4 + 2.6 * seed, 0.8); g.fillStyle = mix('#8aba4a', '#c8c070', seed); g.fill(); stroke(g, INK, 0.35); g.restore(); }      // sesame pods in the leaf joints
    }
    if (bud <= 0) { leaf(g, 0.6, -h, -2.2, 3.5, 1.5, '#66a850'); leaf(g, 0.6, -h, -0.94, 3.5, 1.5, '#5a9a44'); return; }
    g.save(); g.translate(0.6, -h);
    if (open <= 0) { blob(g, 0, 0, 1.4 + 1.6 * bud, '#8ab040'); g.beginPath(); g.arc(0, 0, 1.4 + 1.6 * bud, 0, TAU14); stroke(g, INK, 0.4); g.restore(); return; }
    const pl = 1.2 + 4.2 * open, cr = 2 + 1.6 * open;
    for (let i = 0; i < 12; i++) { g.save(); g.rotate(i / 12 * TAU14); g.beginPath(); g.ellipse(0, -cr - pl * 0.45, 1.6, pl * 0.62, 0, 0, TAU14); g.fillStyle = i % 2 ? '#f6c82a' : '#fbd848'; g.fill(); stroke(g, shade('#f6c81a', -0.5), 0.4); g.restore(); }
    blob(g, 0, 0, cr, '#6a3e16', 0.3, -0.3); g.beginPath(); g.arc(0, 0, cr, 0, TAU14); stroke(g, INK, 0.5);
    if (seed > 0.3) for (let k = 0; k < 7; k++) { const d = cr * 0.6 * Math.sqrt((k + 1) / 7); ell(g, Math.cos(k * 2.4) * d, Math.sin(k * 2.4) * d, 0.5, 0.35, '#fbf2d0'); }
    g.restore();
  },
  kalp(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), bl = ripe ? 1 : gPh(v, 0.6, 0.95), C = ['#27786a', '#2f8a7a', '#38a08c'];
    for (let i = 0; i < n; i++) {
      const rel = i - (n - 1) / 2, ang = rel * 0.42, p = (0.35 + 0.9 * s) * (1 - Math.abs(rel) * 0.06);
      gKaleLeaf(g, ang, p, C[i % 3]);
      if (bl > 0 && i % 2 === 0) { const d = 14.4 * p * 0.4, x = Math.sin(ang) * d, y = -Math.cos(ang) * d; ell(g, x, y, 0.6 + 0.9 * bl, 0.7 + 1 * bl, '#c8b84a', INK, 0.3); }      // a kelp's floats swell on the ribs
    }
  },
  orapple(g, v, ripe) {
    gOrch(g, v, ripe, '#4b9a3c', { p: '#ffffff', m: '#f6e8a0', fs: 2.3, r: 2.4, g: '#7aaa4a', mid: '#f0c040', c: '#f08a2a', draw(g2, x, y, r, col, rp) {
      ell(g2, x, y, r, r * 0.95, col, INK, 0.45);
      if (rp > 0.6) ell(g2, x + r * 0.35, y + r * 0.2, r * 0.45, r * 0.5, rgba('#e02a2a', 0.5));
      g2.beginPath(); g2.moveTo(x, y - r * 0.8); g2.lineTo(x + 0.4, y - r - 0.8); stroke(g2, '#6a4a2a', 0.4);
    } }, '#7a5a3e', 6.8);
  },
  cottondelion(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), h = 3 + 15 * gSm(gPh(v, 0.3, 0.7));
    for (let i = 0; i < n; i++) gTooth(g, 0, -0.5, gFan(i, n, 1.25), 4 + 6 * s, 1.1 + 1.2 * s, i % 2 ? '#5a9a4a' : '#68aa56');
    if (h < 5) return;
    [[-0.3, 0.8, 0], [0.32, 0.7, 1], [0, 1, 2]].forEach(([lean, q, k]) => {
      const hh = h * q, tx = lean * hh, vk = gK(v, k, 3), bud = gPh(vk, 0.46, 0.56), open = gPh(vk, 0.56, 0.66), puff = ripe ? 1 : gPh(vk, 0.74, 0.96);
      g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(tx * 0.3, -hh * 0.6, tx, -hh); stroke(g, '#8ab86a', 0.8);
      if (puff > 0) {                             // the yellow flower shuts and comes back as a ball of cotton
        const r = 1.4 + 2.8 * puff;
        ell(g, tx, -hh, r, r, rgba('#ffffff', 0.5), rgba(INK, 0.4), 0.3);
        for (let j = 0; j < 8; j++) { const a = j / 8 * TAU14; blob(g, tx + Math.cos(a) * r * 0.66, -hh + Math.sin(a) * r * 0.66, r * 0.36, '#fbfbf2', 0.05, -0.12); }
        blob(g, tx, -hh, r * 0.4, '#ffffff', 0.05, -0.08);
      } else if (open > 0) gFlower(g, tx, -hh, 3, '#f6d83a', '#e8a820', open, 10);
      else if (bud > 0) ell(g, tx, -hh, 0.9, 1.3, '#8cc060', rgba(INK, 0.5), 0.3);
    });
  },
  bluefig(g, v, ripe) {
    const s = gBush12(g, v, ripe, '#4f9a46', null, '#8a7a6a');
    if (s > 0.35) [[-6, -9, -2.4], [6, -11, -0.7], [0, -16, -1.57]].forEach(([x, y, a], k) => gPalmate(g, x * s, y * s, a, 4.4 * s, k % 2 ? '#3f8a3a' : '#5aa852', 3));       // a fig's lobed leaves
    if (s >= 0.75) BUSH_SPOTS12.forEach(([x, y], k) => gSet(g, x * s, y * s, gK(v, k, 5), ripe, { p: '#e8f0c0', m: '#c8d080', fs: 1.6, r: 1, g: '#8aba5a', mid: '#8a8ad0', c: '#4a5ad8', draw: gPear12 }));
  },
  hibistea(g, v, ripe) {
    const s = gFol(v), P = [[0, -5], [-6, -6], [6, -6], [0, -11], [-3, -3], [4, -3]], n = Math.max(1, Math.ceil(s * P.length)), bl = ripe ? 1 : gPh(v, 0.62, 0.97);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -5 * s); stroke(g, INK, 1.6); stroke(g, '#6a5a3a', 0.9);
    for (let i = 0; i < n; i++) blob(g, P[i][0] * s, P[i][1] * s, 2.4 + 4 * s, i % 2 ? '#3f8a4a' : '#479452', 0.25, -0.3);
    for (let i = 0; i < Math.round(10 * s); i++) leaf(g, (hash2(i, 1, 14) - 0.5) * 18 * s, -3 - hash2(i, 2, 14) * 12 * s, hash2(i, 3, 14) * 6.28, 4 * s, 1.6 * s, i % 2 ? '#4f9a5a' : '#5aa866', false);
    [[-6.4, -8], [6, -10], [0, -14.4]].forEach(([x, y], k) => {
      const q = gPh(bl, k * 0.18, 0.55 + k * 0.18);
      if (q <= 0) { if (v > 0.5) ell(g, x * s, y * s, 0.9, 1.5, '#a82a4a', rgba(INK, 0.5), 0.3); return; }
      gFlower(g, x, y, 5.4, '#d82a5a', '#8a0a2a', q, 5); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1.6 * q, y - 2.4 * q); stroke(g, '#f6d03a', 0.7);
    });
  },
  pinecorn(g, v, ripe) {
    const s = gFol(v), n = 4 + Math.round(s * 6), cob = ripe ? 1 : gPh(v, 0.5, 0.95), gold = ripe ? 1 : gSm(gPh(v, 0.78, 1)), h = 4 + 8 * s;
    for (let i = 0; i < n; i++) leaf(g, 0, -1, gFan(i, n, 1.2), (7 + 11 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.05), 1 + 1.1 * s, i % 2 ? '#5a9a4a' : '#6aaa56', false);      // a pineapple's rosette of blades
    if (cob <= 0) return;
    g.beginPath(); g.moveTo(0, -1); g.lineTo(0, -h); stroke(g, INK, 2.6); stroke(g, '#6aa04a', 1.6);
    const rx = 1 + 3.6 * gSm(cob), ry = 1.4 + 5 * gSm(cob), cy = -h - ry * 0.8, col = mix('#9aca5a', '#f2c83a', gold);
    for (let k = 0; k < 5; k++) leaf(g, 0, cy - ry * 0.8, -Math.PI / 2 + (k - 2) * 0.45, (2 + 4.4 * cob) * (1 - Math.abs(k - 2) * 0.12), 0.7 + 0.6 * cob, k % 2 ? '#5a9a4a' : '#6ab05a', false);
    g.beginPath(); g.ellipse(0, cy, rx, ry, 0, 0, TAU14); g.fillStyle = rgrad(g, 0, cy, ry, [shade(col, 0.3), col, shade(col, -0.3)], -rx * 0.3, cy - ry * 0.3); g.fill();
    if (rx > 2.6) { g.save(); g.clip(); for (let j = 0; j < 7; j++) for (let i = -2; i <= 2; i++) ell(g, i * 2 + (j % 2 ? 1 : 0), cy - ry + 0.8 + j * ry * 0.3, 0.95, 0.75, null, rgba('#8a5a0a', 0.6), 0.3); g.restore(); }      // rows of kernels
    g.beginPath(); g.ellipse(0, cy, rx, ry, 0, 0, TAU14); stroke(g, INK, 0.55);
  },
  bamboflax(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(gPh(v, 0.2, 0.5) * 2), h = 5 + 20 * gSm(gPh(v, 0.14, 0.75)), fl = ripe ? 1 : gPh(v, 0.6, 0.8), gold = ripe ? 1 : gPh(v, 0.84, 1);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, x = rel * 6, hh = h * (1 - Math.abs(rel) * 0.2), lean = rel * 0.22, tx = x + Math.sin(lean) * hh, ty = -Math.cos(lean) * hh;
      for (let k = 1; k <= 2; k++) { const t = k / 3; leaf(g, x + (tx - x) * t, ty * t, (k + i) % 2 ? -0.6 : Math.PI + 0.6, 3 + 3 * s, 0.7 + 0.3 * s, '#8ab85a', false); }
      gCane14(g, x, hh, 1.2 + 0.5 * s, mix('#9ac860', '#c8c878', gold), lean);
      if (fl > 0) gFlower(g, tx, ty - 1.4, 3, '#6a9ad8', '#f6e060', fl, 5); else if (s > 0.5) ell(g, tx, ty - 0.8, 0.7, 1.1, '#8ab85a', rgba(INK, 0.5), 0.3);
    }
  },
  pomegrape(g, v, ripe) {
    const s = gFol(v), up = Math.min(1, s / 0.45), along = gPh(s, 0.45, 1);
    gPost(g, -11, 22); gPost(g, 11, 22); g.fillStyle = '#8a6a42'; g.fillRect(-12, -22, 24, 1.6);
    g.beginPath(); g.moveTo(-9.5, 0); g.quadraticCurveTo(-7.5, -10 * up, -9 + 1.5 * up, -20.5 * up); if (along > 0) g.quadraticCurveTo(-4, -22.5, -9 + 19 * along, -20.6); stroke(g, '#6a4a2a', 1 + 0.5 * s);
    for (let k = 0; k < Math.round(4 * up); k++) leaf(g, -8.6, -4 - k * 4.4, k % 2 ? -0.5 : Math.PI + 0.5, 4.5, 2.2, '#4f9a3a', false);
    for (let i = 0; i < Math.round(7 * along); i++) gPalmate(g, -9 + i * 3, -19.6 + (i % 2) * 1.6, Math.PI / 2 + (i % 2 ? 0.6 : -0.6), 5, i % 2 ? '#4f9a3a' : '#5ca846', 3);
    const o = { p: '#f0503a', m: '#f6d03a', fs: 2.2, r: 1, g: '#a8c870', mid: '#e88a8a', c: '#b01a4a', draw(g2, x, y, r, col) {
      g2.beginPath(); g2.moveTo(x - 0.8 * r, y + 5.6 * r); g2.lineTo(x - 1 * r, y + 7 * r); g2.lineTo(x, y + 6.2 * r); g2.lineTo(x + 1 * r, y + 7 * r); g2.lineTo(x + 0.8 * r, y + 5.6 * r); g2.closePath(); g2.fillStyle = shade(col, -0.3); g2.fill(); stroke(g2, INK, 0.3);      // a pomegranate's crown on the lowest berry
      for (const [dx, dy] of [[-1.1, 0], [1.1, 0.2], [0, 1.7], [-0.9, 3.2], [0.9, 3.4], [0, 4.9]]) ell(g2, x + dx * r, y + dy * r, 1.05 * r + 0.2, 1.05 * r + 0.2, col, rgba(INK, 0.7), 0.3);
    } };
    if (along > 0.4) [[-5, -18], [1, -17.4], [6.4, -18]].forEach(([x, y], k) => { if (-9 + 19 * along > x) gSet(g, x, y, gK(v, k, 3), ripe, o); });
  },
  cranquat(g, v, ripe) {
    gBush12(g, v, ripe, '#3f7a44', { p: '#ffffff', m: '#f2e8a0', fs: 1.7, r: 1.2, g: '#a8c860', mid: '#f8c040', c: '#f0502a', draw(g2, x, y, r, col, rp) {
      g2.beginPath(); g2.ellipse(x, y + r, 1.1 * r + 0.2, 1.6 * r + 0.2, 0.2, 0, TAU14); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.35);
      if (rp > 0.5) ell(g2, x - 0.35 * r, y + 0.4 * r, 0.3 * r, 0.45 * r, 'rgba(255,255,255,0.6)');
    } }, '#7a5a4a');
  },
  auberkin(g, v, ripe) {
    gVine(g, v, '#5a9a5a');
    const o = { p: '#c8a0e0', m: '#f6d03a', fs: 3.4, r: 1, g: '#7aa85a', mid: '#9a7ab0', c: '#6a3a8a', draw(g2, x, y, r, col) {
      const w = 0.25 + 0.75 * r;
      for (let i = -1; i <= 1; i++) { g2.beginPath(); g2.ellipse(x + i * 3 * w, y, 4 * w, 5.4 * w, 0, 0, TAU14); g2.fillStyle = lgrad(g2, x + i * 3 * w - 4 * w, 0, x + i * 3 * w + 4 * w, 0, [shade(col, 0.35), col, shade(col, -0.4)]); g2.fill(); stroke(g2, INK, 0.45); }
      for (let k = 0; k < 5; k++) leaf(g2, x, y - 4.8 * w, Math.PI / 2 + (k - 2) * 0.65, 3.4 * w, 1.1 * w, '#5a9a5a', false);       // the aubergine's cap
      g2.beginPath(); g2.moveTo(x, y - 4.8 * w); g2.lineTo(x + 1, y - 4.8 * w - 2.2); stroke(g2, '#5a7a2a', 1.5);
      ell(g2, x - 2.6 * w, y - 2 * w, 0.6 * w, 1.4 * w, 'rgba(255,255,255,0.45)');
    } };
    gSet(g, 1, -3, v, ripe, o);
    const f2 = gPh(v, 0.5, 0.6) * (1 - gPh(v, 0.68, 0.78)); if (f2 > 0 && !ripe) gFlower(g, -8, -5, 3, '#c8a0e0', '#f6d03a', f2);
  },
  lotice(g, v, ripe) {
    const s = gFol(v), pan = ripe ? 1 : gPh(v, 0.6, 0.92), pink = ripe ? 1 : gSm(gPh(v, 0.78, 1)), bud = gPh(v, 0.46, 0.6), open = ripe ? 1 : gPh(v, 0.6, 0.8);
    [[-5.4, 1, 6.4], [5.6, 0.4, 5.4]].forEach(([x, y, r], k) => {       // lotus pads lying on the wet ground
      const rr = r * s; if (rr < 1) return;
      g.beginPath(); g.moveTo(x, y); g.ellipse(x, y, rr, rr * 0.42, 0, 0.9 + k * 1.6, 0.9 + k * 1.6 + TAU14 - 0.5); g.closePath(); g.fillStyle = k ? '#6aaa5a' : '#5a9a50'; g.fill(); stroke(g, shade('#5a9a50', -0.45), 0.45);
    });
    const n = 2 + Math.round(s * 1), h = 5 + 16 * s;
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0.3, x1 = rel * (12 + 8 * pan), y1 = -h * (1 - Math.abs(rel) * 0.3) + pan * 8 * Math.abs(rel);
      leaf(g, rel * 2, 0, -Math.PI / 2 + rel * 1.3, h * 0.5, 0.9, '#6aaa5a', false);
      g.beginPath(); g.moveTo(rel * 2, 0); g.quadraticCurveTo(rel * 3, -h * 1.1, x1, y1); stroke(g, '#8aba6a', 0.8);
      if (pan > 0) for (let k = 0; k < 4; k++) { const [x, y] = gBend14(0.62 + k * 0.12, rel * 2, 0, rel * 3, -h * 1.1, x1, y1); ell(g, x, y + 1 + (k % 2) * 0.7, 0.7 + 0.5 * pan, 0.9 + 0.6 * pan, mix('#b8d878', '#f6c8d8', pink), rgba('#9a5a7a', 0.8), 0.3); }
    }
    if (bud > 0) {                                // and one lotus flower between them
      const y = -8 * bud - 2;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, y); stroke(g, '#7aaa5a', 0.8);
      if (open > 0) for (const d of [-0.9, 0.9, -0.45, 0.45, 0]) leaf(g, 0, y, -Math.PI / 2 + d * open * 1.2, 3 + 2.4 * open, 1.2, d ? '#f8a0c0' : '#fbc0d8', false);
      else ell(g, 0, y - 1, 1, 1.6, '#f8a0c0', rgba(INK, 0.5), 0.3);
    }
  },
  avolive(g, v, ripe) {
    gOrch(g, v, ripe, '#6a9a60', { p: '#fbf6d8', m: '#e8d870', fs: 1.8, r: 1, g: '#a8c060', mid: '#6a8a3a', c: '#4a5a2a', draw(g2, x, y, r, col, rp) {
      gPear12(g2, x, y, r * 0.9, col);
      if (rp > 0.5) ell(g2, x - 0.5 * r, y + 1.2 * r, 0.35 * r, 0.6 * r, 'rgba(255,255,255,0.35)');
    } }, '#8a7a62', 6.6);
  },
  lavanilla(g, v, ripe) {
    const s = gFol(v), up = gSm(gPh(v, 0.42, 0.68)), col = ripe ? 1 : gPh(v, 0.62, 1.0), pod = ripe ? 1 : gPh(v, 0.76, 0.98);
    blob(g, 0, -3 * s, 2.5 + 5.5 * s, '#6a9a6a', 0.25, -0.3);
    for (let i = 0; i < Math.round(6 * s); i++) leaf(g, (i - 2.5) * 1.6 * s, -3 * s, -Math.PI / 2 + (i - 2.5) * 0.38, 4 + 3 * s, 0.9, '#7aaa7a', false);
    if (up <= 0) return;
    for (let i = -3; i <= 3; i++) {
      const x = i * 2.4 * s, top = (-10 - (3 - Math.abs(i)) * 2.4) * up - 3 * (1 - up);
      g.beginPath(); g.moveTo(x * 0.5, -3); g.lineTo(x, top); stroke(g, '#6a9a6a', 0.7);
      for (let k = 0; k < 4; k++) { const lit = gPh(col, k * 0.2, k * 0.2 + 0.35); ell(g, x, top - k * 1.6 * up, 0.7 + 0.4 * lit, 0.7 + 0.3 * lit, mix('#8fae8a', k % 2 ? '#b08ae0' : '#c4a4f0', lit)); }
      if (pod > 0 && (i === -2 || i === 1 || i === 3)) { g.beginPath(); g.moveTo(x, top + 3); g.quadraticCurveTo(x + 1.6, top + 3 + 2.6 * pod, x + 0.8, top + 3 + 6 * pod); stroke(g, INK, 1.5); stroke(g, mix('#8aa85a', '#3a2418', pod), 0.8); }      // vanilla pods hang from the stems
    }
  },
  dragonmelon(g, v, ripe) {
    gVine(g, v, '#4f9a44');
    const o = { p: '#fbf6e0', m: '#f6d03a', fs: 3, r: 1, g: '#a8d880', mid: '#f0a0b8', c: '#e83a8a', draw(g2, x, y, r, col, rp) {
      const w = 0.22 + 0.78 * r;
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU14 + 0.3; leaf(g2, x + Math.cos(a) * 6.4 * w, y + Math.sin(a) * 4.8 * w, a + 0.5, 4 * w, 1.3 * w, '#6ab84a', false); }      // a dragon fruit's flaring scales
      g2.beginPath(); g2.ellipse(x, y, 8 * w, 6 * w, 0, 0, TAU14); g2.fillStyle = rgrad(g2, x, y, 8 * w, [shade(col, 0.3), col, shade(col, -0.25)], x - 2.5 * w, y - 2.5 * w); g2.fill();
      if (rp > 0.15) { g2.save(); g2.clip(); g2.strokeStyle = rgba('#8a0a4a', rp * 0.8); g2.lineWidth = 1.2 * w; for (let i = -2; i <= 2; i++) { g2.beginPath(); g2.ellipse(x + i * 3 * w, y, 1 * w, 7 * w, 0, 0, TAU14); g2.stroke(); } g2.restore(); }
      g2.beginPath(); g2.ellipse(x, y, 8 * w, 6 * w, 0, 0, TAU14); stroke(g2, INK, 0.6);
    } };
    gSet(g, 1, -3, v, ripe, o);
    const f2 = gPh(v, 0.5, 0.6) * (1 - gPh(v, 0.68, 0.78)); if (f2 > 0 && !ripe) gFlower(g, -9, -5, 2.6, '#fbf6e0', '#f6d03a', f2, 8);
  },
  junipepper(g, v, ripe) {
    const f = gFol(v), s = 0.2 + 0.8 * f, tiers = 1 + Math.floor(f * 3.99);
    for (let k = 0; k < tiers; k++) {
      const y = -4 - k * 5 * s, w = (11 - k * 2.4) * s;
      g.beginPath(); g.moveTo(-w, y); g.lineTo(0, y - 9 * s); g.lineTo(w, y); g.quadraticCurveTo(0, y + 3, -w, y);
      g.fillStyle = lgrad(g, 0, y - 9 * s, 0, y, ['#5a9a7a', '#3c6e52']); g.fill(); stroke(g, shade('#3c6e52', -0.4), 0.5);
      for (let q = 0; q < 5; q++) { const x = -w + (q + 0.5) * w * 0.4; g.beginPath(); g.moveTo(x, y + 1); g.lineTo(x + (q - 2) * 0.5, y + 2.6 * s + 1); stroke(g, '#4a8a5a', 0.5); }       // needles along the skirt
    }
    if (tiers < 4) return;
    const blue = { fs: 1.4, p: '#e8e8a0', m: '#c8c060', r: 1.4, g: '#8ab890', c: '#3a5ab0' }, red = { fs: 1.4, p: '#fbf6e0', m: '#c8c060', r: 1.05, g: '#a8c870', mid: '#f0a040', c: '#e02a2a' };
    for (let i = 0; i < 8; i++) gSet(g, (hash2(i, 1, 5) - 0.5) * 14 * (1 - hash2(i, 2, 5) * 0.6), -3 - hash2(i, 2, 5) * 14, gK(v, i, 8), ripe, i % 2 ? red : blue);
  },
  peacherry(g, v, ripe) {
    gOrch(g, v, ripe, '#4b9a3c', { p: '#fbd0e0', m: '#f6c8d8', fs: 2.3, r: 1, g: '#9aca5a', mid: '#f8d0a0', c: '#f8907a', draw(g2, x, y, r, col, rp) {
      for (const dx of [-1.3, 1.3]) {
        g2.beginPath(); g2.moveTo(x, y - 1.6); g2.lineTo(x + dx * r, y + 1.4 * r); stroke(g2, '#6a8a3a', 0.35);
        ell(g2, x + dx * r, y + 2.4 * r, 1.45 * r + 0.2, 1.45 * r + 0.2, col, INK, 0.4);
        if (rp > 0.5) ell(g2, x + dx * r + 0.4 * r, y + 2.7 * r, 0.6 * r, 0.6 * r, rgba('#e0506a', 0.55));
      }
    } }, '#6a3a2e', 6.8);
  },
  cocoamond(g, v, ripe) {
    gOrch(g, v, ripe, '#3f8a3a', { p: '#fbe8f0', m: '#f6d03a', fs: 1.8, r: 1, g: '#8aba5a', mid: '#e8b040', c: '#8a5a3a', draw(g2, x, y, r, col, rp) {
      g2.beginPath(); g2.ellipse(x, y + 1.8 * r, 1.4 * r + 0.2, 2.5 * r + 0.2, 0, 0, TAU14); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.4);
      if (rp > 0.75) { g2.beginPath(); g2.ellipse(x, y + 1.8 * r, 0.6 * r, 1.8 * r, 0, 0, TAU14); g2.fillStyle = '#fbf0dc'; g2.fill(); for (const d of [-0.9, 0, 0.9]) ell(g2, x, y + (1.8 + d) * r, 0.42 * r, 0.36 * r, '#b8803e'); }      // the pod splits and the almonds show
      else { g2.beginPath(); g2.moveTo(x, y - 0.4 * r); g2.lineTo(x, y + 4 * r); stroke(g2, rgba('#3a1e0e', 0.5), 0.3); }
    } }, '#6a5a4a', 7);
  },
  wasacress(g, v, ripe) {
    const s = gFol(v), n = 4 + Math.round(s * 5), st = ripe ? 1 : gPh(v, 0.5, 0.97), hh = 1 + 4.6 * st;
    for (let i = 0; i < n; i++) {
      const a = gFan(i, n, 1.2), L = (4 + 8 * s) * (0.8 + 0.2 * ((i * 5) % 3) / 2), x = Math.cos(a) * L, y = -hh * 0.6 + Math.sin(a) * L;
      g.beginPath(); g.moveTo(0, -hh * 0.6); g.lineTo(x, y); stroke(g, '#8ad060', 0.7);
      ell(g, x, y, 1.4 + 1.8 * s, 1.2 + 1.6 * s, i % 2 ? '#4fa83a' : '#5eb848', shade('#4fa83a', -0.45), 0.4);
    }
    if (st > 0) {                                 // the wasabi stem thickens under the cress
      rrect(g, -1 - 1.1 * st, -hh, 2 + 2.2 * st, hh + 1, 1); g.fillStyle = lgrad(g, -2, 0, 2, 0, ['#a8e070', '#7ad04a', '#4a9a2a']); g.fill(); stroke(g, INK, 0.45);
      if (st > 0.5) for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(k % 2 ? 0.8 : -0.8, -hh + 1.2 + k * 1.5, 0.7, 0.3, 2.9); stroke(g, rgba('#2e6a1a', 0.75), 0.3); }
    }
  },
  papyreed(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 3), hd = ripe ? 1 : gPh(v, 0.55, 0.95), up = gSm(gPh(s, 0.3, 1));
    for (let i = 0; i < n; i++) leaf(g, (i - (n - 1) / 2) * 0.8, 0, gFan(i, n, 0.6), (6 + 12 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.06), 0.9 + 0.6 * s, i % 2 ? '#6a9a4a' : '#7aac56', false);
    if (up <= 0) return;
    [[-2.4, -0.14, 24], [2.6, 0.16, 20], [0.2, 0.02, 27]].forEach(([x, a, L], j) => {
      const LL = L * up;
      g.save(); g.translate(x, 0); g.rotate(a);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -LL); stroke(g, INK, 1.5); stroke(g, '#8aa85a', 0.8);
      if (hd > 0) for (let k = 0; k < 9; k++) {   // the umbrella opens ray by ray
        const q = -Math.PI / 2 + (k - 4) * 0.36, r = (1.4 + 4.6 * gSm(hd)) * (1 - Math.abs(k - 4) * 0.04);
        g.beginPath(); g.moveTo(0, -LL); g.quadraticCurveTo(Math.cos(q) * r * 0.6, -LL + Math.sin(q) * r * 0.95, Math.cos(q) * r, -LL + Math.sin(q) * r * 0.7 + Math.abs(k - 4) * 0.35 * hd); stroke(g, mix('#a8c860', (k + j) % 2 ? '#c8b86a' : '#d8c880', hd), 0.5);
      }
      g.restore();
    });
  },
  starberry(g, v, ripe) {
    gBush12(g, v, ripe, '#5a9a5a', { p: '#ffffff', m: '#f2e8a0', fs: 1.8, r: 1, g: '#c8d870', mid: '#f8e080', c: '#f6d23a', draw(g2, x, y, r, col) { star14(g2, x, y + r, 2.3 * r + 0.3, col, 0, 0.35); } }, '#7a6a4a');
  },
});
;(window.__stage = window.__stage || []).push('art14.js loaded');
