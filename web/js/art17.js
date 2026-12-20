// Minifolk Meadows — art, part 17: the rest of Wobblefruit World. The goods with a look of their own, what its
// animals and trees give, its four flowers, the trees that can be planted there (seed, sapling and grown), and the
// wild growth that covers the planet round the clearing. None of it grows anywhere else: coils, caps, crystal and light.
'use strict';

// ---------------------------------------------------------------- pieces
// a little four-pointed glint
function glint17(g, x, y, r, col) {
  g.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283, d = k % 2 ? r * 0.3 : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
  g.closePath(); g.fillStyle = col; g.fill(); stroke(g, rgba(INK, 0.5), 0.35);
}
// a five-pointed star
function star17(g, x, y, r, col, line) {
  g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 - 1.571, d = k % 2 ? r * 0.42 : r; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
  g.closePath(); g.fillStyle = col; g.fill(); if (line) stroke(g, line, 0.4);
}
// the path of a curled tip: it starts at (x, y) heading upward and winds in on itself towards the side "dir" (1 or -1).
// Its heart is at (x + dir * R, y). Only the path: stroke it afterwards.
function coil17(g, x, y, R, dir, turns = 1.6) {
  const cx = x + dir * R, a0 = dir > 0 ? Math.PI : 0, end = turns * 2 * Math.PI;
  g.beginPath(); for (let a = 0; a <= end + 0.01; a += 0.22) { const rad = R * (1 - a / (end * 1.12)); g.lineTo(cx + Math.cos(a0 + dir * a) * rad, y + Math.sin(a0 + dir * a) * rad); }
}
// a bead of gel, lit from inside
function bead17(g, x, y, r, col, core) {
  g.beginPath(); g.arc(x, y, r, 0, 6.29); g.fillStyle = rgrad(g, x, y, r, [core || '#ffffff', col, shade(col, -0.38)], x - r * 0.15, y - r * 0.2); g.fill(); stroke(g, shade(col, -0.65), 0.6);
  ell(g, x - r * 0.4, y - r * 0.45, r * 0.28, r * 0.17, 'rgba(255,255,255,0.9)');
  g.beginPath(); g.arc(x, y, r * 0.72, 0.3, 1.3); stroke(g, 'rgba(255,255,255,0.5)', Math.max(0.3, r * 0.1));
}
// a drop that hangs: round below, drawn to a point above
function drop17(g, x, y, s, cols) {
  g.beginPath(); g.moveTo(x, y - 4.2 * s); g.bezierCurveTo(x + 3.6 * s, y - 0.6 * s, x + 3 * s, y + 3 * s, x, y + 3 * s); g.bezierCurveTo(x - 3 * s, y + 3 * s, x - 3.6 * s, y - 0.6 * s, x, y - 4.2 * s);
  g.fillStyle = rgrad(g, x, y + 0.6 * s, 3.6 * s, cols, x - s, y - 0.2 * s); g.fill(); stroke(g, rgba(shade(cols[2], -0.55), 0.95), 0.6);
  ell(g, x - 0.9 * s, y + 0.2 * s, 0.8 * s, 1.2 * s, 'rgba(255,255,255,0.75)');
}
// a knocknut: a thin round shell with nothing in it but a hole to look through
function knocknut17(g, x, y, s, a) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  g.beginPath(); g.moveTo(-1.1, -5.2); g.lineTo(-0.5, -7.2); g.lineTo(0.9, -7.2); g.lineTo(1.1, -5.2); g.closePath(); g.fillStyle = '#6a4a8a'; g.fill(); stroke(g, INK, 0.7);      // the stub of its stalk
  g.beginPath(); g.ellipse(0, 0, 5.3, 5.8, 0, 0, 6.29); g.fillStyle = rgrad(g, 0, 0, 6.6, ['#fbe2a8', '#dba856', '#96642e'], -1.9, -2.4); g.fill(); stroke(g, INK, 0.9);
  for (const rx of [2, 4]) { g.beginPath(); g.ellipse(0, 0, rx, 5.6, 0, Math.PI * 0.62, Math.PI * 1.38); stroke(g, rgba('#6a3e14', 0.45), 0.5); }
  ell(g, 1.5, 0.7, 2.3, 2.7, '#3a2048', INK, 0.7);                                                    // the hole
  g.beginPath(); g.ellipse(1.5, 0.7, 2.3, 2.7, 0, 0.3, 2.2); stroke(g, rgba('#f8d898', 0.8), 0.5);
  ell(g, -2.4, -3, 1.3, 0.8, 'rgba(255,255,255,0.6)');
  g.restore();
}
// a nest of moss with coilweed curling round its rim
function nest17(g, col, strand) {
  g.beginPath(); g.moveTo(-12, -1); g.quadraticCurveTo(0, 15, 12, -1); g.closePath(); g.fillStyle = lgrad(g, 0, -1, 0, 10, [shade(col, 0.2), shade(col, -0.28)]); g.fill(); stroke(g, INK, 0.9);
  for (let k = 0; k < 6; k++) { coil17(g, -11 + k * 3.9, 1.8 + (k % 2) * 1.7, 1.5, 1, 1.2); stroke(g, k % 2 ? strand : shade(strand, 0.35), 0.8); }
}
// a cup made of half a spiral shell, brim-full, with a handle of twisted coilweed
function pail17(g, sap) {
  g.beginPath(); g.arc(0, -6, 10.4, Math.PI * 1.1, Math.PI * 1.9); stroke(g, INK, 1.9); stroke(g, '#3ab8a8', 1);
  g.beginPath(); g.moveTo(-9.4, -6); g.bezierCurveTo(-9.4, 4, -6, 10.4, 0, 10.4); g.bezierCurveTo(6, 10.4, 9.4, 4, 9.4, -6); g.closePath();
  g.fillStyle = lgrad(g, -9.4, 0, 9.4, 0, ['#f4e6ff', '#c8a8e8', '#8a6ab8']); g.fill(); stroke(g, INK, 0.9);
  for (const k of [-0.62, 0, 0.62]) { g.beginPath(); g.moveTo(k * 9, -4.4); g.quadraticCurveTo(k * 8, 4, k * 3, 9.8); stroke(g, rgba('#5a3a8a', 0.45), 0.5); }      // the ribs of the shell
  ell(g, 0, -6, 9.4, 2.7, sap, INK, 0.7); ell(g, -3, -6.6, 3, 0.8, 'rgba(255,255,255,0.55)');
}
// a standing crystal, its foot at (x, y)
function crystal17(g, x, y, h, w, ang, cols, line) {
  g.save(); g.translate(x, y); g.rotate(ang);
  g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h + w * 1.4); g.lineTo(0, -h); g.lineTo(w, -h + w * 1.4); g.lineTo(w, 0); g.closePath();
  g.fillStyle = lgrad(g, -w, 0, w, 0, cols); g.fill(); stroke(g, line || INK, 0.8);
  g.beginPath(); g.moveTo(-w * 0.3, 0); g.lineTo(-w * 0.3, -h + w * 1.5); g.lineTo(0, -h); stroke(g, 'rgba(255,255,255,0.8)', 0.6);
  g.restore();
}
// a twisting stalk from (x, 0) up to (x + lean, top); "top" is negative
function stalk17(g, x, top, w, cols, lean) {
  g.beginPath(); g.moveTo(x - w, 0); g.bezierCurveTo(x - w * 1.7, top * 0.35, x + lean + w * 0.9, top * 0.6, x + lean - w * 0.55, top); g.lineTo(x + lean + w * 0.55, top);
  g.bezierCurveTo(x + lean + w * 1.9, top * 0.6, x - w * 0.5, top * 0.35, x + w * 1.15, 0); g.closePath();
  g.fillStyle = lgrad(g, x - w, 0, x + w, 0, cols); g.fill(); stroke(g, INK, 1);
  g.beginPath(); g.moveTo(x, -2); g.bezierCurveTo(x - w * 0.7, top * 0.35, x + lean + w * 1.3, top * 0.6, x + lean, top + 2); stroke(g, rgba('#d8fff4', 0.5), Math.max(0.5, w * 0.16));      // a vein of light up the middle
}
// the outline of a glowcap's cap: a dome whose rim hangs in "n" lobes, like a little parasol
function capPath17(g, x, y, w, h, n, drop) {
  g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 0.92, y - h * 1.3, x + w * 0.92, y - h * 1.3, x + w, y);
  for (let k = 0; k < n; k++) { const x0 = x + w - k / n * 2 * w, x1 = x + w - (k + 1) / n * 2 * w; g.quadraticCurveTo((x0 + x1) / 2, y + drop, x1, y); }
  g.closePath();
}
// a whole cap, with the threads of light that trail from between its lobes
function glowcap17(g, x, y, w, h, n, c, r) {
  const drop = Math.min(5, 1.6 + w * 0.13);
  for (let k = 0; k <= n; k++) {
    const tx = x - w + k / n * 2 * w, len = 3 + (3 + r() * 8) * Math.min(1.5, w / 22), sw = (r() - 0.5) * 3;
    g.beginPath(); g.moveTo(tx, y - 0.5); g.quadraticCurveTo(tx + sw, y + len * 0.5, tx + sw * 0.4, y + len); stroke(g, shade(c, -0.5), 0.7);
    ell(g, tx + sw * 0.4, y + len, 1.25, 1.25, mix(c, '#ffffff', 0.78), shade(c, -0.6), 0.4);
  }
  capPath17(g, x, y, w, h, n, drop); g.fillStyle = rgrad(g, x, y - h * 0.5, w * 1.15, [mix(c, '#ffffff', 0.62), c, shade(c, -0.45)], x - w * 0.3, y - h); g.fill();
  g.save(); capPath17(g, x, y, w, h, n, drop); g.clip();
  for (let k = 1; k < n; k++) { const tx = x - w + k / n * 2 * w; g.beginPath(); g.moveTo(x, y - h * 1.02); g.quadraticCurveTo(x + (tx - x) * 0.85, y - h * 0.7, tx, y); stroke(g, rgba(shade(c, -0.45), 0.45), 0.6); }
  g.fillStyle = lgrad(g, 0, y - h * 0.34, 0, y + drop, ['rgba(242,255,248,0)', 'rgba(242,255,248,0.6)']); g.fillRect(x - w - 1, y - h * 0.34, 2 * w + 2, h * 0.34 + drop + 1);      // the rim is where it shines
  g.beginPath(); g.ellipse(x, y - h * 0.1, w * 0.62, h * 0.52, 0, Math.PI * 1.12, Math.PI * 1.88); stroke(g, rgba('#f2fff8', 0.4), 0.6);
  g.restore();
  capPath17(g, x, y, w, h, n, drop); stroke(g, INK, 1);
  g.beginPath(); g.ellipse(x - w * 0.36, y - h * 0.62, w * 0.24, Math.max(0.5, h * 0.1), -0.4, 0, 6.29); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fill();
}

// ---------------------------------------------------------------- goods with a look of their own
Object.assign(ICON_DRAW_GOODS, {
  twists(g) {                                     // sticks of dough wound round themselves, flecked with tangbulb
    g.translate(16, 16);
    const stick = (x, y, a, len) => {
      g.save(); g.translate(x, y); g.rotate(a);
      const n = 5, w = len / n;
      for (let k = 0; k < n; k++) { const cx = -len / 2 + w * (k + 0.5); g.beginPath(); g.ellipse(cx, 0, w * 0.74, 3.5, 0.55, 0, 6.29); g.fillStyle = rgrad(g, cx, 0, 5, ['#fde8b0', '#e8b458', '#b87a2a'], cx - 1.2, -1.6); g.fill(); stroke(g, INK, 0.8); }
      for (let k = 0; k < n; k++) { const cx = -len / 2 + w * (k + 0.5); ell(g, cx - 0.9, -1.4, 1.3, 0.6, 'rgba(255,255,255,0.5)'); ell(g, cx + 1, 0.9, 0.65, 0.5, k % 2 ? '#f4f48a' : '#8ae8c8'); }
      g.restore();
    };
    stick(-1, 6.2, -0.5, 23); stick(1.4, -0.2, -0.42, 24.5); stick(-1.6, -6.8, -0.56, 22.5);
  },
  ringloaf(g) {                                   // a loaf baked in a ring, with beads of glimmergrain in the crust
    g.translate(16, 17);
    const ring = () => { g.beginPath(); g.ellipse(0, 0, 12.6, 9.8, 0, 0, 6.29); g.moveTo(4.6, -0.8); g.ellipse(0, -0.8, 4.6, 3, 0, 0, 6.29, true); };
    ring(); g.fillStyle = rgrad(g, 0, 0, 14, ['#fdf0c0', '#e8b65a', '#a8702a'], -3, -5); g.fill('evenodd');
    g.save(); ring(); g.clip('evenodd');
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283 + 0.3; g.beginPath(); g.moveTo(Math.cos(a) * 5.4, -0.8 + Math.sin(a) * 3.8); g.quadraticCurveTo(Math.cos(a + 0.25) * 9, Math.sin(a + 0.25) * 7, Math.cos(a + 0.4) * 12, Math.sin(a + 0.4) * 9.2); stroke(g, rgba('#8a5418', 0.7), 0.9); }      // slashed on the slant, all the way round
    g.beginPath(); g.ellipse(0, 3, 12, 8.4, 0, 0.2, Math.PI - 0.2); stroke(g, rgba('#7a4a14', 0.35), 2);
    g.beginPath(); g.ellipse(-1, -2, 9.4, 6.6, 0, Math.PI * 1.1, Math.PI * 1.6); stroke(g, 'rgba(255,255,255,0.5)', 1.2);
    g.restore();
    g.beginPath(); g.ellipse(0, 0, 12.6, 9.8, 0, 0, 6.29); stroke(g, INK, 0.9);
    g.beginPath(); g.ellipse(0, -0.8, 4.6, 3, 0, 0, 6.29); stroke(g, INK, 0.8);
    for (const [x, y] of [[-8.6, -2.6], [-4, -6.6], [3, -6.8], [8.4, -3], [9, 3], [3.6, 6.8], [-4.4, 6.6], [-9.4, 2.4]]) ell(g, x, y, 1, 0.8, '#c8f4fa', rgba('#2a7a8a', 0.85), 0.3);
    glint17(g, 9.8, -9.2, 2.4, '#eaffff');
  },
  flatbake(g) {                                   // six-sided, sauced with splorb, a curl of frond or a pat of cheese on every wedge
    g.translate(16, 16); g.lineJoin = 'round';
    const hex = rr => { g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.26; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.9); } g.closePath(); };
    hex(13.2); g.fillStyle = rgrad(g, 0, 0, 14, ['#f8e0a0', '#e0a850', '#a86c28'], -3, -4); g.fill(); stroke(g, INK, 0.9);
    hex(10.6); g.fillStyle = rgrad(g, 0, 0, 11, ['#f078b8', '#d83a8a', '#a02468'], -2, -3); g.fill(); stroke(g, rgba('#6a1440', 0.7), 0.5);
    for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI + 0.26; g.beginPath(); g.moveTo(Math.cos(a) * 13, Math.sin(a) * 11.7); g.lineTo(-Math.cos(a) * 13, -Math.sin(a) * 11.7); stroke(g, rgba('#6a1440', 0.5), 0.5); }      // cut corner to corner
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * 6.283 + 0.26 + 0.524, x = Math.cos(a) * 6.2, y = Math.sin(a) * 5.5;
      if (k % 2) { coil17(g, x - 1.8, y + 0.4, 1.9, 1, 1.3); stroke(g, '#0e5a50', 1.5); stroke(g, '#5af0d0', 0.8); }
      else { ell(g, x, y, 2.1, 1.7, '#efe4ff', rgba('#6a4a9a', 0.75), 0.4); ell(g, x - 0.6, y - 0.5, 0.7, 0.4, '#ffffff'); }
    }
    for (const [x, y] of [[0.4, -0.2], [-3.2, 1.9], [3.5, 1.3], [0.7, -4.6], [-0.9, 5]]) ell(g, x, y, 0.7, 0.6, '#f8e02a', rgba('#7a5a0a', 0.7), 0.3);      // a pinch of zing dust
    g.beginPath(); g.arc(0, 0, 12, Math.PI * 1.15, Math.PI * 1.5); stroke(g, 'rgba(255,255,255,0.45)', 0.8);
  },
  tapestry(g) {                                   // a night sky woven in thread, on its hanging rod
    g.translate(16, 16);
    for (let k = 0; k < 9; k++) { const x = -9 + k * 2.25; g.beginPath(); g.moveTo(x, 8); g.lineTo(x, 12); stroke(g, INK, 1.5); stroke(g, k % 2 ? '#5af0d0' : '#f08ad8', 0.8); }      // the fringe
    g.fillStyle = lgrad(g, 0, -10, 0, 9, ['#3a2a8a', '#2a1e6a', '#1e1648']); g.fillRect(-10, -10.4, 20, 19);
    ell(g, -1.5, -1, 5.6, 3.4, rgba('#b05af0', 0.55)); ell(g, 2.2, 1.2, 4, 2.6, rgba('#5af0d0', 0.4));
    g.fillStyle = '#e04aa8'; g.fillRect(-10, -10.4, 2.2, 19); g.fillRect(7.8, -10.4, 2.2, 19);
    g.fillStyle = '#5af0d0'; for (let y = -8.6; y < 7.6; y += 3) { g.fillRect(-9.6, y, 1.4, 1.5); g.fillRect(8.2, y, 1.4, 1.5); }
    for (let y = -8.6; y < 8.6; y += 1.9) { g.beginPath(); g.moveTo(-7.8, y); g.lineTo(7.8, y); stroke(g, rgba('#0e0a30', 0.28), 0.3); }
    star17(g, 0, -1, 4.2, '#f8e05a', rgba('#7a5a0a', 0.9)); star17(g, -4.6, -6.6, 1.6, '#ffffff'); star17(g, 4.8, 5, 1.8, '#f8e05a'); star17(g, 5, -6.2, 1.2, '#8af0f8'); star17(g, -4.8, 5.4, 1.3, '#ffffff');
    g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-10, -10.4, 20, 19);
    rrect(g, -12.4, -12.6, 24.8, 2.6, 1.2); g.fillStyle = lgrad(g, 0, -12.6, 0, -10, ['#f8e8a8', '#c89a3a']); g.fill(); stroke(g, INK, 0.7);
    ell(g, -12.6, -11.3, 1.5, 1.7, '#5af0d0', INK, 0.6); ell(g, 12.6, -11.3, 1.5, 1.7, '#5af0d0', INK, 0.6);
  },
  rbasket(g) {                                    // a basket plaited from the ribbon tree's strands, tied off with a bow
    g.translate(16, 18);
    g.beginPath(); g.arc(0, -3, 9.4, Math.PI, 0); stroke(g, INK, 3.2); stroke(g, '#f08ad8', 2);
    for (let k = 1; k < 8; k++) { const a = Math.PI + k / 8 * Math.PI; g.beginPath(); g.moveTo(Math.cos(a - 0.08) * 8.5, -3 + Math.sin(a - 0.08) * 8.5); g.lineTo(Math.cos(a + 0.08) * 10.3, -3 + Math.sin(a + 0.08) * 10.3); stroke(g, '#2aa898', 0.9); }
    const bowl = () => { g.beginPath(); g.moveTo(-11, -3); g.bezierCurveTo(-11, 5, -8, 10.4, -4, 10.4); g.lineTo(4, 10.4); g.bezierCurveTo(8, 10.4, 11, 5, 11, -3); g.closePath(); };
    bowl(); g.fillStyle = '#f08ad8'; g.fill();
    g.save(); bowl(); g.clip();
    g.save(); g.rotate(0.785);
    for (let j = -6; j < 8; j++) for (let i = -6; i < 8; i++) { g.fillStyle = (i + j) % 2 ? '#3ac8b8' : (i % 2 ? '#f8b8ea' : '#f08ad8'); g.fillRect(i * 3.2, j * 3.2, 3.2, 3.2); }
    g.strokeStyle = rgba('#4a1e5a', 0.45); g.lineWidth = 0.35; for (let k = -6; k < 8; k++) { g.beginPath(); g.moveTo(k * 3.2, -20); g.lineTo(k * 3.2, 26); g.moveTo(-20, k * 3.2); g.lineTo(26, k * 3.2); g.stroke(); }
    g.restore();
    g.fillStyle = lgrad(g, -11, 0, 11, 0, ['rgba(255,255,255,0.25)', 'rgba(255,255,255,0)', 'rgba(40,10,50,0.35)']); g.fillRect(-12, -4, 24, 16);
    g.restore();
    bowl(); stroke(g, INK, 0.9);
    rrect(g, -12, -4.8, 24, 3.2, 1.4); g.fillStyle = '#2aa898'; g.fill(); stroke(g, INK, 0.8);
    for (const sd of [-1, 1]) { g.save(); g.translate(0, -3.2); g.rotate(sd * 1.15); g.beginPath(); g.ellipse(0, -3.4, 1.9, 3.4, 0, 0, 6.29); g.fillStyle = sd > 0 ? '#f8e05a' : '#f8ea8a'; g.fill(); stroke(g, INK, 0.6); g.restore(); }      // the bow
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(0, -3); g.quadraticCurveTo(sd * 1.6, 0.6, sd * 3.4, 2.4); stroke(g, INK, 1.7); stroke(g, '#f8e05a', 0.9); }
    ell(g, 0, -3.2, 1.5, 1.3, '#e8c02a', INK, 0.5);
  },
  pipes(g) {                                      // flutereeds cut to six lengths and bound side by side
    g.translate(16, 16.5); g.rotate(-0.16);
    for (let k = 0; k < 6; k++) {
      const x = -10.5 + k * 3.5, h = 22.5 - k * 2.7, y0 = -11;
      rrect(g, x, y0, 3.5, h, 1); g.fillStyle = lgrad(g, x, 0, x + 3.5, 0, ['#f8eeb0', '#e8d07a', '#b89a48']); g.fill(); stroke(g, INK, 0.8);
      ell(g, x + 1.75, y0 + 0.9, 1.15, 0.65, '#5a4420');
      if (h > 13) { const ny = y0 + h * 0.74; g.beginPath(); g.moveTo(x + 0.3, ny); g.lineTo(x + 3.2, ny); stroke(g, rgba('#7a5a20', 0.6), 0.4); }
    }
    g.fillStyle = '#3ac8b8'; g.fillRect(-11, -8.2, 22, 1.9); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(-11, -8.2, 22, 1.9);
    g.fillStyle = '#e04aa8'; g.fillRect(-11, -4.8, 22, 1.5); g.strokeRect(-11, -4.8, 22, 1.5);
    for (let x = -9.6; x < 11; x += 2.2) { g.beginPath(); g.moveTo(x, -8.2); g.lineTo(x - 0.7, -6.3); stroke(g, rgba('#0e5a50', 0.6), 0.3); }
    glint17(g, 9.4, 4.6, 2.4, '#8af0f8'); ell(g, 5.4, 8.6, 1, 1, '#f8e05a', rgba(INK, 0.6), 0.3); ell(g, 11.6, 9.4, 0.8, 0.8, '#f08ad8', rgba(INK, 0.6), 0.3);      // a note or two, still in the air
  },
  yarn(g, o) {                                    // a ball of yarn so light that wisps of cloud trail from it
    g.translate(16, 16.5);
    const c = o.c || '#e8e8ff';
    g.beginPath(); g.moveTo(6, 7); g.bezierCurveTo(13, 12, 3, 13.4, -4, 11.6); g.bezierCurveTo(-9, 10.2, -12, 11.6, -12.6, 13); stroke(g, INK, 2); stroke(g, c, 1.1);
    g.beginPath(); g.arc(0, -0.6, 10.4, 0, 6.29); g.fillStyle = rgrad(g, 0, -0.6, 11, ['#ffffff', c, shade(c, -0.3)], -3.4, -4.4); g.fill();
    g.save(); g.beginPath(); g.arc(0, -0.6, 10.4, 0, 6.29); g.clip();
    for (let k = 0; k <= 3; k++) { g.beginPath(); g.ellipse(0, -0.6, 10.6, k * 2.9 + 0.8, 0.5, 0, 6.29); stroke(g, rgba(shade(c, -0.5), 0.55), 0.45); }
    for (let k = 0; k <= 2; k++) { g.beginPath(); g.ellipse(0, -0.6, k * 3.2 + 1.2, 10.6, -0.35, 0, 6.29); stroke(g, rgba(shade(c, -0.5), 0.4), 0.4); }
    g.restore();
    g.beginPath(); g.arc(0, -0.6, 10.4, 0, 6.29); stroke(g, INK, 0.9);
    ell(g, -3.6, -5, 2.8, 1.6, 'rgba(255,255,255,0.7)');
    for (const [x, y, rr] of [[-11, -9, 2.2], [-8.2, -11, 1.7], [10.6, -8.8, 1.9], [12.4, -6.6, 1.3]]) ell(g, x, y, rr, rr * 0.75, '#ffffff', rgba('#6a6aa8', 0.75), 0.4);
  },
  shawl(g) {                                      // midnight wool with a nebula worked into it and stardrops sewn on
    g.translate(16, 15);
    const tri = () => { g.beginPath(); g.moveTo(-13, -8); g.quadraticCurveTo(0, -11, 13, -8); g.quadraticCurveTo(7, 2, 0, 11); g.quadraticCurveTo(-7, 2, -13, -8); g.closePath(); };
    for (let k = 1; k <= 8; k++) for (const sd of [-1, 1]) { const t = k / 8, x = sd * (13 - t * 13 - Math.sin(t * Math.PI) * 1.2), y = -8 + t * 19 - Math.sin(t * Math.PI) * 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + sd * 1.7, y + 2.7); stroke(g, INK, 1.3); stroke(g, k % 2 ? '#5af0d0' : '#f08ad8', 0.7); }
    tri(); g.fillStyle = lgrad(g, -13, -10, 10, 10, ['#3a2a8a', '#221a5a', '#140e3a']); g.fill();
    g.save(); tri(); g.clip();
    ell(g, -3, -3, 7, 3.2, rgba('#d85af0', 0.5)); ell(g, 3.4, -1, 5.4, 2.6, rgba('#5ad0f0', 0.45)); ell(g, 0, -2.4, 2.6, 1.4, rgba('#ffffff', 0.55));
    coil17(g, -4.6, -2, 4.6, 1, 1.4); stroke(g, rgba('#f8c8ff', 0.6), 0.7);
    g.restore();
    tri(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(-11.4, -7.1); g.quadraticCurveTo(0, -9.7, 11.4, -7.1); stroke(g, rgba('#f8e05a', 0.85), 0.7);
    star17(g, 6.6, -4.6, 1.7, '#f8e05a'); star17(g, -7.6, -5.4, 1.3, '#ffffff'); star17(g, 0.6, 5, 1.6, '#8af0f8'); star17(g, -3, 1.6, 1.1, '#ffffff'); star17(g, 3.6, 2, 1, '#f8e05a');
  },
  droplantern(g) {                                // stardrops in a little cage: they go on shining
    g.translate(16, 17);
    g.beginPath(); g.arc(0, -11.6, 2.4, 0, 6.29); stroke(g, INK, 1.9); stroke(g, '#c8a8e8', 0.9);
    g.beginPath(); g.ellipse(0, 0.6, 8.2, 9, 0, 0, 6.29); g.fillStyle = rgrad(g, 0, 1, 9.6, ['#fffff0', '#c8fbf0', '#6ad0d8'], 0, 2); g.fill(); stroke(g, INK, 0.9);
    bead17(g, -2.7, 3.2, 2.7, '#4ae0e8'); bead17(g, 2.9, 3.8, 2.4, '#f8d84a'); bead17(g, 0.2, -1.6, 2.5, '#f08ad8');
    g.beginPath(); g.ellipse(0, 0.6, 4.4, 9, 0, 0, 6.29); stroke(g, rgba('#4a2a7a', 0.85), 0.7);
    g.beginPath(); g.moveTo(0, -8.4); g.lineTo(0, 9.6); stroke(g, rgba('#4a2a7a', 0.85), 0.7);
    g.beginPath(); g.ellipse(0, 0.6, 8.2, 2.4, 0, 0, Math.PI); stroke(g, rgba('#4a2a7a', 0.85), 0.7);
    g.beginPath(); g.moveTo(-4.8, -7.2); g.lineTo(-2.6, -10.2); g.lineTo(2.6, -10.2); g.lineTo(4.8, -7.2); g.closePath(); g.fillStyle = lgrad(g, -5, 0, 5, 0, ['#f0e0ff', '#b898e0', '#7a5ab0']); g.fill(); stroke(g, INK, 0.8);
    rrect(g, -4.8, 8.6, 9.6, 2.6, 1.1); g.fillStyle = lgrad(g, -5, 0, 5, 0, ['#f0e0ff', '#b898e0', '#7a5ab0']); g.fill(); stroke(g, INK, 0.8);
    ell(g, -5.2, -3, 1.1, 2.6, 'rgba(255,255,255,0.7)');
    glint17(g, 10.4, -7.6, 2.6, '#f4fff0'); glint17(g, -10.8, 5.6, 2, '#f8f0a0'); glint17(g, 10.2, 7.6, 1.5, '#ffd8f4');
  },
  pudding(g, o) {                                 // it never quite stops wobbling, and the top has gone off like a star
    g.translate(16, 18);
    const c = o.c || '#ff8ac8';
    ell(g, 0, 8.6, 13.4, 3.4, '#e8e0f8', INK, 0.8); ell(g, 0, 8.2, 10.6, 2.2, '#cfc4ec');
    const dome = () => { g.beginPath(); g.moveTo(-9.6, 8); g.bezierCurveTo(-11.6, 2, -8.8, -9.4, -0.6, -9.6); g.bezierCurveTo(8.6, -9.8, 11.4, 1, 9.8, 8); g.quadraticCurveTo(0, 10.8, -9.6, 8); g.closePath(); };
    dome(); g.fillStyle = lgrad(g, 0, -10, 0, 10, [shade(c, 0.4), c, shade(c, -0.3)]); g.fill();
    g.save(); dome(); g.clip();
    for (const k of [-2, -1, 0, 1, 2]) { g.beginPath(); g.moveTo(k * 1.4 - 0.4, -9.4); g.quadraticCurveTo(k * 4.6, 0, k * 4.4, 9.6); stroke(g, rgba(shade(c, -0.5), 0.35), 0.6); }
    g.beginPath(); g.moveTo(-7.4, -4.6); g.bezierCurveTo(-6, -12, 6, -12, 7.6, -4.4); g.quadraticCurveTo(7.4, -0.6, 5.8, -1.6); g.quadraticCurveTo(4.4, -3.6, 3, -1.4); g.quadraticCurveTo(1.6, 2.4, 0, -1); g.quadraticCurveTo(-1.6, -3.4, -3.4, -0.6); g.quadraticCurveTo(-5.4, 2.2, -7.4, -4.6); g.closePath();
    g.fillStyle = lgrad(g, 0, -10, 0, 1, ['#fffbe0', '#f8e05a', '#f8a82a']); g.fill(); stroke(g, rgba('#8a5a0a', 0.7), 0.5);
    ell(g, -5.4, 3.6, 1.6, 3, 'rgba(255,255,255,0.4)');
    g.restore();
    dome(); stroke(g, INK, 0.9);
    for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283 - 1.571 + 0.628; g.beginPath(); g.moveTo(-0.4 + Math.cos(a) * 3.2, -10.4 + Math.sin(a) * 3.2); g.lineTo(-0.4 + Math.cos(a) * 5.8, -10.4 + Math.sin(a) * 5.8); stroke(g, '#f8c02a', 0.8); }
    star17(g, -0.4, -10.4, 4.4, '#fffbe0', rgba('#8a5a0a', 0.9));
    for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * 8.6, 0.6, 5.2, sd > 0 ? -0.45 : Math.PI - 0.45, sd > 0 ? 0.45 : Math.PI + 0.45); stroke(g, rgba(INK, 0.5), 0.6); }      // wobble
  },
});

// ---------------------------------------------------------------- what the animals and trees give
Object.assign(ICON_DRAW, {
  trillikeggs(g) {                                 // teal, speckled, and pointed at one end
    g.translate(16, 18);
    [[-5.2, -3, '#3ac8b8'], [5.2, -3.6, '#5ad8c8'], [0, -6.6, '#2ab0a8']].forEach(([x, y, c], k) => {
      g.beginPath(); g.moveTo(x, y - 5.6); g.bezierCurveTo(x + 5, y - 3, x + 4.6, y + 4.6, x, y + 4.6); g.bezierCurveTo(x - 4.6, y + 4.6, x - 5, y - 3, x, y - 5.6);
      g.fillStyle = rgrad(g, x, y, 5.8, [shade(c, 0.55), c, shade(c, -0.3)], x - 1.3, y - 1.8); g.fill(); stroke(g, INK, 0.7);
      for (let q = 0; q < 7; q++) ell(g, x + (hash2(q, k, 17) - 0.5) * 5, y + (hash2(q, k, 18) - 0.5) * 6, 0.75, 0.55, q % 3 ? '#4a2a7a' : '#f8e05a');
    });
    nest17(g, '#b89ad8', '#3ac8b8');
  },
  brontlemilk(g) {                                 // a gourd jug of milk the colour of lilac
    g.translate(16, 17);
    g.beginPath(); g.arc(8, -1.6, 4.2, -1.25, 1.35); stroke(g, INK, 2.4); stroke(g, '#a888d0', 1.2);
    g.beginPath(); g.moveTo(-3.4, -11); g.lineTo(3.4, -11); g.quadraticCurveTo(3, -6.6, 6.6, -3.6); g.bezierCurveTo(11, 1, 9, 11.4, 0, 11.4); g.bezierCurveTo(-9, 11.4, -11, 1, -6.6, -3.6); g.quadraticCurveTo(-3, -6.6, -3.4, -11); g.closePath();
    g.fillStyle = lgrad(g, -9, 0, 9, 0, ['#f4ecff', '#d0bcec', '#9478c0']); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(-7.4, -2.6); g.quadraticCurveTo(0, -0.4, 7.4, -2.6); stroke(g, rgba('#5a3a8a', 0.5), 0.5);
    ell(g, 0, -11, 3.6, 1.3, '#fbf6ff', INK, 0.7);
    g.beginPath(); g.moveTo(-2.7, -10.7); g.quadraticCurveTo(-3.7, -7, -2.6, -5.2); g.quadraticCurveTo(-1.6, -4.6, -1.3, -6.2); g.quadraticCurveTo(-1.6, -9, -1, -10.5); g.closePath(); g.fillStyle = '#fbf6ff'; g.fill(); stroke(g, rgba(INK, 0.55), 0.4);      // a dribble down the neck
    g.beginPath(); g.moveTo(0, 0.4); g.quadraticCurveTo(3.4, 4.6, 0, 5.6); g.quadraticCurveTo(-3.4, 4.6, 0, 0.4); g.fillStyle = '#ffffff'; g.fill(); stroke(g, rgba(INK, 0.7), 0.5);
    for (let i = 0; i < 3; i++) for (const y of [7.4, 9]) ell(g, -2.4 + i * 2.4, y, 0.6, 0.5, rgba('#5a3a8a', 0.7));      // six little hoofprints: the brontle's mark
    ell(g, -5.8, 1.6, 1.2, 3.2, 'rgba(255,255,255,0.6)');
  },
  zizzhoney(g) {                                   // pink honey in a jar cut from crystal
    g.translate(16, 17);
    g.beginPath(); g.moveTo(-6, -7); g.lineTo(6, -7); g.lineTo(9.6, 1.6); g.lineTo(6, 11); g.lineTo(-6, 11); g.lineTo(-9.6, 1.6); g.closePath();
    g.fillStyle = rgrad(g, 0, 2, 12, ['#ffe6fa', '#f08ad8', '#b84aa0'], -1, 0); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(-6, -7); g.lineTo(-2.6, 1.6); g.lineTo(-6, 11); g.moveTo(6, -7); g.lineTo(2.6, 1.6); g.lineTo(6, 11); g.moveTo(-9.6, 1.6); g.lineTo(9.6, 1.6); stroke(g, 'rgba(255,255,255,0.5)', 0.5);
    rrect(g, -7, -10.8, 14, 4.4, 1.4); g.fillStyle = lgrad(g, 0, -10.8, 0, -6.4, ['#d8f8f4', '#5ac8c0']); g.fill(); stroke(g, INK, 0.8);
    g.beginPath(); g.moveTo(-3, 6.4); g.lineTo(-1, 4.2); g.lineTo(1, 6.4); g.lineTo(3, 4.2); stroke(g, rgba('#6a1a5a', 0.85), 0.9);      // the zizzbugs' zigzag
    ell(g, -5.2, -2.6, 0.9, 2.2, 'rgba(255,255,255,0.7)');
    glint17(g, 10, -8.6, 2.8, '#ffe6fa'); glint17(g, -10.8, 6.4, 2, '#ffe6fa');
  },
  zizzwax(g) {                                     // rounds of pink wax, stacked
    g.translate(16, 17);
    [[0, 6.4, '#f08ad8'], [-1, 0.6, '#f8a8e4'], [0.6, -5.2, '#f8c8f0']].forEach(([x, y, c], k) => {
      const w = 10 - k * 1.2;
      g.beginPath(); g.moveTo(x - w, y - 1); g.lineTo(x - w, y + 2.4); g.quadraticCurveTo(x, y + 6.6, x + w, y + 2.4); g.lineTo(x + w, y - 1); g.closePath(); g.fillStyle = lgrad(g, x - w, 0, x + w, 0, [shade(c, 0.1), shade(c, -0.15), shade(c, -0.4)]); g.fill(); stroke(g, INK, 0.85);
      ell(g, x, y - 1, w, 3.2, shade(c, 0.3), INK, 0.8);
      if (k === 2) { g.beginPath(); g.moveTo(x - 3.6, y - 0.6); g.lineTo(x - 1.2, y - 1.9); g.lineTo(x + 1.2, y - 0.6); g.lineTo(x + 3.6, y - 1.9); stroke(g, rgba('#8a2a78', 0.7), 0.7); }
      ell(g, x - w * 0.5, y - 1.8, w * 0.22, 0.6, 'rgba(255,255,255,0.7)');
    });
    glint17(g, 9.6, -9.4, 2.6, '#ffe6fa');
  },
  wibbleeggs(g) {                                  // big mint eggs, banded in wavy lines, bedded in fluff
    g.translate(16, 18);
    [[-5, -4, '#a8f0d8'], [5.4, -4.4, '#c8f4e8']].forEach(([x, y, c]) => {
      const egg = () => { g.beginPath(); g.ellipse(x, y, 5, 6.6, 0, 0, 6.29); };
      egg(); g.fillStyle = rgrad(g, x, y, 6.8, ['#ffffff', c, shade(c, -0.3)], x - 1.6, y - 2.4); g.fill();
      g.save(); egg(); g.clip();
      for (const yy of [-2.8, 0.4, 3.4]) { g.beginPath(); g.moveTo(x - 6, y + yy); for (let q = 1; q <= 6; q++) g.lineTo(x - 6 + q * 2, y + yy + (q % 2 ? -0.9 : 0.9)); stroke(g, rgba('#2a9a90', 0.7), 0.7); }
      g.restore(); egg(); stroke(g, INK, 0.8);
    });
    g.beginPath(); g.moveTo(-12, -1); g.quadraticCurveTo(0, 15, 12, -1); g.closePath(); g.fillStyle = '#b8a0d8'; g.fill(); stroke(g, INK, 0.9);
    for (let k = 0; k < 8; k++) blob(g, -10 + k * 2.9, 0.6 + Math.sin(k * 2) * 0.6, 1.9, k % 2 ? '#fbf0ff' : '#f0c8ec', 0.3, -0.2);
  },
  wibblefluff(g) {                                 // it comes off them in pom-poms
    g.translate(16, 16);
    const puff = (x, y, rr, c) => {
      for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283 + rr, px = x + Math.cos(a) * rr * 1.3, py = y + Math.sin(a) * rr * 1.3; g.beginPath(); g.moveTo(x, y); g.lineTo(px, py); stroke(g, shade(c, -0.5), 0.5); ell(g, px, py, 0.75, 0.75, '#ffffff', shade(c, -0.55), 0.3); }
      g.beginPath(); g.arc(x, y, rr, 0, 6.29); g.fillStyle = rgrad(g, x, y, rr, ['#ffffff', c, shade(c, -0.25)], x - rr * 0.35, y - rr * 0.4); g.fill(); stroke(g, rgba(INK, 0.85), 0.7);
      for (let k = 0; k < 6; k++) { const a = k * 1.05 + 0.4; g.beginPath(); g.arc(x + Math.cos(a) * rr * 0.45, y + Math.sin(a) * rr * 0.45, rr * 0.3, a - 1, a + 1); stroke(g, rgba(shade(c, -0.4), 0.5), 0.4); }
    };
    puff(-4.6, 4.4, 5.2, '#f0d8ff'); puff(5.6, 3.2, 4.4, '#f8c8ec'); puff(0.4, -5.4, 4.8, '#e0f0ff');
  },
  knocknuts(g) {
    g.translate(16, 17);
    knocknut17(g, -5.2, -3.6, 1.05, -0.35); knocknut17(g, 5.8, -0.4, 1, 0.45); knocknut17(g, -2.6, 6.4, 1.05, 0.1);
  },
  syrupnectar(g) {                                 // a shellful, and a young cap still dripping into it
    g.translate(16, 18); pail17(g, '#f07ab0');
    g.fillStyle = '#f8ece8'; g.fillRect(6.2, -10.4, 2.4, 4.6); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(6.2, -10.4, 2.4, 4.6);
    g.beginPath(); g.moveTo(1.8, -10); g.bezierCurveTo(2.2, -17, 12.6, -17, 13, -10); g.quadraticCurveTo(7.4, -8.4, 1.8, -10); g.closePath(); g.fillStyle = rgrad(g, 7.4, -12, 7, ['#ffc0dc', '#f07ab0', '#b03a78'], 5.4, -15); g.fill(); stroke(g, INK, 0.8);
    ell(g, 5.4, -14, 1.6, 0.8, 'rgba(255,255,255,0.6)');
    drop17(g, 3.6, -6.6, 0.55, ['#ffe0ee', '#ff9ac8', '#e8508a']); drop17(g, 11.2, -7.2, 0.45, ['#ffe0ee', '#ff9ac8', '#e8508a']);
  },
  sodasap(g) {                                     // blue, and it fizzes
    g.translate(16, 18); pail17(g, '#8ae0f8');
    for (const [x, y, rr] of [[-4.6, -9.6, 1.7], [0.6, -12.4, 2.2], [5.4, -10, 1.5], [-1.6, -15.4, 1.3], [3.6, -15.6, 1]]) { ell(g, x, y, rr, rr, '#eafcff', rgba('#1e6a8a', 0.9), 0.5); ell(g, x - rr * 0.3, y - rr * 0.3, rr * 0.3, rr * 0.3, '#ffffff'); }
    g.save(); g.translate(9.8, 3); g.rotate(0.3); g.fillStyle = '#eafcff'; g.fillRect(-1.6, -6, 3.2, 12); g.fillStyle = '#3aa8d0'; for (const y of [-4.6, -1.2, 2.2]) g.fillRect(-1.6, y, 3.2, 1.5); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(-1.6, -6, 3.2, 12); g.restore();      // a chip of the striped bark
  },
  ribbonstrands(g) {                               // a coil of ribbons, tied
    g.translate(16, 16);
    for (const [rx, ry, dx, c] of [[10.4, 8.4, 0.6, '#f08ad8'], [8, 6.2, 1.2, '#3ac8b8'], [5.6, 4.2, 0.2, '#f8b8ea']]) { g.beginPath(); g.ellipse(dx, 0, rx, ry, -0.12, 0, 6.29); stroke(g, INK, 3.4); stroke(g, c, 2.3); stroke(g, 'rgba(255,255,255,0.35)', 0.5); }
    coil17(g, 9.4, 9.4, 2.5, 1, 1.3); stroke(g, INK, 2.4); stroke(g, '#3ac8b8', 1.4);
    g.beginPath(); g.moveTo(-9.8, 1.6); g.quadraticCurveTo(-12.6, 7, -9.4, 11.4); stroke(g, INK, 2.5); stroke(g, '#f8e05a', 1.5);
    for (const sd of [-1, 1]) { g.save(); g.translate(-9.8, 0.4); g.rotate(sd * 0.95 - 0.2); g.beginPath(); g.ellipse(0, -3.6, 2.1, 3.7, 0, 0, 6.29); g.fillStyle = sd > 0 ? '#f8e05a' : '#f8ea8a'; g.fill(); stroke(g, INK, 0.7); g.restore(); }
    ell(g, -9.8, 0.4, 1.6, 1.5, '#e8c02a', INK, 0.6);
  },
  glowresin(g) {                                   // beads of bright resin on a splinter of the spire
    g.translate(16, 17);
    crystal17(g, -7.4, 11, 11, 2.6, -0.25, ['#f0e0ff', '#c8a0f0', '#8a5ad0'], '#3a1e7a');
    crystal17(g, -3, 11.4, 22, 3.6, 0.5, ['#f4fbff', '#a8f0f0', '#5aa8e0'], '#1e4a7a');
    for (const [x, y, s] of [[-7.6, -4.6, 1.15], [8, 5, 1.4], [1.4, 8.4, 1], [10, -7.6, 0.8]]) drop17(g, x, y, s, ['#fdffe0', '#c8f86a', '#5ab84a']);
    glint17(g, 2.4, -11.4, 2.6, '#f8ffd0'); glint17(g, -11.4, 4.4, 1.8, '#f8ffd0');
  },
  stardrops(g) {                                   // what the driftjellies shed: beads of gel with a star caught in each
    g.translate(16, 16.5);
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283 + 0.2, d = k % 2 ? 11.8 : 13.4; g.beginPath(); g.moveTo(-1 + Math.cos(a) * 9.4, -1 + Math.sin(a) * 9.4); g.lineTo(-1 + Math.cos(a) * d, -1 + Math.sin(a) * d); stroke(g, INK, 1.5); stroke(g, k % 2 ? '#8af0f8' : '#f8e05a', 0.8); }
    bead17(g, -8.6, 7.6, 3.5, '#f08ad8'); bead17(g, 9, 7, 3.9, '#f8d84a'); bead17(g, 8.4, -8.6, 2.7, '#b08af8');
    star17(g, -8.6, 7.8, 1.5, '#fff0fa'); star17(g, 9, 7.2, 1.7, '#fffbe0');
    bead17(g, -1, -1, 8, '#3ad8e8', '#f4fff8');
    star17(g, -1, -0.4, 4.6, '#fffbe0', rgba('#0e6a8a', 0.9));
    ell(g, -4.6, -5, 1.9, 1.1, 'rgba(255,255,255,0.9)');
    glint17(g, -10.4, -9.6, 2.6, '#ffffff'); glint17(g, 12.6, -1, 1.7, '#ffffff');
  },
});

// ---------------------------------------------------------------- flowers for the zizzbugs
// each has its meadow-style look to fall back on, and a bloom of its own (xeno17) drawn in place of it
Object.assign(FLOWER_LOOK, {
  chimebell: { petal: '#8ae8f8', mid: '#f8e05a', cup: true, xeno17: 'bell' },
  sparkpuff: { petal: '#f8c02a', mid: '#fffbe0', tuft: true, xeno17: 'puff' },
  skydrop:   { petal: '#5a8af8', mid: '#e8f0ff', xeno17: 'drop' },
  embercup:  { petal: '#ff6a4a', mid: '#f8e05a', cup: true, xeno17: 'ember' },
});
const _db17 = drawBloom;
drawBloom = function (g, f, x, y, r) {
  const L = FLOWER_LOOK[f], k = L && L.xeno17;
  if (!k) return _db17(g, f, x, y, r);
  if (k === 'bell') {                               // a bell of living glass, with a gold clapper
    g.beginPath(); g.moveTo(x, y - r); g.bezierCurveTo(x + r * 0.75, y - r * 0.9, x + r * 0.5, y + r * 0.1, x + r * 0.95, y + r * 0.7);
    g.quadraticCurveTo(x + r * 0.48, y + r * 0.98, x, y + r * 0.7); g.quadraticCurveTo(x - r * 0.48, y + r * 0.98, x - r * 0.95, y + r * 0.7);
    g.bezierCurveTo(x - r * 0.5, y + r * 0.1, x - r * 0.75, y - r * 0.9, x, y - r); g.closePath();
    g.fillStyle = lgrad(g, x - r, 0, x + r, 0, ['#f4ffff', L.petal, shade(L.petal, -0.35)]); g.fill(); stroke(g, rgba('#1e5a7a', 0.9), 0.4);
    g.beginPath(); g.moveTo(x - r * 0.3, y - r * 0.62); g.quadraticCurveTo(x - r * 0.4, y, x - r * 0.56, y + r * 0.46); stroke(g, 'rgba(255,255,255,0.85)', Math.max(0.3, r * 0.1));
    ell(g, x, y + r * 0.98, r * 0.2, r * 0.2, L.mid, rgba(INK, 0.6), 0.3);
    return;
  }
  if (k === 'puff') {                               // a puff of tiny lights
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + 0.3, d = r * (i % 2 ? 1 : 0.74), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; g.beginPath(); g.moveTo(x, y); g.lineTo(px, py); stroke(g, rgba('#a87a10', 0.8), 0.3); ell(g, px, py, r * 0.19, r * 0.19, i % 2 ? L.mid : L.petal, rgba('#7a5a0a', 0.8), 0.3); }
    ell(g, x, y, r * 0.34, r * 0.34, L.petal, rgba('#7a5a0a', 0.8), 0.3); ell(g, x - r * 0.08, y - r * 0.1, r * 0.14, r * 0.12, '#ffffff');
    return;
  }
  if (k === 'drop') {                               // three drops that hang upward, the way nothing should
    for (const i of [-1, 1, 0]) {
      const cx = x + i * r * 0.62, cy = y - (i ? r * 0.05 : r * 0.42), rr = r * 0.44;
      g.beginPath(); g.moveTo(cx - i * rr * 0.5, cy + rr * 1.75); g.bezierCurveTo(cx - rr * 1.25, cy + rr * 0.35, cx - rr * 1.05, cy - rr, cx, cy - rr); g.bezierCurveTo(cx + rr * 1.05, cy - rr, cx + rr * 1.25, cy + rr * 0.35, cx - i * rr * 0.5, cy + rr * 1.75);
      g.fillStyle = rgrad(g, cx, cy, rr * 1.3, [L.mid, L.petal, shade(L.petal, -0.35)], cx - rr * 0.3, cy - rr * 0.4); g.fill(); stroke(g, rgba('#1a2a7a', 0.9), 0.35);
      ell(g, cx - rr * 0.3, cy - rr * 0.35, rr * 0.25, rr * 0.2, 'rgba(255,255,255,0.9)');
    }
    return;
  }
  // 'ember': a cup of pointed petals with a glow at the bottom of it
  for (const i of [-2, 2, -1, 1, 0]) leaf(g, x, y + r * 0.7, -Math.PI / 2 + i * 0.4, r * (1.55 - Math.abs(i) * 0.14), r * 0.42, i % 2 ? shade(L.petal, -0.15) : L.petal, false);
  ell(g, x, y + r * 0.28, r * 0.36, r * 0.3, L.mid, rgba('#8a3a0a', 0.7), 0.3); ell(g, x, y + r * 0.24, r * 0.17, r * 0.14, '#fffbe0');
};

// ---------------------------------------------------------------- trees you can plant
// half a spiral shell packed with dark moss, for raising a seedling in
function shellPot17(g) {
  g.beginPath(); g.moveTo(-8, 1); g.bezierCurveTo(-8, 8, -5, 11.4, 0, 11.4); g.bezierCurveTo(5, 11.4, 8, 8, 8, 1); g.closePath();
  g.fillStyle = lgrad(g, -8, 0, 8, 0, ['#f4e6ff', '#c8a8e8', '#8a6ab8']); g.fill(); stroke(g, INK, 0.9);
  coil17(g, -2.4, 7.2, 2.4, 1, 1.4); stroke(g, rgba('#5a3a8a', 0.6), 0.6);
  ell(g, 0, 1, 8, 2.1, '#4a3a6a', INK, 0.6);
  for (const x of [-4.6, -1, 3, 5.6]) ell(g, x, 1 + (x > 0 ? 0.3 : -0.2), 1.3, 0.7, '#8a6ac8');
}
XENO.trees.forEach(t => {
  ICON_DRAW[t.seed] = g => {
    g.translate(16, 18);
    shellPot17(g);
    const k = t.kind;
    if (k === 'glowspire') {                         // a shard, and two more budding from its foot
      crystal17(g, -3.6, 1.4, 8, 2, -0.32, ['#f0e0ff', '#c8a0f0', '#8a5ad0'], '#3a1e7a'); crystal17(g, 3.8, 1.4, 6.4, 1.8, 0.42, ['#f0e0ff', '#c8a0f0', '#8a5ad0'], '#3a1e7a');
      crystal17(g, 0, 1.6, 16, 3, 0.05, ['#f4fbff', '#a8f0f0', '#5aa8e0'], '#1e4a7a');
      glint17(g, 5.4, -12, 2.2, '#f4ffff');
      return;
    }
    if (k === 'syrupcap') {                          // a cap no bigger than a thumb, already sticky
      g.fillStyle = '#f8ece8'; g.fillRect(-1.5, -6.6, 3, 7.8); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(-1.5, -6.6, 3, 7.8);
      g.beginPath(); g.moveTo(-7.4, -6.4); g.bezierCurveTo(-7, -15.6, 7, -15.6, 7.4, -6.4); g.quadraticCurveTo(0, -4.4, -7.4, -6.4); g.closePath(); g.fillStyle = rgrad(g, 0, -9, 9, ['#ffc0dc', '#f07ab0', '#b03a78'], -2.4, -12.6); g.fill(); stroke(g, INK, 0.8);
      ell(g, -2.6, -11.4, 2, 0.9, 'rgba(255,255,255,0.6)');
      drop17(g, -4.8, -3.6, 0.5, ['#ffe0ee', '#ff9ac8', '#e8508a']); drop17(g, 4.4, -2.8, 0.42, ['#ffe0ee', '#ff9ac8', '#e8508a']);
      for (const [x, y] of [[8.4, -12], [-9, -13.4], [10, -6.6]]) ell(g, x, y, 0.8, 0.8, '#ffd0e8', rgba('#7a1a4a', 0.8), 0.3);      // spores
      return;
    }
    if (k === 'ribbon') {                            // a cutting that has already begun to curl
      g.beginPath(); g.moveTo(0, 1); g.lineTo(0, -8); stroke(g, INK, 2.3); stroke(g, '#8a6ab8', 1.3);
      coil17(g, 0, -8, 3.2, 1, 1.5); stroke(g, INK, 2.5); stroke(g, '#f08ad8', 1.5);
      coil17(g, 0, -3.6, 2.7, -1, 1.4); stroke(g, INK, 2.3); stroke(g, '#3ac8b8', 1.3);
      return;
    }
    if (k === 'sodabark') {                          // striped from the day it comes up
      g.fillStyle = '#eafcff'; g.fillRect(-1.1, -9, 2.2, 10); g.fillStyle = '#3aa8d0'; for (const y of [-7.4, -4.4, -1.4]) g.fillRect(-1.1, y, 2.2, 1.2); g.strokeStyle = INK; g.lineWidth = 0.55; g.strokeRect(-1.1, -9, 2.2, 10);
      for (const a of [-2.5, -1.571, -0.64]) leaf(g, 0, -9, a, 7.4, 2.3, a === -1.571 ? '#8ae8d0' : '#6ad8c0');
      for (const [x, y, rr] of [[5.6, -3.6, 1.3], [7, -7, 0.9]]) ell(g, x, y, rr, rr, '#eafcff', rgba('#1e6a8a', 0.9), 0.4);
      return;
    }
    // knocknut: three round pads on a violet stem, and the nut it came out of
    g.beginPath(); g.moveTo(0, 1); g.lineTo(0, -9); stroke(g, INK, 2.2); stroke(g, '#7a58a8', 1.2);
    for (const [x, y, rr, c] of [[-3.8, -7.6, 3.5, '#2a9a90'], [3.8, -9.4, 3.3, '#3ab8a8'], [0, -13, 3.1, '#5ad0b8']]) { g.beginPath(); g.ellipse(x, y, rr, rr * 0.76, 0, 0, 6.29); g.fillStyle = rgrad(g, x, y, rr, [shade(c, 0.35), c, shade(c, -0.35)], x - rr * 0.35, y - rr * 0.4); g.fill(); stroke(g, INK, 0.6); }
    knocknut17(g, 5, -1.6, 0.44, 0.5);
  };
});
Object.assign(SAP_LOOK, {
  knocknut:  { bark: ['#a88ad0', '#7a58a8', '#48306e'], leaf: ['#3ab8a8', '#2a9a90', '#5ad0b8'] },
  sodabark:  { bark: ['#f4fdff', '#c8eef8', '#84c0d8'], leaf: ['#6ad8c0', '#4ac0b0', '#8ae8d0'], ticks: 1, tall: 1 },
  glowspire: { bark: ['#d8ccf4', '#a894e0', '#6a58b0'], leaf: ['#c8fbf8', '#6adce8', '#3a9ad8'], cone: 1 },
  ribbon:    { bark: ['#a888c8', '#7a5aa0', '#4a3070'], leaf: ['#f08ad8', '#3ac8b8', '#f8b8ea'], weep: 1 },
  syrupcap:  { bark: ['#fff4f0', '#ecd4dc', '#b094b0'], leaf: ['#f07ab0', '#d85a9a', '#f8a0c8'] },
});
const _os17 = orchardSprite;
orchardSprite = function (type) {
  const t = XENO.trees.find(c => c.id === type);
  if (!t) return _os17(type);
  const key = 'orch_' + type;
  if (ART.sprites[key]) return ART.sprites[key];
  const r = mulberry(type.length * 337 + 29), k = t.kind;
  let s;
  if (k === 'knocknut') s = makeSprite(88, 100, 44, 96, g => {                 // a bottle of a trunk, five curling arms, a fan of round pads on each, and nuts hung from them on threads
    g.beginPath(); g.moveTo(-8, 0); g.bezierCurveTo(-13, -14, -4, -26, -3.4, -42); g.lineTo(3.4, -42); g.bezierCurveTo(4, -26, 13, -14, 8, 0); g.closePath();
    g.fillStyle = lgrad(g, -11, 0, 11, 0, ['#a88ad0', '#7a58a8', '#48306e']); g.fill(); stroke(g, INK, 1);
    for (let y = -6; y > -38; y -= 6) { const w = y > -24 ? 7.4 : 3.2; g.beginPath(); g.moveTo(-w + r() * 2, y); g.quadraticCurveTo(0, y + 2.4, w - r() * 2, y - 0.6); stroke(g, rgba('#2e1a4e', 0.45), 0.6); }
    const A = [[-26, -58], [-14, -72], [0, -78], [14, -72], [26, -58]];
    for (const [x, y] of A) { g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(x * 0.25, y - 2, x, y); stroke(g, INK, 4); stroke(g, '#7a58a8', 2.6); }
    A.forEach(([x, y], i) => {
      for (const [dx, dy, rr] of [[-6, 1, 6.4], [6, 1.6, 6], [0, -4.6, 7.4]]) {
        const c = ['#3ab8a8', '#2a9a90', '#5ad0b8'][(i + (dx > 0 ? 1 : dx < 0 ? 2 : 0)) % 3];
        g.beginPath(); g.ellipse(x + dx, y + dy, rr, rr * 0.74, 0, 0, 6.29); g.fillStyle = rgrad(g, x + dx, y + dy, rr, [shade(c, 0.35), c, shade(c, -0.35)], x + dx - rr * 0.35, y + dy - rr * 0.4); g.fill(); stroke(g, INK, 0.8);
        g.beginPath(); g.ellipse(x + dx, y + dy, rr * 0.55, rr * 0.36, 0, 3.4, 5.6); stroke(g, rgba('#d8fff4', 0.6), 0.6);
      }
    });
    for (const [x, y, len] of [[-22, -52, 9], [-8, -62, 12], [9, -64, 10], [22, -53, 8]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + len); stroke(g, '#2e1a4e', 0.6); knocknut17(g, x, y + len + 2.8, 0.56, 0.2); }
  }, { edge: 1.5 });
  else if (k === 'sodabark') s = makeSprite(76, 100, 38, 96, g => {           // a slim trunk striped blue and white, a burst of paddles at the top, and bubbles coming off it
    const trunk = () => { g.beginPath(); g.moveTo(-4.4, 0); g.quadraticCurveTo(-2.4, -28, -3, -58); g.lineTo(3, -58); g.quadraticCurveTo(2.4, -28, 4.8, 0); g.closePath(); };
    const pad = (a, len, c) => { leaf(g, 0, -58, a, len, 5.2, c); ell(g, Math.cos(a) * (len + 1.4), -58 + Math.sin(a) * (len + 1.4), 1.7, 1.7, '#eafcff', rgba('#1e6a8a', 0.9), 0.5); };
    const A = []; for (let i = 0; i < 11; i++) A.push([-0.1 - (Math.PI - 0.2) * i / 10, 21 + r() * 5]);
    pad(0.42, 17, '#3aa898'); pad(Math.PI - 0.42, 17, '#3aa898');
    A.forEach(([a, len], i) => { if (i % 2) pad(a, len, '#4ac0b0'); });
    trunk(); g.fillStyle = lgrad(g, -5, 0, 5, 0, ['#f4fdff', '#c8eef8', '#84c0d8']); g.fill();
    g.save(); trunk(); g.clip();
    for (let y = -4; y > -58; y -= 7) { g.beginPath(); g.moveTo(-6, y); g.quadraticCurveTo(0, y + 2.2, 6, y - 1); stroke(g, '#3aa8d0', 2.6); }
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-2.6, -58, 1.3, 58);
    g.restore(); trunk(); stroke(g, INK, 0.9);
    A.forEach(([a, len], i) => { if (i % 2 === 0) pad(a, len, i % 4 ? '#8ae8d0' : '#6ad8c0'); });
    ell(g, 0, -58.6, 4.6, 3.6, '#4ac0b0', INK, 0.8); ell(g, -1.2, -59.6, 1.6, 1, 'rgba(255,255,255,0.5)');
    for (const [x, y, rr] of [[7, -30, 1.6], [9.6, -37, 2.2], [7.6, -44, 1.4], [-7, -18, 1.5], [-9.4, -25, 1.9], [-7.6, -32, 1.2]]) { ell(g, x, y, rr, rr, '#eafcff', rgba('#1e6a8a', 0.9), 0.5); ell(g, x - rr * 0.3, y - rr * 0.3, rr * 0.3, rr * 0.3, '#ffffff'); }
  }, { edge: 1.5 });
  else if (k === 'glowspire') s = makeSprite(80, 104, 40, 100, g => {         // one tall crystal with tiers of needles standing off it, beaded with resin
    const C1 = ['#f4fdff', '#8ae8f0', '#4a9ae0'], C2 = ['#f0e8ff', '#b8b0f8', '#7a6ad8'], tips = [];
    crystal17(g, -8, 0, 15, 3.4, -0.5, C2, '#2a2a7a'); crystal17(g, 8.6, 0, 13, 3, 0.55, C2, '#2a2a7a');
    for (let i = 0; i < 6; i++) {
      const t = i / 6, y = -14 - t * 58, len = 25 * (1 - t * 0.62);
      for (const sd of [-1, 1]) {
        const ang = sd * (0.95 - t * 0.2);
        if (i % 2 === 0) crystal17(g, sd * 2, y - 5, len * 0.6, 1.9, sd * 0.5, C2, '#2a2a7a');
        crystal17(g, sd * 2, y, len, 2.7 - t, ang, i % 2 ? C2 : C1, i % 2 ? '#2a2a7a' : '#1e4a7a');
        if (i % 2 === 0) tips.push([sd * 2 + Math.sin(ang) * len, y - Math.cos(ang) * len]);
      }
    }
    crystal17(g, 0, 0, 92, 5.6, 0, C1, '#1e4a7a');
    for (let y = -12; y > -76; y -= 13) { g.beginPath(); g.moveTo(-5.4, y); g.lineTo(-1.6, y - 3); g.lineTo(5.4, y - 1); stroke(g, rgba('#1e4a7a', 0.3), 0.5); }
    for (const [x, y] of tips) drop17(g, x, y + 3.4, 0.82, ['#fdffe0', '#c8f86a', '#5ab84a']);
    glint17(g, 3.4, -86, 3, '#f8ffff');
  }, { edge: 1.5 });
  else if (k === 'ribbon') s = makeSprite(88, 100, 44, 96, g => {             // long ribbons spill from a knot at the top, and here and there tie themselves in bows
    const cols = ['#f08ad8', '#3ac8b8', '#f8b8ea', '#5ad8c8'];
    const band = (p, c, w) => { g.beginPath(); g.moveTo(p[0], p[1]); g.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); stroke(g, INK, w + 1.4); stroke(g, c, w); stroke(g, 'rgba(255,255,255,0.35)', w * 0.25); };
    const rib = i => {
      const u = (i + 0.5) / 10, x = -33 + u * 66 + (r() - 0.5) * 4, top = -66 - Math.sin(u * Math.PI) * 10, len = 30 + r() * 15, sw = (x > 0 ? 1 : -1) * (3 + r() * 4);
      band([x * 0.25, -62, x * 0.7, top - 8, x + sw, top + len * 0.45, x - sw * 0.6, top + len], cols[i % 4], 3);
    };
    const bow = (x, y, c) => {
      for (const sd of [-1, 1]) { g.save(); g.translate(x, y); g.rotate(sd * 1.1); g.beginPath(); g.ellipse(0, -4, 2.3, 4, 0, 0, 6.29); g.fillStyle = sd > 0 ? c : shade(c, 0.2); g.fill(); stroke(g, INK, 0.7); g.restore(); }
      for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + sd * 1.6, y + 4, x + sd * 3.6, y + 6.4); stroke(g, INK, 2.2); stroke(g, c, 1.3); }
      ell(g, x, y, 1.7, 1.6, shade(c, -0.2), INK, 0.6);
    };
    for (let i = 1; i < 10; i += 2) rib(i);
    g.beginPath(); g.moveTo(-5, 0); g.quadraticCurveTo(-1, -24, -3.6, -58); g.lineTo(3, -58); g.quadraticCurveTo(4.4, -24, 6, 0); g.closePath(); g.fillStyle = lgrad(g, -5, 0, 6, 0, ['#b898d8', '#7a5aa0', '#4a3070']); g.fill(); stroke(g, INK, 0.9);
    for (let y = -6; y > -52; y -= 6) { g.beginPath(); g.moveTo(-3 + r() * 2, y); g.quadraticCurveTo(0, y - 3, 3.6 - r() * 2, y - 0.6); stroke(g, rgba('#2e1a4e', 0.5), 0.6); }
    for (const [x, y, rr, c] of [[-6.4, -63, 7, '#a070d0'], [6.4, -64, 7.4, '#b88ae0'], [0, -59, 6, '#9060c0'], [0, -69, 8, '#c8a0ec']]) { g.beginPath(); g.arc(x, y, rr, 0, 6.29); g.fillStyle = rgrad(g, x, y, rr, [shade(c, 0.3), c, shade(c, -0.35)], x - rr * 0.4, y - rr * 0.45); g.fill(); stroke(g, INK, 0.8); }
    for (let i = 0; i < 10; i += 2) rib(i);
    bow(-23, -44, '#3ac8b8'); bow(19, -36, '#f08ad8'); bow(1, -76, '#f8e05a');
  }, { edge: 1.5 });
  else s = makeSprite(84, 104, 42, 100, g => {                                 // syrupcap: a mushroom as tall as a house, its cap running with syrup
    const cy = -56, rx = 33, ry = 27;
    g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-4.6, -26, -6, cy); g.lineTo(6, cy); g.quadraticCurveTo(4.6, -26, 10, 0); g.closePath(); g.fillStyle = lgrad(g, -9, 0, 10, 0, ['#fff4f0', '#ecd4dc', '#b094b0']); g.fill(); stroke(g, INK, 1);
    for (let y = -8; y > -32; y -= 8) { g.beginPath(); g.moveTo(-4.4 + r() * 1.6, y); g.quadraticCurveTo(0, y - 2.4, 5 - r() * 1.6, y - 0.6); stroke(g, rgba('#6a4a6a', 0.4), 0.6); }
    g.beginPath(); g.moveTo(-6, -45); g.lineTo(6, -45); g.lineTo(10, -38); g.quadraticCurveTo(0, -34.6, -10, -38); g.closePath(); g.fillStyle = '#f8e4ec'; g.fill(); stroke(g, INK, 0.7);
    g.beginPath(); g.ellipse(0, cy + 1, rx * 0.93, 6.6, 0, 0, 6.29); g.fillStyle = '#f8d0e0'; g.fill(); stroke(g, INK, 0.9);
    for (let q = -8; q <= 8; q++) { const u = q / 8; g.beginPath(); g.moveTo(u * 4.4, cy + 2.4); g.lineTo(u * rx * 0.9, cy + 1 + Math.sqrt(Math.max(0, 1 - u * u)) * 6.2); stroke(g, rgba('#a03a70', 0.45), 0.5); }
    for (const [x, len] of [[-27, 9], [-15, 14], [-3, 7], [10, 15], [22, 10], [30, 5]]) {      // syrup, hanging from the rim in long drips
      const y = cy + 1.4 + Math.sqrt(Math.max(0, 1 - (x / rx) * (x / rx))) * 4.6;
      g.beginPath(); g.moveTo(x - 1.8, y); g.quadraticCurveTo(x - 1.2, y + len * 0.6, x - 2.4, y + len); g.arc(x, y + len, 2.4, Math.PI, 0, true); g.quadraticCurveTo(x + 1.2, y + len * 0.6, x + 1.8, y); g.closePath();
      g.fillStyle = lgrad(g, 0, y, 0, y + len + 2.4, ['#e8508a', '#ff9ac8']); g.fill(); stroke(g, '#7a1a4a', 0.7); ell(g, x - 0.8, y + len, 0.7, 0.9, 'rgba(255,255,255,0.8)');
    }
    const cap = () => { g.beginPath(); g.moveTo(-rx, cy); g.bezierCurveTo(-rx, cy - ry * 1.25, rx, cy - ry * 1.25, rx, cy); g.quadraticCurveTo(0, cy + 6, -rx, cy); g.closePath(); };
    cap(); g.fillStyle = rgrad(g, 0, cy - ry * 0.4, rx * 1.15, ['#ffc8e0', '#f07ab0', '#a8346e'], -rx * 0.35, cy - ry * 0.85); g.fill();
    g.save(); cap(); g.clip();
    g.beginPath(); g.moveTo(-rx * 0.78, cy - ry * 0.42); g.bezierCurveTo(-rx * 0.6, cy - ry * 1.2, rx * 0.6, cy - ry * 1.2, rx * 0.78, cy - ry * 0.42);      // the pool of it on top, and where it has run
    for (const [x, d] of [[19, 13], [12, 2], [5, 16], [-3, 4], [-11, 12], [-19, 1], [-25.7, 9]]) g.quadraticCurveTo(x + 3.4, cy - ry * 0.42 + d, x, cy - ry * 0.42 + (d > 6 ? 2 : -1));
    g.closePath(); g.fillStyle = lgrad(g, 0, cy - ry, 0, cy, ['#ff9ac8', '#e0488e', '#b02a70']); g.fill(); stroke(g, rgba('#7a1a4a', 0.7), 0.6);
    g.restore();
    cap(); stroke(g, INK, 1);
    g.beginPath(); g.ellipse(-rx * 0.34, cy - ry * 0.66, rx * 0.24, ry * 0.1, -0.4, 0, 6.29); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fill();
    ell(g, rx * 0.2, cy - ry * 0.76, 2.2, 1.1, 'rgba(255,255,255,0.45)');
  }, { edge: 1.5 });
  ART.sprites[key] = s;
  return s;
};

// ---------------------------------------------------------------- the wild growth round the clearing
// The planet keeps the meadow's kinds of cover (so every rule that asks "is this an oak?" still works) but draws them
// as what grows here: oak → glowcap (a parasol of light on a twisting stalk), old oak → elder glowcap,
// pine → a spire of glowcaps one above another, birch → a clump of pale young ones, bush → coilweed, rock → crystal outcrop.
const GLOW17 = ['#3ad8c0', '#4ac8e0', '#5ae0a8', '#38b8d0'];
const STALK17 = ['#9a7ad8', '#6a4aa8', '#3a2468'];
const CRYS17 = [{ c: ['#f0ffff', '#8ae8f8', '#3aa8d8'], l: '#1e4a7a' }, { c: ['#fff0fa', '#f8a0dc', '#d04aa8'], l: '#7a1e5a' }];
const _ts17 = treeSprite;
treeSprite = function (kind, v, season = 1) {
  if (WORLD !== 'xeno') return _ts17(kind, v, season);
  const key = 'xeno_' + kind + '_' + v;
  if (ART.sprites[key]) return ART.sprites[key];
  const r = mulberry(kind.length * 739 + v * 61 + 13);
  let s;
  if (kind === 'oak') s = makeSprite(84, 108, 42, 104, g => {
    const c = GLOW17[v % 4], cy = -(54 + v * 3), w = 26 + (v % 2) * 4, h = 20 + (v % 2) * 3, lean = v % 2 ? 3 : -3;
    if (v % 2 === 0) { stalk17(g, 21, -12, 1.8, STALK17, 1); glowcap17(g, 22, -12, 8, 6.4, 3, GLOW17[(v + 1) % 4], r); }      // a young one coming up beside it
    stalk17(g, 0, cy + 3, 5.4, STALK17, lean);
    for (const [x, y] of [[-7.4, -1.6], [8.4, -1], [-3, -0.4]]) ell(g, x, y, 2.6, 1.5, '#8a6ac8', INK, 0.6);                  // moss at its foot
    glowcap17(g, lean, cy, w, h, 6, c, r);
  }, { edge: 1.5 });
  else if (kind === 'bigoak') s = makeSprite(110, 124, 55, 120, g => {
    const c = GLOW17[v % 4];
    for (const [x, y] of [[-24, -64], [25, -68]]) { g.beginPath(); g.moveTo(-1, -52); g.quadraticCurveTo(x * 0.5, -52, x, y); stroke(g, INK, 5); stroke(g, STALK17[1], 3.4); }
    stalk17(g, 0, -66, 9, STALK17, -2);
    for (let y = -8; y > -60; y -= 9) { g.beginPath(); g.moveTo(-7 + r() * 2, y); g.quadraticCurveTo(0, y - 6, 7 - r() * 2, y - 3); stroke(g, rgba('#1e1040', 0.45), 0.7); }      // it grows with a twist
    for (const [x, y] of [[-11, -2], [12, -1.4], [-4, -0.6], [5, -0.4]]) ell(g, x, y, 3.2, 1.8, '#8a6ac8', INK, 0.6);
    glowcap17(g, -15, -32, 13, 8, 3, GLOW17[(v + 1) % 4], r); glowcap17(g, 16, -45, 11, 7, 3, GLOW17[(v + 2) % 4], r);      // brackets, straight off the trunk
    glowcap17(g, -24, -64, 19, 13, 4, GLOW17[(v + 1) % 4], r); glowcap17(g, 25, -68, 17, 12, 4, GLOW17[(v + 3) % 4], r);
    glowcap17(g, -2, -74, 40, 28, 8, c, r);
    for (const [x, y, rr] of [[-47, -98, 2], [45, -102, 2.4], [-31, -112, 1.6], [29, -113, 1.5]]) { ell(g, x, y, rr, rr, '#eafff4', '#0e6a60', 0.5); ell(g, x - rr * 0.3, y - rr * 0.3, rr * 0.3, rr * 0.3, '#ffffff'); }      // motes of light adrift round it
  }, { edge: 1.5 });
  else if (kind === 'pine') s = makeSprite(70, 108, 35, 104, g => {
    const H = 80 + (v % 2) * 8, c = GLOW17[(v + 1) % 4], tiers = 5;
    if (v === 1 || v === 3) { stalk17(g, 15, -13, 1.6, STALK17, 1); glowcap17(g, 16, -13, 6.4, 5, 2, c, r); glowcap17(g, 16, -18.6, 4, 3.6, 2, c, r); }      // a young one, two caps high
    g.beginPath(); g.moveTo(-3.6, 0); g.quadraticCurveTo(-1.6, -H * 0.5, -1.2, -H); g.lineTo(1.2, -H); g.quadraticCurveTo(1.6, -H * 0.5, 4, 0); g.closePath(); g.fillStyle = lgrad(g, -4, 0, 4, 0, STALK17); g.fill(); stroke(g, INK, 0.9);
    for (let i = 0; i < tiers; i++) { const t = i / (tiers - 1); glowcap17(g, 0, -H * (0.26 + 0.62 * t), 23 - t * 15, 11 - t * 5, Math.max(2, 5 - i), i % 2 ? shade(c, -0.14) : c, r); }
    ell(g, 0, -H - 2.6, 2.8, 3.4, '#eafff4', '#0e6a60', 0.7); ell(g, -0.8, -H - 3.6, 0.9, 1.1, '#ffffff');      // the lamp at the very top
  }, { edge: 1.5 });
  else if (kind === 'birch') s = makeSprite(70, 92, 35, 88, g => {
    const c = ['#7af0d8', '#8ae8f0', '#a0f0c0', '#70e0e8'][v % 4], PALE = ['#fbf4ff', '#dcc8f0', '#a488c8'];
    for (const [x, top, lean, w] of [[-4, -42 - (v % 2) * 4, -11, 11], [4, -52, 9, 12], [0, -62 - (v % 2) * 3, 1, 11]]) {
      stalk17(g, x, top + 2, 2.2, PALE, lean);
      for (let q = 0.2; q < 0.85; q += 0.22) ell(g, x + lean * q * q, top * q, 1.6, 0.6, rgba('#e04aa8', 0.75));      // rings of magenta up each pale stalk
      glowcap17(g, x + lean, top, w, 13, 3, x ? shade(c, -0.1) : c, r);
    }
    for (const [x, y] of [[-7, -1.2], [7.4, -0.8]]) ell(g, x, y, 2.6, 1.4, '#8a6ac8', INK, 0.6);
  }, { edge: 1.5 });
  else if (kind === 'bush') s = makeSprite(52, 44, 26, 38, g => {
    const TE = ['#2aa898', '#38c0a8', '#1e8a80'], MA = ['#e04aa8', '#f070c0', '#c03a90'], bd = ['#f8e05a', '#8af0f8', '#f8e05a', '#ffb0e8'][v % 4], L = [];
    for (let k = 0; k < 7; k++) {
      const x0 = -15 + k * 5 + (r() - 0.5) * 3, hh = 11 + r() * 16, x1 = Math.max(-16, Math.min(16, x0 + (r() - 0.5) * 8));
      L.push([x0, x1, hh, k < 2 ? 1 : k > 4 ? -1 : k % 2 ? 1 : -1, 2.6 + r() * 2.2, (k + v) % 3 === 0]);
    }
    L.sort((a, b) => b[2] - a[2]);
    for (const [x0, x1, hh, dir, R, mag] of L) {
      const col = mag ? MA : TE;
      g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(x0 + (x0 - x1) * 0.6, -hh * 0.6, x1, -hh); stroke(g, INK, 3.2); stroke(g, col[0], 2);
      coil17(g, x1, -hh, R, dir, 1.5); stroke(g, INK, 3); stroke(g, col[1], 1.8);
      ell(g, x1 + dir * R, -hh, 1.2, 1.2, bd, '#12302a', 0.4);                                        // a bead of light at the heart of every coil
    }
    for (let k = 0; k < 7; k++) blob(g, -17 + k * 5.6 + r() * 2, -2.5 - r() * 2.5, 4.2 + r() * 1.6, k % 3 === 1 ? MA[2] : TE[k % 3], 0.25, -0.3);
  }, { edge: 1.3 });
  else if (kind === 'rock') s = makeSprite(52, 40, 26, 32, g => {
    const A = CRYS17[v % 2], B = CRYS17[(v + 1) % 2];
    crystal17(g, -9, -3, 17, 3.6, -0.42, B.c, B.l); crystal17(g, 10, -3, 15, 3.4, 0.5, B.c, B.l);
    crystal17(g, 1, -2, 26, 5, 0.06, A.c, A.l); crystal17(g, -5, -1, 18, 4, -0.2, A.c, A.l); crystal17(g, 7, -1, 14, 3.6, 0.28, A.c, A.l);
    if (v > 1) { crystal17(g, -14, 0, 10, 2.6, -0.75, A.c, A.l); crystal17(g, 15, 0, 9, 2.4, 0.8, B.c, B.l); }
    g.beginPath(); g.moveTo(-19, 0); g.quadraticCurveTo(-20, -6, -11, -7); g.quadraticCurveTo(-4, -4.4, 2, -6.4); g.quadraticCurveTo(12, -8.4, 18, -4); g.quadraticCurveTo(21, -1, 19, 0); g.closePath();
    g.fillStyle = lgrad(g, 0, -8, 0, 1, ['#a898c8', '#6a5a98']); g.fill(); stroke(g, INK, 1);
    for (let i = 0; i < 6; i++) ell(g, -15 + r() * 30, -4.4 + r() * 3, 0.6 + r() * 0.5, 0.45, rgba(i % 2 ? '#2e2450' : '#e8dcff', 0.6));
    crystal17(g, -12, 0.4, 5.4, 1.6, -0.3, A.c, A.l); crystal17(g, 12.4, 0.6, 4.6, 1.5, 0.4, B.c, B.l);
    glint17(g, 2.4, -25, 2.2, '#ffffff');
  }, { edge: 1.3 });
  else return _ts17(kind, v, season);
  ART.sprites[key] = s;
  return s;
};
// a knocknut lying in the moss, where the meadow has an acorn
const _ac17 = acornSprite;
acornSprite = function () {
  if (WORLD !== 'xeno') return _ac17();
  if (!ART.sprites.knocknut1) ART.sprites.knocknut1 = makeSprite(11, 11, 5.5, 10, g => { knocknut17(g, 0, -3.8, 0.55, 0.4); }, { edge: 0.6, S: Math.max(2, ART.S) });
  return ART.sprites.knocknut1;
};
;(window.__stage = window.__stage || []).push('art17.js loaded');
