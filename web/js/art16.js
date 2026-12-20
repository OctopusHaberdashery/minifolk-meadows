// Minifolk Meadows — art, part 16: everything that grows on Wobblefruit World. An icon for each of its 45 crops
// (a Minifolk made from one wears it as a head) and the way each plant grows from a seed to ripe. Nothing here
// came from Earth: roots wind like corkscrews, grain sets as beads of glass, fruit glows, blinks, rings, floats on
// a thread or wobbles like jelly, and the leaves are sea-teal, blue and violet rather than green.
'use strict';

// ---------------------------------------------------------------- pieces
const TAU16 = Math.PI * 2;
// a soft halo of light
function glow16(g, x, y, r, col, a) {
  g.beginPath(); g.arc(x, y, r, 0, TAU16); g.fillStyle = rgrad(g, x, y, r, [rgba(col, a == null ? 0.55 : a), rgba(col, 0)]); g.fill();
}
// a ball lit from inside
function orb16(g, x, y, r, col, lw, ink) {
  g.beginPath(); g.arc(x, y, r, 0, TAU16);
  g.fillStyle = rgrad(g, x, y, r, [shade(col, 0.75), shade(col, 0.25), col, shade(col, -0.32)], x - r * 0.3, y - r * 0.35); g.fill();
  stroke(g, ink || INK, lw == null ? 0.7 : lw);
}
// a fiddlehead: a line wound inward from (x, y), rolling over to the side dir
function curl16(g, x, y, r, dir, turns, col, lw, ink) {
  const cx = x + dir * r, n = Math.max(4, Math.ceil(turns * 14));
  g.beginPath();
  for (let k = 0; k <= n; k++) { const t = k / n, a = dir > 0 ? Math.PI + t * turns * TAU16 : -t * turns * TAU16, d = r * (1 - 0.85 * t); g.lineTo(cx + Math.cos(a) * d, y + Math.sin(a) * d); }
  if (ink) stroke(g, INK, lw + 0.9);
  stroke(g, col, lw);
}
// a spiral wound out from its middle
function spiral16(g, x, y, r, turns, col, lw, a0) {
  const n = Math.max(4, Math.ceil(turns * 14));
  g.beginPath();
  for (let k = 0; k <= n; k++) { const t = k / n, a = (a0 || 0) + t * turns * TAU16; g.lineTo(x + Math.cos(a) * r * t, y + Math.sin(a) * r * t); }
  stroke(g, col, lw);
}
// a crystal shard standing on (x, y): w is half its width
function shard16(g, x, y, h, w, col, ang, lw) {
  const sh = Math.min(w * 1.3, h * 0.6); lw = lw == null ? 0.6 : lw;
  g.save(); g.translate(x, y); g.rotate(ang || 0);
  g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h + sh); g.lineTo(0, -h); g.lineTo(w, -h + sh); g.lineTo(w, 0); g.closePath();
  g.fillStyle = lgrad(g, -w, 0, w, 0, [shade(col, 0.6), col, shade(col, -0.28)]); g.fill(); stroke(g, INK, lw);
  g.beginPath(); g.moveTo(-w * 0.3, 0); g.lineTo(-w * 0.3, -h + sh * 1.05); g.lineTo(0, -h); stroke(g, 'rgba(255,255,255,0.75)', lw * 0.7);
  g.restore();
}
// a star of n points; q is how deep the notches go
function star16(g, x, y, r, n, q, fill, rot, lw, ink) {
  g.beginPath(); for (let k = 0; k < n * 2; k++) { const a = k / (n * 2) * TAU16 - Math.PI / 2 + (rot || 0), d = k % 2 ? r * q : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.closePath();
  g.fillStyle = fill; g.fill(); if (lw) stroke(g, ink || INK, lw);
}
// a four-pointed glint
function glint16(g, x, y, r, col) {
  g.beginPath(); g.moveTo(x, y - r); g.quadraticCurveTo(x, y, x + r, y); g.quadraticCurveTo(x, y, x, y + r); g.quadraticCurveTo(x, y, x - r, y); g.quadraticCurveTo(x, y, x, y - r);
  g.fillStyle = col || '#ffffff'; g.fill();
}
// a plume: a soft feather whose colour runs along it
function plume16(g, x, y, ang, len, wid, cols, barbs) {
  g.save(); g.translate(x, y); g.rotate(ang);
  g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(len * 0.2, -wid * 1.3, len * 0.8, -wid, len, 0); g.bezierCurveTo(len * 0.8, wid, len * 0.2, wid * 1.3, 0, 0);
  g.fillStyle = lgrad(g, 0, 0, len, 0, cols); g.fill(); stroke(g, shade(cols[0], -0.5), 0.5);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(len * 0.92, 0);
  if (barbs) for (let k = 1; k <= barbs; k++) { const d = len * k / (barbs + 1), w = wid * 0.7 * Math.sin(k / (barbs + 1) * Math.PI); g.moveTo(d, 0); g.lineTo(d + len * 0.07, -w); g.moveTo(d, 0); g.lineTo(d + len * 0.07, w); }
  stroke(g, 'rgba(255,255,255,0.6)', 0.4);
  g.restore();
}
// a leaf with a wave running down it
function wavy16(g, x, y, ang, len, wid, col) {
  const P = [];
  for (let k = 0; k <= 10; k++) { const t = k / 10; P.push([len * t, Math.sin(t * TAU16) * wid * 0.45, Math.sin(t * Math.PI) * wid]); }
  g.save(); g.translate(x, y); g.rotate(ang);
  g.beginPath(); P.forEach(([px, m, w]) => g.lineTo(px, m - w)); for (let k = 10; k >= 0; k--) g.lineTo(P[k][0], P[k][1] + P[k][2]); g.closePath();
  g.fillStyle = lgrad(g, 0, -wid, 0, wid, [shade(col, 0.22), col, shade(col, -0.25)]); g.fill(); stroke(g, shade(col, -0.5), 0.5);
  g.beginPath(); P.forEach(([px, m]) => g.lineTo(px * 0.94, m)); stroke(g, rgba(shade(col, 0.55), 0.75), 0.4);
  g.restore();
}
// a ruffled leaf standing up from (0, 0), its tip rolled over
function frill16(g, ang, p, col, curl) {
  const dk = shade(col, -0.5);
  g.save(); g.rotate(ang);
  g.beginPath(); g.moveTo(0, 0);
  for (let k = 0; k <= 6; k++) g.lineTo(-(Math.sin(k / 6 * Math.PI) * 4 + 0.6 + (k % 2) * 1.3) * p, -k * 2.4 * p);
  for (let k = 6; k >= 0; k--) g.lineTo((Math.sin(k / 6 * Math.PI) * 4 + 0.6 + (k % 2) * 1.3) * p, -k * 2.4 * p);
  g.closePath(); g.fillStyle = lgrad(g, -5 * p, 0, 5 * p, 0, [shade(col, 0.2), col, shade(col, -0.22)]); g.fill(); stroke(g, dk, 0.5);
  g.beginPath(); g.moveTo(0, -1); g.lineTo(0, -13.6 * p); stroke(g, rgba('#f0d8ff', 0.7), 0.5);
  if (curl) { curl16(g, 0, -14.2 * p, 1.9 * p * curl, ang >= 0 ? 1 : -1, 1.1, dk, 1.5 * p); curl16(g, 0, -14.2 * p, 1.9 * p * curl, ang >= 0 ? 1 : -1, 1.1, shade(col, 0.3), 0.8 * p); }
  g.restore();
}
// a hanging drop, its round end at (x, y)
function drop16(g, x, y, r, col, lw) {
  g.beginPath(); g.moveTo(x, y - 2.1 * r); g.bezierCurveTo(x + 0.3 * r, y - 1.1 * r, x + r, y - 0.5 * r, x + r, y + 0.1 * r); g.arc(x, y + 0.1 * r, r, 0, Math.PI); g.bezierCurveTo(x - r, y - 0.5 * r, x - 0.3 * r, y - 1.1 * r, x, y - 2.1 * r); g.closePath();
  g.fillStyle = rgrad(g, x, y, r * 1.6, [shade(col, 0.6), col, shade(col, -0.35)], x - r * 0.35, y - r * 0.3); g.fill(); stroke(g, INK, lw == null ? 0.7 : lw);
}
// a heart, its notch at the top, about r wide each way
function heart16(g, x, y, r) {
  g.beginPath(); g.moveTo(x, y + 1.05 * r); g.bezierCurveTo(x - 1.7 * r, y - 0.1 * r, x - 0.95 * r, y - 1.35 * r, x, y - 0.5 * r); g.bezierCurveTo(x + 0.95 * r, y - 1.35 * r, x + 1.7 * r, y - 0.1 * r, x, y + 1.05 * r); g.closePath();
}
// a flower bell hanging from (x, y)
function bell16(g, x, y, s, col, lw) {
  g.beginPath(); g.moveTo(x - 1.5 * s, y); g.bezierCurveTo(x - 3.4 * s, y + s, x - 2.6 * s, y + 5 * s, x - 5 * s, y + 7.4 * s); g.quadraticCurveTo(x, y + 9.6 * s, x + 5 * s, y + 7.4 * s); g.bezierCurveTo(x + 2.6 * s, y + 5 * s, x + 3.4 * s, y + s, x + 1.5 * s, y); g.closePath();
  g.fillStyle = lgrad(g, x - 5 * s, 0, x + 5 * s, 0, [shade(col, 0.45), col, shade(col, -0.3)]); g.fill(); stroke(g, INK, lw == null ? 0.7 : lw);
}
// the head of an orbleaf: two blue husk leaves closed round a core of light; r is its half-height
function orbHead16(g, x, y, r, lw) {
  const k = r / 10.5, c0 = '#3a6ac8', c1 = '#5a8ae0';
  g.save(); g.translate(x, y); g.scale(k, k);
  g.beginPath(); g.ellipse(0, -0.5, 5.6, 10, 0, 0, TAU16); g.fillStyle = rgrad(g, 0, -1, 10, ['#ffffff', '#eaf8ff', '#9ad0ff']); g.fill();
  for (const sd of [-1, 1]) {
    g.beginPath(); g.moveTo(sd * -1, -11.5); g.bezierCurveTo(sd * 16, -9, sd * 14, 9, sd * 1, 10); g.bezierCurveTo(sd * 7.4, 5, sd * 6.6, -6, sd * -1, -11.5); g.closePath();
    g.fillStyle = lgrad(g, 0, 0, sd * 12, 0, [sd > 0 ? c0 : c1, sd > 0 ? shade(c0, -0.25) : shade(c1, 0.25)]); g.fill(); stroke(g, INK, (lw || 0.9) / k);
    g.beginPath(); g.moveTo(sd * 4.5, -8.4); g.bezierCurveTo(sd * 11.6, -5, sd * 10.6, 6, sd * 3.6, 8.4); stroke(g, rgba('#d8ecff', 0.55), 0.5 / k);
  }
  g.restore();
}
// a wobblefruit: a see-through dome of jelly standing on (x, y), R high, its seeds showing
function jelly16(g, x, y, R, col, lw, seeds) {
  const k = R / 23;
  g.save(); g.translate(x, y); g.scale(k, k);
  const P = () => { g.beginPath(); g.moveTo(-11.5, -2.6); g.bezierCurveTo(-12.8, -15, -7, -23, 0, -23); g.bezierCurveTo(7, -23, 12.8, -15, 11.5, -2.6); g.quadraticCurveTo(11.6, 0, 8.6, 0); g.quadraticCurveTo(0, 1.6, -8.6, 0); g.quadraticCurveTo(-11.6, 0, -11.5, -2.6); g.closePath(); };
  P(); g.fillStyle = rgrad(g, 0, -10, 14, [rgba(shade(col, 0.8), 0.95), rgba(shade(col, 0.3), 0.9), rgba(col, 0.92), rgba(shade(col, -0.35), 0.95)], -4, -15); g.fill();
  if (seeds) {
    g.beginPath(); g.moveTo(-6, -3); g.bezierCurveTo(-6.6, -11, -3.6, -16, 0, -16); g.bezierCurveTo(3.6, -16, 6.6, -11, 6, -3); stroke(g, 'rgba(255,255,255,0.6)', 0.7);
    [[-2.6, -6], [2.6, -6.4], [0, -10.4], [-3.4, -11], [3.4, -11.4]].forEach(([sx, sy], i) => { g.beginPath(); g.ellipse(sx, sy, 0.9, 1.5, (i - 2) * 0.3, 0, TAU16); g.fillStyle = rgba(shade(col, -0.6), 0.75); g.fill(); });
  }
  P(); stroke(g, INK, (lw || 0.9) / k);
  g.beginPath(); g.ellipse(-5.4, -15.4, 1.9, 3.4, 0.5, 0, TAU16); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  g.restore();
}
// a cap of living crystal, cut in facets: w is half its width, its brim at (x, y)
function gem16(g, x, y, w, h, col, lw) {
  const F = [[[-1, 0], [-0.62, -0.72], [-0.36, 0.14]], [[-0.62, -0.72], [0, -1], [-0.36, 0.14]], [[0, -1], [0.36, 0.14], [-0.36, 0.14]], [[0, -1], [0.62, -0.72], [0.36, 0.14]], [[0.62, -0.72], [1, 0], [0.36, 0.14]]];
  const C = [shade(col, 0.45), col, shade(col, 0.7), shade(col, -0.15), shade(col, -0.38)];
  F.forEach((T3, i) => { g.beginPath(); T3.forEach(([px, py]) => g.lineTo(x + px * w, y + py * h)); g.closePath(); g.fillStyle = C[i]; g.fill(); stroke(g, rgba(INK, 0.55), (lw || 0.6) * 0.6); });
  g.beginPath(); [[-1, 0], [-0.62, -0.72], [0, -1], [0.62, -0.72], [1, 0], [0.36, 0.14], [-0.36, 0.14]].forEach(([px, py]) => g.lineTo(x + px * w, y + py * h)); g.closePath(); stroke(g, INK, lw || 0.6);
}
// a pale post, the kind the settlers cut from crystal reed
function post16(g, x, h, w) { g.fillStyle = lgrad(g, x - w / 2, 0, x + w / 2, 0, ['#e0dcf0', '#b8b0d0', '#8a82a8']); g.fillRect(x - w / 2, -h, w, h); g.strokeStyle = INK; g.lineWidth = 0.5; g.strokeRect(x - w / 2, -h, w, h); }
// a runner creeping out along the ground both ways from the root; returns a function giving points along it
function vine16(g, v, leafCol, stemCol) {
  const s = gFol(v), L = 4 + 24 * s;
  const P = t => { const u = 1 - t; return [u * u * u * -14 + 3 * u * u * t * -6 + 3 * u * t * t * 2 + t * t * t * 14, u * u * u * 2 + 3 * u * u * t * -4 + 3 * u * t * t * 4 + t * t * t * -2]; };
  const t0 = 0.5 - L / 56, t1 = 0.5 + L / 56;
  g.beginPath(); for (let i = 0; i <= 12; i++) { const q = P(t0 + (t1 - t0) * i / 12); if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } stroke(g, stemCol, 1.3);
  const n = 1 + Math.round(s * 4);
  for (let i = 0; i < n; i++) { const q = P(n > 1 ? t0 + (t1 - t0) * i / (n - 1) : 0.5); blob(g, q[0], q[1] - 3 - (i % 2) * 2, 2 + 2.6 * s, i % 2 ? leafCol : shade(leafCol, 0.1), 0.3, -0.25); }
  if (s > 0.45) { const q = P(t1); curl16(g, q[0], q[1] - 0.6, 1.5, 1, 1.2, shade(leafCol, 0.2), 0.5); }
  return P;
}
const RAINBOW16 = ['#f06ad0', '#f8d84a', '#5ad8e8', '#8ae06a', '#b05af0', '#ff8a4a'];
const SHIMMER16 = ['#3ac8b0', '#7af0d0', '#f08ad8', '#8a6ae8'];

// ---------------------------------------------------------------- icons (32x32, centre 16,16)
Object.assign(ICON_DRAW, {
  whirlroot(g) {                                  // a corkscrew root wound down to a point, under two curled leaves
    g.translate(16, 16);
    for (const dir of [-1, 1]) {
      g.beginPath(); g.moveTo(dir * 0.8, -7); g.quadraticCurveTo(dir * 1.6, -11.4, dir * 4.4, -12); stroke(g, INK, 2.3); stroke(g, '#2fa89a', 1.3);
      curl16(g, dir * 4.4, -12, 3.1, dir, 1.15, '#3ac8b0', 1.3, true);
    }
    for (let k = 5; k >= 0; k--) {
      const y = -5.6 + k * 3.6, rx = 7.8 - k * 1.22, x = k % 2 ? 0.8 : -0.8;
      g.beginPath(); g.ellipse(x, y, rx, 2.8, -0.28, 0, TAU16); g.fillStyle = lgrad(g, -rx, 0, rx, 0, ['#ff9ac8', '#f0489a', '#a81a62']); g.fill(); stroke(g, INK, 0.85);
      g.beginPath(); g.ellipse(x - rx * 0.32, y - 0.9, rx * 0.3, 0.6, -0.28, 0, TAU16); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fill();
    }
  },
  glimgrain(g) {                                  // three arched stalks strung with beads of glass
    g.translate(16, 30);
    leaf(g, -1, -1, -2.75, 8, 1.6, '#4ab8a8', false); leaf(g, 1, -1, -0.4, 8, 1.6, '#3aa898', false);
    [[-1.5, -3, -19, -10.4, -13], [0, 0.6, -20, 1, -26.4], [1.5, 4, -20, 11, -14.4]].forEach(([x0, cx, cy, x2, y2]) => {
      g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(cx, cy, x2, y2); stroke(g, INK, 1.7); stroke(g, '#6ad0c8', 0.9);
      for (let k = 4; k >= 0; k--) {
        const [x, y] = gBend14(1 - k * 0.125, x0, 0, cx, cy, x2, y2), r = 2.5 - k * 0.2;
        ell(g, x, y, r, r, rgrad(g, x, y, r, ['#ffffff', '#d0f6fa', '#7ad0e0'], x - r * 0.3, y - r * 0.3), INK, 0.6); ell(g, x - r * 0.3, y - r * 0.35, r * 0.3, r * 0.25, 'rgba(255,255,255,0.95)');
      }
    });
  },
  knobstone(g) {                                  // a tuber that passes for a pebble: grey-violet, knobbly, one small sprout giving it away
    g.translate(16, 17);
    g.beginPath(); g.moveTo(5, -8); g.quadraticCurveTo(6, -12, 9, -13); stroke(g, INK, 1.9); stroke(g, '#3a9a8a', 1);
    leaf(g, 9, -13, -0.3, 5, 1.8, '#3ab8a0', false); leaf(g, 9, -13, -1.9, 4.4, 1.6, '#2f9a8a', false);
    [[-8.8, -3, 4.2], [8.2, -4.4, 4.6], [6.6, 6, 4], [-6.2, 6.4, 4.4], [-1, -8.2, 4]].forEach(([x, y, r]) => { ell(g, x, y, r, r * 0.9, rgrad(g, x, y, r, ['#c0c0dc', '#8a8ab0', '#5a5a80'], x - 1, y - 1.4), INK, 0.9); });
    ell(g, 0, 0.6, 10.2, 8.8, rgrad(g, 0, 0.6, 12, ['#d0d0e8', '#9a9abc', '#62628a'], -4, -4.4), INK, 0.9);
    ell(g, 0, 0.6, 9.6, 8.2, rgrad(g, 0, 0.6, 12, ['#d0d0e8', '#9a9abc', '#62628a'], -4, -4.4));
    for (let k = 0; k < 16; k++) ell(g, (hash2(k, 1, 161) - 0.5) * 16, 0.6 + (hash2(k, 2, 161) - 0.5) * 13, 0.55, 0.4, k % 3 ? rgba('#4a4a70', 0.55) : rgba('#f0f0ff', 0.6));
    [[-4, 2.4], [3.6, -1.6], [1, 5]].forEach(([x, y]) => { ell(g, x, y, 1.5, 1, '#5a5a80'); ell(g, x - 0.3, y - 0.4, 0.6, 0.35, '#c8c8e4'); });
    ell(g, -4.6, -4, 2.6, 1.3, 'rgba(255,255,255,0.45)');
  },
  fizzroot(g) {                                   // a pale root full of bubbles, some of them getting away
    g.translate(16, 18);
    for (const [a, L] of [[-2.3, 7.4], [-1.57, 8.6], [-0.9, 7.4]]) { const x = Math.cos(a) * L, y = -8 + Math.sin(a) * L; g.beginPath(); g.moveTo(0, -8); g.quadraticCurveTo(x * 0.3, y - 1, x, y); stroke(g, INK, 1.7); stroke(g, '#5ab89a', 0.9); ell(g, x, y, 1.6, 1.6, '#e8f0c0', INK, 0.6); }
    const P = () => { g.beginPath(); g.moveTo(-7.4, -4); g.quadraticCurveTo(0, -11, 7.4, -4); g.quadraticCurveTo(7.6, 5, 0.8, 12.2); g.quadraticCurveTo(0, 13.2, -0.8, 12.2); g.quadraticCurveTo(-7.6, 5, -7.4, -4); g.closePath(); };
    P(); g.fillStyle = lgrad(g, -7, 0, 7, 0, ['#fdffe8', '#e8f0c0', '#b4c488']); g.fill();
    g.save(); P(); g.clip();
    [[-3, -3, 2.4], [2.6, -1, 2.9], [-1.4, 3, 2], [2.4, 5, 1.5], [0, 8.4, 1.2], [-4.6, 1, 1.2], [4.8, -5.4, 1.4]].forEach(([x, y, r]) => { ell(g, x, y, r, r, 'rgba(255,255,255,0.55)', rgba('#6a9a7a', 0.9), 0.5); ell(g, x - r * 0.35, y - r * 0.35, r * 0.3, r * 0.25, '#ffffff'); });
    g.restore();
    P(); stroke(g, INK, 0.9);
    [[9.6, -7, 2.2], [12, -11.4, 1.5], [8.4, -12.4, 1]].forEach(([x, y, r]) => { ell(g, x, y, r, r, 'rgba(255,255,255,0.7)', rgba(INK, 0.75), 0.6); ell(g, x - r * 0.3, y - r * 0.3, r * 0.3, r * 0.25, '#ffffff'); });
  },
  orbleaf(g) {                                    // blue leaves closed round a core of light, floating clear of its own saucer
    g.translate(16, 16);
    glow16(g, 0, 0, 15, '#bfe0ff', 0.5);
    leaf(g, 0, 13.4, Math.PI + 0.22, 11, 2.6, '#3a7ac8', false); leaf(g, 0, 13.4, -0.22, 11, 2.6, '#4a8ad8', false);
    ell(g, 0, 11.4, 5, 1, rgba('#eaf8ff', 0.8));
    orbHead16(g, 0, -1.4, 10.5, 0.9);
    glint16(g, 0, -10.4, 2.2, '#ffffff');
  },
  shimfrond(g) {                                  // a fan of soft plumes that run from teal through pink to violet
    g.translate(16, 30);
    for (const i of [0, 4, 1, 3, 2]) { const rel = i / 4 - 0.5; plume16(g, 0, 0, gFan(i, 5, 0.95), 25 - Math.abs(rel) * 7, 4.6, [SHIMMER16[0], SHIMMER16[1], SHIMMER16[(i % 2) + 2], SHIMMER16[3 - (i % 2)]], 5); }
    glint16(g, -8.6, -15, 1.7, '#ffffff'); glint16(g, 7, -21, 1.4, '#ffffff');
  },
  sweetspire(g) {                                 // spires of crystal sugar, growing point-up from a ruff of blue leaves
    g.translate(16, 30);
    for (const a of [-2.85, -0.3, -2.45, -0.7]) leaf(g, 0, -1, a, 10, 2.2, a < -2 ? '#6a8ad8' : '#7a9ae4', false);
    shard16(g, -5, 0, 16, 3.3, '#f8c8f0', -0.34, 0.85); shard16(g, 5, 0, 17, 3.3, '#f0b8e8', 0.32, 0.85); shard16(g, 0, 0, 26, 4.4, '#fbd8f4', 0, 0.9);
    glint16(g, 3.4, -22, 2.1, '#ffffff'); glint16(g, -8.6, -12, 1.5, '#ffffff');
  },
  blipberry(g) {                                  // three berries on a kinked stem: one lit, two waiting their turn
    g.translate(16, 16);
    g.beginPath(); g.moveTo(1, -14); g.lineTo(-1.4, -10); g.lineTo(1.4, -7); g.lineTo(-5, -4); g.moveTo(1.4, -7); g.lineTo(5.6, -3.4); g.moveTo(1.4, -7); g.lineTo(0.6, 4); stroke(g, INK, 2); stroke(g, '#2f9a8a', 1);
    leaf(g, 1, -13.6, -0.25, 7, 2.2, '#3ab8a0', false);
    glow16(g, -6, 0, 10, '#ff8a9a', 0.75);
    [[6.2, 1, 5, 0], [0.6, 8.6, 4.8, 0], [-6, 0, 5.6, 1]].forEach(([x, y, r, lit]) => {
      orb16(g, x, y, r, lit ? '#ff5a6a' : '#b02a44', 0.9);
      g.beginPath(); g.arc(x, y, r * 0.55, 0, TAU16); stroke(g, lit ? 'rgba(255,255,255,0.85)' : rgba('#ff8a9a', 0.55), 0.7);
      if (lit) { ell(g, x, y, r * 0.3, r * 0.3, '#fff6f0'); for (const a of [-2.7, -1.9, -1.2]) { g.beginPath(); g.moveTo(x + Math.cos(a) * (r + 1.6), y + Math.sin(a) * (r + 1.6)); g.lineTo(x + Math.cos(a) * (r + 3.8), y + Math.sin(a) * (r + 3.8)); stroke(g, '#ff8a9a', 0.9); } }
    });
  },
  tangbulb(g) {                                   // a bulb of cloves with light showing at every seam, and a scape that winds
    g.translate(16, 18);
    glow16(g, 0, 2, 14.5, '#fff6a0', 0.5);
    g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(-1.4, -11, 2.4, -12.4); stroke(g, INK, 2.2); stroke(g, '#6aa8c8', 1.2);
    curl16(g, 2.4, -12.4, 2.7, 1, 1.2, '#7ab8d8', 1.2, true);
    for (const d of [-1.5, 1.5, -0.5, 0.5]) {
      g.beginPath(); g.ellipse(d * 4.3, 2.4 - Math.abs(d) * 0.3, 3.7, 9 - Math.abs(d) * 0.8, d * 0.17, 0, TAU16);
      g.fillStyle = lgrad(g, d * 4.3 - 3.7, 0, d * 4.3 + 3.7, 0, ['#fffbe0', '#f0e890', '#c8b84a']); g.fill(); stroke(g, INK, 0.85);
    }
    for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(d * 2.4, -5.4); g.quadraticCurveTo(d * 5.4, 2, d * 3.6, 10); stroke(g, '#ffffff', 1.1); stroke(g, '#fff6a0', 0.5); }
    ell(g, -5.6, -2, 1.2, 2.6, 'rgba(255,255,255,0.6)');
  },
  splorb(g) {                                     // a round fruit on a spring of a stalk, with the splat it is about to make
    g.translate(16, 16);
    ell(g, 0, 12.4, 10.4, 1.9, '#b02a72', INK, 0.7); ell(g, -12, 10.4, 1.2, 0.9, '#d83a8a', INK, 0.5); ell(g, 12.6, 9.4, 1, 0.8, '#d83a8a', INK, 0.5);
    g.beginPath(); g.moveTo(0, -6); for (let k = 0; k < 6; k++) g.lineTo(k % 2 ? -2.6 : 2.6, -7.4 - k * 1.3); g.lineTo(0, -15); stroke(g, INK, 2); stroke(g, '#3a9a7a', 1);
    const P = () => { g.beginPath(); g.ellipse(0, 2.8, 11.6, 9.6, 0, 0, TAU16); };
    P(); g.fillStyle = rgrad(g, 0, 2.8, 13, ['#ff9ad0', '#d83a8a', '#8a1456'], -4.4, -2); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.ellipse(1.8, 2.8, 11.6, 9.6, 0, -0.9, 0.9); stroke(g, rgba(INK, 0.4), 0.7);
    for (const [x, y] of [[4, 6], [-3, 8], [7, 1]]) ell(g, x, y, 1, 0.7, rgba('#8a1456', 0.6));
    ell(g, -5, -1.6, 3, 1.9, 'rgba(255,255,255,0.6)'); ell(g, -1, -3.6, 0.9, 0.6, 'rgba(255,255,255,0.8)');
  },
  zingthorn(g) {                                  // a hooked yellow thorn of a pod, spined along its back and throwing sparks
    g.translate(16, 16);
    for (let k = 0; k < 3; k++) leaf(g, -5.4, -9.6, -Math.PI / 2 + (k - 1) * 0.9 - 0.3, 6, 1.9, k % 2 ? '#6a5ac0' : '#5a4ab0', false);
    g.beginPath(); g.moveTo(-5.4, -9.6); g.lineTo(-6.4, -13.6); stroke(g, INK, 2.2); stroke(g, '#5a4ab0', 1.2);
    for (const t of [0.2, 0.4, 0.6, 0.8]) { const [x, y] = gBend14(t, -2, -11, 15, -6, 6, 12.4); g.beginPath(); g.moveTo(x - 1.4, y - 1.6); g.lineTo(x + 3.2, y - 1.4 + t * 2); g.lineTo(x - 0.6, y + 1.8); g.closePath(); g.fillStyle = '#f8c02a'; g.fill(); stroke(g, INK, 0.7); }
    g.beginPath(); g.moveTo(-8.4, -8); g.quadraticCurveTo(-5, -11.6, -2, -11); g.quadraticCurveTo(15, -6, 6, 12.4); g.quadraticCurveTo(5.6, 0, -8.4, -8); g.closePath();
    g.fillStyle = lgrad(g, -6, -10, 8, 10, ['#fffbb0', '#f8e02a', '#e09a0a']); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(-4, -8.4); g.quadraticCurveTo(7, -5, 6, 5); stroke(g, 'rgba(255,255,255,0.7)', 0.9);
    glint16(g, 6.4, 13.6, 2.6, '#fff6a0'); glint16(g, -8, 6, 2, '#fff6a0'); glint16(g, -3.4, 11.6, 1.3, '#ffffff');
    g.beginPath(); g.moveTo(-10.4, 1); g.lineTo(-8.4, 2.4); g.lineTo(-9.8, 3.6); g.lineTo(-7.4, 5); stroke(g, '#f8c02a', 0.7);
  },
  dewpipe(g) {                                    // three hollow pipes brimming with cold dew
    g.translate(16, 30);
    leaf(g, -2, -1, -2.9, 10, 2, '#2f9a8a', false); leaf(g, 2, -1, -0.24, 10, 2, '#3aa898', false);
    [[-7.4, 16, 6.2], [8.2, 13, 5.8], [0.4, 25, 7]].forEach(([x, h, w]) => {
      rrect(g, x - w / 2, -h, w, h, 1.4); g.fillStyle = lgrad(g, x - w / 2, 0, x + w / 2, 0, ['#a8f4d4', '#5ad0a0', '#2a8a6a']); g.fill(); stroke(g, INK, 0.85);
      for (let y = -5; y > -h + 3; y -= 5.4) { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); stroke(g, rgba('#1a5a4a', 0.6), 0.6); }
      ell(g, x, -h, w / 2, 1.9, '#1a5a4a', INK, 0.8); ell(g, x, -h + 0.3, w / 2 - 1.1, 1.1, '#b8ecff'); ell(g, x - 0.8, -h, 0.9, 0.4, '#ffffff');
    });
    drop16(g, 12.2, -17.6, 1.7, '#8ad8ff', 0.6);
  },
});
Object.assign(ICON_DRAW, {
  quillgrass(g) {                                 // a fan of stiff banded quills, each one tipped with a grain
    g.translate(16, 30);
    for (const i of [0, 6, 1, 5, 2, 4, 3]) {
      const a = gFan(i, 7, 0.86), L = 23 - Math.abs(i - 3) * 1.4;
      g.save(); g.rotate(a);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); stroke(g, INK, 2.1); stroke(g, '#f4e4fb', 1.1);
      g.beginPath(); g.moveTo(L * 0.1, 0); g.lineTo(L * 0.36, 0); g.moveTo(L * 0.62, 0); g.lineTo(L * 0.78, 0); stroke(g, '#7a8ad0', 1.1);
      g.beginPath(); g.ellipse(L + 1.4, 0, 2.7, 1.7, 0, 0, TAU16); g.fillStyle = i % 2 ? '#e0a8f0' : '#eec0f8'; g.fill(); stroke(g, INK, 0.7);
      g.restore();
    }
  },
  spiralbine(g) {                                 // a vine wound round its pole in even turns, hung with papery cones
    g.translate(16, 16);
    for (const y of [9, 2, -5, -12]) { g.beginPath(); g.moveTo(5, y - 3.4); g.quadraticCurveTo(0, y - 6.4, -5, y - 7); stroke(g, '#1e5a5a', 1.5); }
    rrect(g, -1.5, -14.6, 3, 29.4, 1.2); g.fillStyle = lgrad(g, -1.5, 0, 1.5, 0, ['#e8e4f4', '#b8b0d0', '#8a82a8']); g.fill(); stroke(g, INK, 0.7);
    for (const y of [13, 6, -1, -8]) { g.beginPath(); g.moveTo(-5, y); g.quadraticCurveTo(0, y + 1.4, 5, y - 3.4); stroke(g, INK, 3); stroke(g, '#3a9a9a', 1.8); }
    const cone = (x, y, s) => {
      g.beginPath(); g.moveTo(x, y - 4.6 * s); g.lineTo(x, y - 2 * s); stroke(g, '#3a9a9a', 0.9);
      for (let j = 3; j >= 0; j--) for (const d of (j === 3 ? [0] : j % 2 ? [-0.5, 0.5] : [-1, 0, 1])) {
        const px = x + d * [3.2, 3.6, 2.9, 0][j] * s, py = y + (j * 2.5 - 1.4) * s, c = (j + (d > 0 ? 1 : 0)) % 2 ? '#8ae06a' : '#a8f088';
        g.beginPath(); g.moveTo(px - 2.6 * s, py - 1.3 * s); g.quadraticCurveTo(px - 2.8 * s, py + 2.4 * s, px, py + 3.8 * s); g.quadraticCurveTo(px + 2.8 * s, py + 2.4 * s, px + 2.6 * s, py - 1.3 * s); g.closePath();
        g.fillStyle = lgrad(g, 0, py - 1.3 * s, 0, py + 3.8 * s, [shade(c, 0.3), c, shade(c, -0.25)]); g.fill(); stroke(g, INK, 0.6);
      }
    };
    cone(9, -4, 1.05); cone(-9, 4.6, 0.92);
    curl16(g, 5, -11.4, 2.2, 1, 1.2, '#5ac0b8', 0.8);
  },
  starwheel(g) {                                  // a wheel of curved orange blades round a spiral hub, turning to follow the suns
    g.translate(16, 16);
    g.beginPath(); g.arc(0, 0, 12.6, 0, TAU16); stroke(g, INK, 2.3); stroke(g, '#d88a1a', 1.2);
    for (let i = 0; i < 8; i++) {
      g.save(); g.rotate(i / 8 * TAU16);
      g.beginPath(); g.moveTo(0, -3.4); g.bezierCurveTo(4.8, -5, 5.8, -11, 1.2, -14.2); g.quadraticCurveTo(-1.8, -8, 0, -3.4); g.closePath();
      g.fillStyle = i % 2 ? '#f8a82a' : '#ffc85a'; g.fill(); stroke(g, INK, 0.75);
      g.restore();
    }
    orb16(g, 0, 0, 4.4, '#e07a1a', 0.8); spiral16(g, 0, 0, 3.4, 1.6, '#fff0b0', 0.8);
  },
  frillfern(g) {                                  // ruffled violet leaves, each rolling up at the tip
    g.translate(16, 30);
    g.save(); g.translate(-1.6, 0); frill16(g, -0.62, 1.22, '#6a3ab8', 1.25); g.restore();
    g.save(); g.translate(1.6, 0); frill16(g, 0.62, 1.22, '#7a4ac8', 1.25); g.restore();
    frill16(g, 0, 1.62, '#8a5ad8', 1.2);
  },
  bellfruit(g) {                                  // a sky-blue fruit shaped like a bell, clapper and all, ringing to itself
    g.translate(16, 16);
    g.beginPath(); g.moveTo(0, -8.4); g.quadraticCurveTo(0.4, -12, 2.6, -13.6); stroke(g, INK, 2.2); stroke(g, '#6a6a9a', 1.2);
    leaf(g, 1.6, -12, -0.3, 8, 2.8, '#3a8ab0');
    ell(g, 0, 12, 2.6, 2.6, rgrad(g, 0, 12, 2.6, ['#fff8d0', '#f8e08a', '#c8a03a'], -0.8, 11.2), INK, 0.8);
    g.beginPath(); g.moveTo(-2.4, -8.6); g.bezierCurveTo(-9.4, -7.6, -8, 3.4, -11.8, 8); g.lineTo(11.8, 8); g.bezierCurveTo(8, 3.4, 9.4, -7.6, 2.4, -8.6); g.closePath();
    g.fillStyle = lgrad(g, -11, 0, 11, 0, ['#d0fbff', '#5ad8e8', '#2a94b4']); g.fill(); stroke(g, INK, 0.9);
    ell(g, 0, 8, 11.8, 2.5, lgrad(g, -11, 0, 11, 0, ['#8ae8f4', '#3ab0c8', '#1e7a98']), INK, 0.85);
    ell(g, -4.2, -2, 1.4, 4, 'rgba(255,255,255,0.6)');
    for (const r of [14, 16]) { g.beginPath(); g.arc(0, 2, r, -0.62, -0.2); stroke(g, rgba('#3ab0c8', 0.9), 0.8); g.beginPath(); g.arc(0, 2, r, Math.PI + 0.2, Math.PI + 0.62); stroke(g, rgba('#3ab0c8', 0.9), 0.8); }
  },
  puffcloud(g) {                                  // a boll of fluff that has let go of its plant, all but one thread
    g.translate(16, 16);
    for (let k = 0; k < 4; k++) leaf(g, 0, 13, -Math.PI / 2 + (k - 1.5) * 0.85, 6.4, 1.9, k % 2 ? '#6a9ac8' : '#7aaad8', false);
    g.beginPath(); g.moveTo(0, 12); g.bezierCurveTo(-3, 9, 3, 7, 0, 3.6); stroke(g, '#4a6a98', 0.8);
    const B = [[-6.6, -2, 5.2], [6.6, -2, 5.2], [0, -7.4, 6.4], [-3.6, 1.6, 4.6], [3.8, 1.6, 4.6], [0, -2, 6]];
    B.forEach(([x, y, r]) => ell(g, x, y, r + 0.85, r + 0.85, INK));
    B.forEach(([x, y, r]) => blob(g, x, y, r, '#f8f6ff', 0.4, -0.1));
    ell(g, 0.6, 2.8, 8, 2.2, rgba('#a8a0e0', 0.4)); ell(g, -3.4, -8.6, 2.4, 1.4, 'rgba(255,255,255,0.9)');
  },
  voidberry(g) {                                  // berries so dark they drink the light, each with a thin bright ring round it
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-10, -12.4); g.quadraticCurveTo(-2, -12, 1, -6); stroke(g, INK, 2); stroke(g, '#4a6ab8', 1.1);
    leaf(g, -9, -12.6, 0.5, 8, 2.6, '#4a6ab8'); leaf(g, -2, -11, -0.55, 7.4, 2.4, '#5a7ac8');
    [[-5.4, 0.6, 5.6], [5.6, -1.6, 5.2], [1, 8, 5.2]].forEach(([x, y, r], k) => {
      g.beginPath(); g.ellipse(x, y, r * 1.5, r * 0.42, -0.4, Math.PI, TAU16); stroke(g, '#b8a0ff', 0.8);
      ell(g, x, y, r, r, rgrad(g, x, y, r, ['#04020a', '#140a30', '#3a2a7a']), '#9a88f0', 0.95);
      g.beginPath(); g.ellipse(x, y, r * 1.5, r * 0.42, -0.4, 0, Math.PI); stroke(g, '#e8dcff', 0.9);
      glint16(g, x + (k - 1) * 2 + r * 0.9, y - r * 1.25, 1.3, '#ffffff');
    });
  },
  whisperleaf(g) {                                // a sprig of long leaves with a wave down each, never quite still
    g.translate(16, 17);
    g.beginPath(); g.moveTo(0, 13.6); g.quadraticCurveTo(1.4, 6, 0, -1); stroke(g, INK, 2); stroke(g, '#2f8a7a', 1.1);
    wavy16(g, 0, 8, -2.62, 13.6, 3.3, '#2f8a7a'); wavy16(g, 0, 5, -0.5, 13.6, 3.3, '#3ab890'); wavy16(g, 0, 0, -1.62, 14.4, 3.5, '#58d0a8');
    for (const [x, y, d] of [[8.6, -11, 1], [-9, -7.4, -1]]) curl16(g, x, y, 1.9, d, 1.1, rgba('#2f8a7a', 0.75), 0.7);
  },
  prismcob(g) {                                   // a cob on which no two kernels are the same colour
    g.translate(16, 16); g.rotate(0.38);
    leaf(g, 0, 13, -2.36, 14, 4.2, '#3a9890'); leaf(g, 0, 13, -0.78, 14, 4.2, '#4aa8a0');
    const P = () => { g.beginPath(); g.ellipse(0, -1.4, 6.8, 12, 0, 0, TAU16); };
    P(); g.fillStyle = '#f8d8f0'; g.fill();
    g.save(); P(); g.clip();
    for (let j = 0; j < 10; j++) for (let i = -2; i <= 2; i++) { const x = i * 3.3 + (j % 2 ? 1.65 : 0), y = -12 + j * 2.6; ell(g, x, y, 1.75, 1.4, RAINBOW16[Math.floor(hash2(i + 3, j, 216) * 6)], rgba(INK, 0.6), 0.4); ell(g, x - 0.4, y - 0.35, 0.5, 0.35, 'rgba(255,255,255,0.7)'); }
    g.fillStyle = lgrad(g, -7, 0, 7, 0, [rgba('#ffffff', 0.18), rgba('#ffffff', 0), rgba('#3a0a3a', 0.35)]); g.fillRect(-8, -14, 16, 26);
    g.restore();
    P(); stroke(g, INK, 0.9);
  },
  silkstem(g) {                                   // a tied sheaf of pale stems coming apart at the top into shining thread
    g.translate(16, 30);
    for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 2, 0); g.lineTo(i * 1.1, -9); g.lineTo(i * 2.4, -17); stroke(g, INK, 2.2); stroke(g, i % 2 ? '#c8d8f8' : '#e0eaff', 1.2); }
    for (let i = -2; i <= 2; i++) {
      const x = i * 2.4, d = i < 0 ? -1 : 1, tx = x + i * 2.6 + (i ? 0 : 1.4), ty = -24.6 + Math.abs(i) * 2.4;
      g.beginPath(); g.moveTo(x, -17); g.quadraticCurveTo(x + i * 0.4, -22, tx, ty); stroke(g, '#5a8ac8', 1.3); stroke(g, '#ffffff', 0.7);
      curl16(g, tx, ty, 2.2, i ? d : 1, 1.2, '#5a8ac8', 1.2); curl16(g, tx, ty, 2.2, i ? d : 1, 1.2, '#ffffff', 0.6);
    }
    rrect(g, -3.6, -10.4, 7.2, 2.6, 1); g.fillStyle = '#5a8ac8'; g.fill(); stroke(g, INK, 0.7);
    glint16(g, -9.6, -17, 1.6, '#ffffff'); glint16(g, 10.4, -15, 1.3, '#ffffff');
  },
  lumigrape(g) {                                  // a bunch of grapes lit like lanterns
    g.translate(16, 17);
    glow16(g, 0, 2, 15.5, '#d8a0ff', 0.7);
    g.beginPath(); g.moveTo(0, -8); g.lineTo(0.6, -14); stroke(g, INK, 2.2); stroke(g, '#3a9a8a', 1.2);
    curl16(g, 0.6, -13.6, 2.4, 1, 1.2, '#3a9a8a', 0.9, true);
    gHeart(g, -5.4, -11, 3.2, '#3a9a8a', -0.5);
    [[-6, -5], [0, -6], [6, -5], [-3, 0.4], [3.2, 0.4], [-6.6, 1.4], [0, 5.6], [-4, 7], [4.4, 6.4], [0.4, 11]].forEach(([x, y], k) => { orb16(g, x, y, 3.6, k % 3 ? '#b05af0' : '#c47af8', 0.75); ell(g, x, y, 1.3, 1.3, 'rgba(255,246,255,0.9)'); });
  },
  emberberry(g) {                                 // berries like live coals: bright at the heart, crackled, giving off heat
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-11, -11); g.quadraticCurveTo(-1, -10.6, 3, -4); stroke(g, INK, 2); stroke(g, '#5a3a7a', 1.1);
    leaf(g, -9.6, -11.4, 0.6, 7.4, 2.6, '#7a4a9a'); leaf(g, -3, -10.4, -0.6, 7, 2.4, '#8a5aaa');
    [[-5.6, 1, 5.4], [5.8, -0.4, 5], [0.6, 8.6, 5]].forEach(([x, y, r], k) => {
      glow16(g, x, y, r * 1.9, '#ffb02a', 0.6);
      ell(g, x, y, r, r, rgrad(g, x, y, r, ['#fffbc0', '#ffc83a', '#ff7a2a', '#a8300a']), INK, 0.85);
      g.beginPath(); g.moveTo(x - r * 0.75, y + r * 0.2); g.lineTo(x - r * 0.3, y + r * 0.5); g.lineTo(x - r * 0.1, y + r * 0.85); g.moveTo(x + r * 0.8, y - r * 0.3); g.lineTo(x + r * 0.45, y - r * 0.55); g.lineTo(x + r * 0.5, y - r * 0.85); stroke(g, rgba('#6a1400', 0.75), 0.6);
      if (k < 2) { g.beginPath(); g.moveTo(x + 1, y - r - 1.6); g.quadraticCurveTo(x + 2.6, y - r - 3.4, x + 1, y - r - 5); g.quadraticCurveTo(x - 0.4, y - r - 6.4, x + 1, y - r - 7.6); stroke(g, rgba('#ff9a3a', 0.85), 0.8); }
    });
  },
});
Object.assign(ICON_DRAW, {
  rumblegourd(g) {                                // a knobbly sea-blue gourd, grumbling hard enough to shake
    g.translate(16, 18);
    g.beginPath(); g.moveTo(0, -7.6); g.quadraticCurveTo(0.4, -11, 2.6, -11.6); stroke(g, INK, 3); stroke(g, '#2f8a9a', 1.8);
    curl16(g, 2.6, -11.6, 2.4, 1, 1.1, '#3aa0b0', 1.4, true);
    for (const [x, rx] of [[-7, 4.8], [7, 4.8], [-3.6, 5], [3.6, 5], [0, 5.2]]) { g.beginPath(); g.ellipse(x, 1.6, rx, 9.2 - Math.abs(x) * 0.12, 0, 0, TAU16); g.fillStyle = lgrad(g, x - rx, 0, x + rx, 0, ['#9aecf4', '#3ab8c8', '#1a6a80']); g.fill(); stroke(g, INK, 0.8); }
    [[-7.4, -1.6], [-2, 4.4], [4.6, -2.4], [8, 4], [-4.6, 7], [2, -5.6]].forEach(([x, y]) => { ell(g, x, y, 1.5, 1.2, '#7adce8', rgba(INK, 0.6), 0.5); ell(g, x - 0.4, y - 0.4, 0.5, 0.35, 'rgba(255,255,255,0.75)'); });
    for (const r of [13.6, 15.4]) { g.beginPath(); g.arc(0, 1.6, r, -0.36, 0.36); stroke(g, INK, 0.9); g.beginPath(); g.arc(0, 1.6, r, Math.PI - 0.36, Math.PI + 0.36); stroke(g, INK, 0.9); }
  },
  mistgrain(g) {                                  // bowed sprays of pale grain, standing in a little bank of their own mist
    g.translate(16, 29);
    leaf(g, -1, -2, -2.5, 9, 1.6, '#6ab8c8', false); leaf(g, 1, -2, -0.6, 9, 1.6, '#5aa8b8', false);
    [[-1, -2, -24, -11.6, -12], [1, 2, -26, 12, -14]].forEach(([x0, cx, cy, x2, y2]) => {
      g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(cx, cy, x2, y2); stroke(g, INK, 1.7); stroke(g, '#8ad0d8', 0.9);
      for (let k = 0; k < 6; k++) {
        const [x, y] = gBend14(0.5 + k * 0.1, x0, 0, cx, cy, x2, y2), d = 2 + (k % 2) * 1.6;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + d); stroke(g, '#8ad0d8', 0.5);
        ell(g, x, y + d + 1.5, 1.45, 2, '#f2f9ff', rgba('#3a5a7a', 0.9), 0.5); ell(g, x - 0.4, y + d + 0.9, 0.45, 0.6, '#ffffff');
      }
    });
    [[-7.4, -2, 6, 3.4], [6.6, -1.4, 6.6, 3.6], [0, -4.4, 5.2, 3], [-1, 0.4, 9.6, 2.6]].forEach(([x, y, rx, ry]) => ell(g, x, y, rx, ry, rgba('#ffffff', 0.72), rgba('#8ab8d8', 0.6), 0.5));
    ell(g, -4, -4.6, 2.6, 1.1, '#ffffff');
  },
  glossdrop(g) {                                  // shining drops, heavy with oil, hanging from a twig
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-12, -11); g.quadraticCurveTo(0, -13, 11, -8.4); stroke(g, INK, 2); stroke(g, '#5a6a8a', 1.1);
    leaf(g, -10, -11.6, 0.75, 7.4, 2.2, '#4a8a9a'); leaf(g, 0, -12.2, -0.9, 6.4, 2, '#5a9aaa'); leaf(g, 9, -9.4, -0.6, 5.4, 1.8, '#4a8a9a');
    [[-6, 4, 5.2], [4.6, 6.4, 5.8], [10.6, -0.6, 3.2]].forEach(([x, y, r]) => {
      drop16(g, x, y, r, '#c8e02a', 0.9);
      g.beginPath(); g.ellipse(x - r * 0.4, y - r * 0.15, r * 0.24, r * 0.5, 0.3, 0, TAU16); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fill(); ell(g, x + r * 0.35, y + r * 0.55, r * 0.16, r * 0.12, 'rgba(255,255,255,0.7)');
    });
  },
  hushbloom(g) {                                  // bowed wands of soft pink tufts that hush everything round them
    g.translate(16, 30);
    for (const a of [-2.8, -0.34, -2.3, -0.84]) leaf(g, 0, -1, a, 9, 1.6, a < -2 ? '#7a6ac8' : '#8a7ad8', false);
    [[0, -3, -17, -10, -22.6], [0, 5, -15, 10.6, -19.6], [0, 1, -20, 2.4, -27.4]].forEach(([x0, cx, cy, x2, y2]) => {
      g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(cx, cy, x2, y2); stroke(g, INK, 1.7); stroke(g, '#7a6ac8', 0.9);
      for (let k = 0; k < 5; k++) {
        const [x, y] = gBend14(0.52 + k * 0.12, x0, 0, cx, cy, x2, y2), r = 3.6 - k * 0.36;
        ell(g, x, y, r + 1.1, r + 1.1, rgba('#f8b0e4', 0.4)); ell(g, x, y, r, r, rgrad(g, x, y, r, ['#fff0fa', '#f8a8e0', '#e070c4'], x - r * 0.3, y - r * 0.3), rgba(INK, 0.5), 0.5);
      }
    });
  },
  wobblefruit(g) {                                // a see-through dome of jelly with its seeds showing, caught mid-wobble
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-9, 12.4); g.bezierCurveTo(-11.6, -1.6, -5.6, -10.4, 2, -10.4); stroke(g, rgba('#3aa8a0', 0.55), 0.9);
    g.beginPath(); g.moveTo(13.4, 9.4); g.bezierCurveTo(14.2, 3, 13.4, -3, 10.6, -7); stroke(g, rgba('#3aa8a0', 0.55), 0.9);
    jelly16(g, 0.6, 13, 24, '#6af0c8', 0.9, true);
    for (let k = 0; k < 4; k++) leaf(g, 0.6, -10.6, -Math.PI / 2 + (k - 1.5) * 0.9, 4.6, 1.6, k % 2 ? '#3aa8a0' : '#4ab8b0', false);
    ell(g, 0.6, 13.6, 9, 1.1, rgba('#2a8a80', 0.35));
  },
  tingleberry(g) {                                // ice-blue berries rimed with frost on a needled twig
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-12, -9); g.quadraticCurveTo(-2, -13, 9, -9.4); stroke(g, INK, 2); stroke(g, '#4a6a98', 1.1);
    for (let k = 0; k < 9; k++) { const t = k / 8, [x, y] = gBend14(t, -12, -9, -2, -13, 9, -9.4); g.beginPath(); g.moveTo(x, y); g.lineTo(x + (k % 2 ? 1.6 : -0.6), y + (k % 2 ? -3.6 : 3.4)); stroke(g, k % 2 ? '#4a7ab8' : '#5a8ac8', 1); }
    [[-5.4, 1.4, 5.2], [5.6, -0.4, 5], [0.6, 8.6, 4.7]].forEach(([x, y, r]) => {
      for (let q = 0; q < 8; q++) { const a = q / 8 * TAU16 + 0.3; g.beginPath(); g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.lineTo(x + Math.cos(a) * (r + 2), y + Math.sin(a) * (r + 2)); stroke(g, INK, 1.4); stroke(g, '#eaf6ff', 0.7); }
      orb16(g, x, y, r, '#8ac8ff', 0.85);
      g.beginPath(); g.ellipse(x, y - r * 0.5, r * 0.82, r * 0.42, 0, Math.PI, TAU16); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
      glint16(g, x + r * 0.3, y + r * 0.3, 1.2, '#ffffff');
    });
  },
  plushfruit(g) {                                 // a fruit as soft as a cushion, and buttoned like one
    g.translate(16, 17);
    g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(0.4, -12.4, 2.6, -13.8); stroke(g, INK, 2.2); stroke(g, '#6a6a8a', 1.2);
    leaf(g, 1.6, -12, -0.3, 8, 2.8, '#5a9ab0');
    for (let k = 0; k < 26; k++) { const a = k / 26 * TAU16; g.beginPath(); g.moveTo(Math.cos(a) * 11.6, 1.4 + Math.sin(a) * 9.8); g.lineTo(Math.cos(a) * 13.2, 1.4 + Math.sin(a) * 11.2); stroke(g, rgba('#e888b0', 0.9), 0.7); }
    ell(g, 0, 1.4, 12, 10.2, rgrad(g, 0, 1.4, 14, ['#fff0f6', '#f8a8c8', '#d8709c'], -4.4, -4), INK, 0.9);
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU16 + 0.3; g.beginPath(); g.moveTo(Math.cos(a) * 2, 1.4 + Math.sin(a) * 1.8); g.quadraticCurveTo(Math.cos(a + 0.25) * 6.4, 1.4 + Math.sin(a + 0.25) * 5.6, Math.cos(a) * 10.6, 1.4 + Math.sin(a) * 9); stroke(g, rgba('#b84a7c', 0.5), 0.6); }
    ell(g, 0, 1.4, 2.1, 1.9, '#c85a8c', INK, 0.6); ell(g, -0.6, 0.8, 0.7, 0.5, 'rgba(255,255,255,0.7)');
    ell(g, -6, -3.6, 2.6, 1.6, 'rgba(255,255,255,0.55)');
  },
  umberpod(g) {                                   // a pod spun like a cocoon, hanging by a thread, split to show its brown seeds
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-12, -12.4); g.quadraticCurveTo(0, -14, 11, -11); stroke(g, INK, 2.2); stroke(g, '#5a5a7a', 1.2);
    leaf(g, 5, -12.6, 0.5, 7.4, 2.4, '#3a7a8a'); leaf(g, -8, -12.8, 0.9, 6, 2, '#4a8a9a');
    g.beginPath(); g.moveTo(-2, -13); g.lineTo(-1.6, -8.6); stroke(g, INK, 1.4); stroke(g, '#d8b0c8', 0.6);
    g.save(); g.translate(-1, 3); g.rotate(0.12);
    const P = () => { g.beginPath(); g.moveTo(0, -12); g.bezierCurveTo(7.6, -8, 8.4, 6, 0, 12); g.bezierCurveTo(-8.4, 6, -7.6, -8, 0, -12); g.closePath(); };
    P(); g.fillStyle = lgrad(g, -7, 0, 7, 0, ['#c090a8', '#7a4a6a', '#3e1e36']); g.fill();
    g.save(); P(); g.clip();
    for (let k = -4; k <= 5; k++) { g.beginPath(); g.moveTo(-9, k * 3.2 + 2); g.quadraticCurveTo(0, k * 3.2 - 2.4, 9, k * 3.2 - 1); stroke(g, rgba('#e8c8dc', 0.5), 0.6); }
    g.restore();
    P(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(2.4, -4); g.quadraticCurveTo(6.4, 2, 2, 8); g.quadraticCurveTo(0.4, 2, 2.4, -4); g.closePath(); g.fillStyle = '#2a1020'; g.fill(); stroke(g, '#e8c8dc', 0.6);
    for (const y of [-1.4, 2, 5.2]) ell(g, 2.8, y, 1.15, 1.3, '#c89a6a', rgba(INK, 0.6), 0.4);
    g.restore();
  },
  bogcurl(g) {                                    // three shoots wound up tight as springs
    g.translate(16, 30);
    [[-7, -2.4, 13, -1, 4.2], [8, 2.2, 11, 1, 3.8], [0.6, 0.6, 20.6, 1, 4.9]].forEach(([x, lean, h, dir, r], i) => {
      const tx = x + lean * 0.4, c = ['#2fa87a', '#3ac080', '#4ad88a'][i];
      g.beginPath(); g.moveTo(x * 0.3, 0); g.quadraticCurveTo(x * 0.8, -h * 0.5, tx, -h); stroke(g, INK, 3.2); stroke(g, c, 2.1);
      for (let k = 1; k <= 3; k++) { const [px, py] = gBend14(k / 4.4, x * 0.3, 0, x * 0.8, -h * 0.5, tx, -h); leaf(g, px, py, dir > 0 ? Math.PI + 0.5 : -0.5, 3.4, 1.2, c, false); }
      curl16(g, tx, -h, r, dir, 1.5, c, 2.1, true);
      ell(g, tx + dir * r, -h, 1.1, 1.1, '#c8ffd8');
    });
  },
  flutereed(g) {                                  // hollow golden reeds of every length, each with its own note
    g.translate(16, 16);
    leaf(g, -8, 13, -2.2, 12, 2.4, '#5aa8a0', false);
    for (let i = 0; i < 5; i++) {
      const x = -8.8 + i * 4.4, top = -12.4 + (i % 2) * 1.2, len = 25.6 - i * 3.6;
      rrect(g, x - 2, top, 4, len, 1); g.fillStyle = lgrad(g, x - 2, 0, x + 2, 0, ['#fff4c0', '#e8d07a', '#a8883a']); g.fill(); stroke(g, INK, 0.8);
      ell(g, x, top + 0.2, 2, 1, '#5a4418', INK, 0.6);
      for (let y = top + 6; y < top + len - 2; y += 6) { g.beginPath(); g.moveTo(x - 2, y); g.lineTo(x + 2, y); stroke(g, rgba('#7a5a1a', 0.7), 0.5); }
      ell(g, x, top + 3.4, 0.75, 0.75, '#4a3410');
    }
    g.beginPath(); g.moveTo(-11.4, -5); g.lineTo(11.4, -3.4); stroke(g, INK, 3); stroke(g, '#5aa8a0', 1.9);
    curl16(g, 12.4, -11, 1.8, -1, 1.1, rgba('#8a6a1a', 0.8), 0.7);
  },
  driftberry(g) {                                 // golden berries afloat on threads above a little tuft
    g.translate(16, 16);
    for (let k = 0; k < 5; k++) gTooth(g, 0, 13.6, -Math.PI / 2 + (k - 2) * 0.62, 6.4, 1.8, k % 2 ? '#4a9aa8' : '#5aaab8');
    [[-7.4, -2.6, 4.7, -4], [8, -0.6, 4.3, 5], [0.8, -8.6, 5.1, 1]].forEach(([x, y, r, cx]) => {
      g.beginPath(); g.moveTo(0, 11.6); g.quadraticCurveTo(cx, 4, x, y + r); stroke(g, INK, 1.2); stroke(g, '#8ad0d8', 0.6);
      glow16(g, x, y, r * 1.7, '#ffe88a', 0.6);
      orb16(g, x, y, r, '#f8d84a', 0.85);
      for (let q = 0; q < 5; q++) { const a = q / 5 * TAU16 + 0.5; g.beginPath(); g.arc(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, r * 0.36, a - 1, a + 1); stroke(g, rgba('#a87a0a', 0.5), 0.45); }
    });
  },
});
Object.assign(ICON_DRAW, {
  nectarbell(g) {                                 // golden bells on an arched stem, so full that the nectar drips
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-9, 14); g.bezierCurveTo(-10, -4, -6, -14, 7, -10.4); stroke(g, INK, 2.2); stroke(g, '#4a8ab8', 1.2);
    leaf(g, -9, 12, -0.5, 9, 2.6, '#5a9ac8'); leaf(g, -9.4, 6, -2.5, 5.4, 1.8, '#6aaad8', false);
    g.beginPath(); g.moveTo(-5.6, -9.6); g.lineTo(-4.4, -6); g.moveTo(7, -10.4); g.lineTo(6.4, -6.4); stroke(g, '#4a8ab8', 0.9);
    bell16(g, -4.4, -6.2, 0.86, '#f0b83a', 0.8); bell16(g, 6.4, -6.6, 1.26, '#f8c84a', 0.9);
    ell(g, 6.4, 2.8, 4.6, 1.2, '#c8861a', INK, 0.6); ell(g, -4.4, 0.2, 3.1, 0.85, '#c8861a', INK, 0.5);
    drop16(g, 6.4, 10.4, 2, '#ffb02a', 0.7); ell(g, 5.7, 9.9, 0.5, 0.7, 'rgba(255,255,255,0.85)');
    drop16(g, -4.4, 5.4, 1.3, '#ffb02a', 0.6);
    ell(g, 3.6, -2.6, 0.9, 2.4, 'rgba(255,255,255,0.55)');
  },
  crystalcap(g) {                                 // a mushroom wearing a cap of cut crystal
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-3, 2); g.quadraticCurveTo(-2.4, 9, -4.6, 13); g.lineTo(4.6, 13); g.quadraticCurveTo(2.4, 9, 3, 2); g.closePath(); g.fillStyle = lgrad(g, -4, 0, 4, 0, ['#fbf8ff', '#e0d8f4', '#a8a0cc']); g.fill(); stroke(g, INK, 0.9);
    ell(g, 0, 3.4, 9.4, 1.9, '#7a6ac8', INK, 0.8);
    for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(k * 0.8, 3.4); g.lineTo(k * 2.7, 4.6); stroke(g, rgba('#3a2a7a', 0.7), 0.45); }
    gem16(g, 0, 1.6, 13, 13, '#8ae8f8', 0.9);
    glint16(g, -5.6, -5.6, 2.4, '#ffffff'); glint16(g, 6.4, -9.6, 1.5, '#ffffff');
  },
  thunderroot(g) {                                // a forked yellow root shaped like the lightning it hums with
    g.translate(16, 16);
    for (let k = 0; k < 3; k++) gTooth(g, 0, -8, -Math.PI / 2 + (k - 1) * 0.8, 7.4, 2.2, k % 2 ? '#6a6ac8' : '#5a5ab8');
    const bolt = P => { g.beginPath(); P.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fillStyle = lgrad(g, -6, -8, 6, 13, ['#fffbb0', '#e8d82a', '#c89a0a']); g.fill(); stroke(g, INK, 0.9); };
    bolt([[2.6, -2], [7, -2], [8.6, 3], [11.4, 3], [10, 11], [7.4, 5.6], [4.6, 5.6]]);
    bolt([[-6.4, -8.4], [6.4, -8.4], [2.4, -1.6], [6.6, -1.6], [-2.4, 14], [0, 3.2], [-5.6, 3.2]]);
    g.beginPath(); g.moveTo(-3.6, -6.4); g.lineTo(1.6, -6.4); stroke(g, 'rgba(255,255,255,0.75)', 1);
    for (const P of [[[-9, 5], [-7, 6.6], [-8.4, 8.4], [-5.6, 10.4]], [[1.6, 13], [3.6, 11.6], [5, 13.4], [7.4, 12.4]], [[-11, -1], [-9.4, 0.4], [-10.6, 1.6]]]) { g.beginPath(); P.forEach(([x, y]) => g.lineTo(x, y)); stroke(g, '#5a5ab8', 1.6); stroke(g, '#f4fbff', 0.8); }
  },
  glowcane(g) {                                   // tall jointed cane, lit all the way up its middle
    g.translate(16, 30);
    glow16(g, 0, -13, 16, '#6af8a8', 0.6);
    [[-4.6, -0.09, 21], [4.4, 0.1, 26]].forEach(([x, a, h]) => {
      g.save(); g.translate(x, 0); g.rotate(a);
      leaf(g, 1.6, -h * 0.55, -0.5, 7, 1.5, '#3ab8a0', false); leaf(g, -1.6, -h * 0.8, Math.PI + 0.5, 7, 1.5, '#2fa890', false); leaf(g, 0, -h, -1.2, 5, 1.3, '#3ab8a0', false);
      for (let k = 0; k < 4; k++) { rrect(g, -2.4, -(k + 1) * h / 4, 4.8, h / 4 + 0.3, 1.1); g.fillStyle = lgrad(g, -2.4, 0, 2.4, 0, ['#2ab878', '#eafff2', '#2ab878']); g.fill(); stroke(g, INK, 0.75); g.fillStyle = '#1a7a52'; g.fillRect(-2.7, -(k + 1) * h / 4 - 0.2, 5.4, 0.9); }
      g.restore();
    });
  },
  cloudmoss(g) {                                  // a cushion of moss so light that it has to be tied down with pebbles
    g.translate(16, 16);
    [[-9.6, 12.6], [0.6, 13.4], [10, 12.4]].forEach(([x, y], k) => {
      g.beginPath(); g.moveTo(x, y - 1); g.lineTo(x * 0.62, 1.6); stroke(g, INK, 1.2); stroke(g, '#c8c8e8', 0.6);
      ell(g, x, y, 2.6, 1.8, ['#9a9ab8', '#8a8ab0', '#a8a8c4'][k], INK, 0.7); ell(g, x - 0.7, y - 0.6, 0.9, 0.5, 'rgba(255,255,255,0.6)');
    });
    const B = [[-9, -1, 4], [-4.6, -4.6, 4.6], [0.6, -6, 5], [5.6, -4.4, 4.6], [9.4, -1, 4], [-5.6, 0.6, 4], [0, 0.6, 4.6], [5.4, 0.8, 4]];
    B.forEach(([x, y, r]) => ell(g, x, y, r + 0.85, r + 0.85, INK));
    B.forEach(([x, y, r]) => blob(g, x, y, r, '#eeeeff', 0.5, -0.14));
    for (let k = 0; k < 22; k++) { const x = (hash2(k, 1, 407) - 0.5) * 21, y = -2.6 + (hash2(k, 2, 407) - 0.5) * 8; ell(g, x, y, 0.7, 0.55, k % 3 ? rgba('#8a9ad8', 0.75) : rgba('#5ac0b8', 0.7)); }
    ell(g, 0, 3.6, 9, 1.4, rgba('#8a9ad8', 0.45)); ell(g, -3, -8, 2.6, 1.1, 'rgba(255,255,255,0.9)');
  },
  novafruit(g) {                                  // a fruit caught in the flash it ripens with
    g.translate(16, 16);
    star16(g, 0, 1, 15, 12, 0.64, '#ffe89a', 0, 0.7, '#e89a2a');
    glow16(g, 0, 1, 13, '#fff6c0', 0.9);
    g.beginPath(); g.moveTo(0, -7); g.quadraticCurveTo(0.6, -10.4, 3, -11.6); stroke(g, INK, 2.1); stroke(g, '#5a4a9a', 1.1);
    leaf(g, 2, -10, -0.2, 6.4, 2.2, '#6a5ab8');
    ell(g, 0, 1, 8.4, 8.2, rgrad(g, 0, 1, 8.6, ['#ffffff', '#ffe27a', '#ff8a4a', '#c2440e']), INK, 0.9);
    glint16(g, -2.6, -1.6, 3.2, '#ffffff');
  },
  echolily(g) {                                   // a violet trumpet with ring inside ring, every one an echo of the last
    g.translate(16, 16);
    g.beginPath(); g.moveTo(-9, 14); g.quadraticCurveTo(-10, 8, -6.4, 5.4); stroke(g, INK, 2.2); stroke(g, '#4a8ac8', 1.2);
    leaf(g, -9.4, 12, -0.35, 9, 2.2, '#4a8ac8', false);
    g.save(); g.translate(3, -3.4); g.rotate(-0.62);
    g.beginPath(); g.moveTo(-10.4, 0); g.quadraticCurveTo(-3, 1.6, -3.6, 14); g.lineTo(-1.4, 14.6); g.quadraticCurveTo(1, 2, 10.4, 0); g.closePath(); g.fillStyle = lgrad(g, -8, 0, 8, 0, ['#b47af0', '#8a4ad0', '#5a2a9a']); g.fill(); stroke(g, INK, 0.9);
    [[10.6, 6.6, '#d8a8ff'], [7.6, 4.6, '#a86ae8'], [4.8, 2.8, '#e0b8ff'], [2.2, 1.2, '#7a3ac0']].forEach(([rx, ry, c], k) => { g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, TAU16); g.fillStyle = c; g.fill(); stroke(g, k ? rgba(INK, 0.5) : INK, k ? 0.5 : 0.9); });
    for (const r of [13.4, 15.6]) { g.beginPath(); g.ellipse(0, -1, r, r * 0.62, 0, Math.PI + 0.75, TAU16 - 0.75); stroke(g, rgba('#a86ae8', 0.85), 0.8); }
    g.restore();
  },
  magmaseed(g) {                                  // a pod of black stone, cracked, with seeds inside that are still glowing
    g.translate(16, 16);
    glow16(g, 0, 2, 15, '#ff8a2a', 0.55);
    g.beginPath(); g.moveTo(-2, -8); g.quadraticCurveTo(-2.4, -12, -5, -13.4); stroke(g, INK, 2.2); stroke(g, '#5a3a6a', 1.2);
    leaf(g, -3.6, -11.6, -0.2, 7.4, 2.4, '#5a3a6a');
    g.save(); g.translate(0, 2); g.rotate(-0.2);
    const P = () => { g.beginPath(); g.ellipse(0, 0, 11.6, 9.6, 0, 0, TAU16); };
    P(); g.fillStyle = rgrad(g, 0, 0, 13, ['#7a5a6a', '#3a2a3a', '#1e1420'], -4.4, -4); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(-9.6, 0.4); g.quadraticCurveTo(0, -6.6, 9.6, 0.4); g.quadraticCurveTo(0, 6.6, -9.6, 0.4); g.closePath(); g.fillStyle = '#ff5a2a'; g.fill(); stroke(g, '#ffd05a', 0.9);
    for (const x of [-5, 0, 5]) { ell(g, x, 0.4, 2.3, 2.5 - Math.abs(x) * 0.12, rgrad(g, x, 0.4, 2.5, ['#fffbd0', '#ffc02a', '#ff6a1a']), rgba('#7a1a00', 0.8), 0.5); }
    for (const P2 of [[[-8, -5], [-6, -6.4], [-5.4, -4.4]], [[6, 6.4], [7.6, 5], [9.4, 5.6]], [[3, -8.6], [4.4, -6.4], [6.4, -6.6]], [[-6.4, 6], [-4.4, 7.6]]]) { g.beginPath(); P2.forEach(([x, y]) => g.lineTo(x, y)); stroke(g, '#ff5a2a', 1.3); stroke(g, '#ffd05a', 0.6); }
    g.restore();
  },
  aurorabean(g) {                                 // a long pod with the colours of the night sky running down it
    g.translate(16, 16); g.rotate(-0.6);
    g.beginPath(); g.moveTo(-13, -1); g.quadraticCurveTo(-15.6, -3, -15, -6); stroke(g, INK, 2); stroke(g, '#7a5ad8', 1);
    curl16(g, -15, -6, 1.9, 1, 1.1, '#7a5ad8', 0.9, true);
    const P = () => { g.beginPath(); g.moveTo(-13.4, -1); g.bezierCurveTo(-8, -8.4, 8, -8.4, 13.8, -2.4); g.bezierCurveTo(9, 4.4, -9, 5, -13.4, -1); g.closePath(); };
    P(); g.fillStyle = lgrad(g, -13, 0, 13, 0, ['#5af8c8', '#5ad0f8', '#7a5ad8', '#f06ad0']); g.fill();
    g.save(); P(); g.clip();
    for (const [x, y] of [[-8, -1.4], [-2.8, -2.6], [2.8, -2.6], [8, -1.6]]) ell(g, x, y, 2.5, 2.9, 'rgba(255,255,255,0.3)', 'rgba(255,255,255,0.55)', 0.5);
    for (let k = -5; k <= 5; k++) { g.beginPath(); g.moveTo(k * 2.6 - 0.6, -8); g.bezierCurveTo(k * 2.6 + 1.2, -4, k * 2.6 - 1.2, 0, k * 2.6 + 0.4, 5); stroke(g, 'rgba(255,255,255,0.3)', 0.6); }
    g.fillStyle = lgrad(g, 0, -8, 0, 5, [rgba('#ffffff', 0.3), rgba('#ffffff', 0), rgba('#1a1a5a', 0.35)]); g.fillRect(-15, -9, 30, 15);
    g.restore();
    P(); stroke(g, INK, 0.9);
    glint16(g, 6, -9.4, 1.8, '#ffffff'); glint16(g, -6, 7, 1.4, '#ffffff');
  },
  starheart(g) {                                  // a heart of rose-coloured glass with a star alight inside it
    g.translate(16, 17);
    glow16(g, 0, 0, 16, '#ffb0d8', 0.65);
    g.beginPath(); g.moveTo(0, -5.4); g.quadraticCurveTo(0.6, -10, 3.4, -12.4); stroke(g, INK, 2.2); stroke(g, '#4a5ab8', 1.2);
    leaf(g, 2.2, -10.6, -0.2, 7.4, 2.6, '#4a6ad8');
    heart16(g, 0, 1, 10.4); g.fillStyle = rgrad(g, 0, 1, 15, ['#fff0f8', '#ff9ac8', '#ff6ab0', '#c2287a'], -4, -4); g.fill(); stroke(g, INK, 0.95);
    glow16(g, 0, 1.6, 7.4, '#fff6b0', 0.9);
    star16(g, 0, 1.6, 5.6, 5, 0.46, '#fff4a0', 0, 0.7, '#e8a020');
    g.beginPath(); g.ellipse(-6.6, -4, 1.3, 2.6, 0.6, 0, TAU16); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  },
});

// ---------------------------------------------------------------- how they grow
// (0,0) is where the stem leaves the soil; up is -y. v runs 0..1; "ripe" is the plant ready to pick.
Object.assign(GRASSY, { glimgrain: 1, tangbulb: 1, quillgrass: 1, prismcob: 1, silkstem: 1, mistgrain: 1, flutereed: 1, glowcane: 1 });
Object.assign(SINGLE_PLANT, { splorb: 1, dewpipe: 1, spiralbine: 1, starwheel: 1, bellfruit: 1, voidberry: 1, whisperleaf: 1, prismcob: 1, lumigrape: 1, rumblegourd: 1, glossdrop: 1, wobblefruit: 1, tingleberry: 1, plushfruit: 1, umberpod: 1, driftberry: 1, novafruit: 1, aurorabean: 1, starheart: 1 });
Object.assign(REGROW_FROM, { shimfrond: 0.42, blipberry: 0.46, splorb: 0.46, zingthorn: 0.46, dewpipe: 0.46, spiralbine: 0.3, frillfern: 0.45, puffcloud: 0.4, voidberry: 0.46, lumigrape: 0.46, emberberry: 0.46, mistgrain: 0.35, hushbloom: 0.42, wobblefruit: 0.46, bogcurl: 0.45, flutereed: 0.4, driftberry: 0.46, nectarbell: 0.46, cloudmoss: 0.4, echolily: 0.42, magmaseed: 0.46, aurorabean: 0.46 });
Object.assign(GROW, {
  whirlroot(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 3), sh = ripe ? 1 : gPh(v, 0.5, 0.97), r = 1 + 3.1 * sh, cy = 1.2 - sh * 0.8, top = sh > 0 ? cy - r * 0.6 : 0;
    for (let i = 0; i < n; i++) {                 // every leaf ends in a curl
      const a = gFan(i, n, 0.35 + 0.55 * s), L = (4 + 10 * s) * (1 - 0.1 * Math.abs(i - (n - 1) / 2)), x = Math.cos(a) * L, y = top + Math.sin(a) * L, dir = i < n / 2 ? -1 : 1;
      g.beginPath(); g.moveTo(0, top); g.quadraticCurveTo(x * 0.3, y * 0.7, x, y); stroke(g, '#1e7a70', 1.5); stroke(g, i % 2 ? '#2fa89a' : '#3ac0b0', 0.8);
      if (s > 0.25) { curl16(g, x, y, 0.8 + 1.5 * s, dir, 1.15, '#1e7a70', 1.4); curl16(g, x, y, 0.8 + 1.5 * s, dir, 1.15, i % 2 ? '#3ac0b0' : '#58d8c8', 0.7); }
    }
    if (sh > 0) {
      gCrown(g, 0, cy, r, mix('#f8b8d8', '#f0489a', gSm(sh)), ripe);
      if (r > 2.4) { g.beginPath(); g.ellipse(0.3, cy - r * 0.1, r * 0.7, r * 0.34, -0.28, Math.PI * 1.05, Math.PI * 1.95); stroke(g, '#a81a62', 0.6); }      // the first turn of the screw
    }
  },
  glimgrain(g, v, ripe) {
    const n = 1 + Math.round(gPh(v, 0.16, 0.46) * 3), h = 5 + 18 * gSm(gPh(v, 0.16, 0.66)), bead = gPh(v, 0.56, 0.86), glass = ripe ? 1 : gSm(gPh(v, 0.8, 1.02));
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, bx = rel * 3, hh = h * (1 - Math.abs(rel) * 0.16), tx = rel * (6 + hh * 0.5), ty = -hh + Math.abs(rel) * 4 * glass + glass * 1.5;
      leaf(g, bx, 0, -Math.PI / 2 + rel * 1.3 + (i % 2 ? 0.5 : -0.5), hh * 0.45, 1, '#4ab8a8', false);
      g.beginPath(); g.moveTo(bx, 0); g.quadraticCurveTo(bx * 0.6, -hh * 0.85, tx, ty); stroke(g, mix('#4ab8a8', '#8ad8d8', glass), 0.8);
      if (bead <= 0) continue;
      const K = Math.max(1, Math.round(5 * bead));
      for (let k = K - 1; k >= 0; k--) {          // the beads come out green and clear as they fill
        const [x, y] = gBend14(1 - k * 0.11, bx, 0, bx * 0.6, -hh * 0.85, tx, ty), r = (1.55 - k * 0.12) * (0.6 + 0.4 * bead);
        ell(g, x, y, r, r, mix('#6ac8b8', '#c0f2f8', glass), rgba('#1a5a6a', 0.9), 0.35);
        if (glass > 0.4) ell(g, x - r * 0.3, y - r * 0.35, r * 0.36, r * 0.3, 'rgba(255,255,255,0.95)');
      }
    }
  },
  knobstone(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), tb = ripe ? 1 : gPh(v, 0.66, 0.98);
    for (let i = 0; i < n; i++) {                 // a rosette of fat round pads
      const a = gFan(i, n, 1.2), L = 2.4 + 6.4 * s, x = Math.cos(a) * L, y = -0.6 + Math.sin(a) * L * 0.85;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y); stroke(g, '#2a7a6e', 0.7);
      ell(g, x, y, 1.6 + 2.2 * s, 1.3 + 1.7 * s, i % 2 ? '#3a9a8a' : '#48ac9a', shade('#3a9a8a', -0.5), 0.4); ell(g, x - 0.5 * s, y - 0.5 * s, 0.5 + 0.5 * s, 0.3 + 0.3 * s, rgba('#c8f8ec', 0.6));
    }
    if (tb > 0) [[-4.6, 1.3], [4.4, 1.5], [0, 2.1]].forEach(([x, y], k) => {      // and pebbles shouldering up through the soil
      if (tb <= k * 0.2) return;
      const r = 0.9 + 1.7 * tb;
      ell(g, x + r * 0.8, y - r * 0.3, r * 0.5, r * 0.45, '#7a7aa0', INK, 0.4); ell(g, x, y, r, r * 0.8, '#8a8ab0', INK, 0.45); ell(g, x - r * 0.3, y - r * 0.3, r * 0.35, r * 0.2, rgba('#f0f0ff', 0.7));
    });
  },
  fizzroot(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 4), sh = ripe ? 1 : gPh(v, 0.5, 0.97), fz = ripe ? 1 : gPh(v, 0.8, 1);
    for (let i = 0; i < n; i++) {                 // wiry stems, each holding up a bead of gas
      const a = gFan(i, n, 0.95), L = (5 + 13 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.1), x = Math.cos(a) * L, y = -0.6 + Math.sin(a) * L;
      g.beginPath(); g.moveTo(0, -0.6); g.quadraticCurveTo(x * 0.2, y * 0.75, x, y); stroke(g, i % 2 ? '#5ab89a' : '#48a888', 0.8);
      leaf(g, x * 0.45, y * 0.6, a + (i % 2 ? 0.9 : -0.9), 2 + 3 * s, 0.8 + 0.5 * s, '#5ab89a', false);
      ell(g, x, y, 0.7 + 0.9 * s, 0.7 + 0.9 * s, '#f2f8d8', rgba('#3a7a5a', 0.9), 0.35);
    }
    if (sh > 0) {
      const r = 1 + 3 * sh;
      gCrown(g, 0, 1, r, mix('#f8fbe8', '#e8f0c0', gSm(sh)), ripe);
      if (r > 2.4) for (const [x, y, q] of [[-0.9, -0.2, 0.6], [1, -0.6, 0.8]]) ell(g, x * r * 0.4, 1 + y * r * 0.5 - r * 0.2, q, q, 'rgba(255,255,255,0.6)', rgba('#6a9a7a', 0.9), 0.3);
    }
    if (fz > 0) [[3.4, -3, 1], [5.4, -7, 0.75], [2.6, -10.4, 0.55], [-4.4, -5, 0.6]].forEach(([x, y, r], k) => { if (fz > k * 0.2) ell(g, x, y * fz, r, r, 'rgba(255,255,255,0.65)', rgba('#3a7a5a', 0.8), 0.3); });
  },
  orbleaf(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), hd = ripe ? 1 : gPh(v, 0.42, 0.95), r = 1 + 5.2 * gSm(hd), lift = 2.2 * gPh(hd, 0.5, 1);
    for (let i = 0; i < n; i++) leaf(g, 0, -0.6, gFan(i, n, 1.3), 4 + 8 * s, 1.5 + 1.7 * s, i % 2 ? '#3a7ac8' : '#4a8ad8');
    if (hd <= 0) return;
    const cy = -r - 0.4 - lift;
    if (lift > 0) { glow16(g, 0, cy + r * 0.8, r * 1.3, '#d8f0ff', 0.6 * lift / 2.2); ell(g, 0, -0.9, r * 0.5, 0.5, rgba('#eaf8ff', 0.8)); }      // once it is full it lifts clear of its leaves
    orbHead16(g, 0, cy, r, 0.5);
  },
  shimfrond(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), col = ripe ? 1 : gPh(v, 0.5, 0.95);
    const order = []; for (let i = 0; i < n; i++) order.push(i); order.sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2));
    for (const i of order) {                      // the colours creep in from the tips as it ripens
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, c2 = mix(SHIMMER16[1], SHIMMER16[(i % 2) + 2], col), c3 = mix(SHIMMER16[1], SHIMMER16[3 - (i % 2)], col);
      plume16(g, 0, -0.5, gFan(i, n, 1.05), (5 + 14 * s) * (1 - Math.abs(rel) * 0.3), 1.3 + 1.9 * s, [SHIMMER16[0], SHIMMER16[1], c2, c3], s > 0.5 ? 4 : 0);
    }
    if (ripe) { glint16(g, -6.4, -11.4, 1.5, '#ffffff'); glint16(g, 5, -15, 1.2, '#ffffff'); }
  },
  sweetspire(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 3), sp = ripe ? 1 : gPh(v, 0.42, 0.97), h = 3 + 19 * gSm(sp), c = mix('#d8c8f8', '#f8c8f0', sp);
    for (let i = 0; i < n; i++) leaf(g, 0, -0.5, gFan(i, n, 1.3), 4 + 6.4 * s, 1.2 + 1.2 * s, i % 2 ? '#6a8ad8' : '#7a9ae4', false);
    if (sp <= 0) return;
    if (sp > 0.35) { const q = gPh(sp, 0.35, 1); shard16(g, -2.2, 0, h * 0.58 * q + 2, 1.1 + 1.1 * q, shade(c, -0.06), -0.34, 0.45); shard16(g, 2.2, 0, h * 0.64 * q + 2, 1.1 + 1.1 * q, shade(c, -0.12), 0.32, 0.45); }
    shard16(g, 0, 0, h, 1.3 + 1.9 * sp, c, 0, 0.5);
    if (ripe) { glint16(g, 1.6, -h * 0.8, 1.6, '#ffffff'); glint16(g, -4.4, -h * 0.45, 1.1, '#ffffff'); }
  },
  blipberry(g, v, ripe) {
    gBush12(g, v, ripe, '#2f9a8a', { p: '#ffe0e8', m: '#ff8a9a', fs: 1.9, r: 1.9, g: '#6ac8a8', mid: '#e8a0a8', c: '#ff5a6a', draw(g2, x, y, r, col, rp) {
      const lit = rp > 0.7 && x > -1;            // the ripe ones take turns to light
      if (lit) glow16(g2, x, y + r * 0.6, r * 2.3, '#ff8a9a', 0.7);
      ell(g2, x, y + r * 0.6, r, r, lit ? col : shade(col, -0.28 * rp), INK, 0.45);
      g2.beginPath(); g2.arc(x, y + r * 0.6, r * 0.5, 0, TAU16); stroke(g2, lit ? 'rgba(255,255,255,0.9)' : rgba('#ffb0b8', 0.5 * rp), 0.3);
    } }, '#3a6a6a');
  },
  tangbulb(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 4), sh = ripe ? 1 : gPh(v, 0.5, 0.97), sc = gPh(v, 0.5, 0.7);
    for (let i = 0; i < n; i++) leaf(g, (i - (n - 1) / 2) * 0.6, -0.6, gFan(i, n, 0.7), (6 + 12 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.1), 1 + 0.6 * s, i % 2 ? '#6aa8c8' : '#7ab8d8', false);
    if (sc > 0) { const hh = 15 * s * sc; g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(-1, -hh * 0.6, 1, -hh); stroke(g, '#7ab8d8', 0.7); curl16(g, 1, -hh, 1.9 * sc, 1, 1.2, '#8ac8e8', 0.7); }      // the scape winds itself up
    if (sh > 0) {
      const r = 1 + 3.2 * sh;
      if (sh > 0.7) glow16(g, 0, 0, r * 2.2, '#fff6a0', 0.5 * gPh(sh, 0.7, 1));
      gCrown(g, 0, 1, r, mix('#f8f4d8', '#f0e890', gSm(sh)), ripe);
      if (r > 2.6) for (const d of [-0.45, 0, 0.45]) { g.beginPath(); g.moveTo(d * r * 0.4, 1 - r * 0.8); g.quadraticCurveTo(d * r * 1.3, 1 - r * 0.4, d * r * 1.5, 1); stroke(g, '#fffde8', 0.45); }
    }
  },
  splorb(g, v, ripe) {
    const s = gFol(v), h = 4 + 22 * s;
    g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(2.4, -h * 0.35, -2.4, -h * 0.65, 0, -h); stroke(g, INK, 2); stroke(g, '#3a9a7a', 1.2);
    for (let k = 0; k < Math.floor(h / 4.4); k++) { const sd = k % 2 ? 1 : -1, y = -3 - k * 4.4; ell(g, sd * (2.4 + 1.6 * s), y, 1.6 + 1.2 * s, 1.2 + 0.9 * s, k % 3 ? '#3a9a7a' : '#48ac8a', shade('#3a9a7a', -0.5), 0.4); }
    ell(g, 0, -h, 1.6, 1.3, '#58c09a', shade('#3a9a7a', -0.5), 0.4);
    const o = { p: '#ffd8f0', m: '#f8e02a', fs: 2.2, r: 1.15, g: '#7ad0a8', mid: '#e89ac0', c: '#d83a8a', draw(g2, x, y, r, col, rp) {
      ell(g2, x, y + 1.3 * r, 2.15 * r + 0.2, 1.8 * r + 0.2, col, INK, 0.45);
      if (rp > 0.5) { ell(g2, x - 0.8 * r, y + 0.6 * r, 0.6 * r, 0.4 * r, 'rgba(255,255,255,0.65)'); g2.beginPath(); g2.ellipse(x + 0.5 * r, y + 1.3 * r, 2.15 * r, 1.8 * r, 0, -0.8, 0.8); stroke(g2, rgba(INK, 0.35), 0.3); }
    } };
    [[5.8, -7], [-6, -11.5], [5.4, -16], [-5, -21]].forEach(([x, y], k) => {
      if (-y >= h + 1) return;
      const sd = x > 0 ? 1 : -1;                  // each fruit on a spring
      if (v > 0.44 || ripe) { g.beginPath(); g.moveTo(sd * 0.6, y + 2.4); for (let q = 1; q <= 4; q++) g.lineTo(sd * (0.6 + q * (Math.abs(x) - 0.6) / 4.6), y + 2.4 - q * 0.6 + (q % 2 ? -1 : 1) * 0.8); g.lineTo(x, y); stroke(g, '#2a7a5e', 0.55); }
      gSet(g, x, y, gK(v, k, 4), ripe, o);
    });
  },
  zingthorn(g, v, ripe) {
    const s = gBush12(g, v, ripe, '#5a4ab0', null, '#3a2a6a');
    if (s > 0.35) [[-6, -9, -2.4], [6, -11, -0.7], [0, -17, -1.57], [-2, -4, -2.9], [3, -5, -0.2]].forEach(([x, y, a], k) => gTooth(g, x * s, y * s, a, 4.6 * s, 1.3 * s, k % 2 ? '#7a6ad0' : '#6a5ac0'));
    if (s >= 0.75) BUSH_SPOTS12.forEach(([x, y], k) => gSet(g, x * s, y * s, gK(v, k, 5), ripe, { p: '#e8d8ff', m: '#f8e02a', fs: 1.9, r: 1, g: '#8a7ad0', mid: '#c8c84a', c: '#f8e02a', draw(g2, x2, y2, r, col, rp) {
      g2.beginPath(); g2.moveTo(x2 - 0.9 * r, y2); g2.quadraticCurveTo(x2 + 2.4 * r, y2 + 1.4 * r, x2 + 0.6 * r, y2 + 5.4 * r); g2.quadraticCurveTo(x2 + 0.5 * r, y2 + 2.2 * r, x2 - 0.9 * r, y2); g2.closePath(); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.4);
      if (rp > 0.75) glint16(g2, x2 + 0.6 * r, y2 + 5.8 * r, 1.5 * r, '#fffbd0');      // hot enough to spark
    } }));
  },
  dewpipe(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 3), pp = ripe ? 1 : gPh(v, 0.46, 0.97), dew = ripe ? 1 : gPh(v, 0.86, 1);
    for (let i = 0; i < n; i++) leaf(g, 0, -0.5, gFan(i, n, 1.32), 4 + 7 * s, 1.3 + 1.2 * s, i % 2 ? '#2f9a8a' : '#3aa898', false);
    [[-5.4, 17, 4.4, 0.12], [6.2, 13, 4.2, 0.24], [0.4, 26, 5, 0]].forEach(([x, hm, w, d]) => {
      const q = gPh(pp, d, 0.72 + d), h = hm * gSm(q); if (h < 1.6) return;
      const ww = w * (0.6 + 0.4 * q), c = mix('#8ae0b8', '#5ad0a0', q);
      rrect(g, x - ww / 2, -h, ww, h, 0.9); g.fillStyle = lgrad(g, x - ww / 2, 0, x + ww / 2, 0, [shade(c, 0.4), c, shade(c, -0.42)]); g.fill(); stroke(g, INK, 0.55);
      for (let y = -4.6; y > -h + 2.4; y -= 4.6) { g.beginPath(); g.moveTo(x - ww / 2, y); g.lineTo(x + ww / 2, y); stroke(g, rgba('#1a5a4a', 0.6), 0.4); }
      ell(g, x, -h, ww / 2, 1.2, '#1a5a4a', INK, 0.5);
      if (dew > 0) { ell(g, x, -h + 0.2, (ww / 2 - 0.7) * dew, 0.75 * dew, '#b8ecff'); ell(g, x - 0.5, -h, 0.5 * dew, 0.25 * dew, '#ffffff'); }      // brim-full by morning
    });
  },
});
Object.assign(GROW, {
  quillgrass(g, v, ripe) {
    const n = 2 + Math.round(gPh(v, 0.16, 0.5) * 5), L = 5 + 19 * gSm(gPh(v, 0.16, 0.66)), tip = gPh(v, 0.6, 0.85), pale = ripe ? 1 : gSm(gPh(v, 0.8, 1.02));
    for (let i = 0; i < n; i++) {                 // dead straight, every one
      const a = gFan(i, n, 0.8), LL = L * (1 - Math.abs(i - (n - 1) / 2) * 0.05);
      g.save(); g.rotate(a);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(LL, 0); stroke(g, '#4a5a9a', 1.2); stroke(g, mix('#8a9ae0', '#f4e4fb', pale), 0.6);
      if (pale > 0.3) { g.beginPath(); g.moveTo(LL * 0.12, 0); g.lineTo(LL * 0.34, 0); g.moveTo(LL * 0.6, 0); g.lineTo(LL * 0.76, 0); stroke(g, '#7a8ad0', 0.6); }
      if (tip > 0) { g.beginPath(); g.ellipse(LL + 0.8 * tip, 0, 1.9 * tip, 1.1 * tip, 0, 0, TAU16); g.fillStyle = mix('#9ab0e0', i % 2 ? '#e0a8f0' : '#eec0f8', pale); g.fill(); stroke(g, INK, 0.35); }
      g.restore();
    }
  },
  spiralbine(g, v, ripe) {
    const s = gFol(v), h = 3 + 27 * s, w = 3.3, f = 0.56;
    const strand = front => {
      g.beginPath(); let pen = false;
      for (let y = 0; y <= h; y += 0.5) { if ((Math.cos(y * f) >= 0) === front) { const x = Math.sin(y * f) * w; if (pen) g.lineTo(x, -y); else { g.moveTo(x, -y); pen = true; } } else pen = false; }
    };
    strand(false); stroke(g, '#1e5a5a', 0.9);
    post16(g, 0, 31, 2);
    strand(true); stroke(g, '#1e5a5a', 1.9); stroke(g, '#3a9a9a', 1.1);
    for (let k = 0; k < Math.floor(h / 5.6); k++) { const sd = k % 2 ? 1 : -1; gHeart(g, sd * 4.6, -3.4 - k * 5.6, 1.9, k % 2 ? '#3a9a9a' : '#4aaaa8', sd * 0.5); }
    const o = { p: '#f0ffe0', m: '#c8e88a', n: 6, fs: 2.4, r: 1, g: '#6ab8a0', mid: '#7ad08a', c: '#8ae06a', draw(g2, x, y, r, col) {
      for (let j = 2; j >= 0; j--) for (const d of [[-0.8, 0, 0.8], [-0.55, 0.55], [0]][j]) ell(g2, x + d * 1.5 * r, y + (j * 1.5 + 0.4) * r, 1 * r + 0.2, 1.2 * r + 0.2, (j + (d > 0 ? 1 : 0)) % 2 ? col : shade(col, 0.22), rgba(INK, 0.6), 0.3);
    } };
    for (let k = 0; k < 5; k++) { const y = -6 - k * 4.8; if (-y < h) gSet(g, k % 2 ? 5.6 : -5.6, y, gK(v, k, 5), ripe, o); }
  },
  starwheel(g, v, ripe) {
    const s = gFol(v), h = 5 + 26 * gSm(gPh(v, 0.14, 0.7)), bud = gPh(v, 0.48, 0.6), open = ripe ? 1 : gPh(v, 0.6, 0.82), seed = ripe ? 1 : gPh(v, 0.8, 1);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-2, -h / 2, 0.6, -h); stroke(g, INK, 2.7); stroke(g, '#3a8aa0', 1.7);
    for (let k = 0; k < Math.floor(h / 6); k++) { const sd = k % 2 ? 1 : -1, y = -4 - k * 6; wavy16(g, -0.4, y, sd > 0 ? -0.35 : Math.PI + 0.35, 4 + 5.4 * s, 1.3 + 1.1 * s, k % 2 ? '#4a9ab0' : '#5aaac0'); }
    if (bud <= 0) { leaf(g, 0.6, -h, -2.2, 3.5, 1.5, '#5aaac0'); leaf(g, 0.6, -h, -0.94, 3.5, 1.5, '#4a9ab0'); return; }
    g.save(); g.translate(0.6, -h - 1); g.rotate(-0.3 + seed * 0.5);      // it turns after the suns as it ripens
    if (open <= 0) { ell(g, 0, -1, 2.2 * bud + 0.6, 2.8 * bud + 0.6, '#4a9ab0', INK, 0.5); g.restore(); return; }
    const cr = 2 + 1.5 * open, bl = 1.4 + 7.2 * open;
    if (open > 0.6) { g.beginPath(); g.arc(0, 0, cr + bl * 0.86, 0, TAU16); stroke(g, INK, 1.3); stroke(g, '#d88a1a', 0.7); }
    for (let i = 0; i < 8; i++) {
      g.save(); g.rotate(i / 8 * TAU16);
      g.beginPath(); g.moveTo(0, -cr * 0.8); g.bezierCurveTo(bl * 0.5, -cr - bl * 0.15, bl * 0.6, -cr - bl * 0.75, bl * 0.12, -cr - bl); g.quadraticCurveTo(-bl * 0.2, -cr - bl * 0.45, 0, -cr * 0.8); g.closePath();
      g.fillStyle = i % 2 ? '#f8a82a' : '#ffc85a'; g.fill(); stroke(g, INK, 0.45);
      g.restore();
    }
    blob(g, 0, 0, cr, '#e07a1a', 0.35, -0.3); g.beginPath(); g.arc(0, 0, cr, 0, TAU16); stroke(g, INK, 0.5);
    if (seed > 0.3) spiral16(g, 0, 0, cr * 0.8, 1.5, '#fff0b0', 0.5);
    g.restore();
  },
  frillfern(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), C = ['#6a3ab8', '#7a4ac8', '#8a5ad8'], cu = ripe ? 1.3 : 0.5 + 0.7 * gPh(v, 0.5, 1);
    for (let i = 0; i < n; i++) { const rel = i - (n - 1) / 2; frill16(g, rel * 0.42 + (rel ? 0 : 0.001), (0.35 + 0.9 * s) * (1 - Math.abs(rel) * 0.06), C[i % 3], s > 0.4 ? cu : 0); }
  },
  bellfruit(g, v, ripe) {
    gOrch(g, v, ripe, '#3a8ab0', { p: '#ffffff', m: '#c8f8ff', fs: 2.3, r: 2.2, g: '#6ab0a8', mid: '#8ad8d8', c: '#5ad8e8', draw(g2, x, y, r, col, rp) {
      if (rp > 0.5) ell(g2, x, y + 1.5 * r, 0.4 * r, 0.4 * r, '#f8e08a', INK, 0.3);
      g2.beginPath(); g2.moveTo(x - 0.3 * r, y - r * 0.9); g2.bezierCurveTo(x - 1.1 * r, y - 0.8 * r, x - 0.9 * r, y + 0.5 * r, x - 1.35 * r, y + 1.1 * r); g2.lineTo(x + 1.35 * r, y + 1.1 * r); g2.bezierCurveTo(x + 0.9 * r, y + 0.5 * r, x + 1.1 * r, y - 0.8 * r, x + 0.3 * r, y - r * 0.9); g2.closePath();
      g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.45);
      if (rp > 0.6) ell(g2, x - 0.45 * r, y, 0.2 * r, 0.6 * r, 'rgba(255,255,255,0.6)');
    } }, '#8a7aa8', 6.8);
  },
  puffcloud(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), h = 3 + 13 * gSm(gPh(v, 0.3, 0.7));
    for (let i = 0; i < n; i++) gTooth(g, 0, -0.5, gFan(i, n, 1.25), 4 + 6 * s, 1.1 + 1.2 * s, i % 2 ? '#6a9ac8' : '#7aaad8');
    if (h < 5) return;
    [[-0.34, 0.8, 0], [0.36, 0.7, 1], [0, 1, 2]].forEach(([lean, q, k]) => {
      const hh = h * q, tx = lean * hh, vk = gK(v, k, 3), bud = gPh(vk, 0.46, 0.56), open = gPh(vk, 0.56, 0.66), puff = ripe ? 1 : gPh(vk, 0.74, 0.96);
      g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(tx * 0.3, -hh * 0.6, tx, -hh); stroke(g, '#5a8ab8', 0.8);
      if (puff > 0) {                             // the boll swells, lets go and hangs there on its thread
        const r = 1.2 + 2.2 * puff, up = 3.4 * gPh(puff, 0.5, 1), cy = -hh - r * 0.6 - up;
        g.beginPath(); g.moveTo(tx, -hh); g.quadraticCurveTo(tx + 1, -hh - up * 0.5, tx, cy + r * 0.7); stroke(g, '#4a6a98', 0.35);
        for (const [dx, dy, q2] of [[-0.8, 0.1, 0.8], [0.8, 0.1, 0.8], [0, -0.5, 1]]) ell(g, tx + dx * r, cy + dy * r, r * q2 * 0.9 + 0.3, r * q2 * 0.9 + 0.3, rgba(INK, 0.55));
        for (const [dx, dy, q2] of [[-0.8, 0.1, 0.8], [0.8, 0.1, 0.8], [0, -0.5, 1]]) blob(g, tx + dx * r, cy + dy * r, r * q2 * 0.9, '#f8f6ff', 0.3, -0.12);
      } else if (open > 0) gFlower(g, tx, -hh, 2.8, '#d8d0ff', '#f8e08a', open, 6);
      else if (bud > 0) ell(g, tx, -hh, 0.9, 1.3, '#8ab0d8', rgba(INK, 0.5), 0.3);
    });
  },
  voidberry(g, v, ripe) {
    gBush12(g, v, ripe, '#4a6ab8', { p: '#e8e0ff', m: '#b8a0ff', fs: 1.8, r: 1.7, g: '#6a8ac8', mid: '#5a3a9a', c: '#1a0f3a', draw(g2, x, y, r, col, rp) {
      const cy = y + r * 0.6;
      if (rp > 0.7) { g2.beginPath(); g2.ellipse(x, cy, r * 1.5, r * 0.42, -0.4, Math.PI, TAU16); stroke(g2, '#b8a0ff', 0.3); }
      ell(g2, x, cy, r, r, col, mix('#3d2a1f', '#a898f0', rp), 0.45);
      if (rp > 0.5) ell(g2, x, cy, r * 0.6, r * 0.6, '#06030f');
      if (rp > 0.7) { g2.beginPath(); g2.ellipse(x, cy, r * 1.5, r * 0.42, -0.4, 0, Math.PI); stroke(g2, '#e8dcff', 0.35); }      // each grows its ring last
    } }, '#3a3a6a');
  },
  whisperleaf(g, v, ripe) {
    const s = gFol(v), P = [[0, -5], [-6, -6], [6, -6], [0, -11], [-3, -3], [4, -3]], n = Math.max(1, Math.ceil(s * P.length)), flush = ripe ? 1 : gPh(v, 0.66, 1.0);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -5 * s); stroke(g, INK, 1.6); stroke(g, '#4a5a6a', 0.9);
    for (let i = 0; i < n; i++) blob(g, P[i][0] * s, P[i][1] * s, 2.4 + 4 * s, i % 2 ? '#2f8a7a' : '#27786a', 0.25, -0.3);
    for (let i = 0; i < Math.round(9 * s); i++) wavy16(g, (hash2(i, 1, 220) - 0.5) * 17 * s, -3 - hash2(i, 2, 220) * 12 * s, -Math.PI / 2 + (hash2(i, 3, 220) - 0.5) * 3.4, 5 * s, 1.3 * s, i % 2 ? '#3ab890' : '#34a482');
    if (flush > 0) [[-6.4, -9, -2.3], [6, -11, -0.8], [0, -15, -1.57], [-2.6, -13, -1.9], [3.4, -8, -1.1]].forEach(([x, y, a], k) => { if (flush > k * 0.12) wavy16(g, x * s, y * s, a, 1.6 + 5 * flush, 0.6 + 1 * flush, '#7ae8c0'); });      // the new flush is what is picked
  },
  prismcob(g, v, ripe) {
    const s = gFol(v), h = 5 + 24 * gSm(gPh(v, 0.14, 0.72)), cob = ripe ? 1 : gPh(v, 0.55, 0.95), col = ripe ? 1 : gSm(gPh(v, 0.78, 1)), tas = gPh(v, 0.5, 0.66);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0.4, -h); stroke(g, INK, 2.4); stroke(g, '#3a9890', 1.5);
    for (let k = 0; k < Math.floor(h / 5); k++) {
      const sd = k % 2 ? 1 : -1, y = -3 - k * 5, L = 5 + 8 * s;
      g.beginPath(); g.moveTo(0.2, y); g.quadraticCurveTo(sd * L * 0.6, y - L * 0.5, sd * L, y + 1.4); g.quadraticCurveTo(sd * L * 0.5, y - L * 0.2, 0.2, y + 1.6); g.closePath(); g.fillStyle = k % 2 ? '#4aa8a0' : '#3a9890'; g.fill(); stroke(g, shade('#3a9890', -0.5), 0.45);
    }
    if (tas > 0) for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.42; g.beginPath(); g.moveTo(0.4, -h); g.lineTo(0.4 + Math.cos(a) * 5 * tas, -h + Math.sin(a) * 5 * tas); stroke(g, k % 2 ? '#f06ad0' : '#f8a8e4', 0.5); }
    if (cob <= 0) return;
    g.save(); g.translate(2.2, -h * 0.42); g.rotate(0.42);
    const rx = 1 + 2.3 * cob, ry = 2 + 6 * cob;
    leaf(g, 0, ry * 0.6, -Math.PI / 2 - 0.3, ry * 1.5, rx * 0.9, '#4aa8a0', false);
    g.beginPath(); g.ellipse(0, -ry * 0.5, rx, ry, 0, 0, TAU16); g.fillStyle = mix('#a8d8c8', '#f8d8f0', col); g.fill(); stroke(g, INK, 0.5);
    if (cob > 0.45) for (let j = 0; j < 6; j++) for (let i = -1; i <= 1; i++) ell(g, i * rx * 0.55 + (j % 2 ? rx * 0.26 : 0) - rx * 0.13, -ry * 1.3 + j * ry * 0.31, rx * 0.26, ry * 0.13, mix('#b8e0d0', RAINBOW16[Math.floor(hash2(i + 2, j, 216) * 6)], col));      // no two kernels alike
    g.restore();
  },
  silkstem(g, v, ripe) {
    const n = 2 + Math.round(gPh(v, 0.2, 0.5) * 3), h = 5 + 21 * gSm(gPh(v, 0.14, 0.75)), fray = ripe ? 1 : gPh(v, 0.7, 0.98);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, bx = rel * 3.4, hh = h * (1 - Math.abs(rel) * 0.12), tx = rel * (5 + hh * 0.22), c = mix('#5a8ac8', '#dce8ff', fray * 0.85);
      g.beginPath(); g.moveTo(bx, 0); g.lineTo(tx, -hh); stroke(g, mix('#2a4a88', '#6a8ab8', fray), 1.3); stroke(g, c, 0.7);
      if (fray < 0.9) for (let k = 1; k <= Math.floor(hh / 6); k++) { const t = k / (Math.floor(hh / 6) + 1); leaf(g, bx + (tx - bx) * t, -hh * t, (k + i) % 2 ? -0.5 : Math.PI + 0.5, 3.4, 0.7, '#5a8ac8', false); }
      if (fray > 0) for (const d of [-1, 1]) {    // the tops come apart into thread
        const ex = tx + d * (1.4 + 2.4 * fray), ey = -hh - 1.6 - 2 * fray;
        g.beginPath(); g.moveTo(tx, -hh); g.quadraticCurveTo(tx + d * 0.4, -hh - 2.4 * fray, ex, ey); stroke(g, '#5a8ac8', 0.75); stroke(g, '#ffffff', 0.4);
        curl16(g, ex, ey, 0.7 + 1 * fray, d, 1.15, '#5a8ac8', 0.75); curl16(g, ex, ey, 0.7 + 1 * fray, d, 1.15, '#ffffff', 0.4);
      }
    }
    if (ripe) glint16(g, 3.4, -h - 3, 1.6, '#ffffff');
  },
  lumigrape(g, v, ripe) {
    const s = gFol(v), h = 3 + 22 * s;
    [-9, 9].forEach(x => post16(g, x, 26, 1.8));
    g.strokeStyle = '#8a82a8'; g.lineWidth = 0.8; for (const y of [-24, -16, -8]) { g.beginPath(); g.moveTo(-9, y); g.lineTo(9, y); g.stroke(); }
    g.beginPath(); g.moveTo(-8, 0); for (let y = 0; y <= h; y += 2) g.lineTo(Math.sin(y * 0.36 - 1.4) * 8, -y); stroke(g, '#2a7a6e', 1);
    for (let k = 0; k < Math.round(9 * s); k++) gHeart(g, -8 + (k % 3) * 8, -4 - Math.floor(k / 3) * 7, 2.6, k % 2 ? '#3a9a8a' : '#48aa98', k % 2 ? 0.4 : -0.4);
    const o = { p: '#f0e0ff', m: '#d8b0ff', fs: 2.1, r: 1, g: '#6ab8a0', mid: '#9a8ad8', c: '#b05af0', draw(g2, x, y, r, col, rp) {
      if (rp > 0.5) glow16(g2, x, y + 2.6 * r, 5.4 * r, '#d8a0ff', 0.75 * rp);      // the bunch lights as it ripens
      [[-1.3, 0.6], [1.3, 0.6], [0, 0.2], [-0.7, 2.6], [0.7, 2.6], [0, 4.6]].forEach(([dx, dy]) => { ell(g2, x + dx * r, y + dy * r, 1.15 * r + 0.15, 1.15 * r + 0.15, col, INK, 0.35); if (rp > 0.6) ell(g2, x + dx * r, y + dy * r, 0.4 * r, 0.4 * r, 'rgba(255,246,255,0.9)'); });
    } };
    [[-4.4, -19], [4.6, -13], [-0.6, -8]].forEach(([x, y], k) => { if (-y < h) gSet(g, x, y, gK(v, k, 3), ripe, o); });
  },
  emberberry(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 5);
    for (let i = 0; i < n; i++) {                 // a low mat of violet leaves
      const a = gFan(i, n, 1.32), L = 3 + 7.4 * s, x = Math.cos(a) * L * 0.5, y = -0.5 + Math.sin(a) * L * 0.5;
      g.beginPath(); g.moveTo(0, -0.5); g.lineTo(x, y); stroke(g, '#4a2a6a', 0.7);
      leaf(g, x, y, a, L * 0.6, 1.2 + 1.3 * s, i % 2 ? '#7a4a9a' : '#8a5aaa');
    }
    if (s >= 0.75) [[-5.6, -3.4], [5.2, -4.6], [0, -8]].forEach(([x, y], k) => gSet(g, x * s, y * s, gK(v, k, 3), ripe, { p: '#ffe8d0', m: '#ffb02a', fs: 1.8, r: 1.7, g: '#8a6ab0', mid: '#e89a5a', c: '#ff7a2a', draw(g2, x2, y2, r, col, rp) {
      if (rp > 0.6) glow16(g2, x2, y2, r * 2.4, '#ffb02a', 0.65 * rp);
      ell(g2, x2, y2, r, r, col, INK, 0.45);
      if (rp > 0.5) { ell(g2, x2, y2, r * 0.5, r * 0.5, '#fff2a0'); g2.beginPath(); g2.moveTo(x2 - r * 0.8, y2 + r * 0.2); g2.lineTo(x2 - r * 0.3, y2 + r * 0.6); stroke(g2, rgba('#6a1400', 0.7), 0.3); }
    } }));
  },
});
Object.assign(GROW, {
  rumblegourd(g, v, ripe) {
    const s = gFol(v), up = gSm(gPh(v, 0.42, 0.68)), col = ripe ? 1 : gPh(v, 0.62, 1.0), fl = gPh(v, 0.36, 0.46) * (1 - gPh(v, 0.5, 0.6));
    vine16(g, v, '#2f8a9a', '#1e6a7a');
    if (fl > 0 && !ripe) gFlower(g, 0, -3, 3.4, '#c8f4f8', '#f8e08a', fl, 5);
    if (up <= 0) return;
    const r = 1.2 + 7.6 * up, cy = -r * 0.82, c = mix('#8ad0b0', '#3ab8c8', col);
    for (const [dx, q] of [[-0.82, 0.5], [0.82, 0.5], [-0.42, 0.54], [0.42, 0.54], [0, 0.56]]) { g.beginPath(); g.ellipse(dx * r, cy + Math.abs(dx) * r * 0.08, q * r, r * 0.88, 0, 0, TAU16); g.fillStyle = lgrad(g, (dx - q) * r, 0, (dx + q) * r, 0, [shade(c, 0.45), c, shade(c, -0.45)]); g.fill(); stroke(g, INK, 0.55); }
    if (r > 4) [[-0.8, -0.2], [-0.2, 0.36], [0.5, -0.3], [0.84, 0.3], [0.1, -0.5]].forEach(([dx, dy]) => ell(g, dx * r, cy + dy * r, r * 0.13, r * 0.1, shade(c, 0.4), rgba(INK, 0.5), 0.3));      // knobs
    g.beginPath(); g.moveTo(0, cy - r * 0.84); g.quadraticCurveTo(0.2, cy - r * 0.84 - 2, 1.6, cy - r * 0.84 - 2.4); stroke(g, INK, 1.7); stroke(g, '#2f8a9a', 0.9);
    if (ripe) for (const q of [1.5, 1.72]) { g.beginPath(); g.arc(0, cy, r * q, -0.34, 0.34); stroke(g, rgba(INK, 0.85), 0.55); g.beginPath(); g.arc(0, cy, r * q, Math.PI - 0.34, Math.PI + 0.34); stroke(g, rgba(INK, 0.85), 0.55); }      // and when it is ripe it rumbles
  },
  mistgrain(g, v, ripe) {
    gCereal(g, v, ripe, { n: 4, h: 21, green: '#6ab8c8', gold: '#a8d4e0', eg: '#b8e0e8', ec: '#f2f9ff', nod: 0.9, el: 8, awn: 0 });
    const m = gPh(v, 0.3, 0.62);
    if (m > 0) [[-4.6, -1.2, 4.6, 2.2], [4.4, -1, 5, 2.4], [0, -2.8, 3.8, 2], [-0.6, 0.6, 7, 1.7]].forEach(([x, y, rx, ry]) => ell(g, x, y, rx * (0.5 + 0.5 * m), ry * (0.5 + 0.5 * m), rgba('#ffffff', 0.62 * m), rgba('#8ab8d8', 0.4 * m), 0.3));      // it makes its own weather
  },
  glossdrop(g, v, ripe) {
    gOrch(g, v, ripe, '#4a8a9a', { p: '#f8ffe0', m: '#e8f08a', fs: 1.9, r: 1.7, g: '#6aa8a0', mid: '#a8c84a', c: '#c8e02a', draw(g2, x, y, r, col, rp) {
      g2.beginPath(); g2.moveTo(x, y - 0.9 * r); g2.bezierCurveTo(x + 0.3 * r, y + 0.1 * r, x + r, y + 0.7 * r, x + r, y + 1.3 * r); g2.arc(x, y + 1.3 * r, r, 0, Math.PI); g2.bezierCurveTo(x - r, y + 0.7 * r, x - 0.3 * r, y + 0.1 * r, x, y - 0.9 * r); g2.closePath();
      g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.45);
      if (rp > 0.4) { g2.beginPath(); g2.ellipse(x - 0.4 * r, y + 1.1 * r, 0.22 * r, 0.5 * r, 0.3, 0, TAU16); g2.fillStyle = 'rgba(255,255,255,0.85)'; g2.fill(); }
    } }, '#7a7a9a', 6.4);
  },
  hushbloom(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), h = 3 + 17 * gSm(gPh(v, 0.3, 0.7)), bl = ripe ? 1 : gPh(v, 0.6, 0.97);
    for (let i = 0; i < n; i++) leaf(g, 0, -0.5, gFan(i, n, 1.2), 4 + 5.4 * s, 0.9 + 0.7 * s, i % 2 ? '#7a6ac8' : '#8a7ad8', false);
    if (h < 5) return;
    [[-0.5, 0.82], [0.5, 0.76], [0.08, 1]].forEach(([lean, q], j) => {
      const hh = h * q, x2 = lean * hh * (0.6 + 0.5 * bl), y2 = -hh + Math.abs(lean) * 5 * bl, cx = lean * hh * 0.2, cy = -hh * 0.95;
      g.beginPath(); g.moveTo(0, -0.5); g.quadraticCurveTo(cx, cy, x2, y2); stroke(g, '#6a5ab8', 0.8);
      const K = Math.round(4 * bl);              // the tufts open from the bottom of each wand, and their weight bows it
      for (let k = 0; k < K; k++) { const [x, y] = gBend14(0.55 + k * 0.15, 0, -0.5, cx, cy, x2, y2), r = (1.9 - k * 0.22) * (0.6 + 0.4 * bl); ell(g, x, y, r + 0.8, r + 0.8, rgba('#f8b0e4', 0.35)); ell(g, x, y, r, r, (k + j) % 2 ? '#f08ad8' : '#f8a8e4', rgba(INK, 0.45), 0.3); }
      if (!K && v > 0.5) ell(g, x2, y2, 0.8, 1.1, '#b89ae0', rgba(INK, 0.5), 0.3);
    });
  },
  wobblefruit(g, v, ripe) {
    const up = gSm(gPh(v, 0.5, 0.84)), col = ripe ? 1 : gPh(v, 0.7, 1.0), fl = gPh(v, 0.38, 0.47) * (1 - gPh(v, 0.5, 0.58));
    vine16(g, v, '#3aa8a0', '#2a8a80');
    if (fl > 0 && !ripe) gFlower(g, 0, -3, 3.4, '#e0fff4', '#f8e08a', fl, 6);
    if (up <= 0 && !ripe) return;
    const R = ripe ? 19 : 2.4 + 16.6 * up;
    if (ripe) { g.beginPath(); g.moveTo(-10.4, 0.4); g.bezierCurveTo(-12.4, -9, -7.4, -16.4, -1, -17); stroke(g, rgba('#2a8a80', 0.6), 0.6); g.beginPath(); g.moveTo(11.6, -1); g.bezierCurveTo(12.4, -6, 11.4, -10, 9.4, -13); stroke(g, rgba('#2a8a80', 0.6), 0.6); }      // caught mid-wobble
    jelly16(g, 0, 1, R, mix('#b0e4d0', '#6af0c8', col), 0.55, R > 9);
    if (R > 6) for (let k = 0; k < 4; k++) leaf(g, 0, 1 - R, -Math.PI / 2 + (k - 1.5) * 0.9, R * 0.2, R * 0.07, k % 2 ? '#3aa8a0' : '#4ab8b0', false);
  },
  tingleberry(g, v, ripe) {
    const f = gFol(v), s = 0.2 + 0.8 * f, tiers = 1 + Math.floor(f * 3.99);
    g.fillStyle = '#5a5a7a'; g.fillRect(-0.9, -5 * s, 1.8, 5 * s + 0.4);
    for (let k = 0; k < tiers; k++) {             // a little spire of blue needles, tier on tier
      const y = -4 - k * 5.2 * s, w = (10.6 - k * 2.3) * s, m = 6;
      g.beginPath(); g.moveTo(0, y - 9.4 * s);
      for (let q = 0; q <= m; q++) { const x = w - q * 2 * w / m; g.lineTo(x, y + (q % 2 ? 2.2 * s : 0)); }
      g.closePath(); g.fillStyle = lgrad(g, 0, y - 9 * s, 0, y, ['#7aaae0', '#4a7ab8', '#3a5a98']); g.fill(); stroke(g, shade('#3a5a98', -0.45), 0.5);
      g.beginPath(); g.moveTo(-w * 0.5, y - 1); g.lineTo(0, y - 8 * s); stroke(g, rgba('#d8ecff', 0.5), 0.4);
    }
    if (tiers < 4) return;
    const o = { p: '#f0f8ff', m: '#c8e4ff', fs: 1.6, r: 1.5, g: '#6a9ac8', mid: '#a8d0f0', c: '#8ac8ff', draw(g2, x, y, r, col, rp) {
      if (rp > 0.6) for (let q = 0; q < 6; q++) { const a = q / 6 * TAU16 + 0.3; g2.beginPath(); g2.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g2.lineTo(x + Math.cos(a) * (r + 1.1), y + Math.sin(a) * (r + 1.1)); stroke(g2, '#f4fbff', 0.4); }      // the frost comes last
      ell(g2, x, y, r, r, col, INK, 0.4);
      if (rp > 0.5) ell(g2, x - r * 0.2, y - r * 0.4, r * 0.5, r * 0.28, 'rgba(255,255,255,0.8)');
    } };
    for (let i = 0; i < 7; i++) gSet(g, (hash2(i, 1, 230) - 0.5) * 14 * (1 - hash2(i, 2, 230) * 0.62), -3 - hash2(i, 2, 230) * 15, gK(v, i, 7), ripe, o);
  },
  plushfruit(g, v, ripe) {
    gOrch(g, v, ripe, '#5a9ab0', { p: '#fff0f6', m: '#f8c8d8', fs: 2.3, r: 2.3, g: '#7ab8b0', mid: '#f0c0c8', c: '#f8a8c8', draw(g2, x, y, r, col, rp) {
      ell(g2, x, y, r * 1.1, r * 0.95, col, INK, 0.45);
      if (rp > 0.4) {                             // it buttons itself as it softens
        for (let k = 0; k < 4; k++) { const a = k / 4 * TAU16 + 0.5; g2.beginPath(); g2.moveTo(x, y); g2.lineTo(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.78); stroke(g2, rgba('#b84a7c', 0.45), 0.3); }
        ell(g2, x, y, r * 0.24, r * 0.22, '#c85a8c');
      }
    } }, '#8a7a9a', 6.8);
  },
  umberpod(g, v, ripe) {
    const s = gTreelet(g, v, '#3a7a8a', 6.6, '#6a5a7a');
    if (s >= 0.75) [[-6.4, -11], [5.4, -12.4], [0.4, -9.4], [-2.4, -16], [6.4, -7.4]].forEach(([x, y], k) => gSet(g, x * s, y * s, gK(v, k, 5), ripe, { p: '#f8e0f0', m: '#e8b0d0', fs: 1.8, r: 1.5, g: '#6aa8a0', mid: '#a87a90', c: '#7a4a6a', draw(g2, x2, y2, r, col, rp) {
      g2.beginPath(); g2.moveTo(x2, y2 - 1.2); g2.lineTo(x2, y2 + 0.4 * r); stroke(g2, '#d8b0c8', 0.35);      // each hangs by a thread it spun itself
      g2.beginPath(); g2.ellipse(x2, y2 + 2.2 * r, 0.95 * r + 0.2, 2 * r + 0.2, 0, 0, TAU16); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.4);
      if (rp > 0.5) for (const d of [-0.8, 0, 0.8]) { g2.beginPath(); g2.moveTo(x2 - 0.85 * r, y2 + (2.3 + d) * r); g2.lineTo(x2 + 0.85 * r, y2 + (1.9 + d) * r); stroke(g2, rgba('#e8c8dc', 0.6 * rp), 0.3); }
    } }));
  },
  bogcurl(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 3), fat = ripe ? 1 : gPh(v, 0.6, 1);
    for (let i = 0; i < n; i++) {                 // shoots that stay wound up tight until the ground is wet enough
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, hh = (3 + 15 * s) * (1 - Math.abs(rel) * 0.5), x = rel * 9, tx = x + rel * 4, dir = rel > 0 ? -1 : 1, r = 1.1 + 1.5 * s + 0.8 * fat, c = ['#2fa87a', '#4ad88a', '#3ac080'][i % 3];
      g.beginPath(); g.moveTo(x * 0.3, 0); g.quadraticCurveTo(x * 0.9, -hh * 0.5, tx, -hh); stroke(g, '#1e6a4e', 1.7 + 0.6 * fat); stroke(g, c, 1 + 0.5 * fat);
      if (s > 0.5) for (let k = 1; k <= 2; k++) { const [px, py] = gBend14(k / 3.4, x * 0.3, 0, x * 0.9, -hh * 0.5, tx, -hh); leaf(g, px, py, dir > 0 ? Math.PI + 0.5 : -0.5, 2.4 + 1.4 * s, 0.9, c, false); }
      curl16(g, tx, -hh, r, dir, 1.5 - 0.3 * fat, '#1e6a4e', 1.7 + 0.6 * fat); curl16(g, tx, -hh, r, dir, 1.5 - 0.3 * fat, mix(c, '#8af0b0', fat * 0.6), 1 + 0.5 * fat);
    }
  },
  flutereed(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(gPh(v, 0.2, 0.5) * 3), h = 5 + 22 * gSm(gPh(v, 0.14, 0.75)), gold = ripe ? 1 : gPh(v, 0.8, 1);
    for (let i = 0; i < n; i++) {
      const rel = n > 1 ? i / (n - 1) - 0.5 : 0, x = rel * 6.4, hh = h * (1 - ((i * 3) % 4) * 0.09), c = mix('#5aa8a0', '#e8d07a', gold), w = 1.2 + 0.6 * s;
      leaf(g, x, 0, -Math.PI / 2 + (i % 2 ? 0.6 : -0.6), hh * 0.4, 1, '#5aa8a0', false);
      g.save(); g.translate(x, 0); g.rotate(rel * 0.16);
      g.fillStyle = lgrad(g, -w / 2, 0, w / 2, 0, [shade(c, 0.4), c, shade(c, -0.35)]); g.fillRect(-w / 2, -hh, w, hh); g.strokeStyle = INK; g.lineWidth = 0.4; g.strokeRect(-w / 2, -hh, w, hh);
      for (let y = -5; y > -hh + 1; y -= 5) { g.fillStyle = shade(c, -0.45); g.fillRect(-w / 2 - 0.2, y, w + 0.4, 0.5); }
      ell(g, 0, -hh, w / 2, 0.5, '#4a3410');
      if (gold > 0.3) for (let k = 0; k < 3; k++) ell(g, 0, -hh + 2 + k * 2.2, 0.36, 0.36, '#4a3410');      // the holes that give each one its note
      g.restore();
    }
  },
  driftberry(g, v, ripe) {
    const s = gFol(v), n = 3 + Math.round(s * 4), fr = ripe ? 1 : gPh(v, 0.56, 0.95), rp = ripe ? 1 : gSm(gPh(v, 0.82, 1)), fl = gPh(v, 0.47, 0.54) * (1 - gPh(v, 0.56, 0.62));
    for (let i = 0; i < n; i++) gTooth(g, 0, -0.5, gFan(i, n, 1.3), 4 + 6.4 * s, 1.2 + 1.4 * s, i % 2 ? '#4a9aa8' : '#5aaab8');
    if (fl > 0 && !ripe) gFlower(g, 0, -4, 3, '#fffbe0', '#f8d84a', fl, 5);
    if (fr <= 0) return;
    [[-7.4, -16, -3], [8, -13, 4], [0.6, -23, 1]].forEach(([tx, ty, cx], k) => {      // the berries pay out their threads as they swell
      const q = gPh(fr, k * 0.12, 0.76 + k * 0.12); if (q <= 0) return;
      const x = tx * q, y = -3 + (ty + 3) * gSm(q), r = 0.8 + 2.7 * gSm(q);
      g.beginPath(); g.moveTo(0, -1.4); g.quadraticCurveTo(cx * q, y * 0.4, x, y + r); stroke(g, '#3a8a98', 0.45);
      if (rp > 0.5) glow16(g, x, y, r * 1.8, '#ffe88a', 0.6 * rp);
      ell(g, x, y, r, r, mix('#a8c890', '#f8d84a', rp), INK, 0.45); ell(g, x - r * 0.3, y - r * 0.35, r * 0.3, r * 0.22, 'rgba(255,255,255,0.75)');
    });
  },
});
Object.assign(GROW, {
  nectarbell(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 3), h = 3 + 17 * gSm(gPh(v, 0.3, 0.68));
    for (let i = 0; i < n; i++) leaf(g, 0, -0.5, gFan(i, n, 1.15), 4 + 7 * s, 1.3 + 1.3 * s, i % 2 ? '#5a9ac8' : '#6aaad8');
    if (h < 5) return;
    const x2 = h * 0.52, y2 = -h * 0.66;
    g.beginPath(); g.moveTo(0, -0.5); g.quadraticCurveTo(-1, -h * 1.34, x2, y2); stroke(g, '#3a7aa8', 0.9);
    for (let k = 0; k < 3; k++) {                 // the bells open one after another down the arch and fill until they drip
      const [x, y] = gBend14(0.58 + k * 0.2, 0, -0.5, -1, -h * 1.34, x2, y2), vk = gK(v, 2 - k, 3), bud = gPh(vk, 0.5, 0.62), q = ripe ? 1 : gPh(vk, 0.7, 0.95);
      if (q > 0) {
        const sc = 0.28 + 0.34 * gSm(q);
        g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 1.2); stroke(g, '#3a7aa8', 0.5);
        bell16(g, x, y + 1.2, sc, mix('#c8d88a', '#f8c84a', q), 0.4);
        if (q > 0.8) { ell(g, x, y + 1.2 + 7.6 * sc, 3.4 * sc, 0.9 * sc, '#c8861a'); drop16(g, x, y + 1.2 + 11.6 * sc, 1.5 * sc + 0.2, '#ffb02a', 0.3); }
      } else if (bud > 0) ell(g, x, y + 1, 0.8 * bud + 0.3, 1.2 * bud + 0.3, '#a8c8a0', rgba(INK, 0.5), 0.3);
    }
  },
  crystalcap(g, v, ripe) {
    const up = ripe ? 1 : gSm(gPh(v, 0.18, 0.92)), s = gFol(v);
    for (const a of [-2.75, -0.4]) leaf(g, 0, 0, a, 2 + 3.4 * s, 0.9 + 0.5 * s, '#7a6ac8', false);
    [[-5.4, 0.56, 0.3], [5, 0.46, 0.45], [0, 1, 0]].forEach(([x, sz, d]) => {      // one big and two small, the caps cutting their facets as they widen
      const q = ripe ? 1 : gPh(up, d, 1); if (q <= 0) return;
      const h = (2 + 9.4 * q) * sz, w = (1.4 + 6.8 * q) * sz, sw = (0.8 + 1 * q) * sz, c = mix('#b0a0e0', '#8ae8f8', gSm(q));
      g.beginPath(); g.moveTo(x - sw, -h); g.lineTo(x - sw * 1.4, 0.4); g.lineTo(x + sw * 1.4, 0.4); g.lineTo(x + sw, -h); g.closePath(); g.fillStyle = lgrad(g, x - sw, 0, x + sw, 0, ['#fbf8ff', '#d8d0f0', '#a098c4']); g.fill(); stroke(g, INK, 0.45);
      ell(g, x, -h + w * 0.1, w * 0.74, w * 0.16, '#7a6ac8', INK, 0.4);
      gem16(g, x, -h, w, w * (0.55 + 0.45 * q), c, 0.5);
      if (ripe && sz === 1) { glint16(g, x - w * 0.4, -h - w * 0.5, 1.7, '#ffffff'); glint16(g, x + w * 0.55, -h - w * 0.8, 1.1, '#ffffff'); }
    });
  },
  thunderroot(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 3), sh = ripe ? 1 : gPh(v, 0.5, 0.97), zap = ripe ? 1 : gPh(v, 0.8, 1), T = [];
    for (let i = 0; i < n; i++) { const a = gFan(i, n, 0.95), L = (5 + 11 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.08); gTooth(g, 0, -0.6, a, L, 1.3 + 1.5 * s, i % 2 ? '#6a6ac8' : '#5a5ab8'); T.push([Math.cos(a) * L, -0.6 + Math.sin(a) * L]); }
    if (sh > 0) {
      const r = 1 + 3.1 * sh;
      gCrown(g, 0, 1, r, mix('#f4f0b0', '#e8d82a', gSm(sh)), ripe);
      if (r > 2.6) { g.beginPath(); g.moveTo(-r * 0.3, 1 - r * 0.7); g.lineTo(r * 0.2, 1 - r * 0.35); g.lineTo(-r * 0.1, 1 - r * 0.3); g.lineTo(r * 0.35, 0.9); stroke(g, '#a87a0a', 0.45); }
    }
    if (zap > 0) for (let i = 0; i + 1 < T.length; i += 2) {      // static jumps from leaf tip to leaf tip
      const [x0, y0] = T[i], [x1, y1] = T[i + 1], mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - 2;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(mx - 0.8, my + 1.4); g.lineTo(mx + 0.8, my - 1); g.lineTo(x1, y1); stroke(g, rgba('#5a5ab8', 0.8 * zap), 0.9); stroke(g, rgba('#f8fbd0', zap), 0.45);
    }
  },
  glowcane(g, v, ripe) {
    const s = gFol(v), h = 4 + 22 * gSm(gPh(v, 0.16, 0.8)), lit = ripe ? 1 : gSm(gPh(v, 0.5, 0.95));
    if (lit > 0.4) glow16(g, 0, -h * 0.55, h * 0.7, '#6af8a8', 0.55 * lit);
    for (const [x, lean, q] of [[-1.9, -0.1, 0.82], [1.7, 0.09, 1]]) {
      const hh = h * q, w = 1.5 + 0.9 * s, m = Math.max(1, Math.round(hh / 5)), tx = x + Math.sin(lean) * hh, ty = -Math.cos(lean) * hh, e = mix('#3aa890', '#2ab878', lit), core = mix('#6ad0a8', '#eafff2', lit);
      for (let k = 0; k < 2 + Math.round(s); k++) leaf(g, tx, ty + k * 1.4, -Math.PI / 2 + (k % 2 ? 1 : -1) * (0.5 + k * 0.25), 4 + 5 * s, 0.9 + 0.5 * s, k % 2 ? '#3ab8a0' : '#2fa890', false);
      g.save(); g.translate(x, 0); g.rotate(lean);
      for (let k = 0; k < m; k++) {               // the light climbs it joint by joint
        const y0 = -hh * k / m, y1 = -hh * (k + 1) / m;
        g.fillStyle = lgrad(g, -w / 2, 0, w / 2, 0, [e, lit * m > k ? core : mix(e, core, 0.3), e]); g.fillRect(-w / 2, y1, w, y0 - y1);
        g.strokeStyle = INK; g.lineWidth = 0.4; g.strokeRect(-w / 2, y1, w, y0 - y1);
        g.fillStyle = '#1a7a52'; g.fillRect(-w / 2 - 0.3, y0 - 0.5, w + 0.6, 0.6);
      }
      g.restore();
    }
  },
  cloudmoss(g, v, ripe) {
    const m = ripe ? 1 : gSm(gPh(v, 0.2, 0.72)), puff = ripe ? 1 : gPh(v, 0.72, 0.97), w = 3 + 8 * m, lift = 3 * gSm(puff), n = 3 + Math.round(4 * m), B = [];
    for (let i = 0; i < n; i++) { const rel = n > 1 ? (i / (n - 1) - 0.5) * 2 : 0; B.push([rel * w, -0.8 - (1 - rel * rel) * (1.6 + 3.4 * m) - lift, 1.5 + 1.9 * m]); }
    for (let i = 0; i < n - 1; i++) B.push([(B[i][0] + B[i + 1][0]) / 2, -0.4 - lift + 0.4 * m, 1.3 + 1.5 * m]);
    if (puff > 0) for (const sd of [-1, 1]) {     // when it starts to lift, it has to be weighted down
      g.beginPath(); g.moveTo(sd * w * 0.85, 0.6); g.lineTo(sd * w * 0.6, -1 - lift); stroke(g, '#c8c8e8', 0.4);
      ell(g, sd * w * 0.85, 1, 1.3, 0.9, '#8a8ab0', INK, 0.4);
    }
    B.forEach(([x, y, r]) => ell(g, x, y, r + 0.45, r + 0.45, rgba(INK, 0.6)));
    B.forEach(([x, y, r]) => blob(g, x, y, r, mix('#a8b0e0', '#eeeeff', 0.3 + 0.7 * m), 0.4, -0.16));
    for (let k = 0; k < Math.round(12 * m); k++) ell(g, (hash2(k, 1, 407) - 0.5) * 1.7 * w, -1.6 - lift - hash2(k, 2, 407) * (1.4 + 2.6 * m), 0.4, 0.32, k % 3 ? rgba('#8a9ad8', 0.75) : rgba('#5ac0b8', 0.7));
    if (lift > 0.5) ell(g, 0, 0.6, w * 0.7, 0.6, rgba('#3a2a4a', 0.22));
  },
  novafruit(g, v, ripe) {
    const s = gFol(v), th = 3 + 9 * s, tw = 0.9 + 1.7 * s, n = 4 + Math.round(s * 7), cy = -th - 4 * s;
    g.beginPath(); g.moveTo(-tw / 2 - 0.4, 0); g.lineTo(-tw / 2 + 0.2, -th); g.lineTo(tw / 2 - 0.2, -th); g.lineTo(tw / 2 + 0.4, 0); g.closePath(); g.fillStyle = '#5a4a6a'; g.fill(); stroke(g, INK, 0.5);
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * (TAU16 * 0.82 / n); leaf(g, 0, cy, a, 4 + 7.4 * s, 1.3 + 1.5 * s, i % 2 ? '#6a5ab8' : '#7a6ac8'); }      // a crown of violet blades, spread like a burst
    blob(g, 0, cy, 1.4 + 2 * s, '#5a4aa8', 0.3, -0.3);
    if (s >= 0.75) [[-7, -1], [6.4, -3], [0.6, 1.6], [-3.4, -8.4], [4.4, -9]].forEach(([x, y], k) => gSet(g, x * s, cy + y * s, gK(v, k, 5), ripe, { p: '#fff0d0', m: '#ffd05a', fs: 2.2, r: 2.1, g: '#8a8ac8', mid: '#f0b080', c: '#ff8a4a', draw(g2, x2, y2, r, col, rp) {
      if (rp > 0.75) { star16(g2, x2, y2, r * 2, 8, 0.56, rgba('#ffe89a', 0.95), 0, 0.3, '#e89a2a'); }      // the flash
      ell(g2, x2, y2, r, r, col, INK, 0.45);
      if (rp > 0.5) ell(g2, x2 - r * 0.1, y2 - r * 0.1, r * 0.45, r * 0.45, '#fff6c0');
    } }));
  },
  echolily(g, v, ripe) {
    const s = gFol(v), n = 2 + Math.round(s * 3), h = 3 + 16 * gSm(gPh(v, 0.3, 0.7));
    for (let i = 0; i < n; i++) leaf(g, (i - (n - 1) / 2) * 0.6, -0.5, gFan(i, n, 0.85), (5 + 9 * s) * (1 - Math.abs(i - (n - 1) / 2) * 0.1), 1.1 + 0.8 * s, i % 2 ? '#4a8ac8' : '#5a9ad8', false);
    if (h < 5) return;
    [[-0.42, 0.78, -0.75], [0.3, 1, 0.6]].forEach(([lean, q0, tilt], k) => {
      const hh = h * q0, tx = lean * hh, vk = gK(v, k, 2), bud = gPh(vk, 0.5, 0.62), q = ripe ? 1 : gPh(vk, 0.62, 0.95);
      g.beginPath(); g.moveTo(0, -0.5); g.quadraticCurveTo(tx * 0.2, -hh * 0.7, tx, -hh); stroke(g, '#3a7ab8', 0.9);
      if (q <= 0) { if (bud > 0) ell(g, tx, -hh - 1, 0.9 * bud + 0.3, 1.6 * bud + 0.4, '#a88ae0', rgba(INK, 0.5), 0.3); return; }
      const rx = 1.2 + 3.6 * q, ry = 0.7 + 2 * q, L = 2 + 4 * q;      // a trumpet, and in its mouth ring within ring
      g.save(); g.translate(tx, -hh); g.rotate(tilt);
      g.beginPath(); g.moveTo(-rx, -L); g.quadraticCurveTo(-0.6, -L * 0.6, -0.5, 0); g.lineTo(0.5, 0); g.quadraticCurveTo(0.6, -L * 0.6, rx, -L); g.closePath(); g.fillStyle = lgrad(g, -rx, 0, rx, 0, ['#b47af0', '#8a4ad0', '#5a2a9a']); g.fill(); stroke(g, INK, 0.45);
      [[1, '#d8a8ff'], [0.68, '#a86ae8'], [0.4, '#e0b8ff'], [0.16, '#7a3ac0']].forEach(([f, c], j) => { if (j && q < 0.5) return; g.beginPath(); g.ellipse(0, -L, rx * f, ry * f, 0, 0, TAU16); g.fillStyle = c; g.fill(); stroke(g, j ? rgba(INK, 0.4) : INK, j ? 0.25 : 0.45); });
      if (ripe) { g.beginPath(); g.ellipse(0, -L - 0.6, rx * 1.35, ry * 1.5, 0, Math.PI + 0.7, TAU16 - 0.7); stroke(g, rgba('#a86ae8', 0.85), 0.4); }
      g.restore();
    });
  },
  magmaseed(g, v, ripe) {
    const s = gBush12(g, v, ripe, '#5a3a6a', null, '#2a1a2a');
    if (s > 0.35) [[-6, -9, -2.4], [6, -11, -0.7], [0, -17, -1.57]].forEach(([x, y, a], k) => leaf(g, x * s, y * s, a, 4.6 * s, 1.5 * s, k % 2 ? '#7a5a8a' : '#6a4a7a'));
    if (s >= 0.75) BUSH_SPOTS12.forEach(([x, y], k) => gSet(g, x * s, y * s, gK(v, k, 5), ripe, { p: '#ffd0b0', m: '#ff8a2a', fs: 1.8, r: 1.7, g: '#7a5a7a', mid: '#4a2a3a', c: '#3a2230', draw(g2, x2, y2, r, col, rp) {
      const cy = y2 + 0.8 * r;
      if (rp > 0.5) glow16(g2, x2, cy, r * 2.3, '#ff8a2a', 0.6 * rp);
      ell(g2, x2, cy, 1.15 * r, 1.3 * r, col, INK, 0.45);
      if (rp > 0.5) {                             // the pod cracks, and what is inside is still alight
        g2.beginPath(); g2.moveTo(x2 - r * 0.9, cy); g2.quadraticCurveTo(x2, cy - r * 0.7 * rp, x2 + r * 0.9, cy); g2.quadraticCurveTo(x2, cy + r * 0.7 * rp, x2 - r * 0.9, cy); g2.closePath(); g2.fillStyle = '#ff5a2a'; g2.fill(); stroke(g2, '#ffd05a', 0.3);
        if (rp > 0.8) for (const d of [-0.42, 0.42]) ell(g2, x2 + d * r, cy, r * 0.3, r * 0.34, '#ffe08a');
      }
    } }));
  },
  aurorabean(g, v, ripe) {
    const s = gFol(v), h = 3 + 25 * s;
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 8, 0); g.lineTo(-sd * 1.2, -31); stroke(g, INK, 2.2); stroke(g, '#b8b0d0', 1.3); }      // two poles, crossed at the top
    g.beginPath(); g.moveTo(0, 0); for (let y = 0; y <= h; y += 1.2) g.lineTo(Math.sin(y * 0.5) * (4.4 - y * 0.1), -y); stroke(g, '#3a2a8a', 1.7); stroke(g, '#7a5ad8', 0.9);
    for (let k = 0; k < Math.floor(h / 4.6); k++) { const sd = k % 2 ? 1 : -1, y = -2.6 - k * 4.6; ell(g, sd * (3.4 - k * 0.3), y, 2.1, 1.5, k % 2 ? '#7a5ad8' : '#8a6ae8', shade('#7a5ad8', -0.5), 0.4); }
    const o = { p: '#e8fff8', m: '#c8a8ff', fs: 2.1, r: 1, g: '#6ab8a0', mid: '#5ad0c8', c: '#5af8c8', draw(g2, x, y, r, col, rp) {
      const d = x > 0 ? 1 : -1, P = () => { g2.beginPath(); g2.moveTo(x - 0.9 * r, y); g2.bezierCurveTo(x + d * 2.6 * r, y + 1.6 * r, x + d * 2.4 * r, y + 5 * r, x + d * 0.4 * r, y + 7 * r); g2.bezierCurveTo(x + d * 0.9 * r, y + 4.6 * r, x + d * 0.7 * r, y + 2 * r, x - 0.9 * r, y); g2.closePath(); };
      P(); g2.fillStyle = rp > 0.45 ? lgrad(g2, 0, y, 0, y + 7 * r, [col, mix(col, '#5ad0f8', rp), mix(col, '#7a5ad8', rp), mix(col, '#f06ad0', rp)]) : col; g2.fill(); stroke(g2, INK, 0.4);      // the colours run down the pod as it ripens
      if (rp > 0.6) for (const t of [0.3, 0.52, 0.74]) ell(g2, x + d * (0.5 + 1.3 * Math.sin(t * Math.PI)) * r, y + t * 7 * r, 0.5 * r, 0.6 * r, 'rgba(255,255,255,0.4)');
    } };
    [[-5.4, -8], [5.6, -12], [-4.6, -17], [4.4, -22]].forEach(([x, y], k) => { if (-y < h) gSet(g, x, y, gK(v, k, 4), ripe, o); });
  },
  starheart(g, v, ripe) {
    const s = gFol(v), th = 4 + 15 * s, n = 1 + Math.round(s * 4), tx = 1.4 * s, B = [[-10.4, 3.4], [10.6, 2.4], [-6, -3.6], [6.4, -4.4], [0.4, -6.4]];
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-2.4 * s, -th * 0.5, tx, -th); stroke(g, INK, 1.4 + 1.2 * s); stroke(g, '#6a5a8a', 0.7 + 0.9 * s);
    const o = { p: '#ffe8f4', m: '#ffb0d8', fs: 2.2, r: 2.5, g: '#7a9ad8', mid: '#f0a8d0', c: '#ff6ab0', draw(g2, x, y, r, col, rp) {
      const cy = y + r * 0.9, hr = r * 0.82;
      if (rp > 0.6) glow16(g2, x, cy, r * 2.2, '#ffb0d8', 0.6 * rp);
      heart16(g2, x, cy, hr); g2.fillStyle = col; g2.fill(); stroke(g2, INK, 0.45);
      if (rp > 0.7) star16(g2, x, cy + hr * 0.05, hr * 0.56, 5, 0.46, '#fff4a0', 0, 0.2, '#e8a020');      // the star lights last of all
    } };
    for (let i = 0; i < n; i++) {                 // a little weeping tree: every bough bends over and hangs one heart
      const [bx, by] = B[i], ex = tx + bx * s, ey = -th + by * s, cx = tx + bx * s * 0.75, cy = -th - (5.4 - Math.abs(by) * 0.3) * s;
      g.beginPath(); g.moveTo(tx, -th); g.quadraticCurveTo(cx, cy, ex, ey); stroke(g, INK, 1.5); stroke(g, '#6a5a8a', 0.8);
      for (let k = 1; k <= 3; k++) { const [px, py] = gBend14(k / 3.6, tx, -th, cx, cy, ex, ey); leaf(g, px, py, -Math.PI / 2 + (k % 2 ? 0.8 : -0.8) + (bx > 0 ? 0.4 : -0.4), 2.4 + 2.6 * s, 0.9 + 0.6 * s, (i + k) % 2 ? '#4a6ad8' : '#5a7ae4'); }
      if (s >= 0.75) gSet(g, ex, ey, gK(v, i, 5), ripe, o);
    }
    if (ripe) { glint16(g, -3.4, -th - 6, 1.5, '#ffffff'); glint16(g, 5.6, -th - 3, 1.1, '#ffffff'); }
  },
});
;(window.__stage = window.__stage || []).push('art16.js loaded');
