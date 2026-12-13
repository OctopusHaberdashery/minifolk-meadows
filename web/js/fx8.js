// Minifolk Meadows — feel, part 8: how Papaya Cove looks and moves. Its ground and water, what its planted
// trees show as their crop comes on, and (below) its animals.
'use strict';

// ---------------------------------------------------------------- ground and water
const GROUND_LOOK = {
  meadow: { P: Object.assign({}, GPAL[1]), water: WATER_PAL[1].slice(), sand: SAND.slice(), far: FAR_FLOWERS.slice() },
  cove: {
    P: { A: '#a6c45e', B: '#d2c48a', C: '#c4d878', F: '#2a5430', flowers: ['#fbe8e0', '#e8402a', '#fff6e0', '#f48a3a', '#f6c8b8'], fp: 0.2, tuft: ['#6a9a3a', '#c2cc6a'], litter: ['#7a5a2a', '#b8903a', '#3f7a34', '#c8a050'] },
    water: ['#4fd0c8', '#1f8fa8'], sand: hexRgb('#f2e2b0'), far: ['#fbe8e0', '#f6c8b8', '#ffffff', '#e8d8c8', '#f2a0b0'],
  },
};
WORLD_HOOKS.push(id => {
  const L = GROUND_LOOK[id] || GROUND_LOOK.meadow;
  Object.assign(GPAL[1], L.P);
  WATER_PAL[1][0] = L.water[0]; WATER_PAL[1][1] = L.water[1];
  for (let k = 0; k < 3; k++) SAND[k] = L.sand[k];
  FAR_FLOWERS.length = 0; FAR_FLOWERS.push(...L.far);
  if (window.R && R.groundDirtyAll) R.groundDirtyAll();
  if (typeof sheetWipe === 'function') sheetWipe(COVER_SHEET);
});

// ---------------------------------------------------------------- the cove's planted trees, as their crop comes on
Object.assign(CANOPY, { coconut: [56, 10, 5], kola: [58, 17, 12], candlenut: [58, 19, 10], bamboo: [60, 12, 26], sugarpalm: [50, 12, 5] });
const _dot8 = drawOrchardTree;
drawOrchardTree = function (ctx, b, bx, by, t) {
  _dot8(ctx, b, bx, by, t);
  const tr = TREE_OF[b.type];
  if (!tr || tr.w !== 'cove' || (b.age || 0) < TREE_GROW) return;
  const r = b.recipe && RECIPE[b.recipe], pr = !r ? 0 : b.phase === 'work' ? Math.min(1, b.t / r.t) : b.phase === 'done' ? 1 : 0, kind = tr.kind;
  if (kind === 'coconut') {           // a cluster under the fronds, green and then brown
    for (let k = 0; k < 5; k++) {
      const q = gPh(pr, 0.1 + k * 0.08, 0.7 + k * 0.05); if (q <= 0) continue;
      const x = bx + 8 + (k - 2) * 2.6, y = by - 6 - 56 + 5 + (k % 2) * 2.6, rr = 1 + 2 * q;
      ell(ctx, x, y, rr, rr * 1.05, mix('#7aa83a', '#7a4a26', gSm(gPh(pr, 0.6 + k * 0.04, 0.95))), INK, 0.45);
    }
  } else if (kind === 'kola' || kind === 'candlenut') {    // star-shaped pods, or pale round nuts, among the leaves
    for (let k = 0; k < 6; k++) {
      const q = gPh(pr, 0.1 + k * 0.07, 0.65 + k * 0.05); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k), rr = 0.9 + 1.6 * q;
      if (kind === 'kola') { ell(ctx, x - rr * 0.5, y, rr * 0.8, rr * 0.55, mix('#9ac060', '#6a8a3a', pr), INK, 0.35); ell(ctx, x + rr * 0.5, y, rr * 0.8, rr * 0.55, mix('#9ac060', '#6a8a3a', pr), INK, 0.35); }
      else ell(ctx, x, y, rr, rr, mix('#a8c878', '#d8d0b0', gSm(gPh(pr, 0.5, 0.95))), INK, 0.4);
    }
  } else if (kind === 'bamboo') {      // new canes cut and stacked at its foot
    const n = Math.ceil(pr * 5); ctx.save(); ctx.translate(bx + 12, by - 8); ctx.rotate(-0.35);
    for (let k = 0; k < n; k++) { ctx.fillStyle = k % 2 ? '#a8c050' : '#c8dc80'; ctx.fillRect(-8, -k * 1.8, 16, 1.6); ctx.fillStyle = '#5a7a20'; ctx.fillRect(-3, -k * 1.8, 0.8, 1.6); ctx.fillRect(4, -k * 1.8, 0.8, 1.6); }
    if (n >= 3) { ctx.fillStyle = '#c8823a'; ctx.fillRect(-1.2, -n * 1.8 + 0.6, 2, n * 1.8 + 0.8); } ctx.restore();
  } else if (kind === 'sugarpalm') drawPail(ctx, bx, by - 12, '#e8c890', pr, t, b.id);      // sap tapped from the flower stalk
};

// ---------------------------------------------------------------- the cove's animals
// Each takes the place of one of the meadow's and moves the same way (same arguments, same sizes), so the yards,
// pens, guards and pests need nothing new: in the cove the drawing simply calls these instead.
const GUINEA_COL = [['#4a4e5e', '#fbf6ea'], ['#5a5a6a', '#e8e2f0'], ['#8a8e9e', '#ffffff'], ['#3a3a44', '#d8d8e8']];
function guinea3d(ctx, x, y, yaw, ph, kind, peck, walk) {
  const C = GUINEA_COL[kind % GUINEA_COL.length], st = walk ? Math.sin(ph) : 0, bz = walk ? Math.abs(Math.cos(ph)) * 0.4 : 0, hd = peck || 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 4.2, 1.3); c3begin(yaw);
  for (const s of [-1, 1]) c3limb(s * 1, 0.2, 2.4, s * 1, 0.2 + s * st * 1.4, 0.4 + (s * st > 0 ? 0.6 : 0), 0.42, '#8a8a8a');
  c3ball(0, -0.3, 4.6 + bz, 3.6, 2.8, 3.1, C[0]);                                     // a round, hunched body
  for (const [dx, dy, dz] of [[-1.6, -1.6, 6.6], [1.4, -0.4, 7.1], [0, -2.6, 5.6], [-2.2, 0.8, 5.2], [2.1, -2.2, 4.7], [0.3, 1.2, 6.2]]) c3ball(dx, dy, dz + bz, 0.42, 0.42, 0.42, C[1], 0.6);   // white spots
  const hy = 2.6 + hd * 1.7 + st * 0.3, hz = 6.8 + bz - hd * 4.4;
  c3limb(0, 1.6, 5.6 + bz, 0, hy - 0.5, hz - 0.6, 0.85, '#3a3a44');
  c3ball(0, hy, hz, 1.25, 1.25, 1.35, '#e8eef6', 0.1);                                // a bare pale-blue head
  c3ball(0, hy - 0.3, hz + 1.5, 0.55, 0.45, 0.75, '#c89a3a', 0.12);                   // the bony casque
  c3ball(0, hy + 1.5, hz - 0.3, 0.6, 0.45, 0.4, '#e8c8a0', 0.2);
  for (const s of [-1, 1]) { c3ball(s * 0.55, hy + 1.1, hz - 1.1, 0.35, 0.35, 0.55, '#d8362a', 0.15); c3ball(s * 0.8, hy + 0.7, hz + 0.2, 0.3, 0.3, 0.34, DARK, 0.3); }
  c3paint(ctx); ctx.restore();
}
const BUFFALO_COL = [['#4a4a52', '#2e2e34'], ['#5e5650', '#3e3832'], ['#6a6670', '#46424a']];
function buffalo3d(ctx, x, y, yaw, ph, kind, graze, walk) {
  const C = BUFFALO_COL[kind % BUFFALO_COL.length], w = walk ? 1 : 0, gz = graze || 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 10.5, 2.7); c3begin(yaw);
  for (const f of [1, -1]) for (const s of [-1, 1]) {
    const p = ph + ((f > 0) === (s > 0) ? 0 : Math.PI), sw = Math.sin(p) * 1.6 * w, up = Math.cos(p) > 0 ? 0.6 * w : 0;
    c3limb(s * 2.7, f * 5.6, 5.4, s * 2.7, f * 5.6 + sw, 1.2 + up, 1.35, C[0]);
    c3ball(s * 2.7, f * 5.6 + sw, 0.9 + up, 1.4, 1.3, 1, '#1e1e22', 0.05);
  }
  c3ball(0, 0, 9, 9.4, 5, 5, C[0]);
  c3ball(0, 3.4, 12.6, 4.6, 3.6, 1.6, C[1], 2.5);                                     // a heavy hump of shoulder
  c3limb(0, -8.8, 10.6, 0, -10.2, 5.2 + Math.sin(ph * 0.5) * 0.6, 0.5, C[0]); c3ball(0, -10.3, 4.6, 0.8, 0.8, 1.1, C[1]);
  const hy = 10.6 + gz * 1.4, hz = 10.4 - gz * 6.6;
  c3limb(0, 7.4, 10, 0, hy - 1.4, hz + 0.2, 2.5, C[0]);
  c3ball(0, hy, hz, 3, 2.6, 2.7, C[0], 0.2);
  c3ball(0, hy + 2.6, hz - 1, 1.7, 1.8, 1.5, '#6a6a70', 0.4);
  for (const s of [-1, 1]) {
    c3limb(s * 2, hy - 0.4, hz + 1.8, s * 6.2, hy - 2.6, hz + 2.6, 0.95, '#cfc4ae', 0.3);      // great swept-back horns
    c3limb(s * 6.2, hy - 2.6, hz + 2.6, s * 6.8, hy - 4.6, hz + 0.8, 0.6, '#b8ac94', 0.3);
    c3ball(s * 3, hy - 0.4, hz + 0.4, 0.7, 1.3, 0.7, C[1], 0.25); c3ball(s * 1.5, hy + 1.8, hz + 0.6, 0.42, 0.42, 0.5, DARK, 0.5);
  }
  c3paint(ctx); ctx.restore();
}
function goose3d(ctx, x, y, yaw, t, swim) {
  const B = '#fbf8f0', bob = swim ? Math.sin(t * 2.2) * 0.5 : Math.abs(Math.sin(t * 9)) * 0.4, st = swim ? 0 : Math.sin(t * 9), z0 = swim ? 1.3 : 3.6;
  ctx.save(); ctx.translate(x, y);
  if (swim) { ctx.beginPath(); ctx.ellipse(0, 0, 8 + Math.sin(t * 2) * 0.6, 2.2, 0, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(230,255,250,0.6)'; ctx.lineWidth = 0.8; ctx.stroke(); } else shadow3(ctx, 5.6, 1.4);
  c3begin(yaw);
  if (!swim) for (const s of [-1, 1]) { c3limb(s * 1.1, 0, 2.4, s * 1.1, s * st * 1.2, 0.4, 0.5, '#f2902a'); c3ball(s * 1.1, s * st * 1.2 + 0.6, 0.3, 1.1, 0.9, 0.4, '#f2902a'); }
  c3ball(0, -0.4, z0 + bob, 4.8, 3.3, 3, B);
  c3ball(0, -4.2, z0 + 1.4 + bob, 1.6, 1.4, 1.3, '#e8e2d6');
  for (const s of [-1, 1]) c3ball(s * 2.7, -0.8, z0 + 0.7 + bob, 2.9, 0.9, 1.8, '#ece6da', 0.05);
  const hy = 3.4, hz = z0 + 6.4 + bob;
  c3limb(0, 2.6, z0 + 1.4 + bob, 0, hy - 0.2, hz - 1, 1.05, B);                      // a long neck
  c3ball(0, hy, hz, 1.7, 1.7, 1.6, B, 0.2);
  c3ball(0, hy + 2.1, hz - 0.4, 1.2, 0.8, 0.6, '#f2902a', 0.5); c3ball(0, hy + 1.2, hz + 0.6, 0.5, 0.5, 0.5, '#e8702a', 0.55);   // the knob above the bill
  for (const s of [-1, 1]) c3ball(s * 1, hy + 0.8, hz + 0.4, 0.32, 0.32, 0.38, DARK, 0.5);
  c3paint(ctx); ctx.restore();
}
function heron3d(ctx, x, y, yaw, t, flying) {
  const B = '#9aa8b8', W = '#6a7a8e', fz = flying ? Math.sin(t * 12) : 0;
  ctx.save(); ctx.translate(x, y); c3begin(flying ? yaw : (Math.cos(yaw) > 0 ? 0.9 : Math.PI - 0.9));
  if (!flying) for (const s of [-1, 1]) c3limb(s * 0.9, 0, 5.4, s * 0.9, 0.3, 0.2, 0.4, '#c8a050');
  c3ball(0, 0, flying ? 5 : 7, 2.6, 4, 2.6, B);
  for (const s of [-1, 1]) { if (flying) { c3limb(s * 2, 0, 6, s * 9.4, -0.4, 6 + fz * 4, 2, W); c3ball(s * 10.2, -0.8, 6 + fz * 4.6, 1.8, 2.6, 1, W); } else c3ball(s * 2.2, -0.8, 7.4, 1.2, 3.6, 2, W, 0.1); }
  const hy = flying ? 4.6 : 2, hz = flying ? 6 : 12.6;
  if (!flying) c3limb(0, 1.4, 8.6, 0, hy, hz - 1, 0.8, '#e8eef4');
  c3ball(0, hy, hz, 1.4, 1.6, 1.4, '#e8eef4', 0.3);
  c3limb(0, hy + 1, hz, 0, hy + 4.6, hz - 0.6, 0.35, '#e8b830', 0.5);                // a dagger of a bill
  c3limb(0, hy - 0.8, hz + 0.9, 0, hy - 3.2, hz + 0.4, 0.3, '#2a2a32', 0.1);          // the black head plume
  for (const s of [-1, 1]) c3ball(s * 0.75, hy + 0.7, hz + 0.3, 0.3, 0.3, 0.34, DARK, 0.5);
  c3paint(ctx); ctx.restore();
}
function peacock3d(ctx, x, y, yaw, t, mode) {
  const run = mode === 'run', lie = mode === 'lie', ph = t * 20, bz = run ? Math.abs(Math.sin(ph)) * 0.6 : 0, B = '#2a6ac8', G = '#2a9a6a';
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 7, 1.8); c3begin(yaw);
  if (!lie) for (const s of [-1, 1]) { const sw = run ? Math.sin(ph + (s > 0 ? 0 : Math.PI)) * 2 : 0; c3limb(s * 0.9, 0, 3.6 + bz, s * 0.9, sw, 0.3, 0.42, '#8a8a8a'); }
  const z0 = lie ? 2.2 : 4.6 + bz;
  // the long green train: fanned up when it stands its ground, trailing when it runs or rests
  if (!run && !lie) for (let k = 0; k < 7; k++) { const a = (k - 3) * 0.38, ex = Math.sin(a) * 9, ez = z0 + 2 + Math.cos(a) * 9; c3limb(0, -2, z0 + 1, ex, -3.4, ez, 1.3, G, -0.5); c3ball(ex, -3.4, ez, 1.5, 0.5, 1.5, '#e8c030', -0.4); c3ball(ex, -3.3, ez, 0.8, 0.4, 0.8, '#1a3a8a', -0.3); }
  else { c3limb(0, -2.4, z0 + 0.6, 0, -9, z0 - 1.4 + (lie ? 0 : 1), 1.6, G, -0.2); for (const k of [-1, 0, 1]) c3ball(k * 0.9, -6 - Math.abs(k) * 1.5, z0 - 0.6, 0.6, 0.4, 0.6, '#e8c030', 0.1); }
  c3ball(0, 0, z0, 2.8, 3.6, 2.6, B);
  const hy = 2.4, hz = z0 + 4.4;
  c3limb(0, 1.6, z0 + 1.2, 0, hy, hz - 0.6, 0.9, B);
  c3ball(0, hy, hz, 1.3, 1.3, 1.3, B, 0.2); c3ball(0, hy + 1.3, hz - 0.3, 0.5, 0.4, 0.35, '#c8b890', 0.4);
  for (const k of [-1, 0, 1]) { c3limb(k * 0.3, hy - 0.2, hz + 1, k * 0.7, hy - 0.4, hz + 2.6, 0.15, B, 0.2); c3ball(k * 0.7, hy - 0.4, hz + 2.7, 0.35, 0.35, 0.35, '#3a8ad8', 0.25); }
  for (const s of [-1, 1]) c3ball(s * 0.75, hy + 0.7, hz + 0.3, 0.3, 0.3, 0.34, DARK, 0.5);
  c3paint(ctx); ctx.restore();
}
function mongoose3d(ctx, x, y, yaw, t, mode) {
  const run = mode === 'run', sit = mode === 'sit', ph = t * 26, bz = run ? Math.abs(Math.sin(ph)) * 0.6 : 0, B = '#9a7a5a', E = '#6a5038';
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 6.6, 1.4); c3begin(yaw);
  if (sit) {                                                                             // up on its haunches, keeping watch
    for (const s of [-1, 1]) c3ball(s * 1.1, 0.6, 0.6, 1, 1.4, 0.6, E);
    c3ball(0, 0, 3.2, 2, 1.8, 3, B); c3ball(0, 0.4, 6, 1.7, 1.6, 2.2, B, 0.1);
    c3limb(0, -1.6, 0.8, 3, -3, 0.6, 0.9, E);
  } else {
    for (const f of [1, -1]) for (const s of [-1, 1]) { const p = ph + (f > 0 ? 0 : Math.PI * 0.9), sw = run ? Math.sin(p) * 2 : 0; c3limb(s * 1.2, f * 3.2, 2.6 + bz, s * 1.2, f * 3.2 + sw, 0.5 + (run && Math.cos(p) > 0 ? 0.8 : 0), 0.65, E); }
    c3ball(0, 0, 3.2 + bz, 5.6, 1.9, 1.9, B);
    c3limb(0, -5, 3 + bz, 0, -9.6, 1.8 + bz + Math.sin(t * 5) * 0.4, 1, B); c3ball(0, -10, 1.6 + bz, 0.7, 0.7, 0.7, E);
  }
  const hy = sit ? 1.2 : 5.6, hz = (sit ? 9 : 4.2) + bz * 0.5;
  c3ball(0, hy, hz, 1.7, 1.9, 1.6, B, 0.2);
  c3ball(0, hy + 1.8, hz - 0.3, 0.6, 0.6, 0.5, '#3a2a1a', 0.4);
  for (const s of [-1, 1]) { c3ball(s * 1.2, hy - 0.4, hz + 1.1, 0.5, 0.5, 0.5, E, 0.25); c3ball(s * 0.9, hy + 1, hz + 0.4, 0.3, 0.3, 0.34, DARK, 0.5); }
  c3paint(ctx); ctx.restore();
}
function crab3d(ctx, x, y, yaw, t, moving, eating) {
  const ph = t * 32, st = moving ? Math.sin(ph) : 0, nip = eating ? Math.abs(Math.sin(t * 10)) : 0, B = '#d8502a';
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 4.6, 1.3); c3begin(yaw + Math.PI / 2);          // crabs walk sideways
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const ly = -1.2 + k * 1.2, sw = st * (k % 2 ? 0.6 : -0.6); c3limb(s * 2, ly, 1.6, s * 3.8, ly + sw, 0.2, 0.32, '#b8401e'); }
  c3ball(0, 0, 1.8, 2.8, 2.2, 1.3, B);
  for (const s of [-1, 1]) { c3limb(s * 1.6, 1.8, 1.9, s * 2.2, 3.4, 2.4 + nip * 0.8, 0.45, '#c8461e'); c3ball(s * 2.2, 3.6, 2.6 + nip * 0.8, 1.1, 0.9, 0.8, '#e8682a', 0.2); }
  for (const s of [-1, 1]) { c3limb(s * 0.7, 1.4, 2.4, s * 0.8, 1.6, 3.6, 0.18, '#b8401e', 0.3); c3ball(s * 0.8, 1.6, 3.8, 0.35, 0.35, 0.4, DARK, 0.4); }
  c3paint(ctx); ctx.restore();
}
function monkey3d(ctx, x, y, yaw, t, moving) {
  const hop = moving ? Math.abs(Math.sin(t * 12)) * 2.2 : 0, sw = Math.sin(t * 3) * 0.6, B = '#8a5a34', L = '#e8c8a0';
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 5, 1.4); c3begin(yaw);
  for (const f of [1, -1]) for (const s of [-1, 1]) c3limb(s * 1.3, f * 1.6, 2.6 + hop, s * 1.4, f * 1.9, 0.4 + hop * 0.5, 0.55, B);
  c3ball(0, 0, 3.6 + hop, 2.4, 2.8, 2.6, B); c3ball(0, 1, 3.4 + hop, 1.4, 1.6, 1.8, L, 0.6);
  c3limb(0, -2.6, 3.4 + hop, -0.6, -5.4, 6 + hop + sw, 0.45, B); c3limb(-0.6, -5.4, 6 + hop + sw, 0.6, -4.4, 8 + hop + sw, 0.45, B);     // a tail with a curl in it
  const hy = 2.4, hz = 6.8 + hop;
  c3ball(0, hy, hz, 1.9, 1.8, 1.8, B, 0.2); c3ball(0, hy + 1.3, hz - 0.2, 1.2, 0.8, 1.1, L, 0.4);
  for (const s of [-1, 1]) { c3ball(s * 1.9, hy, hz + 0.2, 0.7, 0.4, 0.75, L, 0.25); c3ball(s * 0.6, hy + 1.7, hz + 0.3, 0.3, 0.3, 0.34, DARK, 0.5); }
  c3paint(ctx); ctx.restore();
}
const PARROT_COL = { '#c8563a': '#e8302a', '#5a86c8': '#2a78e8', '#e2b23a': '#f2c020', '#7a6a58': '#2aa84a', '#4a9a7a': '#1ab8a8' };
function parrot3d(ctx, x, y, yaw, flap, col, peck) {
  const D = shade(col, -0.25), fz = flap == null ? 0 : Math.sin(flap), hd = peck ? 1 : 0, wing = col === '#e8302a' ? '#2a78e8' : col === '#2a78e8' ? '#f2c020' : '#2aa84a';
  ctx.save(); ctx.translate(x, y); c3begin(yaw);
  if (flap == null) for (const s of [-1, 1]) c3limb(s * 0.7, 0, 1.4, s * 0.7, 0.3, 0.2, 0.32, '#5a5a5a');
  c3ball(0, 0, 3, 2.2, 2, 2.6, col);
  c3limb(0, -1.8, 2.6, 0, -6.6, flap == null ? 1 : 2.2, 0.75, wing);                  // a long tail
  for (const s of [-1, 1]) { if (flap == null) c3ball(s * 1.5, -0.4, 3, 1.6, 0.5, 1.8, wing, 0.05); else c3limb(s * 1.3, 0, 3.4, s * 5.6, -0.4, 3.6 + fz * 3, 1.1, wing); }
  const hy = 1.6 + hd, hz = 5.4 - hd * 2.4;
  c3ball(0, hy, hz, 1.5, 1.5, 1.5, col, 0.2);
  c3ball(0, hy + 1.4, hz - 0.5, 0.7, 0.6, 0.8, '#3a3a3a', 0.5);                        // a hooked beak
  for (const s of [-1, 1]) { c3ball(s * 0.9, hy + 0.6, hz + 0.3, 0.45, 0.45, 0.45, '#ffffff', 0.4); c3ball(s * 1, hy + 0.75, hz + 0.3, 0.25, 0.25, 0.28, DARK, 0.5); }
  c3paint(ctx); ctx.restore();
}
function jewelbee3d(ctx, x, y, t) {
  const w = Math.sin(t * 60);
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = 0.6; shadeBlit(ctx, SHEET, '#eefcff', -1, -2.4 - w * 0.5, 1.8, 1.1); shadeBlit(ctx, SHEET, '#eefcff', 1, -2.4 + w * 0.5, 1.8, 1.1); ctx.globalAlpha = 1;
  c3begin(0.5);
  c3ball(0, -1.1, 0, 1.3, 1.1, 1.1, '#1a8a5a'); c3ball(0, 0, 0, 1.2, 1.2, 1.2, '#2ad88a', 0.1); c3ball(0, 1.1, 0.1, 0.9, 0.9, 0.9, '#1a6a5a', 0.2);
  c3paint(ctx); ctx.restore();
}
// in the cove the drawing calls these instead
const _cove8 = (cove, meadow) => function () { return (WORLD === 'cove' ? cove : meadow).apply(this, arguments); };
hen3d = _cove8(guinea3d, hen3d); cow3d = _cove8(buffalo3d, cow3d);
duck3d = _cove8(goose3d, duck3d); owl3d = _cove8(heron3d, owl3d); dog3d = _cove8(peacock3d, dog3d); cat3d = _cove8(mongoose3d, cat3d);
mouse3d = _cove8(crab3d, mouse3d); squirrel3d = _cove8(monkey3d, squirrel3d); bee3d = _cove8(jewelbee3d, bee3d);
const _bird8 = bird3d;
bird3d = function (ctx, x, y, yaw, flap, col, peck) { if (WORLD === 'cove') parrot3d(ctx, x, y, yaw, flap, PARROT_COL[col] || col, peck); else _bird8(ctx, x, y, yaw, flap, col, peck); };

// ---------------------------------------------------------------- the cart, pulled by a giant tortoise
const _cart8 = drawCart;
drawCart = function (ctx, c, t) {
  if (WORLD !== 'cove') return _cart8(ctx, c, t);
  const mv = c.moving, ph = c.bob * 9, keys = Object.keys(c.load);
  ctx.save(); ctx.translate(c.x - c.face * 2, c.y + 5); ctx.scale(c.face, 1);
  ell(ctx, -1, 1, 27, 3.4, 'rgba(20,30,10,0.25)');
  ctx.beginPath(); ctx.moveTo(-8, -10); ctx.lineTo(6, -9); ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 1.7; ctx.stroke();
  rrect(ctx, -27, -18, 20, 10.5, 1.6); ctx.fillStyle = '#c8a060'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();       // a bamboo cart
  for (const x of [-25, -20, -15, -10]) { ctx.beginPath(); ctx.moveTo(x, -18); ctx.lineTo(x, -7.5); ctx.strokeStyle = rgba('#6a7a20', 0.7); ctx.lineWidth = 0.6; ctx.stroke(); }
  for (let k = 0; k < Math.min(2, keys.length); k++) if (ART.icons[keys[k]]) drawSprite(ctx, ART.icons[keys[k]], -21.5 + k * 8.5, -19 - (keys.length > 2 ? 1 : 0), 0.44);
  if (keys.length > 2) { rrect(ctx, -25, -22, 16, 5, 2); ctx.fillStyle = '#e6d8b0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.6; ctx.stroke(); }
  const wr = 5.6, wa = mv ? ph * 0.5 : 0;
  ctx.beginPath(); ctx.arc(-17, -4.6, wr, 0, 6.29); ctx.fillStyle = '#9a7848'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.beginPath(); for (let k = 0; k < 4; k++) { const a = wa + k * Math.PI / 4; ctx.moveTo(-17 - Math.cos(a) * wr, -4.6 - Math.sin(a) * wr); ctx.lineTo(-17 + Math.cos(a) * wr, -4.6 + Math.sin(a) * wr); } ctx.strokeStyle = rgba(INK, 0.7); ctx.lineWidth = 0.6; ctx.stroke();
  ell(ctx, -17, -4.6, 1.5, 1.5, '#5a3a22');
  // the tortoise: slow, steady, a domed shell
  const st = mv ? Math.sin(ph * 0.6) : 0;
  ctx.fillStyle = '#8a8a6a'; ctx.strokeStyle = INK; ctx.lineWidth = 0.7;
  for (const [lx, o] of [[3, st], [7, -st], [15, -st], [19, st]]) { rrect(ctx, lx - 1.8 + o, -6, 3.6, 6.4, 1.5); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(20, -8); ctx.quadraticCurveTo(25, -10 + st * 0.5, 25.5, -14); ctx.lineTo(28.5, -14); ctx.quadraticCurveTo(29, -8, 21, -5); ctx.closePath(); ctx.fillStyle = '#8a8a6a'; ctx.fill(); ctx.stroke();
  ell(ctx, 28.4, -15.4, 3.6, 2.8, '#8a8a6a', INK, 0.7); ell(ctx, 29.6, -16.2, 0.5, 0.5, DARK);
  ctx.beginPath(); ctx.moveTo(0, -5); ctx.quadraticCurveTo(1, -21, 11, -22); ctx.quadraticCurveTo(21, -21, 22, -5); ctx.closePath();
  ctx.fillStyle = lgrad(ctx, 0, -22, 0, -5, ['#a88a5a', '#7a6038', '#5a4426']); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = rgba('#3a2a14', 0.7); ctx.lineWidth = 0.7;
  ctx.beginPath(); ctx.moveTo(6, -19); ctx.lineTo(8.5, -12); ctx.lineTo(13.5, -12); ctx.lineTo(16, -19); ctx.moveTo(8.5, -12); ctx.lineTo(7.4, -5.5); ctx.moveTo(13.5, -12); ctx.lineTo(14.6, -5.5); ctx.moveTo(2.6, -11); ctx.lineTo(8.5, -12); ctx.moveTo(13.5, -12); ctx.lineTo(19.4, -11); ctx.stroke();
  ctx.fillStyle = '#b5573f'; ctx.fillRect(9.4, -23, 3.2, 2);
  ctx.restore();
};

// ---------------------------------------------------------------- the houses of the cove's guards and bees, and its Wonders
// Same size and same perch as the meadow's, so the heron, peacock and mongoose come and go from the same spots.
const COVE_DRAW = {
  // ---- the cove's three Wonders (the same work and the same reward as the meadow's, but its own buildings)
  w_clock(g) {                                    // a striped lighthouse on a heap of sea rocks
    for (const [x, y, rx, ry, c] of [[-40, -6, 22, 10, '#6a6a72'], [38, -5, 24, 9, '#5e5e68'], [0, -8, 34, 13, '#7a7a82'], [-58, -2, 12, 6, '#55555e'], [58, -2, 11, 5, '#6a6a72']]) { ell(g, x, y, rx, ry, c, INK, 0.9); ell(g, x - rx * 0.3, y - ry * 0.45, rx * 0.4, ry * 0.25, rgba('#ffffff', 0.18)); }
    for (const [x, w] of [[-66, 12], [-22, 10], [30, 12], [66, 9]]) { g.beginPath(); g.ellipse(x, 1, w, 2.2, 0, 0, Math.PI * 2); g.fillStyle = rgba('#f4fffc', 0.85); g.fill(); }
    const tower = () => { g.beginPath(); g.moveTo(-27, -12); g.lineTo(-15, -148); g.lineTo(15, -148); g.lineTo(27, -12); g.closePath(); };
    g.save(); tower(); g.clip();
    for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#f6f0e4' : '#d8402e'; g.fillRect(-30, -12 - (k + 1) * 23, 60, 23); }
    g.fillStyle = lgrad(g, -27, 0, 27, 0, [rgba('#ffffff', 0.22), rgba('#ffffff', 0), rgba('#1a0a08', 0.3)]); g.fillRect(-30, -150, 60, 140);
    g.restore(); tower(); stroke(g, INK, 1.1);
    rrect(g, -7, -36, 14, 24, 7); g.fillStyle = '#3a5a7a'; g.fill(); stroke(g, INK, 0.9); ell(g, 4, -23, 1.2, 1.2, '#f2c23a', INK, 0.3);
    for (const [x, y] of [[-3, -66], [5, -94], [-2, -122]]) { rrect(g, x - 3.4, y - 6, 6.8, 11, 3.4); g.fillStyle = '#ffe9a0'; g.fill(); stroke(g, INK, 0.8); }
    g.fillStyle = '#4a4a52'; g.fillRect(-23, -152, 46, 5); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-23, -152, 46, 5);       // the gallery
    for (let x = -22; x <= 22; x += 5.5) { g.beginPath(); g.moveTo(x, -152); g.lineTo(x, -162); stroke(g, INK, 0.8); }
    g.beginPath(); g.moveTo(-23, -162); g.lineTo(23, -162); stroke(g, INK, 1.1);
    g.fillStyle = lgrad(g, -11, 0, 11, 0, ['#fff6c0', '#ffe070', '#f2c23a']); g.fillRect(-11, -176, 22, 24); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-11, -176, 22, 24);
    for (const x of [-4, 4]) { g.beginPath(); g.moveTo(x, -176); g.lineTo(x, -152); stroke(g, rgba(INK, 0.7), 0.7); }
    g.beginPath(); g.moveTo(-15, -176); g.quadraticCurveTo(-12, -194, 0, -197); g.quadraticCurveTo(12, -194, 15, -176); g.closePath(); g.fillStyle = lgrad(g, -14, -196, 14, -176, ['#e8503a', '#a82a20']); g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.moveTo(0, -197); g.lineTo(0, -204); stroke(g, INK, 1.3); ell(g, 0, -204, 2, 2, '#f2c23a', INK, 0.5);
    for (let k = 0; k < 5; k++) leaf(g, 50 + k * 2, -10, -2.2 + k * 0.35, 16, 3.2, k % 2 ? '#3f8a3c' : '#5aa040', false);
    g.save(); g.translate(-52, -12); g.rotate(-0.3); ell(g, 0, 0, 7, 5, '#e8b0a0', INK, 0.7); for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(0, 4); g.lineTo(-5 + k * 2.5, -4); stroke(g, rgba('#a85a4a', 0.7), 0.5); } g.restore();      // a big shell
  },
  w_hall(g) {                                     // a great thatched canoe house, an outrigger drawn up in front
    planks(g, -68, -12, 136, 12, '#a8743e', false);
    for (const x of [-64, -38, 38, 64]) { g.fillStyle = '#6a4426'; g.fillRect(x - 2.6, -12, 5.2, 14); g.strokeStyle = INK; g.lineWidth = 0.7; g.strokeRect(x - 2.6, -12, 5.2, 14); }
    g.fillStyle = '#2a1c12'; g.fillRect(-58, -62, 116, 50);
    for (const [x0, x1] of [[-58, -26], [26, 58]]) {          // woven walls either side of the open front
      g.fillStyle = '#d8b878'; g.fillRect(x0, -62, x1 - x0, 50); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(x0, -62, x1 - x0, 50);
      g.strokeStyle = rgba('#8a6a32', 0.6); g.lineWidth = 0.6; for (let y = -58; y < -14; y += 5) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
      g.fillStyle = '#c8402e'; g.fillRect(x0, -42, x1 - x0, 7); g.fillStyle = '#fbf3df'; for (let x = x0 + 2; x < x1 - 2; x += 6) { g.beginPath(); g.moveTo(x, -35.6); g.lineTo(x + 3, -41.4); g.lineTo(x + 6, -35.6); g.closePath(); g.fill(); }
    }
    for (const x of [-26, 26]) { g.fillStyle = '#8a5a32'; g.fillRect(x - 3, -64, 6, 52); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(x - 3, -64, 6, 52); for (const y of [-54, -40, -26]) { g.fillStyle = '#c8402e'; g.fillRect(x - 3, y, 6, 3); } }
    g.save(); g.translate(0, -30); g.beginPath(); g.moveTo(-20, 8); g.quadraticCurveTo(0, 16, 20, 8); g.lineTo(22, 0); g.quadraticCurveTo(0, 6, -22, 0); g.closePath(); g.fillStyle = '#7a4a26'; g.fill(); stroke(g, INK, 0.7); g.restore();     // a second hull on its rack inside
    // the roof: a saddle of thatch swept up to a horn at either end
    const roof = () => { g.beginPath(); g.moveTo(-80, -56); g.quadraticCurveTo(-74, -110, -62, -156); g.quadraticCurveTo(0, -108, 62, -156); g.quadraticCurveTo(74, -110, 80, -56); g.closePath(); };
    roof(); g.fillStyle = lgrad(g, 0, -156, 0, -56, ['#f0d488', '#d0a850', '#a07a32']); g.fill();
    g.save(); roof(); g.clip(); g.strokeStyle = rgba('#7a5a22', 0.5); g.lineWidth = 0.7;
    for (let y = -66; y > -150; y -= 9) { g.beginPath(); g.moveTo(-82, y); g.quadraticCurveTo(0, y + 14, 82, y); g.stroke(); }
    for (let x = -76; x <= 76; x += 6) { g.beginPath(); g.moveTo(x, -56); g.lineTo(x * 0.98, -62); g.stroke(); }
    g.restore(); roof(); stroke(g, INK, 1.1);
    g.beginPath(); g.moveTo(-62, -156); g.quadraticCurveTo(0, -108, 62, -156); stroke(g, '#6a4426', 3); g.beginPath(); g.moveTo(-62, -156); g.quadraticCurveTo(0, -108, 62, -156); stroke(g, '#c8402e', 1.4);
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 58, -150); g.lineTo(s * 70, -178); g.moveTo(s * 66, -150); g.lineTo(s * 54, -176); stroke(g, INK, 3); g.beginPath(); g.moveTo(s * 58, -150); g.lineTo(s * 70, -178); g.moveTo(s * 66, -150); g.lineTo(s * 54, -176); stroke(g, '#c8402e', 1.6); }
    g.beginPath(); g.moveTo(-80, -56); g.lineTo(80, -56); stroke(g, '#6a4426', 3.4); g.beginPath(); g.moveTo(-80, -56); g.lineTo(80, -56); stroke(g, INK, 0.7);
    for (const x of [-74, 74]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, -50); stroke(g, INK, 3); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, -50); stroke(g, '#8a5a32', 1.7); g.beginPath(); g.moveTo(x - 4, -50); g.lineTo(x + 4, -50); g.lineTo(x + 2.4, -44); g.lineTo(x - 2.4, -44); g.closePath(); g.fillStyle = '#4a4a52'; g.fill(); stroke(g, INK, 0.7); }   // torch posts
    // the outrigger
    g.beginPath(); g.moveTo(-52, -6); g.quadraticCurveTo(-58, -14, -62, -22); g.quadraticCurveTo(-50, -12, -40, -11); g.lineTo(40, -11); g.quadraticCurveTo(52, -12, 62, -22); g.quadraticCurveTo(58, -12, 50, -4); g.quadraticCurveTo(0, 2, -52, -6); g.closePath();
    g.fillStyle = lgrad(g, 0, -14, 0, 0, ['#e85a3a', '#b03424']); g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.moveTo(-46, -8); g.quadraticCurveTo(0, -3, 46, -8); stroke(g, '#fbf3df', 1.6);
    for (const x of [-22, 22]) { g.beginPath(); g.moveTo(x, -10); g.lineTo(x + 3, 5); stroke(g, INK, 2.6); g.beginPath(); g.moveTo(x, -10); g.lineTo(x + 3, 5); stroke(g, '#a8743e', 1.4); }
    rrect(g, -34, 3, 74, 4.6, 2.3); g.fillStyle = '#d8b878'; g.fill(); stroke(g, INK, 0.8);
    g.save(); g.translate(48, -12); g.rotate(0.5); g.fillStyle = '#a8743e'; g.fillRect(-0.9, -30, 1.8, 30); ell(g, 0, -33, 3.4, 7, '#c8945a', INK, 0.6); g.restore();
  },
  w_dome(g) {                                     // a stepped temple of old stone, a golden sun on top
    const col = ['#b8ac90', '#c0b498', '#c8bca0', '#d0c4a8', '#d8ccb0'];
    for (let k = 0; k < 5; k++) { const w = 72 - k * 12, y = -(k + 1) * 24; stoneWall(g, -w, y, w * 2, 24, col[k]); g.fillStyle = rgba('#3a2e1e', 0.22); g.fillRect(-w, y + 20, w * 2, 4); g.fillStyle = rgba('#ffffff', 0.2); g.fillRect(-w, y, w * 2, 2.4); g.strokeStyle = INK; g.lineWidth = 1; g.strokeRect(-w, y, w * 2, 24); }
    g.beginPath(); g.moveTo(-15, 0); g.lineTo(-10, -120); g.lineTo(10, -120); g.lineTo(15, 0); g.closePath(); g.fillStyle = '#e4dac0'; g.fill(); stroke(g, INK, 0.9);      // the stair up the middle
    g.strokeStyle = rgba('#6a5a3a', 0.6); g.lineWidth = 0.7; for (let y = -6; y > -120; y -= 6) { const w = 15 + y / 24; g.beginPath(); g.moveTo(-w, y); g.lineTo(w, y); g.stroke(); }
    for (const x of [-15, 15]) { g.fillStyle = '#a89a7a'; g.fillRect(x - 2.4, -5, 4.8, 5); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(x - 2.4, -5, 4.8, 5); }
    for (const s of [-1, 1]) for (const [k, dx] of [[0, 50], [1, 40], [2, 30]]) { const x = s * dx, y = -k * 24 - 12; g.fillStyle = '#8a7a5a'; g.fillRect(x - 5, y - 6, 10, 12); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(x - 5, y - 6, 10, 12); g.beginPath(); g.moveTo(x - 3, y + 3); g.lineTo(x - 3, y - 3); g.lineTo(x + 3, y - 3); g.lineTo(x + 3, y + 1); g.lineTo(x, y + 1); stroke(g, '#d8ccb0', 0.9); }   // carved panels
    // the shrine on top
    for (const x of [-16, 16]) { g.fillStyle = '#c0b498'; g.fillRect(x - 3.4, -146, 6.8, 26); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(x - 3.4, -146, 6.8, 26); }
    g.fillStyle = '#2a2018'; g.fillRect(-12.6, -142, 25.2, 22);
    g.fillStyle = '#a89a7a'; g.fillRect(-22, -152, 44, 7); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-22, -152, 44, 7);
    g.fillStyle = '#c8402e'; for (let x = -19; x < 18; x += 6) g.fillRect(x, -150.4, 3, 3.6);
    // the sun
    g.save(); g.translate(0, -174);
    g.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, r0 = 15, r1 = k % 2 ? 21 : 25; g.moveTo(Math.cos(a - 0.14) * r0, Math.sin(a - 0.14) * r0); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.lineTo(Math.cos(a + 0.14) * r0, Math.sin(a + 0.14) * r0); }
    g.fillStyle = '#f2c23a'; g.fill(); stroke(g, INK, 0.8);
    ell(g, 0, 0, 16, 16, '#f6cc40', INK, 1.1); g.beginPath(); g.arc(0, 0, 16, 0, Math.PI * 2); g.fillStyle = rgrad(g, 0, 0, 16, ['#fff4b0', '#f6cc40', '#c8902a'], -5, -6); g.fill(); stroke(g, INK, 1.1);
    g.beginPath(); g.arc(0, 0, 10.5, 0, Math.PI * 2); stroke(g, rgba('#8a5a14', 0.7), 0.9);
    g.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; g.moveTo(Math.cos(a) * 4, Math.sin(a) * 4); g.quadraticCurveTo(Math.cos(a + 0.4) * 7, Math.sin(a + 0.4) * 7, Math.cos(a + 0.3) * 10, Math.sin(a + 0.3) * 10); } stroke(g, rgba('#8a5a14', 0.7), 0.8);
    ell(g, 0, 0, 3.4, 3.4, '#fff4b0', rgba('#8a5a14', 0.8), 0.7);
    g.restore();
    for (const x of [-58, 58]) { g.beginPath(); g.moveTo(x - 7, -36); g.quadraticCurveTo(x, -26, x + 7, -36); g.closePath(); g.fillStyle = '#5a5a62'; g.fill(); stroke(g, INK, 0.8); g.fillStyle = '#4a4a52'; g.fillRect(x - 1.4, -29, 2.8, 5); }      // braziers on the first step
    for (const [x, y, a] of [[-70, -4, -2.3], [-64, -2, -1.9], [68, -3, -0.9], [62, -2, -1.3], [-46, -26, -2], [40, -50, -1]]) leaf(g, x, y, a, 15, 3.6, '#3f8a3c', false);
    g.strokeStyle = '#4f9a3a'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(34, -96); g.quadraticCurveTo(40, -80, 36, -62); g.quadraticCurveTo(46, -54, 44, -36); g.stroke();
    for (const [x, y] of [[38, -84], [36, -68], [44, -48]]) leaf(g, x, y, 0.4, 6, 2.6, '#5aa040', false);
  },
  owlbox(g) {                                     // a heron's stick nest on a tall bamboo pole
    for (const x of [-2, 2]) { g.fillStyle = lgrad(g, x - 1.5, 0, x + 1.5, 0, ['#c8dc80', '#88a83c']); g.fillRect(x - 1.5, -96, 3, 90); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(x - 1.5, -96, 3, 90); for (let y = -88; y < -6; y += 12) { g.beginPath(); g.moveTo(x - 1.6, y); g.lineTo(x + 1.6, y); stroke(g, '#5a7a20', 0.9); } }
    g.beginPath(); g.ellipse(0, -96, 17, 6, 0, 0, Math.PI * 2); g.fillStyle = '#8a6a3e'; g.fill(); stroke(g, INK, 0.9);
    const r = mulberry(61); for (let k = 0; k < 22; k++) { const a = r() * 6.28, x = Math.cos(a) * 15, y = -96 + Math.sin(a) * 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 12, y + (r() - 0.5) * 4); stroke(g, k % 2 ? '#6a4a2a' : '#a88a5a', 1); }
    g.beginPath(); g.ellipse(0, -98, 10, 3.2, 0, 0, Math.PI * 2); g.fillStyle = '#5a4026'; g.fill();
    g.beginPath(); g.moveTo(-6, -8); g.lineTo(-2, -18); g.moveTo(6, -8); g.lineTo(2, -18); stroke(g, '#6a5a2a', 1.3);
  },
  doghouse(g) {                                   // a peacock's perch: a crossbar under a little thatched shade
    for (const x of [-14, 14]) { g.fillStyle = '#8a5a32'; g.fillRect(x - 1.6, -40, 3.2, 34); g.strokeStyle = INK; g.lineWidth = 0.7; g.strokeRect(x - 1.6, -40, 3.2, 34); }
    rrect(g, -18, -24, 36, 3.4, 1.4); g.fillStyle = '#a8743e'; g.fill(); stroke(g, INK, 0.8);
    g.beginPath(); g.moveTo(-22, -38); g.quadraticCurveTo(0, -58, 22, -38); g.lineTo(20, -36); g.quadraticCurveTo(0, -46, -20, -36); g.closePath();
    g.fillStyle = lgrad(g, 0, -52, 0, -36, ['#e8c878', '#c8a050', '#9a7a32']); g.fill(); stroke(g, INK, 1);
    for (let k = 0; k < 11; k++) { const x = -19 + k * 3.8; g.beginPath(); g.moveTo(x, -37 - Math.sin((k / 10) * Math.PI) * 5); g.lineTo(x + 0.6, -34.6); stroke(g, '#a8803a', 0.8); }
    ell(g, 0, -7, 10, 2.6, '#d8c890', INK, 0.6); for (let k = 0; k < 6; k++) ell(g, -6 + k * 2.4, -7.4, 0.8, 0.6, '#b8903a');        // a scatter of grain
    for (let k = 0; k < 3; k++) { g.save(); g.translate(20 - k * 1.6, -6); g.rotate(-0.5 + k * 0.3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -9); stroke(g, '#4a8a5a', 0.6); ell(g, 0, -9.5, 1.6, 2, '#2a9a6a', INK, 0.4); ell(g, 0, -9.5, 0.7, 0.9, '#1a3a8a'); g.restore(); }    // dropped tail feathers
  },
  cattree(g) {                                    // a mongoose den: a burrow under a pile of rocks and an old log
    g.beginPath(); g.moveTo(-20, -4); g.quadraticCurveTo(-18, -30, 0, -32); g.quadraticCurveTo(18, -30, 20, -4); g.closePath(); g.fillStyle = lgrad(g, 0, -32, 0, -4, ['#b8a07a', '#8a7454', '#5a4a34']); g.fill(); stroke(g, INK, 1);
    for (const [x, y, rx, ry, c] of [[-12, -10, 7, 5.6, '#6a6a70'], [11, -9, 8, 6, '#5a5a62'], [-3, -26, 7, 5, '#7a7a80'], [8, -24, 5, 4, '#6a6a70']]) { ell(g, x, y, rx, ry, c, INK, 0.8); ell(g, x - rx * 0.3, y - ry * 0.4, rx * 0.4, ry * 0.25, rgba('#ffffff', 0.2)); }
    g.beginPath(); g.ellipse(0, -10, 6, 5.4, 0, Math.PI, 0); g.lineTo(6, -6); g.lineTo(-6, -6); g.closePath(); g.fillStyle = '#1e140c'; g.fill(); stroke(g, INK, 0.8);
    g.save(); g.translate(-14, -36); g.rotate(0.25); rrect(g, -12, -3.4, 26, 6.8, 3.2); g.fillStyle = lgrad(g, 0, -3.4, 0, 3.4, ['#a8805a', '#7a5a3a']); g.fill(); stroke(g, INK, 0.8); ell(g, 14, 0, 2.2, 3.4, '#d8b888', INK, 0.6); g.restore();
    for (let k = 0; k < 4; k++) leaf(g, 16 + k * 1.5, -6, -1.2 - k * 0.3, 10, 2.4, '#4f9a3a', false);
  },
  hive(g) {                                       // a hollowed log on two stones, where the jewel bees have moved in
    for (const x of [-11, 9]) ell(g, x, -6, 5, 3.6, '#6a6a70', INK, 0.7);
    g.save(); g.translate(0, -18);
    rrect(g, -17, -10, 34, 20, 9); g.fillStyle = lgrad(g, 0, -10, 0, 10, ['#a8805a', '#8a6440', '#5a4028']); g.fill(); stroke(g, INK, 1);
    g.strokeStyle = rgba('#3a2814', 0.55); g.lineWidth = 0.7; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-13 + k * 2, -9 + k * 5); g.lineTo(11 - k, -9 + k * 5 + 1); g.stroke(); }
    ell(g, 16, 0, 4.6, 9.6, '#d8b888', INK, 0.8); for (let k = 1; k < 4; k++) { g.beginPath(); g.ellipse(16, 0, k * 1.2, k * 2.6, 0, 0, Math.PI * 2); stroke(g, rgba('#8a6a3a', 0.7), 0.5); }
    ell(g, -4, 2, 2.6, 1.6, '#1e140c', INK, 0.5);
    g.restore();
    for (let k = 0; k < 5; k++) leaf(g, -18 + k * 2, -4, -2.4 + k * 0.2, 8, 2.2, k % 2 ? '#3f8a3c' : '#5aa040', false);
    for (const [x, y] of [[6, -34], [-8, -36], [2, -40]]) { ell(g, x, y, 1.5, 1.1, '#2ad88a', INK, 0.4); ell(g, x - 0.8, y - 1, 1, 0.6, rgba('#e8fbff', 0.8)); }
  },
};
// every place but the meadow keeps its own drawings here (the ridge adds its own in fx9.js)
const PLACE_DRAW = { cove: COVE_DRAW };
const _bs8 = buildingSprite;
buildingSprite = function (type) {
  const D = PLACE_DRAW[WORLD];
  if (!D || !D[type]) return _bs8(type);
  const key = 'b' + WORLD + '_' + type;
  if (ART.sprites[key]) return ART.sprites[key];
  const def = BUILDINGS[type], W = def.w * T, Hh = Math.max(124, def.h * T + 64);
  return ART.sprites[key] = makeSprite(W + 20, Hh, (W + 20) / 2, Hh - 6, D[type], { edge: 1.6 });
};
WORLD_HOOKS.push(() => { if (typeof bURL !== 'undefined') for (const w in PLACE_DRAW) for (const t in PLACE_DRAW[w]) delete bURL[t]; });

// ---------------------------------------------------------------- the cove's Wonders at work
// The lighthouse lamp sweeps at night, the canoe house's torches burn, and the sun on the temple glows by day.
const WONDER_LIVE = {
  cove: {
    w_clock(ctx, bx, by, t, night) {
      const ly = by - 164, a = t * 0.9;
      if (night > 0.05) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (const s of [1, -1]) {
          const c = Math.cos(a) * s, len = 26 + Math.abs(c) * 150, wd = 9 + (1 - Math.abs(c)) * 22, al = (0.1 + 0.26 * Math.abs(c)) * night;
          const gr = ctx.createLinearGradient(bx, ly, bx + c * len, ly); gr.addColorStop(0, `rgba(255,240,170,${al.toFixed(3)})`); gr.addColorStop(1, 'rgba(255,240,170,0)');
          ctx.beginPath(); ctx.moveTo(bx, ly - 3); ctx.lineTo(bx + Math.sign(c || 1) * len, ly - wd); ctx.lineTo(bx + Math.sign(c || 1) * len, ly + wd); ctx.lineTo(bx, ly + 3); ctx.closePath(); ctx.fillStyle = gr; ctx.fill();
        }
        const gl = ctx.createRadialGradient(bx, ly, 1, bx, ly, 30); gl.addColorStop(0, `rgba(255,236,150,${(0.55 * night).toFixed(3)})`); gl.addColorStop(1, 'rgba(255,236,150,0)'); ctx.fillStyle = gl; ctx.fillRect(bx - 30, ly - 30, 60, 60);
        ctx.restore();
      } else { const x = bx + Math.cos(a) * 8; ctx.globalAlpha = 0.75; ctx.fillStyle = '#fffbe0'; ctx.fillRect(x - 1.2, ly - 9, 2.4, 18); ctx.globalAlpha = 1; }      // by day the lens just turns
    },
    w_hall(ctx, bx, by, t, night) {
      for (const sx of [-74, 74]) flame(ctx, bx + sx, by - 50, t + sx, 0.42 + night * 0.14);
      if (night > 0.2) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const sx of [-74, 74]) { const gl = ctx.createRadialGradient(bx + sx, by - 54, 1, bx + sx, by - 54, 34); gl.addColorStop(0, `rgba(255,170,70,${(0.3 * night).toFixed(3)})`); gl.addColorStop(1, 'rgba(255,170,70,0)'); ctx.fillStyle = gl; ctx.fillRect(bx + sx - 34, by - 88, 68, 68); } ctx.restore(); }
    },
    w_dome(ctx, bx, by, t, night) {
      const day = 1 - night, sy = by - 174;
      if (day > 0.1) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const p = 0.75 + 0.25 * Math.sin(t * 1.7), gl = ctx.createRadialGradient(bx, sy, 6, bx, sy, 44); gl.addColorStop(0, `rgba(255,226,120,${(0.34 * day * p).toFixed(3)})`); gl.addColorStop(1, 'rgba(255,226,120,0)'); ctx.fillStyle = gl; ctx.fillRect(bx - 44, sy - 44, 88, 88);
        ctx.restore();
        const k = (t * 0.6) % 1; ctx.globalAlpha = Math.sin(k * Math.PI) * day; drawSprite(ctx, ART.icons.ui_star, bx - 9 + ((t * 0.6) | 0) % 3 * 9, sy - 8 + ((t * 0.6) | 0) % 2 * 9, 0.2); ctx.globalAlpha = 1;
      }
      for (const sx of [-58, 58]) flame(ctx, bx + sx, by - 36, t + sx, 0.16 + night * 0.3);
    },
  },
};
const _dbw8 = drawBuilding;
drawBuilding = function (ctx, b, t, dt) {
  _dbw8(ctx, b, t, dt);
  const L = WONDER_LIVE[WORLD];
  if (b.of || !L || !L[b.type]) return;
  const d = BUILDINGS[b.type];
  L[b.type](ctx, (b.x + d.w / 2) * T, (b.y + d.h) * T, t, sunInfo().night, b);
};
;(window.__stage = window.__stage || []).push('fx8.js loaded');
