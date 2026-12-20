// Minifolk Meadows — feel, part 13: how Wobblefruit World looks and moves. Lilac moss and mint pools under two suns,
// spores adrift in the air, its own animals (three legs, six legs or none), the trundlebug that hauls the float-sled,
// a shell-and-coral finish for every building (and a shape of their own for some), the Jelly Mooring with its
// driftjellies, and its three Wonders.
'use strict';

const TAU13 = Math.PI * 2;
// ---------------------------------------------------------------- ground and water
// Soft lilac moss that pinks where it thins, dark indigo under the wild growth, and pools of mint-green water.
GROUND_LOOK.xeno = {
  P: { A: '#a492e0', B: '#d2a2dc', C: '#c4b6f4', F: '#3c2c6c', flowers: ['#7af0e0', '#fff08a', '#ff8ac8', '#8ac8ff', '#ffffff'], fp: 0.2, tuft: ['#6a58b8', '#e0c8f8'], litter: ['#5ad8c8', '#f06aa8', '#6a4a9a', '#f8e08a'] },
  water: ['#8af4cc', '#2aa69a'], sand: hexRgb('#f2d2e2'), far: ['#7af0e0', '#ff8ac8', '#ffffff', '#fff08a', '#8ac8ff'],
};

// ---------------------------------------------------------------- spores on the air
// A few slow motes of light rise across the view, brighter after dark. They slide a little faster than the ground,
// so they read as close to the eye.
const hash13 = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const SPORE13 = ['#8af8e0', '#ffa0e0', '#fff4a0', '#a0c8ff'];
const _dw13 = drawWeather;
drawWeather = function (ctx, dt, raining) {
  _dw13(ctx, dt, raining);
  if (WORLD !== 'xeno' || !(UI.inGame || UI.show)) return;
  const W = R.cv.width, H = R.cv.height, pr = R.pr, t = performance.now() / 1000, night = sunInfo().night, o = R.worldToScreen(0, 0);
  const mod = (a, m) => ((a % m) + m) % m, n = Math.round(10 + 16 * (R.q ? R.q.parts : 1));
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < n; k++) {
    const x = mod(hash13(k) * W * 3 + o.x * pr * 1.15 + (t * (5 + hash13(k + 50) * 9) + Math.sin(t * 0.6 + k) * 14) * pr, W + 40 * pr) - 20 * pr;
    const y = mod(hash13(k + 9) * H * 3 + o.y * pr * 1.15 - t * (4 + hash13(k + 77) * 8) * pr, H + 40 * pr) - 20 * pr;
    ctx.globalAlpha = (0.34 + 0.4 * night) * (0.6 + 0.4 * Math.sin(t * 1.3 + k * 1.7));
    stampAt(ctx, glowCell(SPORE13[k % 4]), x, y, (3 + 4 * hash13(k + 31)) * pr);
  }
  ctx.restore();
};

// ---------------------------------------------------------------- the planet's planted trees, as their crop comes on
Object.assign(CANOPY, { knocknut: [64, 28, 11], sodabark: [64, 20, 14], glowspire: [40, 12, 22], ribbon: [48, 24, 16], syrupcap: [62, 30, 6] });
const _dot13 = drawOrchardTree;
drawOrchardTree = function (ctx, b, bx, by, t) {
  _dot13(ctx, b, bx, by, t);
  const tr = TREE_OF[b.type];
  if (!tr || tr.w !== 'xeno' || (b.age || 0) < TREE_GROW) return;
  const r = b.recipe && RECIPE[b.recipe], pr = !r ? 0 : b.phase === 'work' ? Math.min(1, b.t / r.t) : b.phase === 'done' ? 1 : 0, kind = tr.kind;
  if (kind === 'knocknut') {            // hollow nuts, pale and then gold, each with its dark mouth
    for (let k = 0; k < 7; k++) {
      const q = gPh(pr, 0.1 + k * 0.06, 0.68 + k * 0.04); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k), rr = 1 + 1.7 * q;
      ell(ctx, x, y, rr, rr * 1.1, mix('#e8d8f8', '#f2c04a', gSm(gPh(pr, 0.55 + k * 0.03, 0.94))), INK, 0.4); ell(ctx, x + 0.3, y + 0.2, rr * 0.4, rr * 0.5, '#3a2a4a');
    }
  } else if (kind === 'sodabark') {     // bubbles rise up the trunk as the sap comes
    for (let k = 0; k < 6; k++) {
      const q = gPh(pr, k * 0.1, 0.4 + k * 0.1); if (q <= 0) continue;
      const u = (t * 0.25 + k * 0.17) % 1, x = bx + Math.sin(k * 2.4 + t) * 2.4, y = by - 8 - u * 34;
      ctx.globalAlpha = q * (1 - u); ctx.beginPath(); ctx.arc(x, y, 1 + (k % 3) * 0.5, 0, TAU13); ctx.fillStyle = 'rgba(140,240,255,0.5)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 0.4; ctx.stroke(); ctx.globalAlpha = 1;
    }
  } else if (kind === 'glowspire') {    // beads of bright resin on the needles
    for (let k = 0; k < 8; k++) {
      const q = gPh(pr, k * 0.07, 0.5 + k * 0.06); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k);
      ctx.globalAlpha = 0.5 * q; stampAt(ctx, glowCell('#8afff0'), x, y, 3.4); ctx.globalAlpha = 1;
      ell(ctx, x, y, 0.7 + 0.9 * q, 0.9 + 1.1 * q, '#b8fff0', 'rgba(20,80,80,0.8)', 0.35);
    }
  } else if (kind === 'ribbon') {       // little bows tie themselves along the strands
    for (let k = 0; k < 7; k++) {
      const q = gPh(pr, 0.05 + k * 0.08, 0.6 + k * 0.05); if (q <= 0) continue;
      const [x, y0] = canopySpot(kind, bx, by, k), y = y0 + 5 + Math.sin(t * 1.2 + k) * 0.6, s = 0.6 + 1.6 * q;
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + d * 2.2 * s, y - 1.3 * s); ctx.lineTo(x + d * 2.2 * s, y + 1.3 * s); ctx.closePath(); ctx.fillStyle = k % 2 ? '#ff8ac8' : '#7af0e0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.35; ctx.stroke(); }
      ell(ctx, x, y, 0.6 * s, 0.6 * s, '#fff6a0', INK, 0.3);
    }
  } else if (kind === 'syrupcap') {     // syrup gathers under the cap and hangs in long drips
    for (let k = 0; k < 6; k++) {
      const q = gPh(pr, 0.08 + k * 0.09, 0.66 + k * 0.05); if (q <= 0) continue;
      const x = bx - 25 + k * 10, y = by - CANOPY.syrupcap[0] + CANOPY.syrupcap[2] + 1, len = (3 + (k % 3) * 2.4) * q;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len); ctx.strokeStyle = '#e04a98'; ctx.lineWidth = 1.2; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
      ell(ctx, x, y + len + 0.8, 1 + 0.5 * q, 1.2 + 0.8 * q, '#f86ab0', 'rgba(110,20,70,0.8)', 0.35); ell(ctx, x - 0.4, y + len + 0.4, 0.4, 0.4, 'rgba(255,255,255,0.8)');
    }
  }
};

// ---------------------------------------------------------------- the planet's animals
// Each takes the place of one of the meadow's and moves the same way (same arguments, same sizes), so the yards,
// pens, guards and pests need nothing new: on this planet the drawing simply calls these instead.
const TRILLIK_COL13 = [['#5ad8c8', '#f06aa8'], ['#f0a8d8', '#5a8af0'], ['#f8d86a', '#a05af0'], ['#a8e8f8', '#f08a4a']];
function trillik3d(ctx, x, y, yaw, ph, kind, peck, walk) {         // for the hen: a ball on three legs, with one eye on a stalk and a fan of quills
  const C = TRILLIK_COL13[kind % TRILLIK_COL13.length], st = walk ? Math.sin(ph) : 0, bz = walk ? Math.abs(Math.cos(ph)) * 0.7 : 0, hd = peck || 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 4.2, 1.3); c3begin(yaw);
  c3limb(-1.5, 1.2, 3.6 + bz, -2.1, 1.6 + st * 1.2, 0.3 + (st > 0 ? 0.6 : 0), 0.4, '#3a4a6a'); c3limb(1.5, 1.2, 3.6 + bz, 2.1, 1.6 - st * 1.2, 0.3 + (st < 0 ? 0.6 : 0), 0.4, '#3a4a6a');
  c3limb(0, -1.4, 3.6 + bz, 0, -2.8 + st * 0.6, 0.3, 0.4, '#3a4a6a');                              // two legs in front, one behind
  c3ball(0, 0, 5.4 + bz, 3.2, 3.2, 2.8, C[0]);
  for (const [dx, dy, dz] of [[-1.8, -1, 1.7], [1.6, -1.6, 1.5], [0.4, -2.4, 0.5], [-0.6, 0.8, 2.3]]) c3ball(dx, dy, 5.4 + bz + dz, 0.9, 0.9, 0.7, C[1], 0.3);
  for (const s of [-1, 0, 1]) { const tz = 8.2 + bz + (s ? 0 : 0.9); c3limb(s * 0.8, -2.6, 6 + bz, s * 2.2, -5, tz, 0.35, C[1], 0.1); c3ball(s * 2.2, -5.1, tz + 0.3, 0.6, 0.6, 0.6, '#fff0a0', 0.3); }
  const hy = 2.6 + hd * 2.2, hz = 9 + bz - hd * 5.6;
  c3limb(0, 1.8, 6.6 + bz, 0, hy, hz, 0.7, C[0]);
  c3ball(0, hy, hz, 1.5, 1.5, 1.4, C[0], 0.2);
  c3ball(0, hy + 1.1, hz + 0.1, 0.6, 0.85, 0.85, '#ffffff', 0.5); c3ball(0, hy + 1.5, hz + 0.1, 0.35, 0.42, 0.46, DARK, 0.6);
  c3ball(0, hy + 1, hz - 1.1, 0.8, 0.5, 0.35, '#f8b020', 0.5);
  c3paint(ctx); ctx.restore();
}
const BRONTLE_COL13 = [['#9ab8e8', '#c89af0', '#f8e06a', '#5a6a9a'], ['#a8d8c8', '#f09ab8', '#fff0a0', '#4a7a70'], ['#c8b8e8', '#5ac8c8', '#f8a86a', '#6a5a90']];
function brontle3d(ctx, x, y, yaw, ph, kind, graze, walk) {         // for the cow: six legs, a spotted shell on its back and two feelers tipped with lights
  const C = BRONTLE_COL13[kind % BRONTLE_COL13.length], w = walk ? 1 : 0, gz = graze || 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 9.6, 2.5); c3begin(yaw);
  for (const f of [1, 0, -1]) for (const s of [-1, 1]) {
    const p = ph + ((f !== 0) === (s > 0) ? 0 : Math.PI), sw = Math.sin(p) * 1.3 * w, up = Math.cos(p) > 0 ? 0.6 * w : 0;
    c3limb(s * 2.6, f * 4.4, 4.6, s * 2.8, f * 4.4 + sw, 0.9 + up, 1, C[0]);
    c3ball(s * 2.8, f * 4.4 + sw, 0.6 + up, 1.2, 1.1, 0.7, C[3], 0.05);
  }
  c3ball(0, 0, 7.4, 7.6, 4.6, 3.6, C[0]);
  c3ball(0, -0.6, 10, 6.2, 4.2, 3.6, C[1], 0.2);                                                   // the shell
  for (const [dx, dy, dz] of [[-2.6, -1.8, 2.7], [2.4, 0.8, 2.9], [0, 3, 2.3], [0.4, -4.2, 2.3], [-2.2, 2.4, 2.5]]) c3ball(dx, dy - 0.6, 10 + dz, 1.3, 1.3, 0.9, C[2], 0.5);
  const tz = 6.6 + Math.sin(ph * 0.5) * 0.5;
  c3limb(0, -7, 7.6, 0, -10, tz, 0.9, C[0]); c3ball(0, -10.5, tz, 1.3, 1.3, 1.3, C[1]);
  const hy = 9.8 + gz * 2.6, hz = 9.6 - gz * 7.6;
  c3limb(0, 6.4, 8, 0, hy - 1, hz, 1.8, C[0]);
  c3ball(0, hy, hz, 2.6, 2.2, 2, C[0], 0.2);
  c3ball(0, hy + 2.2, hz - 0.5, 1.3, 1.5, 1.1, C[2], 0.4);                                          // a broad soft muzzle
  for (const s of [-1, 1]) { c3limb(s * 1.4, hy - 0.8, hz + 1.4, s * 3.2, hy - 1.6, hz + 3.4, 0.5, C[1], 0.3); c3ball(s * 3.3, hy - 1.7, hz + 3.7, 0.7, 0.7, 0.7, C[2], 0.35); c3ball(s * 1.5, hy + 1.2, hz + 0.5, 0.36, 0.36, 0.44, DARK, 0.5); }
  c3paint(ctx); ctx.restore();
}
function wibblefin3d(ctx, x, y, yaw, t, swim) {                    // for the duck: a round pink paddler with a sail on its back and eyes on stalks
  const bob = swim ? Math.sin(t * 2) * 0.5 : Math.abs(Math.sin(t * 8)) * 0.5, st = swim ? 0 : Math.sin(t * 8), z0 = swim ? 0.2 : 1.6, B = '#f8a8b8', F = '#5ad0e0';
  ctx.save(); ctx.translate(x, y);
  if (swim) { ctx.beginPath(); ctx.ellipse(0, 0, 6.4 + Math.sin(t * 2) * 0.5, 2, 0, 0, TAU13); ctx.strokeStyle = 'rgba(236,255,246,0.65)'; ctx.lineWidth = 0.8; ctx.stroke(); } else shadow3(ctx, 4.4, 1.3);
  c3begin(yaw);
  if (!swim) for (const s of [-1, 1]) c3ball(s * 1.6, 0.8 + s * st * 0.9, 0.35, 1.2, 1.5, 0.4, F);
  c3ball(0, 0, z0 + 2.8 + bob, 3.6, 3.2, 2.8, B);
  c3ball(0, 0.6, z0 + 2 + bob, 2.8, 2.6, 1.8, '#fff0e8', 0.3);
  for (const [dy, h] of [[1, 1.7], [-0.4, 2.4], [-1.8, 1.7]]) c3ball(0, dy, z0 + 5.3 + bob + h * 0.3, 1.1, 0.35, h, F, 0.2);       // the sail, in three lobes
  for (const s of [-1, 1]) c3ball(s * 3.2, 0.2, z0 + 2.4 + bob + (swim ? Math.sin(t * 4 + s) * 0.4 : Math.abs(st) * 0.6), 1.1, 1.5, 0.4, F, 0.1);
  c3limb(0, -3, z0 + 2.8 + bob, 0, -5, z0 + 3.6 + bob, 0.6, B); c3ball(0, -5.6, z0 + 3.8 + bob, 1.2, 0.4, 1.6, F, 0.1);
  for (const s of [-1, 1]) { c3limb(s * 1.2, 2.4, z0 + 4.4 + bob, s * 1.5, 3, z0 + 6 + bob, 0.3, B, 0.3); c3ball(s * 1.5, 3.1, z0 + 6.4 + bob, 0.6, 0.6, 0.6, '#ffffff', 0.5); c3ball(s * 1.5, 3.5, z0 + 6.4 + bob, 0.3, 0.3, 0.34, DARK, 0.6); }
  c3ball(0, 3.5, z0 + 2.6 + bob, 0.6, 0.9, 0.4, '#f06a8a', 0.5);
  c3paint(ctx); ctx.restore();
}
function skyray3d(ctx, x, y, yaw, t, flying) {                     // for the owl: a flat blue glider with lights on its wingtips and a long tail
  const z = flying ? 6.4 + Math.sin(t * 5) * 0.6 : 2.4, fl = flying ? Math.sin(t * 9) : -0.5, B = '#5a6ad8', tw4 = Math.sin(t * 4) * 0.5;
  ctx.save(); ctx.translate(x, y); c3begin(flying ? yaw : (Math.cos(yaw) > 0 ? 0.9 : Math.PI - 0.9));
  c3ball(0, 0, z, 3.4, 2.6, 1.1, B);
  c3ball(0, 0.4, z - 0.5, 2.6, 2, 0.7, '#c8d8ff', 0.3);
  for (const s of [-1, 1]) { c3ball(s * 3.6, 0, z + fl * 0.8, 2.6, 2.6, 0.35, B, 0.05); c3ball(s * 6, -0.4, z + fl * 2.2, 1.8, 1.9, 0.3, '#7a8af0', 0.05); c3ball(s * 7.6, -0.6, z + fl * 3, 0.5, 0.5, 0.5, '#8af0ff', 0.4); }
  c3limb(0, -3, z, 0, -7.6, z + 0.6 + tw4, 0.35, B); c3ball(0, -8, z + 0.7 + tw4, 0.6, 0.6, 0.6, '#ff8ad8', 0.3);
  for (const s of [-1, 1]) { c3ball(s * 1, 3, z + 0.5, 0.5, 0.5, 0.5, '#fff6a0', 0.5); c3ball(s * 1, 3.35, z + 0.5, 0.25, 0.25, 0.3, DARK, 0.6); }
  c3paint(ctx); ctx.restore();
}
function hexapup3d(ctx, x, y, yaw, t, mode) {                      // for the dog: six quick legs, an orange coat banded in teal, and a frond for a tail
  const run = mode === 'run', lie = mode === 'lie', ph = t * 22, bz = run ? Math.abs(Math.sin(ph)) * 0.6 : 0, B = '#f0903a', E = '#3aa8a0';
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 6.6, 1.8); c3begin(yaw);
  const z0 = lie ? 1.9 : 4.2 + bz;
  if (!lie) for (const f of [1, 0, -1]) for (const s of [-1, 1]) { const p = ph + (f === 0 ? Math.PI : 0) + (s > 0 ? 0 : 0.6), sw = run ? Math.sin(p) * 1.9 : 0, up = run && Math.cos(p) > 0 ? 0.9 : 0; c3limb(s * 1.7, f * 2.9, z0 - 0.4, s * 1.9, f * 2.9 + sw, 0.5 + up, 0.55, E); }
  else for (const s of [-1, 1]) c3ball(s * 1.6, 3.2, 0.6, 0.7, 1.8, 0.55, E);
  c3ball(0, 0, z0, 4.4, 2.5, 2.2, B);
  for (const dy of [-2.2, 0, 2.2]) c3ball(0, dy, z0 + 1.3, 0.7, 2.1, 1.1, E, 0.15);                  // teal bands over its back
  const tz = z0 + 3.4 + (run ? Math.sin(ph) * 0.8 : Math.sin(t * 4) * 0.5);
  c3limb(0, -4, z0 + 0.8, 0, -5.6, tz, 0.4, B); c3ball(0, -5.9, tz + 0.9, 0.5, 1.3, 1.5, '#ffd86a', 0.2);
  const hy = lie ? 4.4 : 4.8, hz = z0 + (lie ? 0.8 : 2.2);
  c3ball(0, hy, hz, 2.2, 2.1, 1.9, B, 0.2);
  c3ball(0, hy + 1.9, hz - 0.5, 1.1, 1.2, 0.9, '#ffe0b0', 0.45); c3ball(0, hy + 2.8, hz - 0.2, 0.4, 0.5, 0.4, '#3a2a3a', 0.6);
  for (const s of [-1, 1]) { c3ball(s * 2.1, hy - 0.4, hz + 1.7, 0.9, 0.4, 1.5, E, 0.25); c3ball(s * 0.9, hy + 1.6, hz + 0.6, 0.36, 0.36, 0.42, DARK, 0.6); }      // ear-fins
  c3paint(ctx); ctx.restore();
}
function slinkit3d(ctx, x, y, yaw, t, mode) {                      // for the cat: long, violet and silent, with two feelers and a lit tail-tip
  const run = mode === 'run', sit = mode === 'sit', ph = t * 28, bz = run ? Math.abs(Math.sin(ph)) * 0.7 : 0, B = '#8a5ad8', E = '#5a3aa0', G = '#8affd8', tw5 = Math.sin(t * 5) * 0.5;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 6, 1.4); c3begin(yaw);
  if (sit) {
    for (const s of [-1, 1]) c3ball(s * 1.1, 0.8, 0.6, 1.3, 1, 0.6, E);
    c3ball(0, 0, 3.2, 1.9, 2, 3.2, B); c3ball(0, 0.4, 6.2, 1.6, 1.7, 2.2, B, 0.1);
    c3limb(0, -1.6, 0.8, 2.8, -3, 0.8, 0.55, E); c3ball(3.2, -3.2, 0.9, 0.7, 0.7, 0.7, G);
  } else {
    for (const f of [1, -1]) for (const s of [-1, 1]) { const p = ph + (f > 0 ? 0 : Math.PI * 0.9), sw = run ? Math.sin(p) * 2 : 0; c3limb(s * 1.2, f * 3, 3 + bz, s * 1.2, f * 3 + sw, 0.4 + (run && Math.cos(p) > 0 ? 0.8 : 0), 0.5, E); }
    for (const dy of [-2.6, 0, 2.6]) c3ball(0, dy, 3.8 + bz + (run ? Math.sin(ph + dy) * 0.4 : 0), 2.1, 1.8, 1.8, B);      // a body in three soft segments
    c3limb(0, -4.4, 4 + bz, 0, -7, 6.4 + bz + tw5, 0.5, E); c3ball(0, -7.2, 6.8 + bz + tw5, 0.7, 0.7, 0.7, G);
  }
  const hy = sit ? 1.2 : 5, hz = (sit ? 9 : 5.2) + bz * 0.5;
  c3ball(0, hy, hz, 1.9, 1.8, 1.6, B, 0.2);
  for (const s of [-1, 1]) { const fz = hz + 3.4 + Math.sin(t * 3 + s) * 0.3; c3limb(s * 0.9, hy - 0.2, hz + 1.2, s * 1.8, hy + 0.4, fz, 0.28, E, 0.25); c3ball(s * 1.8, hy + 0.4, fz + 0.3, 0.45, 0.45, 0.45, G, 0.3); c3ball(s * 0.8, hy + 1.5, hz + 0.2, 0.42, 0.42, 0.46, '#fff6a0', 0.6); }
  c3ball(0, hy + 1.8, hz - 0.5, 0.4, 0.4, 0.3, '#3a2a40', 0.5);
  c3paint(ctx); ctx.restore();
}
function gnawling3d(ctx, x, y, yaw, t, moving, eating) {           // for the mouse: a lilac fluffball with one long feeler and two busy teeth
  const ph = t * 30, st = moving ? Math.sin(ph) : 0, nib = eating ? Math.abs(Math.sin(t * 12)) * 0.4 : 0, fz = 6.6 + Math.sin(t * 6) * 0.4;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 3.8, 1.1); c3begin(yaw);
  for (const f of [1, -1]) for (const s of [-1, 1]) c3ball(s * 1.3, f * 1.5 + st * f * 0.5, 0.5, 0.5, 0.6, 0.45, '#f8c8e0');
  c3ball(0, -0.5, 2.3, 2.5, 3, 2.2, '#b8a0e8');
  c3ball(0, -0.2, 1.7, 2, 2.6, 1.5, '#f0e8ff', 0.4);
  c3ball(0, 1.9, 2.5 - nib, 1.9, 1.8, 1.7, '#c8b0f0', 0.2);
  c3limb(0, 1.6, 4 - nib, 0, 0.4, fz, 0.22, '#7a5ab8', 0.3); c3ball(0, 0.3, fz + 0.3, 0.5, 0.5, 0.5, '#fff08a', 0.3);
  for (const s of [-1, 1]) { c3ball(s * 0.75, 3, 3 - nib, 0.26, 0.26, 0.3, DARK, 0.5); c3ball(s * 0.3, 3.5, 1.9 - nib, 0.2, 0.26, 0.5, '#ffffff', 0.55); }
  c3paint(ctx); ctx.restore();
}
function snatchwing3d(ctx, x, y, yaw, t, moving) {                 // for the squirrel: a magenta hopper that flaps two stubby wings as it bounds
  const hop = moving ? Math.abs(Math.sin(t * 7)) * 3.6 : 0, air = hop > 1.2 ? 1 : 0, B = '#e85aa8', E = '#a83a7a', fl = moving ? Math.sin(t * 26) : 0, tz = 4.4 + hop + Math.sin(t * 3) * 0.4;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 4.6 + air, 1.3); c3begin(yaw);
  for (const s of [-1, 1]) c3limb(s * 1, 0.6, 2.2 + hop, s * 1.2, air ? -0.6 : 1.2, (air ? 1.4 : 0.4) + hop * (air ? 1 : 0.4), 0.5, E);
  for (const s of [-1, 1]) c3ball(s * (2.6 + air * 0.8), 0, 3.6 + hop + fl * (0.6 + air * 1.2), 1.5, 2 + air * 0.8, 0.3, '#ffc0e0', 0.1);        // the wings
  c3ball(0, -0.2, 3 + hop, 2.8, 2, 1.9, B);
  c3ball(0, 0.4, 2.4 + hop, 2, 1.6, 1.2, '#ffe0f0', 0.3);
  c3limb(0, -2.6, 3 + hop, 0, -5.8, tz, 0.5, E); c3ball(0, -6.2, tz + 0.2, 0.9, 0.9, 0.9, '#7af0e0');
  const hy = 2.5, hz = 4 + hop;
  c3ball(0, hy, hz, 1.7, 1.6, 1.5, B, 0.2);
  for (const s of [-1, 1]) { c3ball(s * 1, hy - 0.4, hz + 1.5, 0.5, 0.4, 1, E, 0.25); c3ball(s * 0.8, hy + 1.2, hz + 0.3, 0.42, 0.42, 0.46, DARK, 0.5); }
  c3ball(0, hy + 1.7, hz - 0.3, 0.5, 0.36, 0.3, '#f8d04a', 0.5);
  c3paint(ctx); ctx.restore();
}
function zizzbug3d(ctx, x, y, t) {                                 // for the bee: a pink bead of light on a blur of wings
  const w = Math.sin(t * 50), pulse = 0.55 + 0.45 * Math.sin(t * 3 + x * 0.1);
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = 0.25 + 0.3 * pulse; stampAt(ctx, glowCell('#ff8ad8'), 0, 0, 5.5); ctx.globalAlpha = 0.6;
  shadeBlit(ctx, SHEET, '#c8fff4', -1, -2.4 - w * 0.5, 1.6, 0.9); shadeBlit(ctx, SHEET, '#c8fff4', 1, -2.4 + w * 0.5, 1.6, 0.9); ctx.globalAlpha = 1;
  c3begin(0.5);
  c3ball(0, -1.2, 0, 1.2, 1.2, 1.1, '#ff9ae0'); c3ball(0, 0, 0, 1.3, 1.3, 1.2, '#5a2a7a', 0.1); c3ball(0, 1.1, 0.1, 1, 1, 0.9, '#7af0e0', 0.2);
  c3paint(ctx); ctx.restore();
}
const FLIT_COL13 = { '#c8563a': '#ff6ab0', '#5a86c8': '#5af0e0', '#e2b23a': '#f8f06a', '#7a6a58': '#c8a0ff', '#4a9a7a': '#ff9a4a' };
// on this planet the drawing calls these instead
const _xeno13 = (xeno, other) => function () { return (WORLD === 'xeno' ? xeno : other).apply(this, arguments); };
hen3d = _xeno13(trillik3d, hen3d); cow3d = _xeno13(brontle3d, cow3d);
duck3d = _xeno13(wibblefin3d, duck3d); owl3d = _xeno13(skyray3d, owl3d); dog3d = _xeno13(hexapup3d, dog3d); cat3d = _xeno13(slinkit3d, cat3d);
mouse3d = _xeno13(gnawling3d, mouse3d); squirrel3d = _xeno13(snatchwing3d, squirrel3d); bee3d = _xeno13(zizzbug3d, bee3d);
const _bird13 = bird3d;
bird3d = function (ctx, x, y, yaw, flap, col, peck) { _bird13(ctx, x, y, yaw, flap, WORLD === 'xeno' ? FLIT_COL13[col] || col : col, peck); };      // the little flitters come in brighter colours

// ---------------------------------------------------------------- the trundlebug and its float-sled
const _cart13 = drawCart;
drawCart = function (ctx, c, t) {
  if (WORLD !== 'xeno') return _cart13(ctx, c, t);
  const mv = c.moving, ph = c.bob * 9, keys = Object.keys(c.load), hov = Math.sin(t * 2.4) * 0.8, jig = mv ? Math.sin(ph * 1.3) * 0.4 : 0;
  ctx.save(); ctx.translate(c.x - c.face * 2, c.y + 5); ctx.scale(c.face, 1);
  ell(ctx, 0, 1, 29, 3.4, 'rgba(40,20,70,0.22)');
  // the sled: a shallow shell that rides a hand above the ground on a cushion of light
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.5 + 0.2 * Math.sin(t * 5); stampAt(ctx, glowCell('#8afff0'), -17.5, -2, 13, 3.4); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-6, -9 + hov); ctx.quadraticCurveTo(-1, -9, 4, -8); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = '#f0608a'; ctx.lineWidth = 1; ctx.stroke();      // the tether
  ctx.beginPath(); ctx.moveTo(-29, -15 + hov); ctx.quadraticCurveTo(-28, -5 + hov, -17.5, -4.6 + hov); ctx.quadraticCurveTo(-7, -5 + hov, -6, -15 + hov); ctx.closePath();
  ctx.fillStyle = lgrad(ctx, 0, -15 + hov, 0, -4 + hov, ['#fff6fb', '#f2c8e0', '#c890c0']); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.strokeStyle = 'rgba(150,80,140,0.5)'; ctx.lineWidth = 0.5; for (const k of [-24, -20.5, -17.5, -14.5, -11]) { ctx.beginPath(); ctx.moveTo(k, -14.6 + hov); ctx.quadraticCurveTo(k * 0.94 - 1, -8 + hov, -17.5 + (k + 17.5) * 0.5, -5 + hov); ctx.stroke(); }
  for (let k = 0; k < Math.min(2, keys.length); k++) if (ART.icons[keys[k]]) drawSprite(ctx, ART.icons[keys[k]], -22 + k * 8.5, -17 + hov - (keys.length > 2 ? 1 : 0), 0.44);
  if (keys.length > 2) { rrect(ctx, -25.4, -20 + hov, 16, 5, 2.4); ctx.fillStyle = '#7ae8d8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.6; ctx.stroke(); }
  ell(ctx, -29, -15 + hov, 1.3, 1.3, '#8afff0', INK, 0.4); ell(ctx, -6, -15 + hov, 1.3, 1.3, '#8afff0', INK, 0.4);
  // the trundlebug: six short legs under a great spotted wing-case
  ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const p = ph * 0.8 + k * 2.1, sw = mv ? Math.sin(p) * 2 : 0, up = mv && Math.cos(p) > 0 ? 1.2 : 0, x = 8 + k * 7; ctx.beginPath(); ctx.moveTo(x, -6); ctx.lineTo(x + sw + 1, -up); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke(); ctx.strokeStyle = '#3a4a6a'; ctx.lineWidth = 1.3; ctx.stroke(); }
  ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.moveTo(3, -6 - jig); ctx.bezierCurveTo(3, -22 - jig, 13, -25 - jig, 19, -23 - jig); ctx.bezierCurveTo(24, -21 - jig, 25, -12 - jig, 24.4, -6 - jig); ctx.closePath();
  ctx.fillStyle = lgrad(ctx, 0, -25, 0, -6, ['#9af4e4', '#3ab8a8', '#1e7a78']); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(13.5, -24 - jig); ctx.quadraticCurveTo(12.4, -15, 13.6, -6 - jig); ctx.strokeStyle = 'rgba(20,70,70,0.6)'; ctx.lineWidth = 0.6; ctx.stroke();      // where the wing-cases meet
  for (const [x, y, r] of [[7.6, -14, 2], [10, -20, 1.4], [18, -17, 2.2], [20.6, -10.6, 1.5], [8.6, -9, 1.1]]) ell(ctx, x, y - jig, r, r, '#fff08a', 'rgba(20,70,70,0.6)', 0.4);
  ell(ctx, 8, -19.6 - jig, 3, 1.6, 'rgba(255,255,255,0.45)');
  ctx.beginPath(); ctx.ellipse(27, -9.4 - jig, 4.6, 4.2, 0, 0, TAU13); ctx.fillStyle = lgrad(ctx, 0, -14, 0, -5, ['#6a7ab8', '#3a4a7a']); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();      // its head
  ell(ctx, 28.6, -10.6 - jig, 1.4, 1.5, '#fff6a0', INK, 0.4); ell(ctx, 29, -10.6 - jig, 0.6, 0.7, DARK);
  for (const s of [0, 1]) { const ax = 29.5 + s * 1.6, wob = Math.sin(t * 4 + s * 1.3) * 1.4; ctx.beginPath(); ctx.moveTo(ax - 1.4, -13 - jig); ctx.quadraticCurveTo(ax + 1, -19 - jig, ax + 3 + wob, -20.6 - jig - s * 1.4); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); ctx.strokeStyle = '#6a7ab8'; ctx.lineWidth = 0.7; ctx.stroke(); ell(ctx, ax + 3 + wob, -21 - jig - s * 1.4, 1.1, 1.1, '#ff8ad8', INK, 0.35); }
  ctx.restore();
};

// ---------------------------------------------------------------- a shell-and-coral finish for the buildings
// Timber, thatch and brick become pearl and pink shell, and red roofs turn to sea-teal: every warm colour in a
// building's picture is turned pale and rosy, reds go to teal, leaf-green goes to the blue-green of everything that
// grows here, and greys, lamplight and fire are left alone. The two ground tiles on the Build menu (dig a pool, fill
// one in) take the colours of this ground and this water. It is done once per kind of building, when its picture
// is first made.
const lift13 = l => { const hi = 0.4 + 0.56 * Math.pow(l, 0.85); return l < 0.2 ? l : l < 0.34 ? l + (hi - l) * (l - 0.2) / 0.14 : hi; };
function xenoPaint13(g, tile) {
  const cv = g.canvas, im = g.getImageData(0, 0, cv.width, cv.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const r = d[i] / 255, gr = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, gr, b), mn = Math.min(r, gr, b), dl = mx - mn, l = (mx + mn) / 2;
    if (dl < 0.05) continue;
    const s = dl / (1 - Math.abs(2 * l - 1) + 1e-6), h = 60 * (mx === r ? ((gr - b) / dl + 6) % 6 : mx === gr ? (b - r) / dl + 2 : (r - gr) / dl + 4);
    let nh, ns, nl;
    if (h >= 345 || h < 15) { if (s > 0.45 && l > 0.2) { nh = 174; ns = Math.min(0.75, s * 0.8); nl = l; } else { nh = 318; ns = Math.min(0.36, s * 0.5); nl = lift13(l); } }
    else if (h < 54) { if ((s > 0.9 && l > 0.68) || (h < 38 && s > 0.8 && l > 0.45)) continue; nh = 300 + (h - 15) * 0.9; ns = Math.min(0.4, s * 0.55); nl = lift13(l); }
    else if (h >= 66 && h < 165) { if (tile) { nh = 258; ns = Math.min(0.6, s * 0.8); nl = Math.min(0.82, l + 0.24); } else { nh = 174; ns = s * 0.9; nl = l; } }
    else if (tile && h >= 180 && h < 250) { nh = 160; ns = s * 0.85; nl = Math.min(0.8, l + 0.1); }
    else continue;
    const c = (1 - Math.abs(2 * nl - 1)) * ns, hp = nh / 60, x = c * (1 - Math.abs(hp % 2 - 1)), m = nl - c / 2;
    const [R1, G1, B1] = hp < 1 ? [c, x, 0] : hp < 2 ? [x, c, 0] : hp < 3 ? [0, c, x] : hp < 4 ? [0, x, c] : hp < 5 ? [x, 0, c] : [c, 0, x];
    d[i] = (R1 + m) * 255; d[i + 1] = (G1 + m) * 255; d[i + 2] = (B1 + m) * 255;
  }
  g.putImageData(im, 0, 0);
}
PLACE_DRAW.xeno = PLACE_DRAW.xeno || {};
const _bs13 = buildingSprite;
buildingSprite = function (type) {
  if (WORLD !== 'xeno') return _bs13(type);
  const def = BUILDINGS[type];
  if (!def || def.tree || type === 'greenhouse' || PLACE_DRAW.xeno[type] || typeof BUILD_DRAW[type] !== 'function') return _bs13(type);
  const key = 'bxeno_' + type;
  if (ART.sprites[key]) return ART.sprites[key];
  const W = def.w * T, Hh = Math.max(124, def.h * T + 64);
  return ART.sprites[key] = makeSprite(W + 20, Hh, (W + 20) / 2, Hh - 6, g => { BUILD_DRAW[type](g); xenoPaint13(g, type === 'pond' || type === 'turf'); }, { edge: 1.6 });
};
// the mill turns a whirl of five curled petals
const _sails13 = drawSails;
drawSails = function (ctx, x, y, rot, k = 1) {
  if (WORLD !== 'xeno') return _sails13(ctx, x, y, rot, k);
  const c = stamp('sails_xeno', 104, 104, 52, 52, 2.5, g => {
    for (let i = 0; i < 5; i++) {
      g.save(); g.rotate(i * TAU13 / 5);
      g.beginPath(); g.moveTo(0, -4); g.bezierCurveTo(-14, -14, -17, -38, -3, -49); g.bezierCurveTo(4, -40, 5, -20, 3, -4); g.closePath();
      g.fillStyle = lgrad(g, -16, 0, 5, 0, ['#ffd0ec', '#f06aa8', '#b83a7a']); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.9; g.stroke();
      g.beginPath(); g.moveTo(0, -8); g.quadraticCurveTo(-8, -26, -3, -45); g.strokeStyle = 'rgba(255,240,250,0.7)'; g.lineWidth = 0.9; g.stroke();
      g.restore();
    }
    g.beginPath(); g.arc(0, 0, 5.6, 0, TAU13); g.fillStyle = rgrad(g, 0, 0, 5.6, ['#fffbe0', '#8af0e0', '#2a9a90'], -1.5, -1.5); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.9; g.stroke();
  });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); stampAt(ctx, c, 0, 0, k); ctx.restore();
};

// ---------------------------------------------------------------- spore beds and glowstone paths
// The beds hold dark plum soil inside a rim of pearl shell, with a pink bead at every corner; paths are dark slabs
// with a seam of light between them.
const _dpt13 = drawPlotTile;
drawPlotTile = function (g, X, Y, x0, y0, r) {
  _dpt13(g, X, Y, x0, y0, r);
  if (WORLD !== 'xeno') return;
  const sr = soilRect(X, Y), { L, Rt, U, D } = sr, B = 6;
  g.fillStyle = 'rgba(88,30,128,0.5)'; g.fillRect(sr.x - X * T + x0, sr.y - Y * T + y0, sr.x1 - sr.x, sr.y1 - sr.y);
  const rim = (x, y, w, h, horiz) => {
    g.fillStyle = horiz ? lgrad(g, 0, y, 0, y + h, ['#fff6fb', '#f0d0e4', '#b890c0']) : lgrad(g, x, 0, x + w, 0, ['#fff6fb', '#f0d0e4', '#b890c0']);
    g.fillRect(x, y, w, h);
    g.strokeStyle = rgba('#7a4a8a', 0.5); g.lineWidth = 0.7;
    if (horiz) { for (let jx = Math.ceil(x / 12) * 12; jx < x + w; jx += 12) { g.beginPath(); g.moveTo(jx, y); g.lineTo(jx, y + h); g.stroke(); } }
    else { for (let jy = Math.ceil(y / 12) * 12; jy < y + h; jy += 12) { g.beginPath(); g.moveTo(x, jy); g.lineTo(x + w, jy); g.stroke(); } }
    g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(x, y, w, h);
  };
  if (!U) rim(x0, y0, T, B, true);
  if (!D) rim(x0, y0 + T - B, T, B, true);
  if (!L) rim(x0, y0, B, T, false);
  if (!Rt) rim(x0 + T - B, y0, B, T, false);
  const cap = (x, y) => { ell(g, x + B / 2, y + B / 2, B / 2 + 1.2, B / 2 + 1.2, '#f06aa8', INK, 0.9); ell(g, x + B / 2 - 1, y + B / 2 - 1.2, 1.3, 1, '#ffd8ec'); };
  if (!U && !L) cap(x0, y0);
  if (!U && !Rt) cap(x0 + T - B, y0);
  if (!D && !L) cap(x0, y0 + T - B);
  if (!D && !Rt) cap(x0 + T - B, y0 + T - B);
  if (U && L && !isPlotTile(X - 1, Y - 1)) cap(x0, y0);
  if (U && Rt && !isPlotTile(X + 1, Y - 1)) cap(x0 + T - B, y0);
  if (D && L && !isPlotTile(X - 1, Y + 1)) cap(x0, y0 + T - B);
  if (D && Rt && !isPlotTile(X + 1, Y + 1)) cap(x0 + T - B, y0 + T - B);
};
const _dpath13 = drawPathTile;
drawPathTile = function (g, X, Y, x0, y0, r, sea) {
  if (WORLD !== 'xeno') return _dpath13(g, X, Y, x0, y0, r, sea);
  const isP = (x, y) => inMap(x, y) && isRoad(S.floor[idx(x, y)]), e = 6;
  const L = isP(X - 1, Y) ? 0 : e, Rr = isP(X + 1, Y) ? 0 : e, U = isP(X, Y - 1) ? 0 : e, D = isP(X, Y + 1) ? 0 : e;
  const x = x0 + L - (L ? 0 : 1), y = y0 + U - (U ? 0 : 1), w = T - L - Rr + (L ? 0 : 1) + (Rr ? 0 : 1), h = T - U - D + (U ? 0 : 1) + (D ? 0 : 1);
  g.save(); rrect(g, x, y, w, h, 7); g.fillStyle = '#7af0dc'; g.fill(); g.clip();          // the light shows in the seams
  for (const [qx, qy] of [[0, 0], [2, 0], [-1, 1], [1, 1], [3, 1]]) {                       // slabs with their corners knocked off, laid in a running bond on the world grid
    const px = x0 + qx * T / 4 + 0.8, py = y0 + qy * T / 2 + 0.8, sw = T / 2 - 1.6, sh = T / 2 - 1.6, c = 4.4;
    g.beginPath(); g.moveTo(px + c, py); g.lineTo(px + sw - c, py); g.lineTo(px + sw, py + c); g.lineTo(px + sw, py + sh - c); g.lineTo(px + sw - c, py + sh); g.lineTo(px + c, py + sh); g.lineTo(px, py + sh - c); g.lineTo(px, py + c); g.closePath();
    g.fillStyle = shade('#5a4a8a', (hash13((X * 4 + qx) * 31 + (Y * 2 + qy) * 17) - 0.5) * 0.18); g.fill(); g.strokeStyle = rgba('#2a1e4a', 0.7); g.lineWidth = 0.7; g.stroke();
    g.fillStyle = 'rgba(200,190,255,0.28)'; g.fillRect(px + c, py + 1.2, sw - c * 2, 1.2);
  }
  g.restore();
  g.strokeStyle = rgba(INK, 0.5); g.lineWidth = 0.8; rrect(g, x, y, w, h, 7); g.stroke();
};

// ---------------------------------------------------------------- buildings with a shape of their own
// Same sizes and the same working spots as the meadow's, so skyrays, hexapups and slinkits come and go from the same
// places and lamps glow where they should. Everything here is grown, not built: shell, coral, pod, crystal and stalk.
const PEARL13 = ['#fff6fb', '#f4dcea', '#c8a0c8'], TEAL13 = ['#9af4e4', '#3ab8a8', '#1e7a78'], CORAL13 = ['#ffb0c8', '#f0608a', '#b03a6a'], PLUM13 = ['#b890e8', '#7a52c0', '#4a2e88'];
const fillH13 = (g, x0, x1, cols) => { g.fillStyle = lgrad(g, x0, 0, x1, 0, cols); g.fill(); stroke(g, INK, 0.9); };
const glow13 = (g, x, y, r, col) => { g.beginPath(); g.arc(x, y, r * 2.4, 0, TAU13); g.fillStyle = rgrad(g, x, y, r * 2.4, [rgba(col, 0.55), rgba(col, 0)]); g.fill(); ell(g, x, y, r, r, col, rgba(INK, 0.6), 0.4); ell(g, x - r * 0.3, y - r * 0.35, r * 0.35, r * 0.25, 'rgba(255,255,255,0.85)'); };
const spiral13 = (g, x, y, r, turns, col, lw) => { g.beginPath(); const n = Math.ceil(turns * 18); for (let k = 0; k <= n; k++) { const a = k / 18 * TAU13, d = r * (1 - k / n); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } stroke(g, col, lw || 1); };
const coral13 = (g, x, y, h, col, lean) => {
  const br = (x0, y0, a, len, w, d) => { const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); stroke(g, INK, w + 1.3); stroke(g, col, w); if (d > 0) { br(x1, y1, a - 0.52, len * 0.7, w * 0.74, d - 1); br(x1, y1, a + 0.46, len * 0.64, w * 0.74, d - 1); } else ell(g, x1, y1, w * 0.8, w * 0.8, shade(col, 0.4)); };
  br(x, y, -Math.PI / 2 + (lean || 0), h * 0.42, Math.max(1.2, h * 0.085), 2); g.lineCap = 'butt';
};
const crys13 = (g, x, y, h, w, ang, cols) => {
  g.save(); g.translate(x, y); g.rotate(ang || 0);
  g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h + w * 1.4); g.lineTo(0, -h); g.lineTo(w, -h + w * 1.4); g.lineTo(w, 0); g.closePath();
  g.fillStyle = lgrad(g, -w, 0, w, 0, cols || ['#f4fdff', '#a8ecf8', '#5ab0e0', '#7a6ad8']); g.fill(); stroke(g, INK, 0.7);
  g.beginPath(); g.moveTo(-w * 0.35, -1); g.lineTo(-w * 0.35, -h + w * 1.5); g.lineTo(0, -h); stroke(g, 'rgba(255,255,255,0.85)', 0.6);
  g.restore();
};
const curl13 = (g, x, y, h, dir, col) => {      // a tendril that rises and curls over at the tip
  const r0 = h * 0.2, px = x + dir * h * 0.08, py = y - h * 0.84, cx = px + dir * r0;
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - dir * h * 0.22, y - h * 0.5, px, py);
  for (let k = 1; k <= 14; k++) { const a = (dir > 0 ? Math.PI : 0) + dir * k / 14 * 4.6, d = r0 * (1 - k / 17); g.lineTo(cx + Math.cos(a) * d, py + Math.sin(a) * d); }
  g.lineCap = 'round'; stroke(g, INK, 2.4); stroke(g, col || '#3ab8a8', 1.3); g.lineCap = 'butt';
};
const cap13 = (g, x, y, s, col) => {            // a little glowcap for a doorstep
  rrect(g, x - 1.1 * s, y - 5.4 * s, 2.2 * s, 5.4 * s, 1); g.fillStyle = '#f0e8ff'; g.fill(); stroke(g, INK, 0.5);
  g.beginPath(); g.ellipse(x, y - 5 * s, 4.6 * s, 3.4 * s, 0, Math.PI, 0); g.closePath(); g.fillStyle = lgrad(g, 0, y - 8.4 * s, 0, y - 5 * s, [shade(col, 0.45), col, shade(col, -0.25)]); g.fill(); stroke(g, INK, 0.6);
  ell(g, x - 1.6 * s, y - 6.8 * s, 0.9 * s, 0.6 * s, 'rgba(255,255,255,0.85)'); ell(g, x + 1.8 * s, y - 6 * s, 0.6 * s, 0.45 * s, 'rgba(255,255,255,0.75)');
};
const hole13 = (g, x, y, rx, ry, lit) => { ell(g, x, y, rx + 1.6, ry + 1.6, '#c890c0', INK, 0.8); ell(g, x, y, rx, ry, lit || '#3a2458'); if (lit) ell(g, x - rx * 0.3, y - ry * 0.35, rx * 0.35, ry * 0.25, 'rgba(255,255,255,0.6)'); };
const XENO_DRAW = {
  owlbox(g) {                                     // a tall coral stalk with a crescent at the top for the skyray to settle on
    ell(g, 0, -2, 10, 3.2, '#7a62a8', INK, 0.7);
    g.beginPath(); g.moveTo(-3.6, -3); g.quadraticCurveTo(-8, -50, -1.6, -90); g.lineTo(1.8, -90); g.quadraticCurveTo(-1.4, -50, 3.6, -3); g.closePath(); fillH13(g, -6, 4, CORAL13);
    for (const [y, x] of [[-24, -3.6], [-46, -4.2], [-68, -3]]) ell(g, x, y, 2.6, 1.2, '#ffd0e0', rgba(INK, 0.6), 0.4);
    coral13(g, -4.6, -40, 22, '#f0608a', -0.9); coral13(g, 1.6, -60, 18, '#ff8ab0', 0.8);
    g.beginPath(); g.moveTo(-21, -102); g.quadraticCurveTo(0, -82, 21, -102); g.quadraticCurveTo(0, -93, -21, -102); g.closePath(); fillH13(g, -21, 21, PEARL13);
    glow13(g, -21, -103, 1.5, '#8af0ff'); glow13(g, 21, -103, 1.5, '#8af0ff');
    cap13(g, 9, -1, 0.8, '#5ad8c8'); cap13(g, -11, -1, 0.6, '#f06aa8');
  },
  doghouse(g) {                                   // a den in an old spiral shell, half sunk in the moss
    g.beginPath(); g.moveTo(-23, -3); g.bezierCurveTo(-27, -26, -12, -38, 2, -37); g.bezierCurveTo(18, -36, 25, -22, 23, -3); g.closePath(); fillH13(g, -24, 24, ['#ffe6c8', '#f8b890', '#c87a70']);
    spiral13(g, 9, -22, 11, 2.2, rgba('#8a3a4a', 0.55), 1.1);
    g.strokeStyle = rgba('#8a3a4a', 0.4); g.lineWidth = 0.6; for (const k of [-18, -13, -8]) { g.beginPath(); g.moveTo(k, -4); g.quadraticCurveTo(k - 2, -22, k + 9, -33); g.stroke(); }
    g.beginPath(); g.ellipse(-4, -9, 8.6, 9.4, 0, Math.PI, 0); g.lineTo(4.6, -3); g.lineTo(-12.6, -3); g.closePath(); g.fillStyle = '#2a1838'; g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.ellipse(-4, -9, 10.6, 11.4, 0, Math.PI * 1.03, Math.PI * 1.97); stroke(g, '#ffe6d0', 1.6);
    ell(g, 16, -1.6, 3, 1.6, '#f8f0ff', INK, 0.5); ell(g, 16, -2.6, 1.3, 0.8, '#5ad8c8');                 // its bowl
    cap13(g, -19, -1, 0.9, '#5ad8c8'); g.beginPath(); g.ellipse(-9, -29, 5, 2.2, -0.5, 0, TAU13); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fill();
  },
  cattree(g) {                                    // a twisted horn with two shelf-caps for the slinkit to lie along
    ell(g, 3, -2, 14, 3.6, '#7a62a8', INK, 0.7);
    g.beginPath(); g.moveTo(-1.6, -3); g.quadraticCurveTo(-2, -44, 1.6, -78); g.lineTo(4, -78); g.quadraticCurveTo(6.4, -44, 7.6, -3); g.closePath(); fillH13(g, -2, 8, PLUM13);
    g.strokeStyle = rgba('#e0c8ff', 0.55); g.lineWidth = 0.7; for (let y = -70; y < -6; y += 6) { g.beginPath(); g.moveTo(-0.6 - (y + 70) * 0.012, y); g.lineTo(6 + (y + 70) * 0.02, y + 3); g.stroke(); }
    g.save(); g.translate(0, -18); g.rotate(-0.04);
    g.beginPath(); g.moveTo(-22, 2); g.quadraticCurveTo(-2, -12, 20, 2); g.quadraticCurveTo(-1, 8, -22, 2); g.closePath(); fillH13(g, -22, 20, TEAL13);
    for (const [x, y] of [[-12, -1], [-3, -3.4], [7, -1.4], [13, 1.4]]) ell(g, x, y, 1.6, 1, '#d8fff6');
    g.restore();
    g.save(); g.translate(-12, -35); g.rotate(0.06); g.beginPath(); g.moveTo(-11, 1.4); g.quadraticCurveTo(0, -6, 12, 1.4); g.quadraticCurveTo(0, 5, -11, 1.4); g.closePath(); fillH13(g, -11, 12, ['#ffc0dc', '#f06aa8', '#b03a7a']); g.restore();
    glow13(g, 2.8, -80, 2.2, '#8affd8');
  },
  hive(g) {                                       // a comb of pink crystal on a short stalk, lit by its own honey
    g.beginPath(); g.moveTo(-3, 0); g.lineTo(-2, -13); g.lineTo(2, -13); g.lineTo(3, 0); g.closePath(); fillH13(g, -3, 3, PLUM13);
    g.beginPath(); g.ellipse(0, -14, 15, 3.4, 0, 0, TAU13); fillH13(g, -15, 15, PEARL13);
    for (const [x, h, w, a, c] of [[-10, 20, 3.6, -0.22, 0], [9.6, 22, 3.8, 0.2, 1], [-4.6, 29, 4.4, -0.06, 1], [4.4, 32, 4.6, 0.05, 0], [0, 24, 3.6, 0, 2]])
      crys13(g, x, -14.6, h, w, a, c === 2 ? ['#fff4c0', '#ffd04a', '#e89020'] : c ? ['#ffe6f6', '#ff9ad0', '#d85aa8', '#a03a90'] : ['#fff0fa', '#ffb0dc', '#e86ab8']);
    g.beginPath(); g.ellipse(0, -15.6, 3, 2.2, 0, Math.PI, 0); g.closePath(); g.fillStyle = '#3a1838'; g.fill(); stroke(g, INK, 0.5);
    for (const [x, y] of [[10, -46], [-11, -42], [1, -52]]) { glow13(g, x, y, 1.1, '#ff8ad8'); ell(g, x + 1.3, y - 1.1, 1.2, 0.7, rgba('#c8fff4', 0.85)); }
  },
  scarecrow(g) {                                  // a sun crystal: a great gold stone on a stalk, that throws both suns' light on the beds
    ell(g, 0, -2, 9, 3, '#7a62a8', INK, 0.7);
    g.beginPath(); g.moveTo(-17, -40); g.lineTo(17, -40); g.lineTo(27, -4); g.lineTo(-27, -4); g.closePath(); g.fillStyle = lgrad(g, 0, -40, 0, -4, [rgba('#fff08a', 0.4), rgba('#ffc04a', 0.12), rgba('#ffc04a', 0)]); g.fill();
    g.beginPath(); g.moveTo(-2, -3); g.quadraticCurveTo(-3.4, -24, -1.2, -44); g.lineTo(1.2, -44); g.quadraticCurveTo(3.4, -24, 2, -3); g.closePath(); fillH13(g, -3, 3, TEAL13);
    g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 1.4, -38); g.quadraticCurveTo(s * 9, -40, s * 10, -50); stroke(g, INK, 2.6); stroke(g, '#3ab8a8', 1.4); } g.lineCap = 'butt';
    g.beginPath(); g.moveTo(0, -80); g.lineTo(11, -66); g.lineTo(8, -48); g.lineTo(0, -42); g.lineTo(-8, -48); g.lineTo(-11, -66); g.closePath(); g.fillStyle = lgrad(g, -11, 0, 11, 0, ['#fffbe0', '#ffe06a', '#f0a02a', '#c86a1a']); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.moveTo(0, -80); g.lineTo(-3, -62); g.lineTo(0, -42); g.moveTo(-3, -62); g.lineTo(-11, -66); g.moveTo(-3, -62); g.lineTo(8, -48); stroke(g, 'rgba(255,255,255,0.7)', 0.7);
    glow13(g, -13, -74, 1.6, '#fff08a'); glow13(g, 14, -70, 1.2, '#ff9ad0');                              // one glint for each sun
    cap13(g, -11, -1, 0.7, '#5ad8c8'); cap13(g, 12, -1, 0.6, '#f06aa8');
  },
  compost(g) {                                    // a mulch pod: a squat, spotted seed-pod with a puckered mouth
    g.beginPath(); g.moveTo(-19, -6); g.bezierCurveTo(-23, -26, -12, -36, 0, -36); g.bezierCurveTo(12, -36, 23, -26, 19, -6); g.quadraticCurveTo(0, 2, -19, -6); g.closePath(); fillH13(g, -21, 21, ['#b8f08a', '#5ab86a', '#2a7a58']);
    g.strokeStyle = rgba('#1e5a40', 0.45); g.lineWidth = 0.6; for (const k of [-0.7, -0.35, 0, 0.35, 0.7]) { g.beginPath(); g.moveTo(k * 26, -6); g.quadraticCurveTo(k * 30, -24, k * 9, -35); g.stroke(); }
    for (const [x, y, r] of [[-11, -16, 2.4], [9, -22, 2], [13, -11, 1.6], [-4, -26, 1.5], [2, -10, 1.8]]) ell(g, x, y, r, r, '#f8f08a', rgba('#1e5a40', 0.6), 0.4);
    ell(g, 0, -35, 9, 3, '#2a7a58', INK, 0.8); ell(g, 0, -35.4, 6, 1.9, '#2a1838');                      // the mouth, where the steam comes off
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI + 0.26; g.beginPath(); g.moveTo(Math.cos(a) * 9, -35 - Math.sin(a) * 3); g.lineTo(Math.cos(a) * 11.4, -36.6 - Math.sin(a) * 4.6); stroke(g, '#1e5a40', 1); }
    curl13(g, 20, -4, 14, 1, '#5ab86a'); cap13(g, -22, -1, 0.7, '#f06aa8');
  },
  lantern(g) {                                    // a glowbulb: a stalk that bows under one fat bulb of light
    ell(g, -2, -2, 7, 2.6, '#7a62a8', INK, 0.7);
    g.lineCap = 'round'; g.beginPath(); g.moveTo(-2, -3); g.quadraticCurveTo(-5, -40, -1, -52); g.quadraticCurveTo(3, -60, 8, -55); stroke(g, INK, 3.4); stroke(g, '#3ab8a8', 2); g.lineCap = 'butt';
    leaf(g, -3.4, -24, -2.7, 8, 3, '#5ad0c0'); leaf(g, -2.6, -36, -0.5, 7, 2.6, '#3ab8a8');
    g.beginPath(); g.arc(8, -41, 13, 0, TAU13); g.fillStyle = rgrad(g, 8, -41, 13, [rgba('#8affe0', 0.5), rgba('#8affe0', 0)]); g.fill();
    g.beginPath(); g.moveTo(8, -55); g.bezierCurveTo(16, -52, 15.6, -33, 8, -32); g.bezierCurveTo(0.4, -33, 0, -52, 8, -55); g.closePath(); g.fillStyle = rgrad(g, 8, -42, 10, ['#ffffff', '#a8fff0', '#3ac8b0'], 6, -46); g.fill(); stroke(g, INK, 0.9);
    ell(g, 5.2, -46, 1.4, 3, 'rgba(255,255,255,0.75)'); ell(g, 8, -55, 2.4, 1.2, '#2a8a80', INK, 0.5);
  },
  barrel(g) {                                     // a brew gourd: a great blue gourd on three roots, stoppered and tapped
    g.lineCap = 'round'; for (const x of [-11, 0, 11]) { g.beginPath(); g.moveTo(x * 0.6, -10); g.quadraticCurveTo(x, -6, x * 1.3, 0); stroke(g, INK, 3.6); stroke(g, '#2a8a90', 2.2); } g.lineCap = 'butt';
    g.beginPath(); g.moveTo(-5, -50); g.bezierCurveTo(-8, -44, -18, -40, -17, -24); g.bezierCurveTo(-16, -10, -8, -7, 0, -7); g.bezierCurveTo(8, -7, 16, -10, 17, -24); g.bezierCurveTo(18, -40, 8, -44, 5, -50); g.closePath(); fillH13(g, -18, 18, ['#a8f4f0', '#3ab8c8', '#1e6a90']);
    g.strokeStyle = rgba('#0e4a6a', 0.4); g.lineWidth = 0.6; for (const k of [-0.6, -0.2, 0.2, 0.6]) { g.beginPath(); g.moveTo(k * 8, -49); g.quadraticCurveTo(k * 30, -26, k * 12, -8); g.stroke(); }
    rrect(g, -4.4, -57, 8.8, 8, 2); g.fillStyle = '#f0d0e4'; g.fill(); stroke(g, INK, 0.8);               // the stopper it bubbles round
    g.beginPath(); g.moveTo(-11, -40); g.quadraticCurveTo(-14, -30, -12, -18); stroke(g, 'rgba(255,255,255,0.7)', 1.6);
    g.beginPath(); g.moveTo(14, -16); g.lineTo(21, -16); g.lineTo(21, -11); stroke(g, INK, 2.8); stroke(g, '#f0608a', 1.5);
    ell(g, 4, -26, 2.2, 2.2, '#fff08a', rgba('#0e4a6a', 0.6), 0.4); ell(g, -3, -16, 1.6, 1.6, '#fff08a', rgba('#0e4a6a', 0.6), 0.4);
  },
  crock(g) {                                      // a ferment pod: a tall closed bud that swells as it sours
    ell(g, 0, -2, 12, 3.2, '#7a62a8', INK, 0.7);
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 3, -4); g.quadraticCurveTo(s * 16, -10, s * 15, -24); g.quadraticCurveTo(s * 9, -16, s * 3, -4); g.closePath(); fillH13(g, s * 3, s * 16, TEAL13); }
    g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(-5, -50, -13, -40, -12, -22); g.bezierCurveTo(-11, -8, -5, -4, 0, -4); g.bezierCurveTo(5, -4, 11, -8, 12, -22); g.bezierCurveTo(13, -40, 5, -50, 0, -60); g.closePath(); fillH13(g, -13, 13, ['#f8b0e8', '#c85ac0', '#7a2e90']);
    g.strokeStyle = rgba('#4a1a60', 0.45); g.lineWidth = 0.6; for (const k of [-0.5, 0, 0.5]) { g.beginPath(); g.moveTo(k * 3, -57); g.quadraticCurveTo(k * 24, -28, k * 10, -5); g.stroke(); }
    g.beginPath(); g.moveTo(-8, -40); g.quadraticCurveTo(-10.6, -28, -8.6, -14); stroke(g, 'rgba(255,255,255,0.7)', 1.4);
    g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(2, -66, 7, -66); stroke(g, INK, 2.2); stroke(g, '#c85ac0', 1.1); g.lineCap = 'butt'; glow13(g, 8, -66, 1.2, '#fff08a');
  },
  dryer(g) {                                      // a twin-sun rack: two coral posts strung with fruit, and a disc for each sun
    for (const x of [-14, 14]) { g.beginPath(); g.moveTo(x - 2, 0); g.lineTo(x - 1.2, -58); g.lineTo(x + 1.2, -58); g.lineTo(x + 2, 0); g.closePath(); fillH13(g, x - 2, x + 2, CORAL13); }
    g.beginPath(); g.moveTo(-17, -57); g.quadraticCurveTo(0, -64, 17, -57); g.lineTo(17, -54); g.quadraticCurveTo(0, -61, -17, -54); g.closePath(); fillH13(g, -17, 17, PEARL13);
    for (let k = 0; k < 3; k++) {
      const y = -46 + k * 13; g.beginPath(); g.moveTo(-13, y); g.quadraticCurveTo(0, y + 4, 13, y); stroke(g, '#7a4a8a', 0.7);
      for (let i = 0; i < 4; i++) { const x = -8.4 + i * 5.6, yy = y + 2.6 - Math.abs(i - 1.5) * 0.9; ell(g, x, yy + 2, 2.1, 2.3, ['#d83a8a', '#5ad8e8', '#f8e02a', '#b05af0'][(i + k) % 4], rgba(INK, 0.6), 0.4); }
    }
    glow13(g, -7, -67, 3, '#ffe06a'); glow13(g, 7, -69, 2.2, '#ff9ad0');
    cap13(g, 19, -1, 0.6, '#5ad8c8');
  },
  well(g) {                                       // a dew catcher: a great funnel-flower that gathers the night's dew into a basin
    g.beginPath(); g.ellipse(0, -7, 31, 9, 0, 0, TAU13); fillH13(g, -31, 31, PEARL13);
    g.beginPath(); g.ellipse(0, -9, 25, 6.4, 0, 0, TAU13); g.fillStyle = lgrad(g, 0, -15, 0, -3, ['#c8fff0', '#62e0c0', '#2aa69a']); g.fill(); stroke(g, INK, 0.7);
    g.beginPath(); g.ellipse(-7, -10, 9, 2, 0, 0, TAU13); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fill();
    g.beginPath(); g.moveTo(-4, -9); g.quadraticCurveTo(-6, -32, -2.4, -46); g.lineTo(2.4, -46); g.quadraticCurveTo(6, -32, 4, -9); g.closePath(); fillH13(g, -5, 5, TEAL13);
    g.beginPath(); g.moveTo(-2.4, -44); g.bezierCurveTo(-16, -50, -30, -62, -33, -76); g.quadraticCurveTo(0, -66, 33, -76); g.bezierCurveTo(30, -62, 16, -50, 2.4, -44); g.closePath(); fillH13(g, -33, 33, ['#ffd0f0', '#f08ad8', '#a84aa8']);
    g.strokeStyle = rgba('#7a2a7a', 0.4); g.lineWidth = 0.6; for (const k of [-0.7, -0.35, 0, 0.35, 0.7]) { g.beginPath(); g.moveTo(k * 4, -45); g.quadraticCurveTo(k * 26, -56, k * 44, -70); g.stroke(); }
    for (const k of [-2, -1, 0, 1, 2]) { g.beginPath(); g.moveTo(k * 14 - 8, -76); g.quadraticCurveTo(k * 15 - 5, -88, k * 17, -92 + Math.abs(k) * 3); g.quadraticCurveTo(k * 15 + 5, -86, k * 14 + 8, -76); g.closePath(); fillH13(g, k * 14 - 8, k * 14 + 8, ['#ffe0f6', '#f8a0e0', '#c060b8']); }      // the petal tips behind the rim
    for (const s of [-1, 1]) leaf(g, s * 3, -22, s > 0 ? -0.5 : -2.64, 17, 6, s > 0 ? '#3ab8a8' : '#5ad0c0');
    g.beginPath(); g.ellipse(0, -75, 33, 7, 0, 0, TAU13); g.fillStyle = lgrad(g, 0, -82, 0, -68, ['#fff0fa', '#f8b0e4']); g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.ellipse(0, -74, 24, 4.4, 0, 0, TAU13); g.fillStyle = lgrad(g, 0, -78, 0, -70, ['#d8fff4', '#62e0c0']); g.fill(); stroke(g, rgba(INK, 0.6), 0.6);
    for (const [x, y] of [[-27, -66], [27, -66], [-14, -52], [15, -53]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 1.6, y + 3, x, y + 4.6); g.quadraticCurveTo(x - 1.6, y + 3, x, y); g.fillStyle = '#b8fff0'; g.fill(); stroke(g, rgba('#1e6a68', 0.7), 0.4); }      // dew, on its way down
    g.beginPath(); g.moveTo(34, -16); g.lineTo(46, -16); g.lineTo(44, -2); g.lineTo(36, -2); g.closePath(); fillH13(g, 34, 46, PEARL13); ell(g, 40, -16, 6, 1.6, '#62e0c0', INK, 0.5);      // a can waiting to be filled
    cap13(g, -36, -1, 0.9, '#f06aa8');
  },
  storehouse(g) {                                 // the great shell: a whole spiral shell, big as a barn, with a round door cut in it
    g.beginPath(); g.moveTo(-47, -4); g.bezierCurveTo(-52, -46, -30, -76, 2, -76); g.bezierCurveTo(34, -76, 50, -48, 47, -4); g.closePath(); fillH13(g, -48, 48, ['#fff8fc', '#f6d8ea', '#c89ac8']);
    g.strokeStyle = rgba('#9a5a9a', 0.42); g.lineWidth = 0.7; for (const k of [-40, -32, -24, -16, -8]) { g.beginPath(); g.moveTo(k, -4); g.quadraticCurveTo(k - 6, -44, k + 26, -72); g.stroke(); }
    spiral13(g, 22, -44, 23, 2.6, rgba('#9a4a8a', 0.6), 1.3);
    ell(g, 22, -44, 3, 3, '#f06aa8', INK, 0.6);
    g.beginPath(); g.ellipse(-12, -24, 17, 22, 0, Math.PI, 0); g.lineTo(5, -4); g.lineTo(-29, -4); g.closePath(); g.fillStyle = '#2a1838'; g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.ellipse(-12, -24, 19.4, 24.4, 0, Math.PI * 1.02, Math.PI * 1.98); stroke(g, '#3ab8a8', 2.4);
    crate(g, -18, -4, 11, '#e8c8dc', '#d83a8a'); crate(g, -5, -4, 9, '#c8a8cc');
    hole13(g, -36, -30, 4, 4, '#fff0a0'); glow13(g, -12, -52, 1.8, '#8affe0');
    crate(g, 51, 0, 10, '#e8c8dc', '#5ad8e8'); crate(g, -53, 0, 9, '#c8a8cc');
    coral13(g, 40, -62, 26, '#f0608a', 0.3); cap13(g, 38, -1, 0.9, '#5ad8c8');
    g.beginPath(); g.ellipse(-22, -62, 10, 4, -0.6, 0, TAU13); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fill();
  },
  house(g) {                                      // a shell cottage: a tall whorled shell with round lit windows and a coral chimney
    coral13(g, 19, -74, 30, '#f0608a', 0.15);
    g.beginPath(); g.moveTo(-38, -4); g.bezierCurveTo(-44, -40, -30, -62, -14, -74); g.bezierCurveTo(-8, -86, -4, -96, 2, -104); g.bezierCurveTo(8, -90, 18, -78, 26, -66); g.bezierCurveTo(40, -48, 42, -30, 38, -4); g.closePath(); fillH13(g, -40, 40, ['#fff8f0', '#f8dcc8', '#d8a0a8']);
    g.save(); g.clip(); g.strokeStyle = rgba('#a85a6a', 0.45); g.lineWidth = 0.8;
    for (const [y, w] of [[-24, 44], [-46, 40], [-64, 30], [-80, 16], [-92, 9]]) { g.beginPath(); g.moveTo(-w, y + 5); g.quadraticCurveTo(0, y - 6, w, y + 3); g.stroke(); }
    g.beginPath(); g.moveTo(-44, -20); g.quadraticCurveTo(0, -32, 44, -20); stroke(g, '#3ab8a8', 3); g.restore();
    g.beginPath(); g.ellipse(0, -18, 9, 16, 0, Math.PI, 0); g.lineTo(9, -4); g.lineTo(-9, -4); g.closePath(); fillH13(g, -9, 9, ['#8af0e0', '#3ab8a8', '#1e7a78']); ell(g, 4.6, -14, 1.2, 1.2, '#fff08a', INK, 0.3);
    hole13(g, -23, -42, 6, 6, '#ffe9a0'); hole13(g, 24, -42, 6, 6, '#ffe9a0'); hole13(g, 1, -68, 4.6, 4.6, '#ffe9a0');
    g.fillStyle = '#7a62a8'; g.fillRect(-38, -6, 76, 6); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(-38, -6, 76, 6);
    cap13(g, -30, -6, 1, '#5ad8c8'); cap13(g, -23, -6, 0.7, '#f06aa8'); cap13(g, 31, -6, 0.8, '#fff08a');
    g.beginPath(); g.ellipse(-18, -58, 7, 3.4, -0.8, 0, TAU13); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fill();
  },
  stable(g) {                                     // the trundlebug's stall: a ribbed half-shell with an open bay and a trough of nectar
    g.beginPath(); g.moveTo(-46, -4); g.lineTo(-46, -36); g.bezierCurveTo(-46, -84, 40, -84, 40, -36); g.lineTo(40, -4); g.closePath(); fillH13(g, -46, 40, ['#c8fff0', '#5ad0c0', '#2a8a88']);
    g.strokeStyle = rgba('#0e5a5a', 0.45); g.lineWidth = 0.7; for (let k = 1; k < 9; k++) { const u = k / 9 * 2 - 1; g.beginPath(); g.moveTo(-3 + u * 43, -4); g.quadraticCurveTo(-3 + u * 46, -56, -3 + u * 8, -73); g.stroke(); }
    g.beginPath(); g.moveTo(-30, -4); g.lineTo(-30, -34); g.quadraticCurveTo(-30, -52, -3, -52); g.quadraticCurveTo(24, -52, 24, -34); g.lineTo(24, -4); g.closePath(); g.fillStyle = '#2a1838'; g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.moveTo(-30, -34); g.quadraticCurveTo(-30, -52, -3, -52); g.quadraticCurveTo(24, -52, 24, -34); stroke(g, '#ffd0e8', 2.4);
    for (let k = 0; k < 7; k++) { const u = (k + 0.5) / 7, x = -30 + u * 54, y = -34 - Math.sin(u * Math.PI) * 17.4; ell(g, x, y, 1.6, 1.6, '#f06aa8', INK, 0.4); }
    rrect(g, 42, -12, 14, 9, 3); fillH13(g, 42, 56, PEARL13); ell(g, 49, -11.6, 5.4, 1.6, '#f8c84a', INK, 0.5);       // the nectar trough
    curl13(g, -41, -4, 20, -1, '#3ab8a8'); cap13(g, 36, -1, 0.7, '#f06aa8');
    g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, -76); g.quadraticCurveTo(-8, -88, -3, -94); stroke(g, INK, 2.2); stroke(g, '#2a8a88', 1.1); g.lineCap = 'butt'; glow13(g, -2.6, -95, 1.6, '#ff8ad8');
  },
  jellymoor(g) {                                  // the jelly mooring: a ring of coral posts round a bowl of nectar (the driftjellies themselves are drawn live)
    g.beginPath(); g.ellipse(0, -9, 44, 13, 0, 0, TAU13); fillH13(g, -44, 44, ['#e0d0f8', '#a890d8', '#6a52a8']);
    for (const [x, y, h, c, l] of [[-30, -17, 44, '#f0608a', -0.12], [30, -17, 40, '#ff8ab0', 0.12], [0, -21, 30, '#f8a0c0', 0]]) coral13(g, x, y, h, c, l);
    g.beginPath(); g.ellipse(0, -10, 27, 8, 0, 0, TAU13); fillH13(g, -27, 27, PEARL13);
    g.beginPath(); g.ellipse(0, -11.4, 21.6, 5.6, 0, 0, TAU13); g.fillStyle = lgrad(g, 0, -17, 0, -6, ['#fff4b0', '#f8c84a', '#e08a2a']); g.fill(); stroke(g, rgba(INK, 0.7), 0.7);
    g.beginPath(); g.ellipse(-6, -12.6, 8, 1.7, 0, 0, TAU13); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fill();
    for (const [x, y, h, c, l] of [[-36, -3, 34, '#f0608a', -0.2], [36, -3, 38, '#e04a80', 0.2]]) coral13(g, x, y, h, c, l);
    for (const [x, y] of [[-40, -19], [41, -21], [-33, -37], [34, -35], [0, -34]]) glow13(g, x, y, 1.3, '#8afff0');
    cap13(g, -17, -1, 0.9, '#5ad8c8'); cap13(g, 20, 0, 0.7, '#fff08a'); cap13(g, 9, -1, 0.5, '#f06aa8');
  },
  // ---- the planet's three Wonders (the same work and the same reward as the meadow's, but its own)
  w_clock(g) {                                    // the Twin-Sun Dial: a ring of crystal round a spire; a light for each sun rides the ring (live)
    for (const [w, y, h, c] of [[74, -10, 10, '#8a78b8'], [62, -22, 12, '#9c8ac8'], [50, -32, 10, '#b09cd8']]) { rrect(g, -w, y, w * 2, h, 4); g.fillStyle = lgrad(g, -w, 0, w, 0, [shade(c, 0.25), c, shade(c, -0.3)]); g.fill(); stroke(g, INK, 1); }
    for (let k = -3; k <= 3; k++) glow13(g, k * 15, -16, 1.8, k % 2 ? '#ffe06a' : '#ff9ad0');
    g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 40, -32); g.quadraticCurveTo(s * 62, -60, s * 56, -100); stroke(g, INK, 7); stroke(g, '#3ab8a8', 4.6); } g.lineCap = 'butt';      // two stalks that hold the ring
    g.beginPath(); g.arc(0, -104, 58, 0, TAU13); stroke(g, INK, 11); stroke(g, '#f4dcea', 8.6); g.beginPath(); g.arc(0, -104, 58, Math.PI * 1.1, Math.PI * 1.6); stroke(g, 'rgba(255,255,255,0.8)', 3);
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU13; crys13(g, Math.cos(a) * 58, -104 + Math.sin(a) * 58, k % 3 ? 9 : 14, k % 3 ? 2.4 : 3.2, a + Math.PI / 2, k % 2 ? ['#fff4c0', '#ffd04a', '#e89020'] : ['#ffe6f6', '#ff9ad0', '#d85aa8']); }
    g.beginPath(); g.moveTo(-9, -32); g.lineTo(-13, -70); g.lineTo(0, -150); g.lineTo(13, -70); g.lineTo(9, -32); g.closePath(); g.fillStyle = lgrad(g, -13, 0, 13, 0, ['#f4fdff', '#a8ecf8', '#5ab0e0', '#7a6ad8']); g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.moveTo(-3, -34); g.lineTo(-4, -72); g.lineTo(0, -150); g.moveTo(-13, -70); g.lineTo(-4, -72); g.lineTo(13, -70); stroke(g, 'rgba(255,255,255,0.8)', 0.8);
    crys13(g, -19, -32, 30, 5, -0.22); crys13(g, 19, -32, 26, 4.6, 0.24); crys13(g, -30, -32, 16, 3.6, -0.4, ['#ffe6f6', '#ff9ad0', '#d85aa8']); crys13(g, 30, -32, 14, 3.4, 0.4, ['#fff4c0', '#ffd04a', '#e89020']);
    for (const x of [-64, 64]) cap13(g, x, -10, 1.5, x < 0 ? '#5ad8c8' : '#f06aa8');
  },
  w_hall(g) {                                     // the Sky Harbour: a coral mooring tower with a trading ship from another star tied up alongside
    rrect(g, -76, -12, 152, 12, 4); g.fillStyle = lgrad(g, 0, -12, 0, 0, ['#c8b8f0', '#8a78b8']); g.fill(); stroke(g, INK, 1);
    for (let k = -4; k <= 4; k++) glow13(g, k * 17, -6, 1.4, k % 2 ? '#8afff0' : '#ff9ad0');
    // the tower
    g.beginPath(); g.moveTo(38, -12); g.quadraticCurveTo(44, -100, 43, -170); g.lineTo(53, -170); g.quadraticCurveTo(52, -100, 60, -12); g.closePath(); fillH13(g, 38, 60, CORAL13);
    for (const y of [-40, -70, -100, -130, -158]) ell(g, 48.4, y, 7 + (y + 170) * 0.022, 2, '#ffd0e0', rgba(INK, 0.6), 0.5);
    coral13(g, 56, -60, 30, '#f0608a', 0.9); coral13(g, 42, -112, 26, '#ff8ab0', -0.8); coral13(g, 54, -140, 22, '#f0608a', 0.8);
    g.beginPath(); g.ellipse(48, -172, 13, 4.4, 0, 0, TAU13); fillH13(g, 35, 61, PEARL13); glow13(g, 48, -180, 3, '#ff8ad8');
    g.lineCap = 'round'; for (const y of [-84, -128]) { g.beginPath(); g.moveTo(44, y); g.quadraticCurveTo(26, y - 5, 12, y + 2); stroke(g, INK, 4.4); stroke(g, '#3ab8a8', 2.6); } g.lineCap = 'butt';      // the arms that hold her
    // the ship: a great seed-pod with fins, and a little cabin slung beneath
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-58, -108); g.quadraticCurveTo(-74, -108 + s * 22, -66, -108 + s * 30); g.quadraticCurveTo(-56, -108 + s * 14, -50, -108 + s * 6); g.closePath(); fillH13(g, -74, -50, ['#ffc0dc', '#f06aa8', '#b03a7a']); }
    g.beginPath(); g.moveTo(-62, -108); g.bezierCurveTo(-52, -142, 0, -146, 20, -108); g.bezierCurveTo(0, -70, -52, -74, -62, -108); g.closePath(); g.fillStyle = lgrad(g, 0, -144, 0, -72, ['#e8fff8', '#8af0dc', '#3ab8a8', '#1e7a78']); g.fill(); stroke(g, INK, 1.1);
    g.strokeStyle = rgba('#0e5a5a', 0.4); g.lineWidth = 0.7; for (const k of [-0.66, -0.33, 0, 0.33, 0.66]) { g.beginPath(); g.moveTo(-62, -108); g.bezierCurveTo(-50, -108 + k * 50, -2, -108 + k * 54, 20, -108); g.stroke(); }
    g.beginPath(); g.moveTo(-48, -128); g.quadraticCurveTo(-24, -140, 0, -130); stroke(g, 'rgba(255,255,255,0.75)', 2);
    for (const x of [-40, -24, -8]) glow13(g, x, -106, 2, '#fff08a');
    for (const x of [-40, -6]) { g.beginPath(); g.moveTo(x, -78); g.lineTo(x * 0.5 - 12, -60); stroke(g, '#7a4a8a', 0.9); }
    rrect(g, -38, -62, 32, 15, 7); fillH13(g, -38, -6, PEARL13); for (const x of [-30, -22, -14]) hole13(g, x, -54.6, 2.4, 2.4, '#ffe9a0');
    g.beginPath(); g.moveTo(-22, -47); g.lineTo(-22, -12); stroke(g, '#7a4a8a', 0.9);                    // a rope down to the quay
    crate(g, -58, -12, 13, '#e8c8dc', '#d83a8a'); crate(g, -45, -12, 10, '#c8a8cc', '#f8e02a'); crate(g, -53, -25, 10, '#e8c8dc', '#5ad8e8'); crate(g, -8, -12, 11, '#c8a8cc');
    cap13(g, 70, -12, 1.3, '#5ad8c8');
  },
  w_dome(g) {                                     // the World Bloom: a flower as tall as a hill, lit from within
    g.beginPath(); g.ellipse(0, -5, 66, 11, 0, 0, TAU13); g.fillStyle = lgrad(g, 0, -16, 0, 6, ['#c8b8f0', '#9a86d0', '#6a58a8']); g.fill(); stroke(g, INK, 1);
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU13; glow13(g, Math.cos(a) * 58, -5 + Math.sin(a) * 9, 1.5, k % 2 ? '#8afff0' : '#ff9ad0'); }
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 6, -10); g.bezierCurveTo(s * 40, -20, s * 62, -44, s * 58, -66); g.bezierCurveTo(s * 40, -54, s * 22, -40, s * 4, -30); g.closePath(); fillH13(g, s * 4, s * 60, ['#9af4e4', '#3ab8a8', '#1e7a78']); g.beginPath(); g.moveTo(s * 8, -18); g.quadraticCurveTo(s * 40, -34, s * 55, -60); stroke(g, rgba('#0e5a5a', 0.5), 0.8); }      // two great leaves
    g.beginPath(); g.moveTo(-8, -8); g.bezierCurveTo(-12, -50, 4, -76, -3, -108); g.lineTo(5, -108); g.bezierCurveTo(12, -76, -2, -50, 8, -8); g.closePath(); fillH13(g, -10, 10, ['#8af0dc', '#3ab8a8', '#1e7a78']);
    g.save(); g.translate(0, -124); g.rotate(-0.1);
    for (let ring = 0; ring < 2; ring++) for (let k = 0; k < 9; k++) {                                    // two rings of petals
      const a = k / 9 * TAU13 + ring * 0.35, len = ring ? 50 : 68;
      g.save(); g.rotate(a);
      g.beginPath(); g.moveTo(0, -15); g.bezierCurveTo(15, -26, 15, -len + 14, 0, -len); g.bezierCurveTo(-15, -len + 14, -15, -26, 0, -15); g.closePath();
      g.fillStyle = lgrad(g, 0, -len, 0, -15, ring ? ['#ffd0ec', '#ff8ac8', '#fff0a0'] : ['#b070f0', '#f06ab8', '#ffc0e0']); g.fill(); stroke(g, INK, 0.9);
      g.beginPath(); g.moveTo(0, -18); g.lineTo(0, -len + 6); stroke(g, rgba('#7a2a7a', 0.45), 0.6); g.beginPath(); g.moveTo(-4, -28); g.quadraticCurveTo(-7, -len * 0.6, -3, -len + 12); stroke(g, 'rgba(255,255,255,0.7)', 1.1);
      g.restore();
    }
    g.beginPath(); g.arc(0, 0, 20, 0, TAU13); g.fillStyle = rgrad(g, 0, 0, 20, ['#ffffff', '#fff6a0', '#ffc84a', '#f08a2a'], -5, -6); g.fill(); stroke(g, INK, 1);
    for (let k = 0; k < 14; k++) { const a = k * 2.4, d = 3 + (k % 5) * 3.2; ell(g, Math.cos(a) * d, Math.sin(a) * d, 1.5, 1.5, '#fffbe0', rgba('#a85a10', 0.5), 0.4); }
    g.restore();
    for (const x of [-46, 46]) cap13(g, x, -10, 1.6, x < 0 ? '#5ad8c8' : '#f06aa8');
  },
};
Object.assign(PLACE_DRAW.xeno, XENO_DRAW);

// ---------------------------------------------------------------- the animal houses
// The trilliks' nest, the brontles' byre and the wibblefins' hut. The nest and the byre keep the meadow's yards (same
// fences, same doorway, same troughs, in this planet's colours) so the animals walk where they always did; only the
// house itself is new.
function penBack13(g, type) {
  const P = PEN[type], x = P.x1;
  fenceRun(g, P.x0, P.x1, PEN_Y0 - 2, 11);
  for (const k of [0.38, 0.78]) { g.beginPath(); g.moveTo(x, PEN_Y0 - 2 - 11 * k); g.lineTo(x, PEN_Y1 + 2 - 11 * k); stroke(g, INK, 3); g.beginPath(); g.moveTo(x, PEN_Y0 - 2 - 11 * k); g.lineTo(x, PEN_Y1 + 2 - 11 * k); stroke(g, '#d0a060', 1.8); }
  for (let i = 1; i < 3; i++) fencePost(g, x, PEN_Y0 - 2 + (PEN_Y1 + 4 - PEN_Y0) * i / 3, 11);
  xenoPaint13(g);                                                  // the fence takes the planet's colours; what follows is drawn in its own
}
const penDoor13 = (g, type) => { const d = PEN[type].door, dh = type === 'coop' ? 9 : 17, dw = type === 'coop' ? 7 : 10; g.beginPath(); g.moveTo(d[0] - dw / 2, d[1] + 8); g.lineTo(d[0] - dw / 2, d[1] + 8 - dh + 3); g.quadraticCurveTo(d[0], d[1] + 8 - dh - 2, d[0] + dw / 2, d[1] + 8 - dh + 3); g.lineTo(d[0] + dw / 2, d[1] + 8); g.closePath(); g.fillStyle = '#2a1838'; g.fill(); stroke(g, INK, 0.9); };
Object.assign(PLACE_DRAW.xeno, {
  coop(g) {                                       // the trillik nest: a woven pod on three coral stilts, with a chute down into the yard
    const P = PEN.coop;
    penBack13(g, 'coop');
    rrect(g, P.x0 + 22, PEN_Y0 + 6, 20, 5, 2.5); fillH13(g, P.x0 + 22, P.x0 + 42, PEARL13); g.fillStyle = '#f8d86a'; g.fillRect(P.x0 + 24, PEN_Y0 + 7, 16, 2);
    for (const [x, l] of [[-50, -0.1], [-26, 0], [-2, 0.1]]) { g.beginPath(); g.moveTo(x - 2.4 + l * 30, -4); g.lineTo(x - 1.6, -34); g.lineTo(x + 1.6, -34); g.lineTo(x + 2.4 + l * 30, -4); g.closePath(); fillH13(g, x - 3, x + 3, CORAL13); }
    g.beginPath(); g.moveTo(2, -44); g.quadraticCurveTo(12, -42, 17, -28); g.lineTo(11, -26); g.quadraticCurveTo(8, -36, 0, -37); g.closePath(); fillH13(g, 0, 17, TEAL13);      // the chute
    g.beginPath(); g.ellipse(-26, -54, 35, 27, 0, 0, TAU13); g.fillStyle = rgrad(g, -26, -54, 38, ['#fff4e8', '#f8c8b0', '#d88a90'], -36, -68); g.fill(); stroke(g, INK, 1);
    g.save(); g.clip(); g.strokeStyle = rgba('#a85a6a', 0.45); g.lineWidth = 0.8;
    for (let k = -5; k <= 5; k++) { g.beginPath(); g.ellipse(-26, -54, 35, Math.abs(k) * 5.2 + 1.5, 0, k < 0 ? Math.PI : 0, k < 0 ? TAU13 : Math.PI); g.stroke(); g.beginPath(); g.ellipse(-26 + k * 7, -54, 4 + Math.abs(k) * 1.2, 27, 0, 0, TAU13); g.stroke(); }
    g.restore();
    hole13(g, -34, -52, 7.4, 8.4); ell(g, -34, -46.4, 6, 2.2, '#f8d86a', rgba(INK, 0.6), 0.5);                                           // the way in, with a little straw showing
    ell(g, -30, -47.6, 1.8, 2.2, '#c8f4f0', INK, 0.4); ell(g, -36, -47.2, 1.6, 2, '#ffd0e8', INK, 0.4);
    for (const s of [-1, 0, 1]) { g.lineCap = 'round'; g.beginPath(); g.moveTo(-26 + s * 4, -80); g.quadraticCurveTo(-26 + s * 9, -90, -26 + s * 13, -94 + Math.abs(s) * 3); stroke(g, INK, 2.2); stroke(g, '#f06aa8', 1.1); g.lineCap = 'butt'; glow13(g, -26 + s * 13, -95 + Math.abs(s) * 3, 1.5, '#fff08a'); }
    ell(g, -60, -5, 6, 3, '#f4dcea', INK, 0.6); for (const [x, c] of [[-62, '#c8f4f0'], [-58, '#ffd0e8']]) ell(g, x, -7.4, 1.8, 2.3, c, INK, 0.4);      // a bowl of speckled eggs
    penDoor13(g, 'coop');
  },
  barn(g) {                                       // the brontle byre: a great ribbed shell, spotted like its herd, with feelers on the roof
    const P = PEN.barn;
    penBack13(g, 'barn');
    rrect(g, P.x0 + 56, PEN_Y0 + 4, 26, 8, 3.5); fillH13(g, P.x0 + 56, P.x0 + 82, PEARL13); g.fillStyle = '#62e0c0'; g.fillRect(P.x0 + 58, PEN_Y0 + 5.4, 22, 3);
    g.beginPath(); g.ellipse(P.x0 + 29, PEN_Y0 + 9, 10, 6, 0, 0, TAU13); g.fillStyle = lgrad(g, 0, PEN_Y0 + 3, 0, PEN_Y0 + 15, ['#b8f0e0', '#5ac0b0']); g.fill(); stroke(g, INK, 0.9);      // a bale of moss
    g.beginPath(); g.moveTo(-94, -6); g.lineTo(-94, -36); g.bezierCurveTo(-94, -98, -6, -98, -6, -36); g.lineTo(-6, -6); g.closePath(); fillH13(g, -94, -6, ['#e0d0ff', '#a88ae0', '#6a4eb0']);
    g.save(); g.clip(); g.strokeStyle = rgba('#3a2470', 0.4); g.lineWidth = 0.8; for (let k = 1; k < 10; k++) { const u = k / 10 * 2 - 1; g.beginPath(); g.moveTo(-50 + u * 44, -6); g.quadraticCurveTo(-50 + u * 48, -62, -50 + u * 8, -84); g.stroke(); }
    for (const [x, y, r] of [[-80, -52, 4], [-66, -72, 3.4], [-34, -74, 3.6], [-20, -54, 4.2], [-50, -82, 3], [-84, -28, 3], [-15, -28, 2.8]]) ell(g, x, y, r, r, '#f8e06a', rgba('#3a2470', 0.6), 0.5);
    g.restore();
    g.beginPath(); g.moveTo(-70, -6); g.lineTo(-70, -34); g.quadraticCurveTo(-70, -56, -50, -56); g.quadraticCurveTo(-30, -56, -30, -34); g.lineTo(-30, -6); g.closePath(); g.fillStyle = '#2a1838'; g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.moveTo(-70, -6); g.lineTo(-70, -34); g.quadraticCurveTo(-70, -56, -50, -56); g.quadraticCurveTo(-30, -56, -30, -34); g.lineTo(-30, -6); stroke(g, '#ffd0e8', 2.6);
    g.fillStyle = '#5ac0b0'; g.fillRect(-66, -14, 32, 8); g.strokeStyle = INK; g.lineWidth = 0.7; g.strokeRect(-66, -14, 32, 8);            // moss bedding in the doorway
    for (const s of [-1, 1]) { g.lineCap = 'round'; g.beginPath(); g.moveTo(-50 + s * 8, -80); g.quadraticCurveTo(-50 + s * 14, -94, -50 + s * 22, -98); stroke(g, INK, 2.6); stroke(g, '#a88ae0', 1.4); g.lineCap = 'butt'; glow13(g, -50 + s * 22, -99, 2, '#f8e06a'); }
    for (const [x, y] of [[-88, -2], [-80, 2]]) { g.beginPath(); g.moveTo(x - 4, y); g.quadraticCurveTo(x - 6, y - 9, x - 2, y - 14); g.lineTo(x + 2, y - 14); g.quadraticCurveTo(x + 6, y - 9, x + 4, y); g.closePath(); fillH13(g, x - 5, x + 5, PEARL13); ell(g, x, y - 14, 2.4, 1, '#f06aa8', INK, 0.5); }      // milk gourds
    penDoor13(g, 'barn');
  },
  duckhouse(g) {                                  // the wibblefin hut: a pink bubble on a float, with a sail on its roof like theirs
    g.beginPath(); g.ellipse(0, -7, 20, 5.4, 0, 0, TAU13); fillH13(g, -20, 20, PEARL13);
    g.beginPath(); g.moveTo(14, -9); g.quadraticCurveTo(26, -8, 34, -2); g.lineTo(31, 1); g.quadraticCurveTo(24, -3, 13, -4); g.closePath(); fillH13(g, 13, 34, TEAL13);      // the slipway down to the water
    for (const [x, h] of [[-5, 13], [0, 18], [5, 13]]) { g.beginPath(); g.moveTo(x - 3, -36); g.quadraticCurveTo(x, -38 - h * 1.5, x + 3, -36); g.closePath(); fillH13(g, x - 3, x + 3, ['#b8f4ff', '#5ad0e0', '#2a90b0']); }
    g.beginPath(); g.moveTo(-15, -9); g.bezierCurveTo(-19, -30, -9, -40, 0, -40); g.bezierCurveTo(9, -40, 19, -30, 15, -9); g.closePath(); g.fillStyle = rgrad(g, 0, -24, 22, ['#fff0f4', '#f8a8b8', '#d0607a'], -7, -32); g.fill(); stroke(g, INK, 0.9);
    hole13(g, 0, -18, 5.4, 6.4); ell(g, -8, -30, 3.4, 1.8, 'rgba(255,255,255,0.7)');
    for (const s of [-1, 1]) { g.lineCap = 'round'; g.beginPath(); g.moveTo(s * 9, -34); g.quadraticCurveTo(s * 13, -42, s * 15, -45); stroke(g, INK, 1.8); stroke(g, '#f8a8b8', 0.9); g.lineCap = 'butt'; ell(g, s * 15, -46, 1.7, 1.7, '#ffffff', INK, 0.4); ell(g, s * 15.3, -46, 0.7, 0.7, DARK); }
  },
});
const _pf13 = penFront;
penFront = function (type) {                      // the yard's front rail, in the planet's colours
  if (WORLD !== 'xeno') return _pf13(type);
  const key = 'penfront_xeno_' + type, P = PEN[type];
  if (!ART.sprites[key]) ART.sprites[key] = makeSprite(P.x1 - P.x0 + 8, 16, 4 - P.x0, 14, g => { fenceRun(g, P.x0, P.x1, 0, 11); xenoPaint13(g); }, { edge: 1.2 });
  return ART.sprites[key];
};

// ---------------------------------------------------------------- the driftjellies, and the Wonders at work
// The jellies bob on their tethers above the mooring, as many as the herd holds, and shed a bead of light now and
// then while they are fed. The dial's two lights ride its ring, the harbour blinks and its ship glows after dark,
// and the bloom breathes light and lets its pollen go.
const JELLY13 = [['#8af4f0', '#3ab8c8'], ['#ffa8dc', '#e05aa8'], ['#fff0a0', '#f0b030'], ['#b8f8b0', '#4ac080'], ['#d0b0ff', '#8a5ae0'], ['#ffc8a0', '#f08a4a']];
function driftjelly13(ctx, x, y, t, k, night) {
  const C = JELLY13[k % JELLY13.length], pu = Math.sin(t * 2.2 + k * 1.9), rx = 7.4 + pu * 0.9, ry = 6 - pu * 0.7;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.3 + 0.35 * night; stampAt(ctx, glowCell(C[0]), x, y, 15); ctx.restore();
  ctx.lineCap = 'round';
  for (let j = 0; j < 5; j++) {                                    // trailing tendrils
    const tx = x + (j - 2) * rx * 0.36, len = 9 + (j % 2) * 5 - pu * 1.6;
    ctx.beginPath(); ctx.moveTo(tx, y + 1); ctx.quadraticCurveTo(tx + Math.sin(t * 2 + j + k) * 2.6, y + len * 0.5, tx + Math.sin(t * 1.6 + j * 1.7 + k) * 3.4, y + len);
    ctx.strokeStyle = rgba(C[1], 0.85); ctx.lineWidth = 1.1; ctx.stroke();
  }
  ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, Math.PI, 0);
  for (let j = 0; j < 5; j++) { const x0 = x + rx - (j + 0.5) * rx * 0.4; ctx.quadraticCurveTo(x0, y + 2.4, x0 - rx * 0.2, y); }      // a scalloped hem
  ctx.closePath(); ctx.globalAlpha = 0.86; ctx.fillStyle = lgrad(ctx, 0, y - ry, 0, y + 2, ['#ffffff', C[0], C[1]]); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = rgba(INK, 0.75); ctx.lineWidth = 0.7; ctx.stroke();
  ell(ctx, x - rx * 0.34, y - ry * 0.52, rx * 0.3, ry * 0.2, 'rgba(255,255,255,0.8)');
  for (const dx of [-0.36, 0, 0.36]) ell(ctx, x + dx * rx, y - ry * 0.26, 1, 1, 'rgba(255,255,255,0.7)');                                      // three lights inside the bell
}
WONDER_LIVE.xeno = {
  jellymoor(ctx, bx, by, t, night, b) {
    const n = herdOf(b), work = b.phase === 'work';
    for (let k = 0; k < n; k++) {
      const a = k / n * TAU13 + b.id, x = bx + Math.cos(a + Math.sin(t * 0.3 + k) * 0.3) * (16 + (k % 2) * 13), y = by - 50 - (k % 3) * 11 + Math.sin(t * 1.1 + k * 2.2) * 3.4 + Math.sin(a) * 5;
      ctx.beginPath(); ctx.moveTo(bx + Math.cos(a) * 9, by - 12); ctx.quadraticCurveTo((bx + x) / 2 + Math.sin(t + k) * 3, (by - 12 + y) / 2 + 6, x, y + 2); ctx.strokeStyle = 'rgba(255,240,250,0.55)'; ctx.lineWidth = 0.6; ctx.stroke();      // its tether
      driftjelly13(ctx, x, y, t, k + b.id, night);
      if (work) { const q = (t * 0.45 + k * 0.37) % 1, dy = y + 6 + q * q * (by - 14 - y - 6); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.9 * (1 - q * 0.5); stampAt(ctx, glowCell('#fff6b0'), x, dy, 2.6); ctx.restore(); ell(ctx, x, dy, 0.9, 0.9, '#fffbe0'); }      // a stardrop falls to the bowl
    }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.14 + 0.24 * night; stampAt(ctx, glowCell('#f8c84a'), bx, by - 12, 24, 9); ctx.restore(); ctx.globalAlpha = 1;
  },
  w_clock(ctx, bx, by, t, night) {
    const cy = by - 104;
    for (const [off, col, r, sp] of [[0, '#ffe06a', 6.4, 0.16], [2.2, '#ff9ad0', 4.6, 0.23]]) {
      const a = t * sp + off, x = bx + Math.cos(a) * 58, y = cy + Math.sin(a) * 58;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.55 + 0.3 * night; stampAt(ctx, glowCell(col), x, y, r * 3.4); ctx.restore();
      ell(ctx, x, y, r, r, col, INK, 0.7); ell(ctx, x - r * 0.3, y - r * 0.35, r * 0.36, r * 0.26, 'rgba(255,255,255,0.8)');
      ctx.globalAlpha = 0.22 + 0.12 * Math.sin(t * 2 + off); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(bx, by - 150); ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.stroke(); ctx.globalAlpha = 1;      // each throws a line of light to the spire's tip
    }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.24 + 0.3 * night + 0.05 * Math.sin(t * 2); stampAt(ctx, glowCell('#a8ecf8'), bx, by - 110, 36); ctx.restore(); ctx.globalAlpha = 1;
  },
  w_hall(ctx, bx, by, t, night) {
    const bl = Math.sin(t * 3) > 0.4 ? 1 : 0.2;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = bl * (0.5 + 0.4 * night); stampAt(ctx, glowCell('#ff8ad8'), bx + 48, by - 180, 9);
    ctx.globalAlpha = 0.16 + 0.34 * night; for (const x of [-40, -24, -8]) stampAt(ctx, glowCell('#fff08a'), bx + x, by - 106, 9 + Math.sin(t * 2 + x) * 1.2);
    if (night > 0.15) { ctx.globalAlpha = 0.3 * night; stampAt(ctx, glowCell('#8af0dc'), bx - 20, by - 108, 60); stampAt(ctx, glowCell('#ffe9a0'), bx - 22, by - 54, 22); }
    for (let k = 0; k < 5; k++) { const q = (t * 0.12 + k * 0.2) % 1; ctx.globalAlpha = Math.sin(q * Math.PI) * 0.7; stampAt(ctx, glowCell(k % 2 ? '#8afff0' : '#ffa0e0'), bx - 70 + k * 9 - q * 26, by - 108 + Math.sin(q * 6 + k) * 16, 2.6); }      // sparks shed from her fins
    ctx.restore(); ctx.globalAlpha = 1;
  },
  w_dome(ctx, bx, by, t, night) {
    const cx = bx, cy = by - 124, br = 0.85 + 0.15 * Math.sin(t * 1.6);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (0.26 + 0.34 * night) * br; stampAt(ctx, glowCell('#fff0a0'), cx, cy, 34 + 30 * night); stampAt(ctx, glowCell('#ff8ac8'), cx, cy, 74);
    for (let k = 0; k < 9; k++) {                                   // pollen let go on the air
      const q = (t * 0.09 + k * 0.111) % 1, a = k * 2.4 + t * 0.2, x = cx + Math.cos(a) * (10 + q * 60), y = cy - q * 70 + Math.sin(a * 1.3) * 10;
      ctx.globalAlpha = Math.sin(q * Math.PI) * (0.5 + 0.4 * night); stampAt(ctx, glowCell(k % 3 ? '#fff6a0' : '#8afff0'), x, y, 2.4 + (k % 3));
    }
    ctx.restore(); ctx.globalAlpha = 1;
    const k = (t * 0.9) % 1, i = ((t * 0.9) | 0) % 9, a = i / 9 * TAU13 - 0.1 - Math.PI / 2;                        // a glint on one petal after another
    ctx.globalAlpha = Math.sin(k * Math.PI) * 0.9; drawSprite(ctx, ART.icons.ui_star, cx + Math.cos(a) * 48 - 5, cy + Math.sin(a) * 48 - 6, 0.22); ctx.globalAlpha = 1;
  },
};
;(window.__stage = window.__stage || []).push('fx13.js loaded');
