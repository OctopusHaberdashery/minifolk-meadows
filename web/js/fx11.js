// Minifolk Meadows — feel, part 11: how Dragonmelon Dome looks and moves. Its made ground and reservoirs, the glass
// overhead, its spliced animals and robot guards, the rover that hauls the cart, a moon finish for every building
// (and a shape of their own for some), and its three Wonders.
'use strict';

// ---------------------------------------------------------------- ground and water
// Mint-green turf laid over grey moon dust, with the dust showing through wherever it wears.
GROUND_LOOK.moon = {
  P: { A: '#8fcfae', B: '#b9b7c8', C: '#c4ecd2', F: '#565670', flowers: ['#8af0ff', '#f0a0ff', '#fff6a0', '#a0ffc8'], fp: 0.14, tuft: ['#5aa88a', '#bfeedb'], litter: ['#8a88a0', '#c8c6d8', '#5ad8e8', '#6a6880'] },
  water: ['#62d6f2', '#2a66c0'], sand: hexRgb('#bab8c6'), far: ['#8af0ff', '#f0a0ff', '#ffffff', '#a0ffc8', '#fff6a0'],
};

// ---------------------------------------------------------------- the glass overhead
// A faint lattice of struts, drawn over everything and sliding a little faster than the ground so it reads as high up.
const _dw11 = drawWeather;
drawWeather = function (ctx, dt, raining) {
  _dw11(ctx, dt, raining);
  if (WORLD !== 'moon' || !(UI.inGame || UI.show)) return;
  const W = R.cv.width, H = R.cv.height, pr = R.pr, z = R.cam.z * pr * 1.18, o = R.worldToScreen(MW * T / 2, MH * T / 2), ox = o.x * pr * 1.18 - W * 0.09, oy = o.y * pr * 1.18 - H * 0.09;
  const sp = 300 * z, night = sunInfo().night;
  if (sp < 40) return;
  ctx.save();
  ctx.strokeStyle = `rgba(${night > 0.5 ? '170,220,255' : '255,255,255'},${(0.075 + 0.03 * night).toFixed(3)})`; ctx.lineWidth = Math.max(1, 2.2 * z); ctx.beginPath();
  const reach = Math.hypot(W, H);
  for (const a of [0, Math.PI / 3, 2 * Math.PI / 3]) {
    const nx = Math.cos(a), ny = Math.sin(a), tx = -ny, ty = nx, c0 = (W / 2 - ox) * nx + (H / 2 - oy) * ny, k0 = Math.floor((c0 - reach / 2) / sp), k1 = Math.ceil((c0 + reach / 2) / sp);
    for (let k = k0; k <= k1; k++) { const px = ox + nx * k * sp, py = oy + ny * k * sp, m = (W / 2 - px) * tx + (H / 2 - py) * ty; ctx.moveTo(px + tx * (m - reach), py + ty * (m - reach)); ctx.lineTo(px + tx * (m + reach), py + ty * (m + reach)); }
  }
  ctx.stroke(); ctx.restore();
};

// ---------------------------------------------------------------- the dome's planted trees, as their crop comes on
Object.assign(CANOPY, { pecashew: [60, 20, 13], cinnabirch: [66, 12, 13], eucalypine: [50, 11, 22], wistillow: [60, 20, 11], datemaple: [68, 17, 12] });
const _dot11 = drawOrchardTree;
drawOrchardTree = function (ctx, b, bx, by, t) {
  _dot11(ctx, b, bx, by, t);
  const tr = TREE_OF[b.type];
  if (!tr || tr.w !== 'moon' || (b.age || 0) < TREE_GROW) return;
  const r = b.recipe && RECIPE[b.recipe], pr = !r ? 0 : b.phase === 'work' ? Math.min(1, b.t / r.t) : b.phase === 'done' ? 1 : 0, kind = tr.kind;
  if (kind === 'pecashew') {            // curved nuts in a ridged shell, green and then brown
    for (let k = 0; k < 7; k++) {
      const q = gPh(pr, 0.1 + k * 0.06, 0.68 + k * 0.04); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k), br = gSm(gPh(pr, 0.55 + k * 0.03, 0.94));
      ctx.beginPath(); ctx.arc(x, y, 1 + 1.9 * q, 0.5 + k, 3.6 + k); ctx.strokeStyle = INK; ctx.lineWidth = 1.5 + 1.3 * q; ctx.lineCap = 'round'; ctx.stroke(); ctx.strokeStyle = mix('#a8c860', '#a8703a', br); ctx.lineWidth = 0.8 + 1.1 * q; ctx.stroke();
    }
  } else if (kind === 'cinnabirch') {   // curls of bark stacked at its foot
    const n = Math.ceil(pr * 5);
    for (let k = 0; k < n; k++) { const x = bx + 9 + (k % 3) * 3.6 - (k > 2 ? 1.8 : 0), y = by - 5 - (k > 2 ? 3 : 0); ctx.beginPath(); ctx.ellipse(x, y, 1.9, 1.7, 0, 0, Math.PI * 2); ctx.fillStyle = '#f4f0e6'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.4; ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 1, 0.6, 5.2); ctx.strokeStyle = '#b8642a'; ctx.lineWidth = 0.8; ctx.stroke(); }
  } else if (kind === 'eucalypine') {   // beads of blue-green resin on the boughs
    for (let k = 0; k < 8; k++) {
      const q = gPh(pr, k * 0.07, 0.5 + k * 0.06); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k);
      ctx.beginPath(); ctx.moveTo(x, y - 1.2 * q); ctx.quadraticCurveTo(x + 1.5 * q, y + 1.2 * q, x, y + 2 * q); ctx.quadraticCurveTo(x - 1.5 * q, y + 1.2 * q, x, y - 1.2 * q); ctx.fillStyle = '#7ae8d0'; ctx.fill(); ctx.strokeStyle = 'rgba(30,70,70,0.8)'; ctx.lineWidth = 0.35; ctx.stroke();
    }
  } else if (kind === 'wistillow') {    // its flower strands lengthen and deepen
    for (let k = 0; k < 7; k++) {
      const q = gPh(pr, 0.05 + k * 0.08, 0.6 + k * 0.05); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k);
      for (let j = 0; j < 4; j++) { const rr = (1.5 - j * 0.28) * (0.5 + 0.5 * q); ctx.beginPath(); ctx.arc(x + Math.sin(t * 1.2 + k + j * 0.5) * 0.5 * j, y + 4 + j * 2.6 * q, rr, 0, Math.PI * 2); ctx.fillStyle = j % 2 ? '#c8a0f0' : '#a070e0'; ctx.fill(); }
    }
  } else if (kind === 'datemaple') {    // bunches of dates under the crown, yellow then amber
    for (let k = 0; k < 4; k++) {
      const q = gPh(pr, 0.1 + k * 0.1, 0.7 + k * 0.06); if (q <= 0) continue;
      const x = bx - 7.5 + k * 5, y = by - CANOPY.datemaple[0] + CANOPY.datemaple[2] - 1, col = mix('#e8d060', '#a8521e', gSm(gPh(pr, 0.5, 0.96)));
      ctx.beginPath(); ctx.moveTo(x, y - 2); ctx.lineTo(x, y + 2); ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 0.6; ctx.stroke();
      for (const [dx, dy] of [[0, 2], [-1.3, 3.6], [1.3, 3.6], [0, 5.2], [-1.1, 6.8], [1.1, 6.8]]) { ctx.beginPath(); ctx.ellipse(x + dx * q, y + dy * q, 0.5 + 0.6 * q, 0.7 + 0.8 * q, 0, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.3; ctx.stroke(); }
    }
  }
};

// ---------------------------------------------------------------- the dome's animals, and its robot guards
// Each takes the place of one of the meadow's and moves the same way (same arguments, same sizes), so the yards,
// pens, guards and pests need nothing new: in the dome the drawing simply calls these instead.
const QUILKIE_COL = [['#f8d0dc', '#e8a8bc'], ['#d0f0e0', '#a8d8c0'], ['#e0d4f8', '#c0acec'], ['#fbf2d8', '#e8d8a8']];
function quilkie3d(ctx, x, y, yaw, ph, kind, peck, walk) {          // quail × silkie hen: a ball of fluff with a pompom and a topknot
  const C = QUILKIE_COL[kind % QUILKIE_COL.length], st = walk ? Math.sin(ph) : 0, bz = walk ? Math.abs(Math.cos(ph)) * 0.4 : 0, hd = peck || 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 4.2, 1.3); c3begin(yaw);
  for (const s of [-1, 1]) c3limb(s * 1, 0.2, 1.8, s * 1, 0.2 + s * st * 1.3, 0.4 + (s * st > 0 ? 0.6 : 0), 0.45, '#8a8aa0');
  c3ball(0, -0.4, 4 + bz, 3.6, 3.2, 3.2, C[0]);
  for (const [dx, dy, dz] of [[-2, -1.6, 0.6], [2, -1.6, 0.6], [0, -3.2, 1.2], [-1.6, 1, -1.2], [1.6, 1, -1.2]]) c3ball(dx, dy - 0.4, 4 + bz + dz, 1.7, 1.6, 1.6, C[1], 0.05);      // tufts of fluff
  const hy = 2.4 + hd * 1.6 + st * 0.3, hz = 6.6 + bz - hd * 4;
  c3ball(0, hy, hz, 1.6, 1.6, 1.5, C[0], 0.1);
  c3ball(0, hy - 0.2, hz + 1.5, 1.4, 1.4, 1.2, '#ffffff', 0.2);                                    // the silkie's pompom
  c3limb(0, hy + 0.2, hz + 2.2, 0, hy + 1.3, hz + 3.6, 0.3, '#3a3040', 0.3); c3ball(0, hy + 1.5, hz + 3.7, 0.5, 0.5, 0.5, '#3a3040', 0.35);   // the quail's bobbing plume
  c3ball(0, hy + 1.5, hz - 0.3, 0.5, 0.42, 0.4, '#5a6a9a', 0.25);
  for (const s of [-1, 1]) c3ball(s * 0.95, hy + 0.8, hz + 0.2, 0.3, 0.3, 0.34, DARK, 0.3);
  c3paint(ctx); ctx.restore();
}
const ALPACOW_COL = [['#fbf4e4', '#3a2c26'], ['#f4e4cc', '#8a5a3a'], ['#ffffff', '#5a5a64']];
function alpacow3d(ctx, x, y, yaw, ph, kind, graze, walk) {          // alpaca × cow: woolly, long in the neck, and patched like a dairy cow
  const C = ALPACOW_COL[kind % ALPACOW_COL.length], w = walk ? 1 : 0, gz = graze || 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 9.6, 2.5); c3begin(yaw);
  for (const f of [1, -1]) for (const s of [-1, 1]) {
    const p = ph + ((f > 0) === (s > 0) ? 0 : Math.PI), sw = Math.sin(p) * 1.5 * w, up = Math.cos(p) > 0 ? 0.6 * w : 0;
    c3limb(s * 2.3, f * 4.6, 5.4, s * 2.3, f * 4.6 + sw, 1 + up, 1.1, C[0]);
    c3ball(s * 2.3, f * 4.6 + sw, 0.7 + up, 1.2, 1.1, 0.8, '#3a3030', 0.05);
  }
  c3ball(0, 0, 9, 8, 4.8, 4.4, C[0]);
  c3ball(-2.6, -2.4, 10.6, 3.2, 2.4, 2.6, C[1], 0.6); c3ball(2.8, 2.6, 10.2, 2.8, 2.2, 2.4, C[1], 0.6);            // cow patches
  for (const [dx, dy] of [[-3, 4], [3, -4], [0, -6.4], [0, 6]]) c3ball(dx, dy, 7, 2.6, 2.6, 2.6, C[0], -0.1);      // wool bunched round the legs
  c3ball(0, -8, 9.6, 1.3, 1.3, 1.5, C[0]);                                                                         // a pompom of a tail
  const lean = gz * 5.4, hy = 7.8 + lean, hz = 18.6 - gz * 13.4;
  c3limb(0, 6, 10.6, 0, 6.8 + lean * 0.5, 14.4 - gz * 6, 2, C[0]); c3limb(0, 6.8 + lean * 0.5, 14.4 - gz * 6, 0, hy - 0.6, hz - 0.8, 1.7, C[0]);     // the long neck
  c3ball(0, hy, hz, 2.1, 2.3, 2, C[0], 0.2);
  c3ball(0, hy - 0.4, hz + 1.9, 1.7, 1.7, 1.4, C[0], 0.3);                                                         // a woolly topknot
  c3ball(0, hy + 2.2, hz - 0.5, 1.4, 1.5, 1.2, '#f0b8b0', 0.4);                                                    // the cow's pink muzzle
  for (const s of [-1, 1]) { c3limb(s * 1.5, hy - 0.6, hz + 1.2, s * 2.8, hy - 0.8, hz + 2.8, 0.55, C[1], 0.3); c3ball(s * 1.4, hy + 1.3, hz + 0.5, 0.36, 0.36, 0.44, DARK, 0.5); }
  c3paint(ctx); ctx.restore();
}
function penguck3d(ctx, x, y, yaw, t, swim) {                       // penguin × duck: upright, black and white, with a duck's bill and feet
  const bob = swim ? Math.sin(t * 2) * 0.5 : Math.abs(Math.sin(t * 8)) * 0.4, st = swim ? 0 : Math.sin(t * 8), z0 = swim ? 0.4 : 2.2, roll = swim ? 0 : st * 0.5;
  ctx.save(); ctx.translate(x, y);
  if (swim) { ctx.beginPath(); ctx.ellipse(0, 0, 6.4 + Math.sin(t * 2) * 0.5, 2, 0, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(236,250,255,0.65)'; ctx.lineWidth = 0.8; ctx.stroke(); } else shadow3(ctx, 4.4, 1.3);
  c3begin(yaw);
  if (!swim) for (const s of [-1, 1]) c3ball(s * 1.3 + roll * 0.3, 1 + s * st * 0.9, 0.35, 1.5, 1.1, 0.4, '#f2a020');
  c3ball(roll, -0.3, z0 + 3.6 + bob, 2.9, 2.9, 3.9, '#2a3040');                                     // the black back
  c3ball(roll, 0.9, z0 + 3.2 + bob, 2.3, 2.3, 3.3, '#fbfbf8', 0.35);                                // the white front
  for (const s of [-1, 1]) c3limb(s * 2.7 + roll, -0.2, z0 + 5 + bob, s * (3.5 + (swim ? 0 : Math.abs(st) * 0.9)) + roll, -0.6, z0 + 1.8 + bob, 0.75, '#2a3040', 0.1);      // flippers held out
  const hy = 0.6, hz = z0 + 8 + bob;
  c3ball(roll, hy, hz, 2, 2, 1.9, '#2a3040', 0.2);
  for (const s of [-1, 1]) { c3ball(s * 1.3 + roll, hy + 0.9, hz - 0.2, 0.8, 0.8, 0.9, '#fbfbf8', 0.4); c3ball(s * 1.1 + roll, hy + 1.6, hz + 0.2, 0.3, 0.3, 0.36, DARK, 0.6); }
  c3ball(roll, hy + 2.3, hz - 0.7, 1.4, 1.1, 0.5, '#f2a020', 0.55);                                 // a flat duck's bill
  c3paint(ctx); ctx.restore();
}
function drone3d(ctx, x, y, yaw, t, flying) {                       // the scout drone: four rotors and one blue lens
  const z = flying ? 6.4 + Math.sin(t * 5) * 0.6 : 2.6;
  ctx.save(); ctx.translate(x, y); c3begin(flying ? yaw : (Math.cos(yaw) > 0 ? 0.9 : Math.PI - 0.9));
  if (!flying) for (const s of [-1, 1]) for (const f of [-1, 1]) c3limb(s * 1.6, f * 1.6, z - 0.6, s * 2.6, f * 2.6, 0.3, 0.32, '#6a7080');
  for (const s of [-1, 1]) for (const f of [-1, 1]) {
    c3limb(s * 1.4, f * 1.4, z + 0.3, s * 4.6, f * 4.6, z + 0.9, 0.5, '#8a92a4');
    c3ball(s * 4.6, f * 4.6, z + 1.3, 0.7, 0.7, 0.6, '#3a4254');
    c3ball(s * 4.6, f * 4.6, z + 1.9, flying ? 2.8 : 2.4, flying ? 2.8 : 0.4, 0.22, flying ? '#dfe9f4' : '#5a6274', 0.3);       // a blur of blades in the air, a single blade at rest
  }
  c3ball(0, 0, z, 2.7, 2.5, 1.7, '#f4f6fa');
  c3ball(0, -0.4, z + 1.2, 1.5, 1.5, 0.7, '#e8703a', 0.2);                                          // an orange cap
  c3ball(0, 2.2, z - 0.2, 0.9, 1, 0.95, '#1e2a44', 0.45); c3ball(0, 2.9, z - 0.1, 0.45, 0.5, 0.5, '#5ac8f8', 0.6);
  c3ball(0, -2.5, z + 0.5, 0.4, 0.4, 0.4, Math.sin(t * 6) > 0 ? '#ff4a3a' : '#7a2a24', 0.5);        // a blinking tail light
  c3paint(ctx); ctx.restore();
}
function robopup3d(ctx, x, y, yaw, t, mode) {                       // the robot pup: a white box on four busy legs, with an aerial for a tail
  const run = mode === 'run', lie = mode === 'lie', ph = t * 22, bz = run ? Math.abs(Math.sin(ph)) * 0.6 : 0, B = '#f2f4f8', E = '#8a94a8';
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 6.6, 1.8); c3begin(yaw);
  const z0 = lie ? 2 : 4.4 + bz;
  if (!lie) for (const f of [1, -1]) for (const s of [-1, 1]) { const p = ph + (f > 0 ? 0 : Math.PI * 0.9), sw = run ? Math.sin(p) * 2.1 : 0, up = run && Math.cos(p) > 0 ? 0.9 : 0; c3limb(s * 1.7, f * 2.8, z0 - 0.4, s * 1.7, f * 2.8 + sw, 0.5 + up, 0.6, E); c3ball(s * 1.7, f * 2.8 + sw, 0.5 + up, 0.9, 0.8, 0.5, '#3a4254'); }
  else for (const s of [-1, 1]) c3ball(s * 1.6, 3.2, 0.6, 1.8, 0.7, 0.55, E);
  c3ball(0, 0, z0, 4.2, 2.6, 2.3, B);
  c3ball(0, -0.2, z0 + 1.5, 2.6, 2.1, 1, '#3a7ad8', 0.15);                                          // a blue saddle panel
  c3limb(0, -3.8, z0 + 1, 0, -5.4, z0 + 4 + (run ? Math.sin(ph) * 0.8 : Math.sin(t * 4) * 0.5), 0.28, E); c3ball(0, -5.5, z0 + 4.4 + (run ? Math.sin(ph) * 0.8 : Math.sin(t * 4) * 0.5), 0.6, 0.6, 0.6, '#ff5a3a', 0.2);
  const hy = lie ? 4.4 : 4.6, hz = z0 + (lie ? 0.8 : 2.4);
  c3ball(0, hy, hz, 2.1, 2.2, 1.9, B, 0.2);
  c3ball(0, hy + 1.7, hz + 0.2, 0.7, 1.7, 0.6, '#1e2a44', 0.5); c3ball(0, hy + 2, hz + 0.2, 0.4, 1.2, 0.34, '#5ae0f8', 0.6);      // a visor, not a face
  for (const s of [-1, 1]) c3ball(s * 2, hy - 0.4, hz + 1.5, 0.9, 0.4, 1.3, E, 0.25);               // ear flaps
  c3paint(ctx); ctx.restore();
}
function mechacat3d(ctx, x, y, yaw, t, mode) {                      // the clockwork cat: copper, with a winding key in its back
  const run = mode === 'run', sit = mode === 'sit', ph = t * 28, bz = run ? Math.abs(Math.sin(ph)) * 0.7 : 0, B = '#d08a4a', E = '#9a5a2a', kr = t * (run ? 9 : 1.4);
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 6, 1.4); c3begin(yaw);
  let kz, ky;
  if (sit) {
    for (const s of [-1, 1]) c3ball(s * 1.1, 0.8, 0.6, 1, 1.3, 0.6, E);
    c3ball(0, 0, 3.2, 2, 1.9, 3.2, B); c3ball(0, 0.4, 6.2, 1.7, 1.6, 2.2, B, 0.1);
    c3limb(0, -1.6, 0.8, 2.8, -3, 0.8, 0.55, E); c3ball(3.2, -3.2, 0.9, 0.7, 0.7, 0.7, '#e8c060');
    ky = -1.9; kz = 5;
  } else {
    for (const f of [1, -1]) for (const s of [-1, 1]) { const p = ph + (f > 0 ? 0 : Math.PI * 0.9), sw = run ? Math.sin(p) * 2 : 0; c3limb(s * 1.2, f * 2.8, 3 + bz, s * 1.2, f * 2.8 + sw, 0.4 + (run && Math.cos(p) > 0 ? 0.8 : 0), 0.55, E); }
    c3ball(0, 0, 3.8 + bz, 4.4, 1.9, 1.9, B);
    c3limb(0, -4, 4 + bz, 0, -6.6, 6.4 + bz + Math.sin(t * 5) * 0.5, 0.5, E); c3ball(0, -6.8, 6.8 + bz + Math.sin(t * 5) * 0.5, 0.7, 0.7, 0.7, '#e8c060');
    ky = -0.6; kz = 5.6 + bz;
  }
  c3limb(0, ky, kz, 0, ky, kz + 1.6, 0.3, '#e8c060'); c3ball(Math.cos(kr) * 1.1, ky + Math.sin(kr) * 0.5, kz + 2.2, 0.8, 0.5, 0.8, '#f2d070', 0.2); c3ball(-Math.cos(kr) * 1.1, ky - Math.sin(kr) * 0.5, kz + 2.2, 0.8, 0.5, 0.8, '#f2d070', 0.2);   // the key turns
  const hy = sit ? 1.2 : 4.8, hz = (sit ? 9 : 5.2) + bz * 0.5;
  c3ball(0, hy, hz, 1.8, 1.9, 1.6, B, 0.2);
  for (const s of [-1, 1]) { c3ball(s * 1.2, hy - 0.2, hz + 1.6, 0.6, 0.5, 0.9, E, 0.25); c3ball(s * 0.8, hy + 1.5, hz + 0.2, 0.42, 0.42, 0.46, '#6af08a', 0.6); }      // two green lamps
  c3ball(0, hy + 1.8, hz - 0.5, 0.4, 0.4, 0.3, '#3a2a20', 0.5);
  c3paint(ctx); ctx.restore();
}
function hamster3d(ctx, x, y, yaw, t, moving, eating) {             // escaped from the lab, cheeks full
  const ph = t * 30, st = moving ? Math.sin(ph) : 0, nib = eating ? Math.abs(Math.sin(t * 12)) * 0.4 : 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 3.8, 1.1); c3begin(yaw);
  for (const f of [1, -1]) for (const s of [-1, 1]) c3ball(s * 1.3, f * 1.5 + st * f * 0.5, 0.5, 0.6, 0.5, 0.45, '#f0c0b0');
  c3ball(0, -0.5, 2.3, 3, 2.5, 2.2, '#f0b060');
  c3ball(0, -0.2, 1.7, 2.6, 2, 1.5, '#fff6e6', 0.4);                                                // a white belly
  c3ball(0, 1.9, 2.5 - nib, 1.8, 1.9, 1.7, '#f4bc70', 0.2);
  for (const s of [-1, 1]) { c3ball(s * 1.5, 2.3, 2 - nib, 1.1, 1, 1, '#fff6e6', 0.3); c3ball(s * 1.2, 1.3, 3.8 - nib, 0.55, 0.5, 0.6, '#e8a090', 0.3); c3ball(s * 0.75, 3, 3 - nib, 0.26, 0.26, 0.3, DARK, 0.5); }      // stuffed cheeks, pink ears
  c3ball(0, 3.5, 2.3 - nib, 0.36, 0.36, 0.32, '#e88a8a', 0.5);
  c3paint(ctx); ctx.restore();
}
function glider3d(ctx, x, y, yaw, t, moving) {                      // a sugar glider: it bounds along and sails on spread skin in the low gravity
  const hop = moving ? Math.abs(Math.sin(t * 7)) * 3.6 : 0, air = hop > 1.2 ? 1 : 0, B = '#b8bcc8', E = '#8a8e9c';
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 4.6 + air, 1.3); c3begin(yaw);
  for (const s of [-1, 1]) { c3limb(s * 1.2, -1.6, 2.2 + hop, s * (1.4 + air * 2.4), air ? -2.4 : 0.2, (air ? 2.6 : 0.5) + hop * (air ? 1 : 0.4), 0.55, E); c3limb(s * 1, 1.8, 2.4 + hop, s * (1 + air * 2.6), 2.6, (air ? 2.8 : 0.4) + hop * (air ? 1 : 0.5), 0.5, E); }
  if (air) for (const s of [-1, 1]) c3ball(s * 2.4, 0.2, 2.9 + hop, 2.6, 1.7, 0.3, '#e8e4dc', 0.1);  // the gliding skin
  c3ball(0, -0.2, 3 + hop, 3, 1.9, 1.8, B);
  c3ball(0, -0.4, 3.9 + hop, 2.6, 0.6, 0.9, '#4a4a58', 0.3);                                        // the dark stripe down its back
  c3limb(0, -2.8, 3 + hop, 0, -6.6, 3.6 + hop + Math.sin(t * 3) * 0.4, 0.75, E); c3ball(0, -7, 3.7 + hop, 0.8, 0.8, 0.8, '#4a4a58');
  const hy = 2.6, hz = 3.9 + hop;
  c3ball(0, hy, hz, 1.6, 1.7, 1.5, B, 0.2);
  for (const s of [-1, 1]) { c3ball(s * 1.1, hy - 0.5, hz + 1.3, 0.6, 0.5, 0.8, '#e8a0a8', 0.25); c3ball(s * 0.8, hy + 1.1, hz + 0.3, 0.42, 0.42, 0.46, DARK, 0.5); }   // big dark night-eyes
  c3ball(0, hy + 1.6, hz - 0.3, 0.34, 0.34, 0.3, '#e88a8a', 0.5);
  c3paint(ctx); ctx.restore();
}
function glowbee3d(ctx, x, y, t) {                                  // firefly × honeybee: its tail is a little lamp
  const w = Math.sin(t * 50), pulse = 0.55 + 0.45 * Math.sin(t * 3 + x * 0.1);
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = 0.25 + 0.3 * pulse; stampAt(ctx, glowCell('#d8ff5a'), -0.8, 0.4, 5.5); ctx.globalAlpha = 0.6;
  shadeBlit(ctx, SHEET, '#f4fbff', -1, -2.4 - w * 0.5, 1.6, 0.9); shadeBlit(ctx, SHEET, '#f4fbff', 1, -2.4 + w * 0.5, 1.6, 0.9); ctx.globalAlpha = 1;
  c3begin(0.5);
  c3ball(0, -1.4, 0, 1.4, 1.3, 1.3, '#e8ff6a'); c3ball(0, 0, 0, 1.4, 1.4, 1.3, '#2a2420', 0.1); c3ball(0, 1.1, 0.1, 1.1, 1.1, 1, '#f2b020', 0.2);
  c3paint(ctx); ctx.restore();
}
const BUDGIE_COL = { '#c8563a': '#6ad85a', '#5a86c8': '#5ab8f0', '#e2b23a': '#f6e04a', '#7a6a58': '#f4f4f0', '#4a9a7a': '#b08af0' };
// in the dome the drawing calls these instead
const _moon11 = (moon, other) => function () { return (WORLD === 'moon' ? moon : other).apply(this, arguments); };
hen3d = _moon11(quilkie3d, hen3d); cow3d = _moon11(alpacow3d, cow3d);
duck3d = _moon11(penguck3d, duck3d); owl3d = _moon11(drone3d, owl3d); dog3d = _moon11(robopup3d, dog3d); cat3d = _moon11(mechacat3d, cat3d);
mouse3d = _moon11(hamster3d, mouse3d); squirrel3d = _moon11(glider3d, squirrel3d); bee3d = _moon11(glowbee3d, bee3d);
const _bird11 = bird3d;
bird3d = function (ctx, x, y, yaw, flap, col, peck) { _bird11(ctx, x, y, yaw, flap, WORLD === 'moon' ? BUDGIE_COL[col] || col : col, peck); };      // budgies loose under the glass

// ---------------------------------------------------------------- the rover and its trailer
const _cart11 = drawCart;
drawCart = function (ctx, c, t) {
  if (WORLD !== 'moon') return _cart11(ctx, c, t);
  const mv = c.moving, ph = c.bob * 9, keys = Object.keys(c.load), jig = mv ? Math.sin(ph * 1.3) * 0.5 : 0;
  ctx.save(); ctx.translate(c.x - c.face * 2, c.y + 5); ctx.scale(c.face, 1);
  ell(ctx, 0, 1, 29, 3.4, 'rgba(20,24,40,0.22)');
  const wheel = (x, r) => { ell(ctx, x, -r, r, r, '#3a3e4c', INK, 0.8); ell(ctx, x, -r, r * 0.5, r * 0.5, '#aeb6c6', INK, 0.4); ctx.strokeStyle = 'rgba(20,24,40,0.7)'; ctx.lineWidth = 0.5; ctx.beginPath(); for (let k = 0; k < 3; k++) { const a = (mv ? ph * 0.7 : 0) + k * Math.PI / 3; ctx.moveTo(x - Math.cos(a) * r, -r - Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * r, -r + Math.sin(a) * r); } ctx.stroke(); };
  // the trailer
  ctx.beginPath(); ctx.moveTo(-7, -7); ctx.lineTo(3, -7); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke(); ctx.strokeStyle = '#8a92a4'; ctx.lineWidth = 1.2; ctx.stroke();
  rrect(ctx, -28, -17 + jig, 21, 10.4, 2); ctx.fillStyle = lgrad(ctx, 0, -17, 0, -7, ['#f6f8fb', '#cfd6e2']); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.fillStyle = '#e8703a'; ctx.fillRect(-28, -12.4 + jig, 21, 1.8);
  for (let k = 0; k < Math.min(2, keys.length); k++) if (ART.icons[keys[k]]) drawSprite(ctx, ART.icons[keys[k]], -22 + k * 8.5, -18 + jig - (keys.length > 2 ? 1 : 0), 0.44);
  if (keys.length > 2) { rrect(ctx, -25.4, -21 + jig, 16, 5, 2); ctx.fillStyle = '#dfe6f0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.6; ctx.stroke(); }
  wheel(-23, 3.6); wheel(-12.5, 3.6);
  if (mv) for (let k = 0; k < 2; k++) { const q = (ph * 0.1 + k * 0.5) % 1; ctx.globalAlpha = 0.5 * (1 - q); ell(ctx, -30 - q * 7, -1 - q * 2.2, 1.6 + q * 1.8, 1 + q, '#d8d6e2'); ctx.globalAlpha = 1; }      // dust thrown up behind
  // the rover
  rrect(ctx, 3, -14.6 - jig, 26, 8.6, 2.6); ctx.fillStyle = lgrad(ctx, 0, -15, 0, -6, ['#ffffff', '#dde3ec', '#aab2c2']); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.fillStyle = '#e8703a'; ctx.fillRect(3.6, -9.4 - jig, 24.8, 1.6);
  ctx.save(); ctx.translate(13, -17.4 - jig); ctx.rotate(-0.12); ctx.fillStyle = '#2a4a9a'; ctx.fillRect(-9.6, -1.6, 19.2, 3.2); ctx.strokeStyle = INK; ctx.lineWidth = 0.7; ctx.strokeRect(-9.6, -1.6, 19.2, 3.2); ctx.strokeStyle = 'rgba(160,200,255,0.8)'; ctx.lineWidth = 0.4; ctx.beginPath(); for (let k = -6; k <= 6; k += 4) { ctx.moveTo(k, -1.6); ctx.lineTo(k, 1.6); } ctx.stroke(); ctx.restore();      // a solar panel on its back
  ctx.beginPath(); ctx.moveTo(25, -14 - jig); ctx.lineTo(25.6, -25 - jig); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = '#aab2c2'; ctx.lineWidth = 1; ctx.stroke();
  rrect(ctx, 22.4, -30 - jig, 8.4, 5.6, 1.6); ctx.fillStyle = '#f4f6fa'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.7; ctx.stroke(); ell(ctx, 28.6, -27.2 - jig, 1.7, 1.7, '#1e2a44', INK, 0.4); ell(ctx, 29, -27.5 - jig, 0.6, 0.6, '#5ac8f8');      // the camera head
  ctx.beginPath(); ctx.moveTo(7, -15 - jig); ctx.lineTo(5.4, -24 - jig); ctx.strokeStyle = '#6a7080'; ctx.lineWidth = 0.6; ctx.stroke(); ell(ctx, 5.3, -24.6 - jig, 1, 1, Math.sin(t * 5) > 0 ? '#ff5a3a' : '#8a3a30');
  wheel(8, 4.2); wheel(16.5, 4.2); wheel(25, 4.2);
  ctx.restore();
};

// ---------------------------------------------------------------- a moon finish for the buildings
// Timber, thatch, brick and tile become white panels and blue roofs: every warm colour in a building's picture is
// turned cool and pale, reds go to blue, and greens, greys, lamplight and fire are left alone. It is done once per
// kind of building, when its picture is first made.
const lift11 = l => { const hi = 0.42 + 0.56 * Math.pow(l, 0.8); return l < 0.2 ? l : l < 0.34 ? l + (hi - l) * (l - 0.2) / 0.14 : hi; };
function moonPaint11(g) {
  const cv = g.canvas, im = g.getImageData(0, 0, cv.width, cv.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const r = d[i] / 255, gr = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, gr, b), mn = Math.min(r, gr, b), dl = mx - mn, l = (mx + mn) / 2;
    if (dl < 0.05) continue;
    const s = dl / (1 - Math.abs(2 * l - 1) + 1e-6), h = 60 * (mx === r ? ((gr - b) / dl + 6) % 6 : mx === gr ? (b - r) / dl + 2 : (r - gr) / dl + 4);
    let nh, ns, nl;
    if (h >= 345 || h < 15) { if (s > 0.45 && l > 0.2) { nh = 214; ns = Math.min(1, s * 0.9); nl = l; } else { nh = 220; ns = Math.min(0.2, s * 0.3); nl = lift11(l); } }
    else if (h < 54) { if ((s > 0.9 && l > 0.68) || (h < 38 && s > 0.8 && l > 0.45)) continue; nh = 220; ns = Math.min(0.2, s * 0.3); nl = lift11(l); }
    else continue;
    const c = (1 - Math.abs(2 * nl - 1)) * ns, hp = nh / 60, x = c * (1 - Math.abs(hp % 2 - 1)), m = nl - c / 2;
    const [R1, G1, B1] = hp < 1 ? [c, x, 0] : hp < 2 ? [x, c, 0] : hp < 3 ? [0, c, x] : hp < 4 ? [0, x, c] : hp < 5 ? [x, 0, c] : [c, 0, x];
    d[i] = (R1 + m) * 255; d[i + 1] = (G1 + m) * 255; d[i + 2] = (B1 + m) * 255;
  }
  g.putImageData(im, 0, 0);
}
const _bs11 = buildingSprite;
buildingSprite = function (type) {
  if (WORLD !== 'moon') return _bs11(type);
  const def = BUILDINGS[type];
  if (!def || def.tree || type === 'greenhouse' || PLACE_DRAW.moon[type] || typeof BUILD_DRAW[type] !== 'function') return _bs11(type);
  const key = 'bmoon_' + type;
  if (ART.sprites[key]) return ART.sprites[key];
  const W = def.w * T, Hh = Math.max(124, def.h * T + 64);
  return ART.sprites[key] = makeSprite(W + 20, Hh, (W + 20) / 2, Hh - 6, g => { BUILD_DRAW[type](g); moonPaint11(g); }, { edge: 1.6 });
};
WORLD_HOOKS.push(() => { if (typeof bURL !== 'undefined') for (const t in bURL) delete bURL[t]; });      // menu pictures are per place too
// the mill has no wind to turn it: its sails are a white three-bladed turbine in the draught of the dome's fans
const _sails11 = drawSails;
drawSails = function (ctx, x, y, rot, k = 1) {
  if (WORLD !== 'moon') return _sails11(ctx, x, y, rot, k);
  const c = stamp('sails_moon', 104, 104, 52, 52, 2.5, g => {
    for (let i = 0; i < 3; i++) {
      g.save(); g.rotate(i * Math.PI * 2 / 3);
      g.beginPath(); g.moveTo(-2.4, -4); g.quadraticCurveTo(-7.6, -26, -1.6, -49); g.quadraticCurveTo(1.4, -50, 2, -47); g.quadraticCurveTo(4.6, -22, 2.6, -4); g.closePath();
      g.fillStyle = lgrad(g, -7, 0, 4, 0, ['#ffffff', '#e6ecf4', '#aab4c6']); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.9; g.stroke();
      g.fillStyle = '#e8703a'; g.beginPath(); g.moveTo(-3.6, -40); g.lineTo(2.4, -40); g.lineTo(2.2, -44); g.lineTo(-2.9, -44); g.closePath(); g.fill();
      g.restore();
    }
    g.beginPath(); g.arc(0, 0, 5.4, 0, Math.PI * 2); g.fillStyle = '#dfe5ee'; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.9; g.stroke(); g.beginPath(); g.arc(0, 0, 2, 0, Math.PI * 2); g.fillStyle = '#3a7ad8'; g.fill();
  });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); stampAt(ctx, c, 0, 0, k); ctx.restore();
};

// ---------------------------------------------------------------- grow beds and deck paths
// The beds keep their soil but are framed in white rails with blue corner caps, and paths are laid as deck plates.
const _dpt11 = drawPlotTile;
drawPlotTile = function (g, X, Y, x0, y0, r) {
  _dpt11(g, X, Y, x0, y0, r);
  if (WORLD !== 'moon') return;
  const { L, Rt, U, D } = soilRect(X, Y), B = 6;
  const rail = (x, y, w, h, horiz) => {
    g.fillStyle = horiz ? lgrad(g, 0, y, 0, y + h, ['#ffffff', '#dde3ec', '#a4aec0']) : lgrad(g, x, 0, x + w, 0, ['#ffffff', '#dde3ec', '#a4aec0']);
    g.fillRect(x, y, w, h);
    g.strokeStyle = rgba('#4a5468', 0.6); g.lineWidth = 0.7;
    if (horiz) { for (let jx = Math.ceil(x / 24) * 24; jx < x + w; jx += 24) { g.beginPath(); g.moveTo(jx, y); g.lineTo(jx, y + h); g.stroke(); } }
    else { for (let jy = Math.ceil(y / 24) * 24; jy < y + h; jy += 24) { g.beginPath(); g.moveTo(x, jy); g.lineTo(x + w, jy); g.stroke(); } }
    g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(x, y, w, h);
  };
  if (!U) rail(x0, y0, T, B, true);
  if (!D) rail(x0, y0 + T - B, T, B, true);
  if (!L) rail(x0, y0, B, T, false);
  if (!Rt) rail(x0 + T - B, y0, B, T, false);
  const cap = (x, y) => { rrect(g, x - 1, y - 1, B + 2, B + 2, 1.5); g.fillStyle = '#3a7ad8'; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.9; g.stroke(); ell(g, x + B / 2, y + B / 2, 1.1, 1.1, '#bfe0ff'); };
  if (!U && !L) cap(x0, y0);
  if (!U && !Rt) cap(x0 + T - B, y0);
  if (!D && !L) cap(x0, y0 + T - B);
  if (!D && !Rt) cap(x0 + T - B, y0 + T - B);
  if (U && L && !isPlotTile(X - 1, Y - 1)) cap(x0, y0);
  if (U && Rt && !isPlotTile(X + 1, Y - 1)) cap(x0 + T - B, y0);
  if (D && L && !isPlotTile(X - 1, Y + 1)) cap(x0, y0 + T - B);
  if (D && Rt && !isPlotTile(X + 1, Y + 1)) cap(x0 + T - B, y0 + T - B);
};
const _dpath11 = drawPathTile;
drawPathTile = function (g, X, Y, x0, y0, r, sea) {
  if (WORLD !== 'moon') return _dpath11(g, X, Y, x0, y0, r, sea);
  const isP = (x, y) => inMap(x, y) && isRoad(S.floor[idx(x, y)]), e = 6;
  const L = isP(X - 1, Y) ? 0 : e, Rr = isP(X + 1, Y) ? 0 : e, U = isP(X, Y - 1) ? 0 : e, D = isP(X, Y + 1) ? 0 : e;
  const x = x0 + L - (L ? 0 : 1), y = y0 + U - (U ? 0 : 1), w = T - L - Rr + (L ? 0 : 1) + (Rr ? 0 : 1), h = T - U - D + (U ? 0 : 1) + (D ? 0 : 1);
  g.save(); rrect(g, x, y, w, h, 5); g.fillStyle = '#c9cfdb'; g.fill(); g.clip();
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {                                           // four plates to a tile, on the world grid
    const px = x0 + i * T / 2, py = y0 + j * T / 2;
    g.fillStyle = shade('#d3d9e4', (r() - 0.5) * 0.12); g.fillRect(px + 0.8, py + 0.8, T / 2 - 1.6, T / 2 - 1.6);
    g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(px + 1.4, py + 1.4, T / 2 - 2.8, 1.2);
    g.strokeStyle = rgba('#5a6478', 0.55); g.lineWidth = 0.7; g.strokeRect(px + 0.8, py + 0.8, T / 2 - 1.6, T / 2 - 1.6);
    for (const [dx, dy] of [[3.4, 3.4], [T / 2 - 3.4, 3.4], [3.4, T / 2 - 3.4], [T / 2 - 3.4, T / 2 - 3.4]]) ell(g, px + dx, py + dy, 0.9, 0.9, '#8a94a8');
  }
  g.restore();
  g.strokeStyle = rgba(INK, 0.5); g.lineWidth = 0.8; rrect(g, x, y, w, h, 5); g.stroke();
};

// ---------------------------------------------------------------- buildings with a shape of their own
// Same sizes and the same working spots as the meadow's, so drones, pups and cats come and go from the same places
// and lamps glow where they should.
const panel11 = (g, x, y, w, h, r, cols) => { rrect(g, x, y, w, h, r); g.fillStyle = lgrad(g, x, 0, x + w, 0, cols || ['#ffffff', '#e4e9f1', '#b4bccb']); g.fill(); stroke(g, INK, 0.9); };
const seams11 = (g, x, y, w, h, n) => { g.strokeStyle = rgba('#5a6478', 0.45); g.lineWidth = 0.5; g.beginPath(); for (let k = 1; k < n; k++) { g.moveTo(x + w * k / n, y + 1); g.lineTo(x + w * k / n, y + h - 1); } g.stroke(); };
const pane11 = (g, x, y, rx, ry, lit) => { ell(g, x, y, rx + 1.4, ry + 1.4, '#8a94a8', INK, 0.8); ell(g, x, y, rx, ry, lit || '#2a4a7a'); ell(g, x - rx * 0.3, y - ry * 0.35, rx * 0.35, ry * 0.25, 'rgba(255,255,255,0.55)'); };
const foot11 = (g, x, w) => { g.beginPath(); g.moveTo(x - w, 0); g.lineTo(x - w * 0.5, -5); g.lineTo(x + w * 0.5, -5); g.lineTo(x + w, 0); g.closePath(); g.fillStyle = '#6a7284'; g.fill(); stroke(g, INK, 0.7); };
const glowDot11 = (g, x, y, r, col) => { g.beginPath(); g.arc(x, y, r * 2.4, 0, Math.PI * 2); g.fillStyle = rgrad(g, x, y, r * 2.4, [rgba(col, 0.55), rgba(col, 0)]); g.fill(); ell(g, x, y, r, r, col, rgba(INK, 0.6), 0.4); };
const sprout11 = (g, x, y, s, col) => { leaf(g, x, y, -2.2, 7 * s, 2.6 * s, col); leaf(g, x, y, -0.9, 7 * s, 2.6 * s, shade(col, 0.15)); };
const MOON_DRAW = {
  owlbox(g) {                                     // a landing pad on a mast for the scout drone
    foot11(g, 0, 9);
    g.beginPath(); g.moveTo(-3, -5); g.lineTo(-2, -88); g.lineTo(2, -88); g.lineTo(3, -5); g.closePath(); g.fillStyle = lgrad(g, -3, 0, 3, 0, ['#f4f6fa', '#c4ccda', '#8a94a8']); g.fill(); stroke(g, INK, 0.9);
    for (const y of [-30, -58]) { g.fillStyle = '#e8703a'; g.fillRect(-2.8, y, 5.6, 3); }
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 2, -74); g.lineTo(s * 13, -92); stroke(g, INK, 2.2); stroke(g, '#8a94a8', 1.1); }
    g.beginPath(); g.ellipse(0, -96, 18, 6, 0, 0, Math.PI * 2); g.fillStyle = lgrad(g, 0, -102, 0, -90, ['#e4e9f1', '#9aa4b8']); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.ellipse(0, -97.4, 15, 4.6, 0, 0, Math.PI * 2); g.fillStyle = '#3a4254'; g.fill();
    g.beginPath(); g.ellipse(0, -97.4, 10, 3, 0, 0, Math.PI * 2); stroke(g, '#f2c23a', 0.9);
    g.fillStyle = '#f2c23a'; g.fillRect(-4, -98.2, 1.4, 1.8); g.fillRect(2.6, -98.2, 1.4, 1.8); g.fillRect(-4, -97.6, 8, 0.7);       // an H for "here"
    for (const s of [-1, 1]) glowDot11(g, s * 17, -96, 1.1, s > 0 ? '#5af08a' : '#ff5a3a');
    rrect(g, -9, -18, 7, 12, 1.5); g.fillStyle = '#dfe5ee'; g.fill(); stroke(g, INK, 0.7); g.fillStyle = '#5ac8f8'; g.fillRect(-7.6, -16, 4.2, 3);      // its charger
  },
  doghouse(g) {                                   // a little white kennel pod with a charging mat
    g.beginPath(); g.moveTo(-23, -4); g.quadraticCurveTo(-23, -34, 0, -36); g.quadraticCurveTo(23, -34, 23, -4); g.closePath(); g.fillStyle = lgrad(g, -23, 0, 23, 0, ['#ffffff', '#e4e9f1', '#aab4c6']); g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.moveTo(-21.6, -16); g.quadraticCurveTo(0, -20, 21.6, -16); stroke(g, '#3a7ad8', 2.4);
    g.beginPath(); g.ellipse(0, -9, 9, 9.6, 0, Math.PI, 0); g.lineTo(9, -4); g.lineTo(-9, -4); g.closePath(); g.fillStyle = '#1e2434'; g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.ellipse(0, -9, 11, 11.6, 0, Math.PI * 1.03, Math.PI * 1.97); stroke(g, '#8a94a8', 1.6);
    rrect(g, -13, -4.4, 26, 5.4, 1.5); g.fillStyle = '#3a4254'; g.fill(); stroke(g, INK, 0.7);
    g.beginPath(); g.moveTo(1.4, -3.6); g.lineTo(-1.6, -1.6); g.lineTo(0.4, -1.6); g.lineTo(-1.4, 0.4); stroke(g, '#f2e04a', 0.9);       // a bolt on the mat
    g.beginPath(); g.moveTo(14, -30); g.lineTo(17, -46); stroke(g, '#6a7080', 0.9); glowDot11(g, 17, -46.6, 1.2, '#ff5a3a');
    g.beginPath(); g.ellipse(-12, -24, 4.4, 2.4, -0.5, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  },
  cattree(g) {                                    // a brass post and two perches for the clockwork cat
    foot11(g, 4, 15);
    panel11(g, 0, -72, 5.4, 68, 2, ['#f2d070', '#c8963a', '#8a5a1e']);
    g.strokeStyle = rgba('#5a3a10', 0.55); g.lineWidth = 0.6; for (let y = -66; y < -8; y += 5) { g.beginPath(); g.moveTo(0.4, y); g.lineTo(5, y + 2.4); g.stroke(); }
    g.save(); g.translate(0, -18); g.rotate(-0.04);
    panel11(g, -21, -9, 40, 18, 8); seams11(g, -21, -9, 40, 18, 4);
    ell(g, 18, 0, 5, 8.8, '#c8d0de', INK, 0.9); ell(g, 18.4, 0.4, 3.2, 6, '#1e2434');
    g.fillStyle = '#e8703a'; g.fillRect(-16, -9, 3, 18);
    g.restore();
    g.save(); g.translate(-12, -35); g.rotate(0.06); panel11(g, -10, -2.6, 22, 5.2, 2.4, ['#f2d070', '#c8963a']); g.restore();
    ell(g, 2.7, -76, 6.4, 6.4, '#e8c060', INK, 0.9); ell(g, 2.7, -76, 4, 4, '#fbf3df', INK, 0.5);         // a wound-up gear on top
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; g.fillStyle = '#c8963a'; g.fillRect(2.7 + Math.cos(a) * 6.6 - 1, -76 + Math.sin(a) * 6.6 - 1, 2, 2); }
    g.beginPath(); g.moveTo(2.7, -76); g.lineTo(2.7, -79.4); g.moveTo(2.7, -76); g.lineTo(5, -75); stroke(g, INK, 0.7);
  },
  hive(g) {                                       // a six-sided glass hive, lit by its own honey
    for (const x of [-10, 10]) { g.fillStyle = '#8a94a8'; g.fillRect(x - 1.4, -12, 2.8, 12); g.strokeStyle = INK; g.lineWidth = 0.7; g.strokeRect(x - 1.4, -12, 2.8, 12); }
    panel11(g, -16, -15, 32, 4, 1.4);
    g.beginPath(); g.moveTo(-12, -15); g.lineTo(-14, -30); g.lineTo(-7, -41); g.lineTo(7, -41); g.lineTo(14, -30); g.lineTo(12, -15); g.closePath();
    g.fillStyle = lgrad(g, -14, 0, 14, 0, ['#f8ffb0', '#e0f060', '#a8c020']); g.fill(); stroke(g, INK, 1);
    g.strokeStyle = rgba('#6a7a10', 0.55); g.lineWidth = 0.6;
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = -8.4 + i * 5.6 + (j % 2) * 2.8, y = -20 - j * 5; if (Math.abs(x) > 11 - j * 1.3) continue; g.beginPath(); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283 + 0.52; g.lineTo(x + Math.cos(a) * 3, y + Math.sin(a) * 3); } g.closePath(); g.stroke(); }
    g.beginPath(); g.moveTo(-9, -17); g.lineTo(-10.6, -29.6); g.lineTo(-5.4, -38.4); stroke(g, 'rgba(255,255,255,0.75)', 1.2);
    panel11(g, -8.6, -44.6, 17.2, 4.4, 1.6); g.fillStyle = '#e8703a'; g.fillRect(-8, -42.6, 16, 1.2);
    g.beginPath(); g.ellipse(0, -17.4, 3, 2.4, 0, Math.PI, 0); g.closePath(); g.fillStyle = '#2a2a10'; g.fill(); stroke(g, INK, 0.5);
    for (const [x, y] of [[8, -50], [-9, -53], [1, -57]]) { glowDot11(g, x - 1.4, y + 0.2, 1.1, '#e8ff6a'); ell(g, x, y, 1.6, 1.3, '#2a2420', INK, 0.3); ell(g, x + 1.2, y, 0.8, 1, '#f2b020'); ell(g, x - 0.2, y - 1.5, 1.2, 0.7, rgba('#f4fbff', 0.85)); }
  },
  scarecrow(g) {                                  // a grow lamp: a hood of violet light on a stalk
    foot11(g, 0, 8);
    g.beginPath(); g.moveTo(0, -5); g.lineTo(0, -62); g.quadraticCurveTo(0, -74, -8, -76); stroke(g, INK, 3.4); stroke(g, '#c4ccda', 2);
    g.beginPath(); g.moveTo(-17, -55); g.lineTo(17, -55); g.lineTo(27, -4); g.lineTo(-27, -4); g.closePath(); g.fillStyle = lgrad(g, 0, -55, 0, -4, [rgba('#f07af8', 0.42), rgba('#b06af8', 0.12), rgba('#b06af8', 0)]); g.fill();      // the light it throws
    g.beginPath(); g.moveTo(-19, -56); g.quadraticCurveTo(-18, -74, 0, -76); g.quadraticCurveTo(18, -74, 19, -56); g.closePath(); g.fillStyle = lgrad(g, -19, 0, 19, 0, ['#ffffff', '#dfe5ee', '#9aa4b8']); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.ellipse(0, -56, 19, 3.6, 0, 0, Math.PI * 2); g.fillStyle = '#f6a0ff'; g.fill(); stroke(g, INK, 0.7);
    for (const x of [-11, -4, 4, 11]) ell(g, x, -56, 2, 1.2, '#fff0ff');
    g.fillStyle = '#e8703a'; g.fillRect(-1.6, -40, 3.2, 3);
    sprout11(g, -11, -3, 0.9, '#5ac87a'); sprout11(g, 12, -2, 0.75, '#6ad88a');
  },
  compost(g) {                                    // a bio-digester: a squat green-banded tank with a hatch
    for (const x of [-14, 14]) foot11(g, x, 5);
    panel11(g, -19, -34, 38, 30, 9);
    g.fillStyle = '#4fae6a'; g.fillRect(-18.4, -24, 36.8, 6); g.strokeStyle = rgba(INK, 0.5); g.lineWidth = 0.5; g.strokeRect(-18.4, -24, 36.8, 6);
    ell(g, 0, -34, 12, 3.4, '#c4ccda', INK, 0.8); ell(g, 0, -35, 8, 2.2, '#6a7284', INK, 0.6);       // the hatch on top, where the steam comes off
    pane11(g, -8, -12, 4, 4, '#3a6a3a'); ell(g, -8, -11, 2.6, 1.6, '#7ac85a');
    g.beginPath(); g.moveTo(19, -14); g.lineTo(26, -14); g.lineTo(26, -4); stroke(g, INK, 3.2); stroke(g, '#8a94a8', 1.9);
    ell(g, 9, -12, 3.4, 3.4, '#fbfbf5', INK, 0.6); g.beginPath(); g.moveTo(9, -12); g.lineTo(11, -14); stroke(g, '#e8402a', 0.8);       // a pressure gauge
    sprout11(g, -22, -2, 0.8, '#5ac87a');
  },
  lantern(g) {                                    // a glow post: a jar of glowbee light on a white arm
    foot11(g, -2, 7);
    g.beginPath(); g.moveTo(-2, -5); g.lineTo(-2, -50); g.quadraticCurveTo(-2, -58, 8, -57); stroke(g, INK, 3.2); stroke(g, '#e4e9f1', 1.9);
    g.fillStyle = '#e8703a'; g.fillRect(-3.4, -22, 2.8, 3);
    panel11(g, 4, -54, 8, 4, 1.4);
    g.beginPath(); g.arc(8, -41, 13, 0, Math.PI * 2); g.fillStyle = rgrad(g, 8, -41, 13, [rgba('#e8ff8a', 0.5), rgba('#e8ff8a', 0)]); g.fill();
    rrect(g, 2.6, -50, 10.8, 16, 4.6); g.fillStyle = rgrad(g, 8, -42, 9, ['#ffffe0', '#e8ff7a', '#a8d030'], 6, -45); g.fill(); stroke(g, INK, 0.9);
    ell(g, 5.6, -45.6, 1.4, 3, 'rgba(255,255,255,0.7)');
    for (const [x, y] of [[7, -39], [10.4, -43.6], [9, -47]]) ell(g, x, y, 0.8, 0.6, '#5a4a10');      // a few glowbees inside
  },
  barrel(g) {                                     // a brew tank: steel, on legs, with a window on the brew
    for (const x of [-12, 12]) { g.beginPath(); g.moveTo(x, -12); g.lineTo(x * 1.25, 0); stroke(g, INK, 3.4); stroke(g, '#8a94a8', 2); }
    panel11(g, -16, -52, 32, 42, 9); seams11(g, -16, -52, 32, 42, 4);
    g.beginPath(); g.ellipse(0, -52, 9, 3, 0, 0, Math.PI * 2); g.fillStyle = '#c4ccda'; g.fill(); stroke(g, INK, 0.8);
    g.beginPath(); g.moveTo(8, -53); g.lineTo(8, -60); stroke(g, INK, 2.6); stroke(g, '#aab4c6', 1.4);      // the airlock it bubbles from
    pane11(g, -1, -30, 7, 7, '#c87a2a'); g.beginPath(); g.ellipse(-1, -33.4, 6.4, 2, 0, 0, Math.PI * 2); g.fillStyle = '#fbe8b0'; g.fill();
    g.fillStyle = '#3a7ad8'; g.fillRect(-15.4, -18, 30.8, 2.6);
    g.beginPath(); g.moveTo(12, -14); g.lineTo(19, -14); g.lineTo(19, -10); stroke(g, INK, 2.8); stroke(g, '#e8703a', 1.5);
  },
  crock(g) {                                      // a ferment tank: a glass jar in a steel collar, with a bubbler
    foot11(g, 0, 13);
    rrect(g, -12, -52, 24, 46, 7); g.fillStyle = lgrad(g, -12, 0, 12, 0, [rgba('#e8fbff', 0.95), rgba('#b8e0e8', 0.95), rgba('#7ab0c0', 0.95)]); g.fill(); stroke(g, INK, 0.9);
    rrect(g, -10.6, -40, 21.2, 32.6, 5); g.fillStyle = lgrad(g, 0, -40, 0, -8, ['#f0b060', '#d8703a', '#a84a2a']); g.fill();
    for (const [x, y, r] of [[-5, -30, 1.6], [4, -22, 2], [-2, -14, 1.4], [6, -34, 1.2]]) ell(g, x, y, r, r, 'rgba(255,240,200,0.6)');
    panel11(g, -13.4, -22, 26.8, 4.4, 1.4); panel11(g, -10, -57, 20, 6, 2);
    g.beginPath(); g.moveTo(8, -57); g.lineTo(8, -62); g.quadraticCurveTo(8, -67, 12, -66); stroke(g, INK, 2.4); stroke(g, '#c8e8f0', 1.2);
    g.beginPath(); g.moveTo(-9, -48); g.lineTo(-9, -12); stroke(g, 'rgba(255,255,255,0.75)', 1.3);
  },
  dryer(g) {                                      // a freeze dryer: a frosted cabinet piped to the cold outside
    foot11(g, 0, 15);
    panel11(g, -16, -60, 32, 55, 4);
    rrect(g, -12, -54, 24, 40, 2.5); g.fillStyle = lgrad(g, 0, -54, 0, -14, ['#d8f4ff', '#a8dcf0', '#7ab8d8']); g.fill(); stroke(g, INK, 0.8);
    for (let k = 0; k < 3; k++) { const y = -44 + k * 12; g.fillStyle = '#6a7284'; g.fillRect(-11, y, 22, 1.2); for (let i = 0; i < 4; i++) ell(g, -7.6 + i * 5, y - 2.2, 2, 1.8, ['#f08070', '#f8c070', '#9ac82a', '#c82a50'][(i + k) % 4], rgba(INK, 0.6), 0.4); }
    g.fillStyle = 'rgba(255,255,255,0.75)'; for (const [x, y] of [[-10, -52], [9, -50], [-9, -17], [10, -19], [0, -53]]) { g.beginPath(); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 2.2, y + Math.sin(a) * 2.2); } g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 0.6; g.stroke(); }      // frost stars on the glass
    g.fillStyle = '#3a7ad8'; g.fillRect(-15.4, -11.4, 30.8, 2.4); ell(g, 13, -34, 1.2, 3.4, '#8a94a8', INK, 0.5);
    g.beginPath(); g.moveTo(8, -60); g.lineTo(8, -68); g.lineTo(20, -68); stroke(g, INK, 3); stroke(g, '#c8e8f0', 1.7);
  },
  well(g) {                                       // a water recycler: a tank with a window on the water, a pump and a tap
    for (const x of [-22, 22]) foot11(g, x, 7);
    panel11(g, -30, -70, 60, 64, 12); seams11(g, -30, -70, 60, 64, 5);
    g.beginPath(); g.ellipse(0, -70, 20, 5, 0, 0, Math.PI * 2); g.fillStyle = '#c4ccda'; g.fill(); stroke(g, INK, 0.9);
    rrect(g, -10, -58, 20, 40, 8); g.fillStyle = '#8a94a8'; g.fill(); stroke(g, INK, 0.8);
    rrect(g, -8, -56, 16, 36, 6.6); g.fillStyle = lgrad(g, 0, -56, 0, -20, ['#e8fbff', '#62d6f2', '#2a7ac8']); g.fill();
    for (const [x, y, r] of [[-3, -30, 1.8], [3, -42, 1.4], [-1, -50, 1], [4, -26, 1.1]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); stroke(g, 'rgba(255,255,255,0.85)', 0.6); }
    g.fillStyle = '#3a7ad8'; g.fillRect(-29.4, -14, 58.8, 3.4);
    g.beginPath(); g.moveTo(-30, -44); g.lineTo(-40, -44); g.lineTo(-40, -8); stroke(g, INK, 4.4); stroke(g, '#aab4c6', 2.8);
    g.beginPath(); g.moveTo(30, -30); g.lineTo(40, -30); g.lineTo(40, -22); stroke(g, INK, 4); stroke(g, '#aab4c6', 2.4); ell(g, 40, -32.6, 3.4, 1.6, '#e8703a', INK, 0.6);       // the tap
    g.beginPath(); g.moveTo(34, -16); g.lineTo(46, -16); g.lineTo(44, -2); g.lineTo(36, -2); g.closePath(); g.fillStyle = lgrad(g, 34, 0, 46, 0, ['#f4f6fa', '#aab4c6']); g.fill(); stroke(g, INK, 0.8); ell(g, 40, -16, 6, 1.6, '#62d6f2', INK, 0.5);     // a can under it
    g.beginPath(); g.moveTo(0, -75); g.lineTo(0, -86); stroke(g, INK, 2.4); stroke(g, '#8a94a8', 1.2); glowDot11(g, 0, -87, 1.4, '#5af08a');
    for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-22 + k * 4, -60 + k * 2); g.lineTo(-22 + k * 4, -24 - k * 2); stroke(g, 'rgba(255,255,255,0.5)', 1); }
  },
  storehouse(g) {                                 // a cargo pod: a big white container with a roller door, set down on skids
    g.fillStyle = '#6a7284'; g.fillRect(-48, -6, 96, 6); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(-48, -6, 96, 6);
    panel11(g, -46, -72, 92, 66, 10); seams11(g, -46, -72, 92, 66, 6);
    g.beginPath(); g.moveTo(-44, -62); g.quadraticCurveTo(0, -86, 44, -62); g.lineTo(44, -66); g.quadraticCurveTo(0, -92, -44, -66); g.closePath(); g.fillStyle = lgrad(g, -44, 0, 44, 0, ['#5a9af0', '#3a7ad8', '#2a5aa8']); g.fill(); stroke(g, INK, 0.9);
    rrect(g, -18, -52, 36, 46, 3); g.fillStyle = '#2a3040'; g.fill(); stroke(g, INK, 1);
    g.fillStyle = '#c4ccda'; for (let y = -52; y < -30; y += 4.4) { g.fillRect(-17, y, 34, 3.4); } g.strokeStyle = rgba(INK, 0.6); g.lineWidth = 0.5; g.strokeRect(-17, -52, 34, 21.4);      // the door, half rolled up
    crate(g, -8, -6, 11, '#dfe5ee', '#f2702a'); crate(g, 6, -6, 9, '#c4ccda');
    g.fillStyle = '#e8703a'; g.fillRect(-45.4, -22, 26, 4); g.fillRect(19.4, -22, 26, 4);
    pane11(g, -32, -40, 5, 5, '#ffe9a0'); pane11(g, 32, -40, 5, 5, '#ffe9a0');
    glowDot11(g, 0, -60, 1.8, '#ffd870');
    crate(g, 50, 0, 10, '#dfe5ee', '#8ad82a'); crate(g, -52, 0, 9, '#c4ccda');
    g.beginPath(); g.moveTo(30, -76); g.lineTo(34, -96); stroke(g, '#6a7080', 1); ell(g, 34, -97, 4.4, 2.4, '#dfe5ee', INK, 0.7);
  },
  house(g) {                                      // a habitat pod: a round white home with a porthole, a hatch and a garden box
    g.fillStyle = '#6a7284'; g.fillRect(-36, -8, 72, 8); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(-36, -8, 72, 8);
    g.fillStyle = '#aab4c6'; g.fillRect(15, -100, 8, 24); g.strokeRect(15, -100, 8, 24); g.fillStyle = '#6a7284'; g.fillRect(13.6, -102, 10.8, 3.4); g.strokeRect(13.6, -102, 10.8, 3.4);      // the vent
    g.beginPath(); g.moveTo(-38, -8); g.bezierCurveTo(-42, -60, -26, -90, 0, -90); g.bezierCurveTo(26, -90, 42, -60, 38, -8); g.closePath(); g.fillStyle = lgrad(g, -38, 0, 38, 0, ['#ffffff', '#e8edf4', '#b0b9c9']); g.fill(); stroke(g, INK, 1);
    g.strokeStyle = rgba('#5a6478', 0.4); g.lineWidth = 0.6; for (const k of [-0.6, -0.2, 0.2, 0.6]) { g.beginPath(); g.moveTo(k * 62, -8); g.quadraticCurveTo(k * 58, -64, k * 22, -88); g.stroke(); }
    g.beginPath(); g.moveTo(-37.6, -30); g.quadraticCurveTo(0, -38, 37.6, -30); stroke(g, '#e8703a', 3);
    rrect(g, -9, -40, 18, 32, 8); g.fillStyle = '#8a94a8'; g.fill(); stroke(g, INK, 0.9); rrect(g, -7, -38, 14, 30, 6.6); g.fillStyle = lgrad(g, -7, 0, 7, 0, ['#5a9af0', '#3a7ad8']); g.fill(); ell(g, 3.6, -22, 1.2, 1.2, '#f2c23a', INK, 0.3);
    pane11(g, -23, -50, 6.4, 6.4, '#ffe9a0'); pane11(g, 23, -50, 6.4, 6.4, '#ffe9a0'); pane11(g, 0, -68, 5, 5, '#ffe9a0');
    rrect(g, -34, -14, 18, 8, 1.6); g.fillStyle = '#dfe5ee'; g.fill(); stroke(g, INK, 0.7); for (let k = 0; k < 3; k++) sprout11(g, -30 + k * 5, -13, 0.7, k % 2 ? '#5ac87a' : '#4ab06a');
    ell(g, -27, -20.6, 1.6, 1.6, '#f04a7a', rgba(INK, 0.6), 0.3); ell(g, -21, -21, 1.6, 1.6, '#f6d83a', rgba(INK, 0.6), 0.3);
    g.beginPath(); g.ellipse(-16, -70, 8, 4, -0.7, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fill();
  },
  stable(g) {                                     // the rover's garage: a ribbed half-barrel with an open bay and a charging post
    g.beginPath(); g.moveTo(-46, -4); g.lineTo(-46, -36); g.bezierCurveTo(-46, -82, 40, -82, 40, -36); g.lineTo(40, -4); g.closePath(); g.fillStyle = lgrad(g, -46, 0, 40, 0, ['#ffffff', '#e4e9f1', '#aab4c6']); g.fill(); stroke(g, INK, 1);
    g.strokeStyle = rgba('#5a6478', 0.45); g.lineWidth = 0.6; for (let k = 1; k < 7; k++) { const u = k / 7, y = -4 - u * 66; g.beginPath(); g.moveTo(-46 + u * u * 14, y); g.quadraticCurveTo(-3, y - 5 - u * 4, 40 - u * u * 14, y); g.stroke(); }
    g.beginPath(); g.moveTo(-30, -4); g.lineTo(-30, -34); g.quadraticCurveTo(-30, -52, -3, -52); g.quadraticCurveTo(24, -52, 24, -34); g.lineTo(24, -4); g.closePath(); g.fillStyle = '#1e2434'; g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.moveTo(-30, -34); g.quadraticCurveTo(-30, -52, -3, -52); g.quadraticCurveTo(24, -52, 24, -34); stroke(g, '#e8703a', 2.2);
    g.fillStyle = '#f2c23a'; for (let x = -28; x < 22; x += 8) { g.beginPath(); g.moveTo(x, -4); g.lineTo(x + 4, -4); g.lineTo(x + 6, -7); g.lineTo(x + 2, -7); g.closePath(); g.fill(); }       // hazard marks across the sill
    panel11(g, 44, -40, 8, 36, 2); g.fillStyle = '#3a7ad8'; g.fillRect(45.4, -36, 5.2, 7); glowDot11(g, 48, -22, 1.4, '#5af08a');
    g.beginPath(); g.moveTo(46, -18); g.quadraticCurveTo(38, -4, 30, -6); stroke(g, INK, 2); stroke(g, '#3a4254', 1);
    ell(g, -40, -8, 6, 6, '#3a3e4c', INK, 0.8); ell(g, -40, -8, 3, 3, '#aeb6c6', INK, 0.4);                 // a spare wheel
    g.beginPath(); g.moveTo(-6, -77); g.lineTo(-6, -94); stroke(g, INK, 2.2); stroke(g, '#8a94a8', 1.1); glowDot11(g, -6, -95, 1.5, '#ff5a3a');
  },
  // ---- the dome's three Wonders (the same work and the same reward as the meadow's, but its own buildings)
  w_clock(g) {                                    // the Great Orrery: a tower of gears with the sun at the top (the planets turn live)
    for (const [w, y, h, c] of [[74, -10, 10, '#8a8fa2'], [62, -22, 12, '#9ca2b6'], [50, -32, 10, '#aab0c4']]) { rrect(g, -w, y, w * 2, h, 3); g.fillStyle = lgrad(g, -w, 0, w, 0, [shade(c, 0.25), c, shade(c, -0.3)]); g.fill(); stroke(g, INK, 1); }
    for (let k = -3; k <= 3; k++) pane11(g, k * 15, -16, 3, 3, k % 2 ? '#ffe9a0' : '#5ac8f8');
    g.beginPath(); g.moveTo(-20, -32); g.lineTo(-11, -112); g.lineTo(11, -112); g.lineTo(20, -32); g.closePath(); g.fillStyle = lgrad(g, -20, 0, 20, 0, ['#f6dc8a', '#c8963a', '#7a521e']); g.fill(); stroke(g, INK, 1);
    const gear = (x, y, r, n, c) => { g.beginPath(); for (let k = 0; k < n * 2; k++) { const a = k / (n * 2) * 6.283, d = k % 2 ? r : r * 0.82; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.closePath(); g.fillStyle = rgrad(g, x, y, r, [shade(c, 0.3), c, shade(c, -0.35)], x - r * 0.3, y - r * 0.3); g.fill(); stroke(g, INK, 0.8); ell(g, x, y, r * 0.28, r * 0.28, '#3a2a14', INK, 0.5); for (let k = 0; k < 4; k++) { const a = k * 1.571 + 0.4; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.3, y + Math.sin(a) * r * 0.3); g.lineTo(x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74); stroke(g, rgba('#3a2a14', 0.6), 1); } };
    gear(-26, -48, 17, 12, '#d8a848'); gear(24, -58, 14, 10, '#c0c8d8'); gear(0, -66, 11, 9, '#e0b858'); gear(-14, -92, 9, 8, '#c0c8d8'); gear(13, -96, 8, 8, '#d8a848');
    rrect(g, -14, -118, 28, 8, 2); g.fillStyle = '#7a521e'; g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(0, -118); g.lineTo(0, -150); stroke(g, INK, 4.4); stroke(g, '#c8963a', 2.8);
    for (const [rx, ry, a] of [[62, 15, 0], [46, 11, 0], [30, 7.4, 0]]) { g.beginPath(); g.ellipse(0, -150, rx, ry, a, 0, Math.PI * 2); stroke(g, INK, 2.2); stroke(g, '#e8c060', 1.1); }      // the tracks the planets ride
    g.beginPath(); g.arc(0, -150, 15, 0, Math.PI * 2); g.fillStyle = rgrad(g, 0, -150, 15, ['#fffbe0', '#ffd84a', '#f08a1a'], -4, -154); g.fill(); stroke(g, INK, 1);
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.moveTo(Math.cos(a) * 16.4, -150 + Math.sin(a) * 16.4); g.lineTo(Math.cos(a) * (k % 2 ? 20 : 23), -150 + Math.sin(a) * (k % 2 ? 20 : 23)); stroke(g, '#f2b020', 1.4); }
    for (const x of [-64, 64]) { g.beginPath(); g.moveTo(x, -10); g.lineTo(x, -40); stroke(g, INK, 3); stroke(g, '#c4ccda', 1.7); glowDot11(g, x, -42, 2, '#ffd870'); }
  },
  w_hall(g) {                                     // the Cargo Rocket: a rocket on its pad, with a gantry to load it
    rrect(g, -76, -12, 152, 12, 3); g.fillStyle = lgrad(g, 0, -12, 0, 0, ['#b4bac8', '#8a90a2']); g.fill(); stroke(g, INK, 1);
    g.save(); rrect(g, -76, -12, 152, 12, 3); g.clip(); g.fillStyle = '#f2c23a'; for (let x = -80; x < 80; x += 14) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 6, 0); g.lineTo(x + 12, -5); g.lineTo(x + 6, -5); g.closePath(); g.fill(); } g.restore();
    // the gantry
    for (const x of [34, 62]) { g.beginPath(); g.moveTo(x, -12); g.lineTo(x, -168); stroke(g, INK, 3.6); stroke(g, '#e8703a', 2.2); }
    g.strokeStyle = '#c85a2a'; g.lineWidth = 1.2; for (let k = 0; k < 7; k++) { const y0 = -12 - k * 22, y1 = y0 - 22; g.beginPath(); g.moveTo(34, y0); g.lineTo(62, y1); g.moveTo(62, y0); g.lineTo(34, y1); g.moveTo(34, y1); g.lineTo(62, y1); g.stroke(); }
    for (const y of [-70, -128]) { g.fillStyle = '#8a94a8'; g.fillRect(4, y - 3, 32, 6); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(4, y - 3, 32, 6); }                    // the arms that hold it
    panel11(g, 30, -176, 36, 8, 2); glowDot11(g, 48, -180, 1.8, '#ff5a3a');
    // the rocket
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 16 - 12, -44); g.quadraticCurveTo(s * 34 - 12, -30, s * 36 - 12, -12); g.lineTo(s * 18 - 12, -18); g.closePath(); g.fillStyle = lgrad(g, -48, 0, 24, 0, ['#5a9af0', '#3a7ad8', '#24509a']); g.fill(); stroke(g, INK, 1); }
    g.beginPath(); g.moveTo(-22, -18); g.lineTo(-2, -18); g.lineTo(0, -12); g.lineTo(-24, -12); g.closePath(); g.fillStyle = '#4a5264'; g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(-30, -18); g.lineTo(-30, -124); g.bezierCurveTo(-30, -160, -18, -182, -12, -190); g.bezierCurveTo(-6, -182, 6, -160, 6, -124); g.lineTo(6, -18); g.closePath();
    g.fillStyle = lgrad(g, -30, 0, 6, 0, ['#ffffff', '#eef2f8', '#aeb8ca']); g.fill(); stroke(g, INK, 1.1);
    g.save(); g.clip(); g.fillStyle = lgrad(g, -30, 0, 6, 0, ['#6aaaf8', '#3a7ad8', '#24509a']); g.fillRect(-32, -194, 40, 46); g.fillStyle = '#e8703a'; g.fillRect(-32, -60, 40, 8); g.fillStyle = '#2a3040'; for (let k = 0; k < 4; k++) g.fillRect(-30 + k * 10, -34, 5, 8); g.restore();
    g.beginPath(); g.moveTo(-30, -148); g.lineTo(6, -148); stroke(g, INK, 0.8);
    pane11(g, -12, -120, 7, 7, '#8ad8f8'); pane11(g, -12, -94, 5, 5, '#8ad8f8');
    g.beginPath(); g.moveTo(-23, -30); g.lineTo(-23, -140); stroke(g, 'rgba(255,255,255,0.8)', 2);
    rrect(g, -4, -86, 9, 14, 2); g.fillStyle = '#c4ccda'; g.fill(); stroke(g, INK, 0.7);                   // the cargo hatch, at the arm
    crate(g, -58, -12, 13, '#dfe5ee', '#e83a8a'); crate(g, -46, -12, 10, '#c4ccda', '#f6d23a'); crate(g, -54, -25, 10, '#dfe5ee');
    g.beginPath(); g.moveTo(70, -12); g.lineTo(70, -36); stroke(g, INK, 3); stroke(g, '#c4ccda', 1.7); glowDot11(g, 70, -38, 2, '#ffd870');
  },
  w_dome(g) {                                     // the Sun Mirror: a flower of mirrors on a mast, turned to the light
    g.beginPath(); g.ellipse(0, -5, 66, 11, 0, 0, Math.PI * 2); g.fillStyle = lgrad(g, 0, -16, 0, 6, ['#c8cddc', '#9a9fb4', '#74788e']); g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.ellipse(0, -8, 50, 7.6, 0, 0, Math.PI * 2); g.fillStyle = '#5a5e74'; g.fill(); stroke(g, INK, 0.7);
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; pane11(g, Math.cos(a) * 58, -5 + Math.sin(a) * 9, 2.2, 1.6, '#5ac8f8'); }
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 30, -8); g.lineTo(s * 4, -74); stroke(g, INK, 4); stroke(g, '#c4ccda', 2.4); }
    g.beginPath(); g.moveTo(-7, -8); g.lineTo(-4.4, -104); g.lineTo(4.4, -104); g.lineTo(7, -8); g.closePath(); g.fillStyle = lgrad(g, -7, 0, 7, 0, ['#ffffff', '#dfe5ee', '#9aa4b8']); g.fill(); stroke(g, INK, 1);
    for (const y of [-34, -62, -90]) { g.fillStyle = '#e8703a'; g.fillRect(-6, y, 12, 3); }
    g.save(); g.translate(0, -124); g.rotate(-0.16);
    for (let k = 0; k < 10; k++) {                                                                        // the petals: each a long mirror
      const a = k / 10 * 6.283 + 0.31;
      g.save(); g.rotate(a); g.scale(1, 1);
      g.beginPath(); g.moveTo(0, -17); g.bezierCurveTo(13, -28, 13, -56, 0, -70); g.bezierCurveTo(-13, -56, -13, -28, 0, -17); g.closePath();
      g.fillStyle = lgrad(g, -12, -70, 12, -17, ['#f4fdff', '#a8e0f8', '#5a9ad8', '#c8f0ff']); g.fill(); stroke(g, INK, 0.9);
      g.beginPath(); g.moveTo(0, -20); g.lineTo(0, -66); stroke(g, rgba('#2a5a8a', 0.5), 0.6); g.beginPath(); g.moveTo(-4, -30); g.quadraticCurveTo(-7, -44, -3, -58); stroke(g, 'rgba(255,255,255,0.85)', 1.1);
      g.restore();
    }
    g.beginPath(); g.arc(0, 0, 20, 0, Math.PI * 2); g.fillStyle = rgrad(g, 0, 0, 20, ['#fffbe0', '#ffd84a', '#e8902a'], -5, -6); g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.arc(0, 0, 12, 0, Math.PI * 2); stroke(g, rgba('#a85a10', 0.6), 0.8); ell(g, -6, -7, 5, 3, 'rgba(255,255,255,0.7)');
    g.restore();
    for (const x of [-46, 46]) { panel11(g, x - 6, -28, 12, 16, 2); g.fillStyle = '#3a7ad8'; g.fillRect(x - 4.4, -25.4, 8.8, 5); glowDot11(g, x, -15.6, 1.2, '#5af08a'); }
  },
};
PLACE_DRAW.moon = Object.assign(PLACE_DRAW.moon || {}, MOON_DRAW);

// ---------------------------------------------------------------- the dome's Wonders at work
// The planets ride round the orrery, the rocket breathes vapour and blinks, and the mirror throws its light about.
const ORRERY11 = [[30, 7.4, 2.6, '#c8a078', 1.9], [46, 11, 4, '#5ab0f0', 1.1], [46, 11, 3.2, '#e8703a', 1.1], [62, 15, 5.4, '#e8c888', 0.6], [62, 15, 3.6, '#b08af0', 0.6]];
WONDER_LIVE.moon = {
  w_clock(ctx, bx, by, t, night) {
    const cy = by - 150, P = ORRERY11.map(([rx, ry, r, col, sp], k) => { const a = t * sp * 0.35 + k * 2.4; return { x: bx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry, r, col, back: Math.sin(a) < 0, k }; });
    for (const p of P) {
      ctx.globalAlpha = p.back ? 0.75 : 1;
      ell(ctx, p.x, p.y, p.r, p.r, p.col, INK, 0.6); ell(ctx, p.x - p.r * 0.3, p.y - p.r * 0.35, p.r * 0.35, p.r * 0.25, 'rgba(255,255,255,0.6)');
      if (p.k === 1) { const m = t * 2.2; ell(ctx, p.x + Math.cos(m) * 7.4, p.y + Math.sin(m) * 2.8, 1.3, 1.3, '#e8e8f0', INK, 0.4); }                 // the Earth keeps its Moon
      if (p.k === 3) { ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 1.8, p.r * 0.5, -0.3, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(120,90,40,0.9)'; ctx.lineWidth = 0.8; ctx.stroke(); }
    }
    ctx.globalAlpha = 1;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.26 + 0.3 * night + 0.05 * Math.sin(t * 2); stampAt(ctx, glowCell('#ffd84a'), bx, cy, 34); ctx.restore(); ctx.globalAlpha = 1;
  },
  w_hall(ctx, bx, by, t, night) {
    const pq = R.q.parts;
    if (Math.random() < 0.1 * pq) addPart({ type: 'steam', x: bx - 12 + (Math.random() - 0.5) * 22, y: by - 14, vy: -9, vx: (Math.random() - 0.5) * 14, max: 1.8, size: 6 });
    if (Math.random() < 0.03 * pq) addPart({ type: 'steam', x: bx + 6, y: by - 132, vy: -4, vx: 9, max: 1.6, size: 4 });
    const bl = Math.sin(t * 3) > 0.4 ? 1 : 0.15;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = bl * (0.5 + 0.4 * night); stampAt(ctx, glowCell('#ff5a3a'), bx - 12, by - 190, 7); stampAt(ctx, glowCell('#ff5a3a'), bx + 48, by - 180, 6);
    if (night > 0.15) { ctx.globalAlpha = 0.34 * night; stampAt(ctx, glowCell('#fff0c0'), bx - 12, by - 96, 58); stampAt(ctx, glowCell('#ffd870'), bx + 70, by - 38, 24); }
    ctx.restore(); ctx.globalAlpha = 1;
  },
  w_dome(ctx, bx, by, t, night) {
    const day = 1 - night, cx = bx, cy = by - 124;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (0.2 + 0.3 * day) * (0.85 + 0.15 * Math.sin(t * 1.6)); stampAt(ctx, glowCell('#ffe890'), cx, cy, 30 + 26 * day);
    if (day > 0.1) {                                // a shaft of gathered light swings slowly over the ground
      const a = Math.sin(t * 0.22) * 0.7, gx = bx + Math.sin(a) * 64, gy = by + 14;
      const gr = ctx.createLinearGradient(cx, cy, gx, gy); gr.addColorStop(0, `rgba(255,240,170,${(0.3 * day).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,240,170,0)');
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(cx - 5, cy); ctx.lineTo(cx + 5, cy); ctx.lineTo(gx + 26, gy); ctx.lineTo(gx - 26, gy); ctx.closePath(); ctx.fillStyle = gr; ctx.fill();
    }
    ctx.restore(); ctx.globalAlpha = 1;
    const k = (t * 0.9) % 1, i = ((t * 0.9) | 0) % 10, a = i / 10 * 6.283 + 0.31 - 0.16 - Math.PI / 2;              // a glint on one petal after another
    ctx.globalAlpha = Math.sin(k * Math.PI) * (0.4 + 0.6 * day); drawSprite(ctx, ART.icons.ui_star, cx + Math.cos(a) * 46 - 5, cy + Math.sin(a) * 46 - 6, 0.22); ctx.globalAlpha = 1;
  },
};
;(window.__stage = window.__stage || []).push('fx11.js loaded');
