// Minifolk Meadows — feel, part 9: how Rhubarb Ridge looks and moves. Its frosty ground and tarns, what its planted
// trees show as their crop comes on, its animals, the reindeer's sledge, the houses of its guards and bees, and its
// three Wonders.
'use strict';

// ---------------------------------------------------------------- ground and water
GROUND_LOOK.ridge = {
  P: { A: '#a4c296', B: '#84a888', C: '#f2f7f9', F: '#8fa9ac', flowers: ['#ffffff', '#a070d8', '#3a5ae0', '#f6e04a'], fp: 0.16, tuft: ['#6a9a72', '#d0e0cc'], litter: ['#f6fafc', '#dfe8ee', '#8a6a4a', '#c8d8dc'] },
  water: ['#7fcbd8', '#3a7c9c'], sand: hexRgb('#b6b8b0'), far: ['#c870c0', '#a850a8', '#ffffff', '#e0489a', '#d8c8e8'],
};

// ---------------------------------------------------------------- the ridge's planted trees, as their crop comes on
Object.assign(CANOPY, { beech: [60, 18, 13], rowan: [58, 14, 12], spruce: [50, 11, 22], aspen: [66, 11, 17], elder: [52, 19, 11] });
const _dot9 = drawOrchardTree;
drawOrchardTree = function (ctx, b, bx, by, t) {
  _dot9(ctx, b, bx, by, t);
  const tr = TREE_OF[b.type];
  if (!tr || tr.w !== 'ridge' || (b.age || 0) < TREE_GROW) return;
  const r = b.recipe && RECIPE[b.recipe], pr = !r ? 0 : b.phase === 'work' ? Math.min(1, b.t / r.t) : b.phase === 'done' ? 1 : 0, kind = tr.kind;
  if (kind === 'beech') {              // bristly husks that brown and split
    for (let k = 0; k < 7; k++) {
      const q = gPh(pr, 0.12 + k * 0.06, 0.7 + k * 0.04); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k), rr = 0.9 + 1.5 * q, br = gSm(gPh(pr, 0.55 + k * 0.03, 0.93));
      ctx.beginPath(); for (let j = 0; j < 10; j++) { const a = j / 10 * 6.283, d = j % 2 ? rr * 1.5 : rr; ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } ctx.closePath(); ctx.fillStyle = mix('#9ac060', '#9a6a36', br); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.35; ctx.stroke();
    }
  } else if (kind === 'rowan') {       // flat heads of berries, green then orange-red
    for (let k = 0; k < 6; k++) {
      const q = gPh(pr, 0.1 + k * 0.07, 0.65 + k * 0.05); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k), col = mix('#b8cc60', '#e8502a', gSm(gPh(pr, 0.45, 0.95)));
      for (const [dx, dy] of [[-1.4, 0], [1.4, 0.2], [0, -1], [0, 1.3], [-2.4, 1.2], [2.6, 1.3]]) ell(ctx, x + dx * q, y + dy * q, 0.5 + 0.7 * q, 0.5 + 0.7 * q, col, INK, 0.3);
    }
  } else if (kind === 'spruce') {      // pale new tips on the ends of the boughs
    for (let k = 0; k < 8; k++) {
      const q = gPh(pr, k * 0.06, 0.5 + k * 0.06); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k);
      for (const d of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + d * 2.2 * q, y + (2.6 - Math.abs(d) * 0.8) * q); ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.stroke(); ctx.strokeStyle = '#c0e878'; ctx.lineWidth = 1; ctx.stroke(); }
    }
  } else if (kind === 'aspen') {       // split strips stacked at its foot
    const n = Math.ceil(pr * 5); ctx.save(); ctx.translate(bx + 12, by - 8); ctx.rotate(-0.35);
    for (let k = 0; k < n; k++) { ctx.fillStyle = k % 2 ? '#e8d8b0' : '#fbf3df'; ctx.fillRect(-8, -k * 1.5, 16, 1.2); ctx.strokeStyle = 'rgba(61,42,31,0.5)'; ctx.lineWidth = 0.3; ctx.strokeRect(-8, -k * 1.5, 16, 1.2); }
    if (n >= 3) { ctx.fillStyle = '#7a9a5a'; ctx.fillRect(-1.2, -n * 1.5 + 0.6, 2, n * 1.5 + 0.6); } ctx.restore();
  } else if (kind === 'elder') {       // creamy plates of flower
    for (let k = 0; k < 7; k++) {
      const q = gPh(pr, 0.08 + k * 0.07, 0.6 + k * 0.05); if (q <= 0) continue;
      const [x, y] = canopySpot(kind, bx, by, k);
      ctx.beginPath(); ctx.ellipse(x, y, 1 + 3.4 * q, 0.7 + 1.5 * q, 0, 0, Math.PI * 2); ctx.fillStyle = mix('#c8dc90', '#fffbe8', q); ctx.fill(); ctx.strokeStyle = 'rgba(61,42,31,0.6)'; ctx.lineWidth = 0.35; ctx.stroke();
      if (q > 0.6) for (const dx of [-1.6, 0, 1.6]) ell(ctx, x + dx, y - 0.2, 0.4, 0.3, '#f2e08a');
    }
  }
};

// ---------------------------------------------------------------- the ridge's animals
// Each takes the place of one of the meadow's and moves the same way (same arguments, same sizes), so the yards,
// pens, guards and pests need nothing new: on the ridge the drawing simply calls these instead.
const PTARM_COL = [['#fbfbf8', '#e4e4e0'], ['#f4f0ea', '#d8d0c4'], ['#ffffff', '#dfe4e8'], ['#efe8dc', '#c8b8a0']];
function ptarmigan3d(ctx, x, y, yaw, ph, kind, peck, walk) {
  const C = PTARM_COL[kind % PTARM_COL.length], st = walk ? Math.sin(ph) : 0, bz = walk ? Math.abs(Math.cos(ph)) * 0.4 : 0, hd = peck || 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 4.2, 1.3); c3begin(yaw);
  for (const s of [-1, 1]) c3limb(s * 1, 0.2, 2.2, s * 1, 0.2 + s * st * 1.4, 0.5 + (s * st > 0 ? 0.6 : 0), 0.62, C[1]);      // feathered right down to the toes
  c3ball(0, -0.3, 4.2 + bz, 3.7, 2.9, 3, C[0]);                                       // plump and white
  c3ball(0, -3.5, 4.7 + bz, 1.3, 1.7, 1.1, '#2a2a30');                                // the black edge of the tail
  for (const s of [-1, 1]) c3ball(s * 2.3, -0.6, 4.4 + bz, 2.6, 0.8, 1.8, C[1], 0.05);
  const hy = 2.4 + hd * 1.7 + st * 0.3, hz = 6.9 + bz - hd * 4.2;
  c3limb(0, 1.4, 5.2 + bz, 0, hy - 0.4, hz - 0.5, 1.2, C[0]);
  c3ball(0, hy, hz, 1.5, 1.5, 1.5, C[0], 0.1);
  c3ball(0, hy + 1.5, hz - 0.3, 0.55, 0.4, 0.4, '#2a2a30', 0.2);
  for (const s of [-1, 1]) { c3ball(s * 0.75, hy + 0.7, hz + 0.95, 0.45, 0.32, 0.28, '#e0302a', 0.3); c3ball(s * 0.95, hy + 0.7, hz + 0.25, 0.3, 0.3, 0.34, DARK, 0.3); }      // a red comb over each eye
  c3paint(ctx); ctx.restore();
}
const YAK_COL = [['#3e3028', '#241c18'], ['#5e4836', '#3a2c22'], ['#322e32', '#1c1a1e']];
function yak3d(ctx, x, y, yaw, ph, kind, graze, walk) {
  const C = YAK_COL[kind % YAK_COL.length], w = walk ? 1 : 0, gz = graze || 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 10.5, 2.7); c3begin(yaw);
  for (const f of [1, -1]) for (const s of [-1, 1]) {
    const p = ph + ((f > 0) === (s > 0) ? 0 : Math.PI), sw = Math.sin(p) * 1.5 * w, up = Math.cos(p) > 0 ? 0.6 * w : 0;
    c3limb(s * 2.6, f * 5.2, 4.6, s * 2.6, f * 5.2 + sw, 1.1 + up, 1.3, C[1]);
    c3ball(s * 2.6, f * 5.2 + sw, 0.8 + up, 1.4, 1.3, 0.9, '#1a1414', 0.05);
  }
  c3ball(0, 0, 8.8, 9.2, 5.2, 4.8, C[0]);
  c3ball(0, -0.4, 5.6, 8.6, 5.7, 2.9, C[1], -0.3);                                    // a skirt of long hair almost to the ground
  c3ball(0, 3.6, 12.4, 4.4, 3.8, 2, C[0], 2.5);                                       // humped shoulders
  c3limb(0, -8.6, 9.8, 0, -9.6, 5.4 + Math.sin(ph * 0.5) * 0.5, 1.5, C[1]); c3ball(0, -9.8, 4, 1.5, 1.6, 2.1, C[1]);      // a horse's tail
  const hy = 10 + gz * 1.4, hz = 9.6 - gz * 6;
  c3limb(0, 7.2, 9.8, 0, hy - 1.4, hz + 0.2, 2.7, C[0]);
  c3ball(0, hy, hz, 3, 2.8, 2.8, C[0], 0.2);
  c3ball(0, hy + 0.4, hz + 2.3, 1.6, 2.4, 1.2, C[1], 0.3);
  c3ball(0, hy + 2.6, hz - 1, 1.6, 1.7, 1.4, '#9a8a78', 0.4);
  for (const s of [-1, 1]) {
    c3limb(s * 2, hy - 0.2, hz + 1.8, s * 5.4, hy - 0.2, hz + 2.6, 0.8, '#d8ccb4', 0.3);       // horns that sweep out and then up
    c3limb(s * 5.4, hy - 0.2, hz + 2.6, s * 5.8, hy + 0.6, hz + 5.8, 0.55, '#c0b49c', 0.3);
    c3ball(s * 3, hy - 0.6, hz + 0.2, 0.7, 1.3, 0.7, C[1], 0.25); c3ball(s * 1.5, hy + 1.8, hz + 0.6, 0.42, 0.42, 0.5, DARK, 0.5);
  }
  c3paint(ctx); ctx.restore();
}
function swan3d(ctx, x, y, yaw, t, swim) {
  const B = '#ffffff', bob = swim ? Math.sin(t * 2) * 0.5 : Math.abs(Math.sin(t * 8)) * 0.4, st = swim ? 0 : Math.sin(t * 8), z0 = swim ? 1.3 : 3.8;
  ctx.save(); ctx.translate(x, y);
  if (swim) { ctx.beginPath(); ctx.ellipse(0, 0, 8.6 + Math.sin(t * 2) * 0.6, 2.3, 0, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(236,250,255,0.65)'; ctx.lineWidth = 0.8; ctx.stroke(); } else shadow3(ctx, 5.8, 1.4);
  c3begin(yaw);
  if (!swim) for (const s of [-1, 1]) { c3limb(s * 1.1, 0, 2.6, s * 1.1, s * st * 1.2, 0.4, 0.5, '#3a3a40'); c3ball(s * 1.1, s * st * 1.2 + 0.6, 0.3, 1.1, 0.9, 0.4, '#3a3a40'); }
  c3ball(0, -0.4, z0 + bob, 5.2, 3.4, 3, B);
  c3ball(0, -4.8, z0 + 1.7 + bob, 1.8, 1.4, 1.5, '#eef2f4');
  for (const s of [-1, 1]) c3ball(s * 2.6, -1, z0 + 1.3 + bob, 3.3, 0.9, 2.3, '#f0f4f6', 0.05);      // wings held a little high
  const hy = 3.9, hz = z0 + 7.8 + bob;
  c3limb(0, 2.8, z0 + 1.4 + bob, 0, 2.7, z0 + 4.8 + bob, 1, B); c3limb(0, 2.7, z0 + 4.8 + bob, 0, hy - 0.2, hz - 0.8, 0.9, B);      // a long straight neck
  c3ball(0, hy, hz, 1.6, 1.6, 1.5, B, 0.2);
  c3ball(0, hy + 1.6, hz - 0.3, 1, 0.8, 0.6, '#f2c020', 0.5); c3ball(0, hy + 2.6, hz - 0.5, 0.7, 0.6, 0.45, '#2a2a30', 0.55);     // a yellow bill, black at the tip
  for (const s of [-1, 1]) c3ball(s * 1, hy + 0.8, hz + 0.4, 0.32, 0.32, 0.38, DARK, 0.5);
  c3paint(ctx); ctx.restore();
}
function eagle3d(ctx, x, y, yaw, t, flying) {
  const B = '#5a3e26', W = '#3e2a1a', fz = flying ? Math.sin(t * 9) : 0;
  ctx.save(); ctx.translate(x, y); c3begin(flying ? yaw : (Math.cos(yaw) > 0 ? 0.9 : Math.PI - 0.9));
  if (!flying) for (const s of [-1, 1]) { c3limb(s * 1.2, 0, 3.2, s * 1.2, 0.3, 0.4, 0.75, '#8a6a3a'); c3ball(s * 1.2, 0.8, 0.3, 1, 0.8, 0.4, '#e8b830'); }
  c3ball(0, 0, flying ? 5 : 5.6, 3, 3.6, 3.4, B);
  c3ball(0, -2.8, flying ? 5 : 3.6, 2.4, 2, 1.2, W);                                  // a broad dark tail
  for (const s of [-1, 1]) { if (flying) { c3limb(s * 2, 0, 6, s * 10.4, -0.6, 6 + fz * 4, 2.3, W); c3ball(s * 11.6, -1.2, 6 + fz * 4.6, 2, 3.2, 1, W); } else c3ball(s * 2.5, -0.8, 5.6, 1.3, 3.4, 2.6, W, 0.1); }
  const hy = flying ? 3.8 : 1.4, hz = flying ? 6 : 9.6;
  c3ball(0, hy - 0.4, hz - 0.6, 1.8, 1.9, 1.7, '#c89a4a', 0.15);                       // the golden nape
  c3ball(0, hy, hz, 1.6, 1.6, 1.5, '#8a6236', 0.3);
  c3limb(0, hy + 1, hz, 0, hy + 2.4, hz - 0.2, 0.55, '#e8b830', 0.5); c3ball(0, hy + 2.7, hz - 0.7, 0.45, 0.4, 0.5, '#4a4038', 0.55);      // a heavy hooked bill
  for (const s of [-1, 1]) c3ball(s * 0.85, hy + 0.7, hz + 0.3, 0.3, 0.3, 0.34, DARK, 0.5);
  c3paint(ctx); ctx.restore();
}
function fox3d(ctx, x, y, yaw, t, mode) {
  const run = mode === 'run', lie = mode === 'lie', ph = t * 22, bz = run ? Math.abs(Math.sin(ph)) * 0.7 : 0, B = '#f6f8fa', E = '#dfe6ec';
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 7, 1.8); c3begin(yaw);
  const z0 = lie ? 2 : 4.2 + bz;
  if (!lie) for (const f of [1, -1]) for (const s of [-1, 1]) { const p = ph + (f > 0 ? 0 : Math.PI * 0.9), sw = run ? Math.sin(p) * 2.2 : 0; c3limb(s * 1.3, f * 3, z0 - 0.6, s * 1.3, f * 3 + sw, 0.4 + (run && Math.cos(p) > 0 ? 0.9 : 0), 0.65, E); }
  else for (const s of [-1, 1]) c3ball(s * 1.4, 3.4, 0.7, 2, 0.7, 0.6, E);
  c3ball(0, 0, z0, 4.8, 2.3, 2.3, B);
  c3limb(0, -4, z0 + 0.2, 0, -7.4, z0 + (run ? 1.2 : lie ? -0.6 : 0.2), 1.9, B); c3ball(0, -8.6, z0 + (run ? 1.6 : lie ? -0.8 : 0.2), 1.8, 1.7, 1.7, '#ffffff', -0.1);      // a great brush of a tail
  const hy = lie ? 4.6 : 5, hz = z0 + (lie ? 0.9 : 2.4);
  c3ball(0, hy, hz, 2, 2.1, 1.8, B, 0.2);
  c3limb(0, hy + 1.2, hz - 0.3, 0, hy + 2.8, hz - 0.6, 0.6, E, 0.35); c3ball(0, hy + 3, hz - 0.6, 0.45, 0.45, 0.4, '#2a2a30', 0.5);
  for (const s of [-1, 1]) { c3ball(s * 1.3, hy - 0.6, hz + 1.7, 0.6, 0.7, 1, E, 0.25); c3ball(s * 0.9, hy + 1.3, hz + 0.45, 0.3, 0.3, 0.34, DARK, 0.5); }
  c3paint(ctx); ctx.restore();
}
function stoat3d(ctx, x, y, yaw, t, mode) {
  const run = mode === 'run', sit = mode === 'sit', ph = t * 28, bz = run ? Math.abs(Math.sin(ph)) * 0.7 : 0, B = '#fbfbf6', E = '#e8e6dc';
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 6.4, 1.3); c3begin(yaw);
  if (sit) {                                                                             // bolt upright, looking about
    for (const s of [-1, 1]) c3ball(s * 1, 0.6, 0.6, 0.9, 1.3, 0.6, E);
    c3ball(0, 0, 3.2, 1.7, 1.6, 3.2, B); c3ball(0, 0.3, 6.4, 1.5, 1.4, 2.4, B, 0.1);
    c3limb(0, -1.4, 0.8, 2.6, -2.8, 0.6, 0.7, B); c3ball(3, -3, 0.6, 0.7, 0.7, 0.7, '#1e1e22');
  } else {
    for (const f of [1, -1]) for (const s of [-1, 1]) { const p = ph + (f > 0 ? 0 : Math.PI * 0.9), sw = run ? Math.sin(p) * 2 : 0; c3limb(s * 1, f * 3.4, 2.2 + bz, s * 1, f * 3.4 + sw, 0.4 + (run && Math.cos(p) > 0 ? 0.8 : 0), 0.55, E); }
    c3ball(0, 0, 2.8 + bz + (run ? Math.sin(ph) * 0.4 : 0), 5.8, 1.6, 1.6, B);                                                     // long and low
    c3limb(0, -5.2, 2.6 + bz, 0, -8.4, 2.2 + bz + Math.sin(t * 5) * 0.4, 0.75, B); c3ball(0, -9, 2.1 + bz, 0.8, 0.8, 0.8, '#1e1e22');   // the black tip to its tail
  }
  const hy = sit ? 1 : 5.8, hz = (sit ? 9.4 : 3.8) + bz * 0.5;
  c3ball(0, hy, hz, 1.5, 1.7, 1.4, B, 0.2);
  c3ball(0, hy + 1.6, hz - 0.3, 0.5, 0.5, 0.42, '#e89a9a', 0.4);
  for (const s of [-1, 1]) { c3ball(s * 1.1, hy - 0.4, hz + 1, 0.5, 0.5, 0.5, E, 0.25); c3ball(s * 0.8, hy + 0.9, hz + 0.4, 0.3, 0.3, 0.34, DARK, 0.5); }
  c3paint(ctx); ctx.restore();
}
function lemming3d(ctx, x, y, yaw, t, moving, eating) {
  const ph = t * 30, st = moving ? Math.sin(ph) : 0, nib = eating ? Math.abs(Math.sin(t * 12)) * 0.4 : 0;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 3.8, 1.1); c3begin(yaw);
  for (const f of [1, -1]) for (const s of [-1, 1]) c3ball(s * 1.2, f * 1.6 + st * f * 0.5, 0.5, 0.6, 0.5, 0.45, '#e8c8a8');
  c3ball(0, -0.4, 2.2, 3, 2.3, 2, '#c8a060');                                          // a tubby gold-brown body
  c3ball(0, -0.8, 3.2, 2.2, 1.4, 1.1, '#4a3a2c', 0.3);                                 // the dark stripe down its back
  c3ball(0, 2, 2.3 - nib, 1.7, 1.7, 1.6, '#d8b070', 0.2);
  c3ball(0, 3.4, 2.1 - nib, 0.4, 0.4, 0.35, '#e89a9a', 0.5);
  for (const s of [-1, 1]) { c3ball(s * 1.2, 1.4, 3.4 - nib, 0.45, 0.45, 0.45, '#b89058', 0.3); c3ball(s * 0.75, 2.9, 2.8 - nib, 0.26, 0.26, 0.3, DARK, 0.5); }
  c3paint(ctx); ctx.restore();
}
function hare3d(ctx, x, y, yaw, t, moving) {
  const hop = moving ? Math.abs(Math.sin(t * 11)) * 2.6 : 0, B = '#f6f4ee', E = '#e0dcd0', tw = Math.sin(t * 3) * 0.3;
  ctx.save(); ctx.translate(x, y); shadow3(ctx, 5, 1.4); c3begin(yaw);
  for (const s of [-1, 1]) { c3limb(s * 1.4, -1.8, 2.2 + hop, s * 1.5, moving ? -3.6 : 0.4, 0.5 + hop * 0.4, 0.8, E); c3limb(s * 1, 2, 2.4 + hop, s * 1, 2.6, 0.4 + hop * 0.5, 0.5, E); }     // long hind legs
  c3ball(0, -0.4, 3.4 + hop, 3.4, 2.5, 2.6, B);
  c3ball(0, -3.4, 3.6 + hop, 0.9, 0.9, 0.9, '#ffffff');
  const hy = 2.6, hz = 6 + hop;
  c3ball(0, hy, hz, 1.7, 1.7, 1.6, B, 0.2);
  for (const s of [-1, 1]) { c3limb(s * 0.7, hy - 0.4, hz + 1.2, s * (1 + tw), hy - 1.4, hz + 5, 0.55, B, 0.25); c3ball(s * (1 + tw), hy - 1.5, hz + 5.3, 0.5, 0.5, 0.5, '#2a2a30', 0.3); c3ball(s * 0.8, hy + 1.2, hz + 0.3, 0.3, 0.3, 0.34, DARK, 0.5); }   // black-tipped ears
  c3ball(0, hy + 1.6, hz - 0.3, 0.4, 0.4, 0.34, '#e89a9a', 0.5);
  c3paint(ctx); ctx.restore();
}
function bumble3d(ctx, x, y, t) {
  const w = Math.sin(t * 50);
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = 0.6; shadeBlit(ctx, SHEET, '#f4fbff', -1, -2.6 - w * 0.5, 1.7, 1); shadeBlit(ctx, SHEET, '#f4fbff', 1, -2.6 + w * 0.5, 1.7, 1); ctx.globalAlpha = 1;
  c3begin(0.5);
  c3ball(0, -1.3, 0, 1.5, 1.4, 1.4, '#f6f2e6'); c3ball(0, 0, 0, 1.6, 1.6, 1.5, '#2a2420', 0.1); c3ball(0, 1.2, 0.1, 1.3, 1.3, 1.2, '#f2b020', 0.2);      // fat and furry, with a white tail
  c3paint(ctx); ctx.restore();
}
const FINCH_COL = { '#c8563a': '#e8607a', '#5a86c8': '#8ab4d0', '#e2b23a': '#c8d040', '#7a6a58': '#f4f4f0', '#4a9a7a': '#b0603a' };
// on the ridge the drawing calls these instead
const _ridge9 = (ridge, other) => function () { return (WORLD === 'ridge' ? ridge : other).apply(this, arguments); };
hen3d = _ridge9(ptarmigan3d, hen3d); cow3d = _ridge9(yak3d, cow3d);
duck3d = _ridge9(swan3d, duck3d); owl3d = _ridge9(eagle3d, owl3d); dog3d = _ridge9(fox3d, dog3d); cat3d = _ridge9(stoat3d, cat3d);
mouse3d = _ridge9(lemming3d, mouse3d); squirrel3d = _ridge9(hare3d, squirrel3d); bee3d = _ridge9(bumble3d, bee3d);
const _bird9 = bird3d;
bird3d = function (ctx, x, y, yaw, flap, col, peck) { _bird9(ctx, x, y, yaw, flap, WORLD === 'ridge' ? FINCH_COL[col] || col : col, peck); };      // finches and snow buntings

// ---------------------------------------------------------------- the sledge, pulled by a reindeer
const _cart9 = drawCart;
drawCart = function (ctx, c, t) {
  if (WORLD !== 'ridge') return _cart9(ctx, c, t);
  const mv = c.moving, ph = c.bob * 9, keys = Object.keys(c.load);
  ctx.save(); ctx.translate(c.x - c.face * 2, c.y + 5); ctx.scale(c.face, 1);
  ell(ctx, -1, 1, 27, 3.4, 'rgba(20,30,40,0.22)');
  ctx.beginPath(); ctx.moveTo(-8, -9); ctx.lineTo(6, -11); ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 1.5; ctx.stroke();                  // the traces
  for (const x of [-24, -17, -10]) { ctx.fillStyle = '#7a5232'; ctx.fillRect(x - 0.9, -8, 1.8, 6.6); }
  rrect(ctx, -27.6, -18, 20.6, 10.4, 1.6); ctx.fillStyle = '#b8804a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.fillStyle = '#c8402e'; ctx.fillRect(-27.6, -14.6, 20.6, 2.2); ctx.fillStyle = '#fbf3df'; for (let x = -26; x < -8; x += 4) { ctx.beginPath(); ctx.moveTo(x, -12.6); ctx.lineTo(x + 1.6, -14.4); ctx.lineTo(x + 3.2, -12.6); ctx.closePath(); ctx.fill(); }
  for (let k = 0; k < Math.min(2, keys.length); k++) if (ART.icons[keys[k]]) drawSprite(ctx, ART.icons[keys[k]], -21.5 + k * 8.5, -19 - (keys.length > 2 ? 1 : 0), 0.44);
  if (keys.length > 2) { rrect(ctx, -25, -22, 16, 5, 2); ctx.fillStyle = '#e6d8b0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.6; ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-29, -1.2); ctx.lineTo(-7, -1.2); ctx.quadraticCurveTo(-1.6, -1.6, -1.4, -8.4); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = '#a8743e'; ctx.lineWidth = 1.7; ctx.stroke();      // a runner, curled up at the front
  if (mv) for (let k = 0; k < 2; k++) { const q = (ph * 0.1 + k * 0.5) % 1; ctx.globalAlpha = 0.6 * (1 - q); ell(ctx, -30 - q * 7, -0.6 - q * 2.4, 1.6 + q * 1.6, 1 + q, '#ffffff'); ctx.globalAlpha = 1; }                                  // snow thrown up behind
  // the reindeer
  const st = mv ? Math.sin(ph * 0.9) : 0, C = '#9a8068', D = '#6e5a48';
  ctx.strokeStyle = INK; ctx.lineWidth = 0.7;
  for (const [lx, o] of [[5.4, st], [8.6, -st], [17.4, -st], [20.6, st]]) { ctx.save(); ctx.translate(lx, -9); ctx.rotate(o * 0.42); rrect(ctx, -1.3, 0, 2.6, 9.6, 1.1); ctx.fillStyle = D; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2a2420'; ctx.fillRect(-1.5, 8, 3, 1.9); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(13, -13.4, 10.4, 5.8, 0, 0, Math.PI * 2); ctx.fillStyle = lgrad(ctx, 0, -19, 0, -8, ['#b09880', C, D]); ctx.fill(); ctx.stroke();
  ell(ctx, 2.8, -15.4, 1.6, 2, '#fbf8f0', INK, 0.5);                                                                                        // a white scut
  ctx.beginPath(); ctx.moveTo(18.6, -17); ctx.quadraticCurveTo(22.6, -20.6 + st * 0.4, 24.6, -25.4); ctx.lineTo(28.6, -24); ctx.quadraticCurveTo(26.6, -15, 21, -10.4); ctx.closePath(); ctx.fillStyle = '#f0ebe0'; ctx.fill(); ctx.stroke();    // the pale mane of the neck
  ctx.beginPath(); ctx.ellipse(28.2, -25.6 + st * 0.3, 4, 2.9, 0.2, 0, Math.PI * 2); ctx.fillStyle = C; ctx.fill(); ctx.stroke();
  ell(ctx, 31.6, -24.6 + st * 0.3, 1.1, 0.95, '#2a2420'); ell(ctx, 28.8, -26.4 + st * 0.3, 0.5, 0.5, DARK); ell(ctx, 24.8, -27 + st * 0.3, 1.1, 1.7, D, INK, 0.5);
  ctx.lineCap = 'round';
  for (const w of [2.6, 1.3]) {                                                                                                               // antlers
    ctx.beginPath(); ctx.moveTo(26.6, -28); ctx.quadraticCurveTo(22.6, -33, 23.6, -39); ctx.moveTo(24.2, -33.6); ctx.lineTo(20.2, -36); ctx.moveTo(23.4, -36.6); ctx.lineTo(26.6, -39.6); ctx.moveTo(26.6, -28); ctx.quadraticCurveTo(29.6, -30, 31.6, -30.4);
    ctx.strokeStyle = w > 2 ? INK : '#d8c8a8'; ctx.lineWidth = w; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(21.4, -20.6); ctx.lineTo(24.8, -13.4); ctx.strokeStyle = '#c8402e'; ctx.lineWidth = 1.7; ctx.stroke(); ell(ctx, 24, -12.6, 1.4, 1.4, '#f2c23a', INK, 0.5);      // a red collar and a bell
  ctx.restore();
};

// ---------------------------------------------------------------- the houses of the ridge's guards and bees, and its Wonders
// Same size and same perch as the meadow's, so the eagle, fox and stoat come and go from the same spots.
const snow9 = (g, x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, Math.PI, 0); g.quadraticCurveTo(x + rx * 0.5, y + ry * 0.9, x, y + ry * 0.45); g.quadraticCurveTo(x - rx * 0.5, y + ry * 0.9, x - rx, y); g.closePath(); g.fillStyle = '#f8fcff'; g.fill(); stroke(g, rgba('#8aa0b8', 0.75), 0.5); };
const RIDGE_DRAW = {
  owlbox(g) {                                     // an eagle's eyrie on a finger of rock
    g.beginPath(); g.moveTo(-9, 0); g.lineTo(-7, -34); g.lineTo(-5.4, -40); g.lineTo(-6, -70); g.lineTo(-3.4, -92); g.lineTo(4, -92); g.lineTo(5, -62); g.lineTo(7.4, -56); g.lineTo(7, -24); g.lineTo(10, 0); g.closePath();
    g.fillStyle = lgrad(g, -9, 0, 10, 0, ['#b0b0b8', '#8a8a94', '#5e5e68']); g.fill(); stroke(g, INK, 1);
    for (const [x0, y0, x1, y1] of [[-7, -34, 2, -38], [-6, -70, 3, -66], [7, -24, -1, -20], [5, -62, -2, -56], [-2, -8, 4, -14]]) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); stroke(g, rgba('#3a3a44', 0.55), 0.7); }
    snow9(g, -6, -39.6, 2.6, 1.6); snow9(g, 6, -56.4, 2.6, 1.6); snow9(g, 8, -24.4, 2.4, 1.4);
    g.beginPath(); g.ellipse(0, -96, 17, 6, 0, 0, Math.PI * 2); g.fillStyle = '#7a5a36'; g.fill(); stroke(g, INK, 0.9);
    const r = mulberry(91); for (let k = 0; k < 24; k++) { const a = r() * 6.28, x = Math.cos(a) * 15, y = -96 + Math.sin(a) * 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 13, y + (r() - 0.5) * 4); stroke(g, k % 2 ? '#5a3e22' : '#9a7a4e', 1.1); }
    g.beginPath(); g.ellipse(0, -98, 10, 3.2, 0, 0, Math.PI * 2); g.fillStyle = '#4a3420'; g.fill();
    for (const [x, c] of [[-12, '#8a8a94'], [12, '#7a7a84']]) ell(g, x, -3, 6, 4, c, INK, 0.8);
  },
  doghouse(g) {                                   // a fox's den dug into a snowy bank
    g.beginPath(); g.moveTo(-23, -4); g.quadraticCurveTo(-22, -32, -2, -36); g.quadraticCurveTo(20, -36, 23, -4); g.closePath(); g.fillStyle = lgrad(g, 0, -36, 0, -4, ['#ffffff', '#e4eef4', '#b8ccd8']); g.fill(); stroke(g, INK, 1);
    g.beginPath(); g.ellipse(0, -9, 9, 8.6, 0, Math.PI, 0); g.lineTo(9, -4); g.lineTo(-9, -4); g.closePath(); g.fillStyle = '#3a2c20'; g.fill(); stroke(g, INK, 0.9);
    g.beginPath(); g.ellipse(0, -9, 11.4, 11, 0, Math.PI * 1.04, Math.PI * 1.96); stroke(g, '#8a6a4a', 2);      // the earth it threw out
    for (let k = 0; k < 5; k++) leaf(g, -19 + k * 1.6, -5, -2.2 + k * 0.2, 9, 1.4, k % 2 ? '#a89860' : '#c8b878', false);
    for (let k = 0; k < 4; k++) leaf(g, 17 + k * 1.4, -5, -1.4 + k * 0.2, 8, 1.4, '#b8a868', false);
    g.fillStyle = rgba('#8aa0b8', 0.55); for (const [x, y] of [[-14, -22], [10, -26], [-4, -30], [15, -14]]) { g.beginPath(); g.ellipse(x, y, 2.6, 0.9, 0, 0, Math.PI * 2); g.fill(); }
    for (const x of [-4, 3]) for (const d of [-1.2, 0, 1.2]) ell(g, x + d, -1.4 - Math.abs(d) * 0.4, 0.55, 0.7, rgba('#7a8a9a', 0.8));      // paw prints
  },
  cattree(g) {                                    // a stoat's hollow log, half buried in snow
    for (const [x, y, rx, ry, c] of [[-15, -6, 7, 5, '#8a8a94'], [14, -6, 8, 5.6, '#7a7a84']]) { ell(g, x, y, rx, ry, c, INK, 0.8); ell(g, x - rx * 0.3, y - ry * 0.4, rx * 0.4, ry * 0.25, rgba('#ffffff', 0.25)); }
    g.save(); g.translate(0, -18); g.rotate(-0.08);
    rrect(g, -21, -9, 40, 18, 8); g.fillStyle = lgrad(g, 0, -9, 0, 9, ['#b08a62', '#8a6644', '#5a4028']); g.fill(); stroke(g, INK, 1);
    g.strokeStyle = rgba('#3a2814', 0.5); g.lineWidth = 0.7; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-17 + k * 2, -4 + k * 3.6); g.lineTo(12 - k, -3 + k * 3.6); g.stroke(); }
    ell(g, 18, 0, 5, 8.8, '#d8b888', INK, 0.9); ell(g, 18.4, 0.4, 3.2, 6, '#2a1c12');
    snow9(g, -3, -8.4, 17, 5.6);
    g.restore();
    g.save(); g.translate(-12, -35); g.rotate(0.3); rrect(g, -9, -2.6, 20, 5.2, 2.4); g.fillStyle = lgrad(g, 0, -2.6, 0, 2.6, ['#a8805a', '#7a5a3a']); g.fill(); stroke(g, INK, 0.8); snow9(g, 1, -2.4, 8, 2.4); g.restore();
    for (let k = 0; k < 3; k++) leaf(g, -22 + k * 1.6, -3, -2.2 + k * 0.25, 8, 1.3, '#b8a868', false);
  },
  hive(g) {                                       // a straw skep on a plank stand
    for (const x of [-11, 11]) { g.fillStyle = '#7a5232'; g.fillRect(x - 1.6, -12, 3.2, 12); g.strokeStyle = INK; g.lineWidth = 0.7; g.strokeRect(x - 1.6, -12, 3.2, 12); }
    rrect(g, -17, -14.6, 34, 3.6, 1.2); g.fillStyle = '#a8743e'; g.fill(); stroke(g, INK, 0.8);
    g.beginPath(); g.moveTo(-13, -14.6); g.bezierCurveTo(-15, -30, -8, -41, 0, -41); g.bezierCurveTo(8, -41, 15, -30, 13, -14.6); g.closePath(); g.fillStyle = lgrad(g, -13, 0, 13, 0, ['#f6dc8a', '#e0b850', '#a8802a']); g.fill(); stroke(g, INK, 1);
    g.strokeStyle = rgba('#7a5a14', 0.6); g.lineWidth = 0.7; for (let k = 1; k < 7; k++) { const y = -14.6 - k * 3.7, w = 13.6 * Math.sqrt(Math.max(0.05, 1 - Math.pow((k * 3.7) / 27, 2))); g.beginPath(); g.moveTo(-w, y); g.quadraticCurveTo(0, y + 1.8, w, y); g.stroke(); }
    ell(g, 0, -42, 2, 1.6, '#c8a040', INK, 0.6);
    g.beginPath(); g.ellipse(0, -17.6, 3, 2.6, 0, Math.PI, 0); g.closePath(); g.fillStyle = '#2a1c12'; g.fill(); stroke(g, INK, 0.5);
    snow9(g, 0, -40.4, 6.4, 2);
    for (const [x, y] of [[7, -46], [-9, -49], [1, -53]]) { ell(g, x, y, 1.9, 1.5, '#2a2420', INK, 0.3); ell(g, x + 0.9, y, 0.8, 1.1, '#f2b020'); ell(g, x - 0.6, y - 1.5, 1.2, 0.7, rgba('#f4fbff', 0.85)); }
  },
  // ---- the ridge's three Wonders (the same work and the same reward as the meadow's, but its own buildings)
  w_clock(g) {                                    // a timber bathhouse over a hot spring
    stoneWall(g, -72, -14, 144, 14, '#9a9aa4');
    planks(g, -46, -64, 92, 50, '#b07a48', false);
    for (const x of [-48, 48]) for (let y = -60; y < -16; y += 8.2) ell(g, x, y, 3.4, 3.8, '#d8b080', INK, 0.7);                         // log ends at the corners
    g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-46, -64, 92, 50);
    rrect(g, -10, -46, 20, 32, 3); g.fillStyle = '#3a2a22'; g.fill(); stroke(g, INK, 1);
    for (const x of [-10, 0.4]) { g.fillStyle = '#3a6a9a'; g.fillRect(x + 0.6, -46, 9, 15); g.strokeStyle = INK; g.lineWidth = 0.6; g.strokeRect(x + 0.6, -46, 9, 15); g.beginPath(); g.moveTo(x + 2.2, -38); g.quadraticCurveTo(x + 3.6, -41, x + 5, -38); g.quadraticCurveTo(x + 6.4, -35, x + 7.8, -38); stroke(g, '#fbf3df', 1); }     // door curtains with a wave on each
    for (const x of [-32, 32]) { rrect(g, x - 7, -50, 14, 16, 2); g.fillStyle = '#ffe9a0'; g.fill(); stroke(g, INK, 0.8); g.fillStyle = INK; g.fillRect(x - 0.4, -50, 0.8, 16); g.fillRect(x - 7, -42.4, 14, 0.8); }
    const roof = (x0, y0, x1, y1) => { g.beginPath(); g.moveTo(-x0, y0); g.quadraticCurveTo(-x0 * 0.62, y0 - (y0 - y1) * 0.36, -x1, y1); g.lineTo(x1, y1); g.quadraticCurveTo(x0 * 0.62, y0 - (y0 - y1) * 0.36, x0, y0); g.closePath(); g.fillStyle = lgrad(g, 0, y1, 0, y0, ['#6a5648', '#4a3a30']); g.fill(); stroke(g, INK, 1.1); g.beginPath(); g.moveTo(-x0 * 0.72, y0 - (y0 - y1) * 0.5); g.quadraticCurveTo(-x0 * 0.56, y0 - (y0 - y1) * 0.72, -x1, y1); g.lineTo(x1, y1); g.quadraticCurveTo(x0 * 0.56, y0 - (y0 - y1) * 0.72, x0 * 0.72, y0 - (y0 - y1) * 0.5); g.quadraticCurveTo(x0 * 0.4, y0 - (y0 - y1) * 0.36, x0 * 0.2, y0 - (y0 - y1) * 0.5); g.quadraticCurveTo(0, y0 - (y0 - y1) * 0.34, -x0 * 0.24, y0 - (y0 - y1) * 0.5); g.quadraticCurveTo(-x0 * 0.46, y0 - (y0 - y1) * 0.36, -x0 * 0.72, y0 - (y0 - y1) * 0.5); g.closePath(); g.fillStyle = '#f8fcff'; g.fill(); stroke(g, rgba('#8aa0b8', 0.7), 0.5); };
    roof(64, -60, 30, -104);
    g.beginPath(); g.moveTo(-64, -60); g.lineTo(64, -60); stroke(g, '#3a2c24', 3);
    planks(g, -24, -126, 48, 24, '#c08a52', false); g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-24, -126, 48, 24);
    for (const x of [-12, 0, 12]) { rrect(g, x - 4, -121, 8, 13, 1.5); g.fillStyle = '#ffe9a0'; g.fill(); stroke(g, INK, 0.7); for (const q of [-1.4, 1.4]) { g.fillStyle = rgba(INK, 0.7); g.fillRect(x + q - 0.3, -121, 0.6, 13); } }
    roof(40, -122, 4, -170);
    g.beginPath(); g.moveTo(-40, -122); g.lineTo(40, -122); stroke(g, '#3a2c24', 2.6);
    g.fillStyle = '#4a3a30'; g.fillRect(-4.4, -178, 8.8, 9); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(-4.4, -178, 8.8, 9); g.fillStyle = '#6a5648'; g.fillRect(-6.4, -181, 12.8, 3.6); g.strokeRect(-6.4, -181, 12.8, 3.6);
    // the pool
    for (let k = 0; k < 11; k++) { const a = k / 11 * 6.283, x = 46 + Math.cos(a) * 25, y = -5 + Math.sin(a) * 8.4; ell(g, x, y, 5.6, 4, k % 2 ? '#8a8a94' : '#a4a4ae', INK, 0.8); }
    g.beginPath(); g.ellipse(46, -5, 21, 6.6, 0, 0, Math.PI * 2); g.fillStyle = rgrad(g, 46, -5, 22, ['#c8f4f0', '#6ad0d0', '#3aa0b0']); g.fill(); stroke(g, INK, 0.8);
    g.beginPath(); g.ellipse(42, -6, 9, 2.2, 0, 0.4, 2.6); stroke(g, rgba('#ffffff', 0.7), 0.8);
    g.beginPath(); g.moveTo(-60, -14); g.lineTo(-56, -24); g.lineTo(-48, -24); g.lineTo(-44, -14); g.closePath(); g.fillStyle = '#b8804a'; g.fill(); stroke(g, INK, 0.8); g.beginPath(); g.moveTo(-58.6, -18); g.lineTo(-45.4, -18); stroke(g, '#6a6a72', 1.2);      // a wash tub
    g.beginPath(); g.moveTo(-64, 0); g.lineTo(-64, -34); stroke(g, INK, 3); stroke(g, '#7a5232', 1.7); rrect(g, -68, -44, 8, 10, 1.5); g.fillStyle = '#ffd870'; g.fill(); stroke(g, INK, 0.8);                                          // a lantern on a post
    snow9(g, -64, -44.6, 5.4, 2);
  },
  w_hall(g) {                                     // a ropeway down to the valley: station, wheel, pylon and cable
    stoneWall(g, -78, -24, 80, 24, '#9a9aa4');
    planks(g, -74, -68, 72, 44, '#b8804a');
    g.strokeStyle = INK; g.lineWidth = 0.9; g.strokeRect(-74, -68, 72, 44);
    g.fillStyle = '#2a1e18'; g.fillRect(-30, -62, 28, 38); g.strokeRect(-30, -62, 28, 38);                                             // the bay the car comes home to
    rrect(g, -66, -58, 14, 16, 2); g.fillStyle = '#ffe9a0'; g.fill(); stroke(g, INK, 0.8); g.fillStyle = INK; g.fillRect(-59.4, -58, 0.8, 16);
    rrect(g, -50, -52, 13, 28, 2); g.fillStyle = '#7a4a2a'; g.fill(); stroke(g, INK, 0.9); ell(g, -40, -38, 1.2, 1.2, '#f2c23a', INK, 0.3);
    g.beginPath(); g.moveTo(-84, -64); g.lineTo(-46, -104); g.lineTo(-30, -104); g.lineTo(12, -64); g.closePath(); g.fillStyle = lgrad(g, 0, -104, 0, -64, ['#6a5648', '#4a3a30']); g.fill(); stroke(g, INK, 1.1);
    g.beginPath(); g.moveTo(-72, -77); g.lineTo(-46, -104); g.lineTo(-30, -104); g.lineTo(-2, -77.4); g.quadraticCurveTo(-12, -72, -22, -78); g.quadraticCurveTo(-36, -70, -48, -78); g.quadraticCurveTo(-60, -71, -72, -77); g.closePath(); g.fillStyle = '#f8fcff'; g.fill(); stroke(g, rgba('#8aa0b8', 0.7), 0.5);
    g.beginPath(); g.moveTo(-84, -64); g.lineTo(12, -64); stroke(g, '#3a2c24', 3);
    // the pylon
    for (const x of [40, 66]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(53 + (x - 53) * 0.18, -156); stroke(g, INK, 3.6); stroke(g, '#8a6a4a', 2.2); }
    g.strokeStyle = '#6a4e36'; g.lineWidth = 1.2; for (let k = 0; k < 6; k++) { const y0 = -6 - k * 24, y1 = y0 - 24, w0 = 13 * (1 - k * 0.137), w1 = 13 * (1 - (k + 1) * 0.137); g.beginPath(); g.moveTo(53 - w0, y0); g.lineTo(53 + w1, y1); g.moveTo(53 + w0, y0); g.lineTo(53 - w1, y1); g.stroke(); }
    g.fillStyle = '#5a4636'; g.fillRect(40, -160, 26, 5); g.strokeStyle = INK; g.lineWidth = 0.8; g.strokeRect(40, -160, 26, 5);
    for (const x of [44, 62]) ell(g, x, -163, 3.4, 3.4, '#8a8a92', INK, 0.8);
    snow9(g, 53, -160.4, 12, 2.6);
    // the cables: one going down, one coming back
    g.beginPath(); g.moveTo(-10, -72); g.lineTo(44, -166); g.lineTo(80, -186); g.moveTo(-6, -64); g.lineTo(62, -166); g.lineTo(82, -177); stroke(g, '#3a3a42', 1.1);
    ell(g, -8, -68, 9.4, 9.4, '#6a6a72', INK, 1.1); ell(g, -8, -68, 6.6, 6.6, '#4a4a52', INK, 0.6);                                     // the bull wheel
    crate(g, 22, 0, 12, '#b8844a', '#e0405a'); crate(g, 24, -12, 10, '#a87440'); ell(g, -70, -3, 8, 5, '#f4f8fa', rgba('#8aa0b8', 0.8), 0.6);
  },
  w_dome(g) {                                     // spires of clear ice on a ring of old stones
    g.beginPath(); g.ellipse(0, -3, 74, 12, 0, 0, Math.PI * 2); g.fillStyle = lgrad(g, 0, -15, 0, 9, ['#ffffff', '#e4eef6', '#b8cce0']); g.fill(); stroke(g, rgba('#8aa0b8', 0.8), 0.8);
    const stone = (x, y, w, h, a) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w * 0.86, -h * 0.9); g.quadraticCurveTo(0, -h * 1.08, w * 0.8, -h * 0.86); g.lineTo(w, 0); g.closePath(); g.fillStyle = lgrad(g, -w, 0, w, 0, ['#a8a8b2', '#84848e', '#5a5a66']); g.fill(); stroke(g, INK, 0.9); g.beginPath(); g.arc(0, -h * 0.55, w * 0.46, 0.5, 5.2); stroke(g, rgba('#d8e8f8', 0.7), 0.8); snow9(g, 0, -h * 0.94, w * 0.86, h * 0.1 + 1); g.restore(); };
    stone(-44, -11, 6, 24, -0.08); stone(44, -11, 6, 26, 0.06); stone(-22, -13, 5, 20, 0.04); stone(22, -13, 5, 21, -0.05);
    const ice = (x, y, h, w, a) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h + w * 1.5); g.lineTo(0, -h); g.lineTo(w, -h + w * 1.5); g.lineTo(w, 0); g.closePath();
      g.fillStyle = lgrad(g, -w, 0, w, 0, ['#f4fdff', '#b8ecf8', '#7cc4e4', '#5aa0cc']); g.fill(); stroke(g, '#2a5a7a', 0.9);
      g.beginPath(); g.moveTo(w * 0.24, 0); g.lineTo(w * 0.24, -h + w * 1.3); g.lineTo(0, -h); g.lineTo(w, -h + w * 1.5); g.lineTo(w, 0); g.closePath(); g.fillStyle = rgba('#3a7ab0', 0.3); g.fill();
      g.beginPath(); g.moveTo(-w * 0.4, -3); g.lineTo(-w * 0.4, -h + w * 1.6); g.lineTo(0, -h); stroke(g, rgba('#ffffff', 0.85), 0.9);
      g.beginPath(); g.moveTo(w * 0.24, 0); g.lineTo(w * 0.24, -h + w * 1.3); g.lineTo(0, -h); stroke(g, rgba('#2a5a7a', 0.45), 0.5);
      g.restore();
    };
    ice(-28, -8, 84, 8, -0.24); ice(27, -8, 98, 9, 0.21); ice(-13, -6, 132, 10, -0.09); ice(14, -6, 116, 9, 0.11); ice(0, -5, 184, 13, 0);
    ice(-38, -3, 44, 6, -0.5); ice(40, -3, 50, 6.4, 0.48); ice(-8, -1, 38, 5.4, -0.16); ice(11, -1, 30, 5, 0.3);
    stone(-60, -3, 7, 30, -0.05); stone(60, -3, 7, 28, 0.07);
    for (const [x, y, rx] of [[-26, -1, 12], [28, 0, 13], [0, 2, 16]]) snow9(g, x, y, rx, 3.6);
  },
};
PLACE_DRAW.ridge = RIDGE_DRAW;

// ---------------------------------------------------------------- the ridge's Wonders at work
// Steam drifts off the spring, the red car rides up and down the cable, and the northern lights play over the ice.
const ROPE9 = { ax: -4, ay: -72, bx: 46, by: -160 };
WONDER_LIVE.ridge = {
  w_clock(ctx, bx, by, t, night) {
    const pq = R.q.parts;
    if (Math.random() < 0.16 * pq) addPart({ type: 'steam', x: bx + 46 + (Math.random() - 0.5) * 34, y: by - 8, vy: -15, vx: (Math.random() - 0.5) * 5, max: 2.2, size: 6 });
    if (Math.random() < 0.05 * pq) addPart({ type: 'steam', x: bx, y: by - 182, vy: -13, vx: 3, max: 2.4, size: 5 });
    if (night > 0.15) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gl = ctx.createRadialGradient(bx - 64, by - 39, 1, bx - 64, by - 39, 26); gl.addColorStop(0, `rgba(255,214,120,${(0.42 * night).toFixed(3)})`); gl.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = gl; ctx.fillRect(bx - 90, by - 65, 52, 52); ctx.restore(); }
  },
  w_hall(ctx, bx, by, t) {
    // the car goes up, waits, comes down, waits
    const c = (t * 0.07) % 1, u = c < 0.42 ? gSm(c / 0.42) : c < 0.5 ? 1 : c < 0.92 ? 1 - gSm((c - 0.5) / 0.42) : 0, moving = (c < 0.42 || (c >= 0.5 && c < 0.92));
    const x = bx + ROPE9.ax + (ROPE9.bx - ROPE9.ax) * (0.1 + 0.8 * u), y = by + ROPE9.ay + (ROPE9.by - ROPE9.ay) * (0.1 + 0.8 * u), sw = moving ? Math.sin(t * 3) * 0.05 : 0;
    const wa = moving ? t * 2.4 * (c < 0.5 ? 1 : -1) : 0;
    ctx.strokeStyle = 'rgba(61,42,31,0.85)'; ctx.lineWidth = 1; ctx.beginPath(); for (let k = 0; k < 3; k++) { const a = wa + k * Math.PI / 3; ctx.moveTo(bx - 8 - Math.cos(a) * 6.4, by - 68 - Math.sin(a) * 6.4); ctx.lineTo(bx - 8 + Math.cos(a) * 6.4, by - 68 + Math.sin(a) * 6.4); } ctx.stroke();
    ctx.save(); ctx.translate(x, y); ctx.rotate(sw);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 7); ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke(); ell(ctx, 0, 0, 1.8, 1.8, '#8a8a92', INK, 0.6);
    rrect(ctx, -8, 6, 16, 12.4, 3); ctx.fillStyle = '#d8402e'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.fillStyle = '#f2c23a'; ctx.fillRect(-8, 13.4, 16, 1.8);
    rrect(ctx, -6, 7.6, 5.2, 4.6, 1); ctx.fillStyle = '#cfeaf6'; ctx.fill(); ctx.lineWidth = 0.5; ctx.stroke(); rrect(ctx, 0.8, 7.6, 5.2, 4.6, 1); ctx.fill(); ctx.stroke();
    ctx.restore();
  },
  w_dome(ctx, bx, by, t, night) {
    if (night > 0.08) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const ray = (col, x, y, w, h, al) => { ctx.save(); ctx.translate(x, y); ctx.scale(1, h / w); ctx.globalAlpha = Math.max(0, Math.min(1, al)); stampAt(ctx, glowCell(col), 0, 0, w); ctx.restore(); };
      for (let k = 0; k < 15; k++) {                // curtains of light: tall soft rays that sway and flicker, fading out at either end
        const u = k / 14, edge = Math.sin(u * Math.PI), x = bx - 104 + u * 208 + Math.sin(t * 0.5 + k * 1.7) * 7;
        const h = 40 + 16 * Math.sin(t * 0.7 + k * 0.9) + 18 * edge, y = by - 206 - 26 * edge + Math.sin(t * 0.4 + k * 0.6) * 6;
        const al = night * (0.56 + 0.2 * Math.sin(t * 1.3 + k * 2.1)) * (0.3 + 0.7 * edge);
        ray('#5affb0', x, y, 17, h, al); ray('#b0ffd8', x, y + h * 0.45, 9, h * 0.5, al * 0.7);
        if (k % 3 === 1) ray('#c080ff', x + 5, y - h * 0.5, 13, h * 0.8, al * 0.85);
      }
      ctx.globalAlpha = Math.max(0, Math.min(1, 0.3 * night * (0.8 + 0.2 * Math.sin(t * 1.3)))); ctx.save(); ctx.translate(bx, by - 76); ctx.scale(1, 1.25); stampAt(ctx, glowCell('#8cf0ff'), 0, 0, 62); ctx.restore(); ctx.globalAlpha = 1;
      ctx.restore();
    }
    const T9 = [[0, -186], [-25, -136], [26, -120], [-48, -88], [48, -102]], i = ((t * 0.8) | 0) % T9.length, k = (t * 0.8) % 1;      // a glint on one tip after another
    ctx.globalAlpha = Math.sin(k * Math.PI) * (0.55 + 0.45 * night); drawSprite(ctx, ART.icons.ui_star, bx + T9[i][0] - 5, by + T9[i][1] - 6, 0.2); ctx.globalAlpha = 1;
  },
};
;(window.__stage = window.__stage || []).push('fx9.js loaded');
