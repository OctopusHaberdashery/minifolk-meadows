// Minifolk Meadows — interface, part 11: a look at the place ahead.
// Two things. A postcard of the next place, painted once from that place's own art, shown in the window that asks
// whether to keep farming or move on. And a short film played when the player does move on: three farms laid out by
// hand in the new place (early, mid and late game) that the camera drifts across before the new homestead begins.
// Neither touches a save: the postcard only paints a picture, and the film runs in an unsaved world like the one
// behind the title screen (slot -1, UI.inGame off, so nothing autosaves), after the old homestead has been saved.
'use strict';

const css11 = document.createElement('style');
css11.textContent = `
.pcard{margin:.7rem 0 0;border:3px solid var(--ink);border-radius:.9rem;overflow:hidden;background:var(--paper);box-shadow:0 .2rem 0 var(--ink)}
.pcard img{display:block;width:100%;height:auto}
.pcard .pcap{padding:.4rem .7rem .5rem;font-size:.85rem;text-align:left;line-height:1.3}
.pcard .pcap b{display:block;font-size:1rem}
#showcase{position:fixed;top:0;right:0;bottom:0;left:0;z-index:60;color:#fff8e8;touch-action:none;user-select:none;-webkit-user-select:none}
#showcase .sfade{position:absolute;top:0;right:0;bottom:0;left:0;background:#1a1420;opacity:1;pointer-events:none}
#showcase .sbar{position:absolute;left:0;right:0;background:#1a1420;display:flex;align-items:center;padding:0 1rem;box-sizing:border-box}
#showcase .stop{top:0;height:11%;min-height:3.2rem;justify-content:space-between;padding-top:env(safe-area-inset-top,0)}
#showcase .sbot{bottom:0;height:16%;min-height:5.4rem;flex-direction:column;justify-content:center;text-align:center;padding-bottom:env(safe-area-inset-bottom,0)}
#showcase .sname{font-size:1.25rem;font-weight:900;display:flex;align-items:center;gap:.5rem}
#showcase .sk{font-size:1.5rem;font-weight:900;line-height:1.15;transition:opacity .35s}
#showcase .ss{font-size:.95rem;font-weight:700;opacity:.85;margin-top:.15rem;transition:opacity .35s}
#showcase .sdots{margin-top:.4rem;font-size:.7rem;letter-spacing:.4rem;opacity:.8}
`;
document.head.appendChild(css11);

// ---------------------------------------------------------------- a postcard of a place
// The sprite makers ask which place is in hand (WORLD) to choose its trees, buildings and animals. Painting a picture
// of another place only needs that one answer changed for a moment; none of the game's lists are swapped.
function inWorld11(w, f) { const keep = WORLD; WORLD = w; try { return f(); } finally { WORLD = keep; } }
const POSTCARD11 = {}, SOIL11 = { xeno: '#5c3a78', moon: '#6a5a50' };
function placeCrops11(w) { return (WORLD_LEVELS[w] || LEVELS).filter(l => l.crop).map(l => l.crop); }
function placePostcard(w) {
  if (w in POSTCARD11) return POSTCARD11[w];
  POSTCARD11[w] = '';
  try {
    const W = 560, H = 216, k = 2, cv = newCanvas(W * k, H * k), g = cv.getContext('2d'), rnd = mulberry(WORLD_ORDER.indexOf(w) * 977 + 11);
    const L = GROUND_LOOK[w] || GROUND_LOOK.meadow, P = L.P, sand = Array.isArray(L.sand) ? `rgb(${L.sand.slice(0, 3).join(',')})` : '#e8d8a8';
    g.scale(k, k);
    inWorld11(w, () => {
      // the ground: the place's three greens (or lilacs, or snows) in soft patches, with tufts and flowers
      g.fillStyle = P.A; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 30; i++) { const x = rnd() * W, y = rnd() * H, r = 30 + rnd() * 60, c = i % 2 ? P.B : P.C; g.fillStyle = rgrad(g, x, y, r, [rgba(c, 0.5), rgba(c, 0)]); g.fillRect(x - r, y - r, r * 2, r * 2); }
      g.fillStyle = lgrad(g, 0, 0, 0, 70, [rgba(P.F, 0.55), rgba(P.F, 0)]); g.fillRect(0, 0, W, 70);                       // the shade of the wilds along the top
      for (let i = 0; i < 150; i++) {
        const x = rnd() * W, y = 40 + rnd() * (H - 40);
        if (i % 5 === 0) { ell(g, x, y, 1.6, 1.6, P.flowers[i % P.flowers.length]); ell(g, x, y, 0.6, 0.6, '#fff6c0'); continue; }
        g.strokeStyle = P.tuft[i % P.tuft.length]; g.lineWidth = 1.1; g.lineCap = 'round';
        for (const d of [-1.6, 0, 1.6]) { g.beginPath(); g.moveTo(x + d, y); g.lineTo(x + d * 1.7, y - 4 - (d ? 0 : 1.5)); g.stroke(); }
      }
      g.lineCap = 'butt';
      // a pool in the corner
      g.beginPath(); g.ellipse(520, 214, 92, 44, -0.12, 0, Math.PI * 2); g.fillStyle = sand; g.fill();
      g.beginPath(); g.ellipse(524, 218, 82, 37, -0.12, 0, Math.PI * 2); g.fillStyle = lgrad(g, 0, 180, 0, 230, [L.water[0], L.water[1]]); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1; for (const [x, y, r] of [[500, 200, 9], [530, 206, 7], [476, 208, 5]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.3, 0, 0, Math.PI * 2); g.stroke(); }
      // a bed of this place's crops, from its first to its last
      const crops = placeCrops11(w), pick = [0, 0.1, 0.22, 0.34, 0.46, 0.58, 0.7, 0.8, 0.9, 1].map(f => crops[Math.round(f * (crops.length - 1))]);
      rrect(g, 196, 92, 172, 76, 6); g.fillStyle = SOIL11[w] || '#7a5638'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.4; g.stroke();
      g.strokeStyle = 'rgba(0,0,0,0.16)'; g.lineWidth = 1; for (let y = 104; y < 166; y += 9) { g.beginPath(); g.moveTo(200, y); g.lineTo(364, y); g.stroke(); }
      // everything that stands up, painted back to front
      const things = [];
      const put = (y, f) => things.push([y, f]);
      const spr = (s, x, y, sc) => put(y, () => drawSprite(g, s, x, y, sc));
      const kinds = ['bigoak', 'pine', 'oak', 'birch', 'bigoak', 'oak', 'pine', 'birch', 'oak', 'bigoak', 'pine', 'oak', 'birch'];
      kinds.forEach((kd, i) => { try { spr(treeSprite(kd, i % 3), -8 + i * 48 + rnd() * 14, 44 + rnd() * 22 + (i % 2) * 8, 0.78); } catch (e) { } });
      for (const [kd, x, y] of [['bush', 28, 96], ['rock', 392, 84], ['bush', 540, 100], ['rock', 20, 190], ['bush', 420, 206]]) { try { spr(treeSprite(kd, 1), x, y, 0.8); } catch (e) { } }
      spr(buildingSprite('w_dome'), 92, 176, 0.62);
      spr(buildingSprite('storehouse'), 166, 112, 0.7);
      pick.forEach((c, i) => { if (!c) return; _plantMade = 0; const x = 216 + (i % 5) * 33, y = 122 + ((i / 5) | 0) * 34; spr(plantSprite(c, GROW_N), x, y, 0.68); });
      const cx = 462, cy = 150, cs = 0.8;
      spr(buildingSprite('coop'), cx, cy, cs);
      for (const [i, x, y, yaw] of [[0, 30, -40, 0.5], [1, 46, -22, 2.4], [2, 58, -42, 4]]) put(cy + y * cs, () => { g.save(); g.translate(cx + x * cs, cy + y * cs); g.scale(1.25, 1.25); hen3d(g, 0, 0, yaw, i * 2, i, 0, 0); g.restore(); });
      put(cy + (PEN_Y1 + 4) * cs, () => drawSprite(g, penFront('coop'), cx, cy + (PEN_Y1 + 4) * cs, cs));
      put(196, () => { g.save(); g.translate(300, 196); g.scale(1.45, 1.45); cow3d(g, 0, 0, 0.9, 0, 1, 0, 0); g.restore(); });
      put(204, () => { g.save(); g.translate(206, 204); g.scale(1.1, 1.1); drawCart(g, { x: 0, y: 0, face: 1, moving: false, bob: 0, load: {} }, 0); g.restore(); });
      put(300, () => { g.save(); g.translate(506, 203); g.scale(1.5, 1.5); duck3d(g, 0, 0, 2.6, 0.4, true); g.restore(); });
      things.sort((a, b) => a[0] - b[0]);
      for (const t of things) { try { t[1](); } catch (e) { console.error(e); } }
      // a soft dark edge, like an old card
      g.fillStyle = rgrad(g, W / 2, H / 2, W * 0.62, ['rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(20,10,30,0.3)']); g.fillRect(0, 0, W, H);
    });
    POSTCARD11[w] = cv.toDataURL('image/jpeg', 0.88);
    cv.width = 0; cv.height = 0;
  } catch (e) { console.error(e); }
  return POSTCARD11[w];
}
// the card itself, for the Fair's window: the picture, the place's name and what is new there
function nextPlaceCard(w) {
  const d = WORLDS[w]; if (!d) return '';
  const url = placePostcard(w);
  return `<div class="pcard">${url ? `<img src="${url}" alt="">` : ''}<div class="pcap"><b>Next: ${d.name}</b>${d.blurb}</div></div>`;
}

// ---------------------------------------------------------------- the film: three farms in the new place
const SHOWCASE = { over: true, el: null, t: 0, i: 0, scenes: null, end: null, limit: 0 };
const lerp11 = (a, b, u) => a + (b - a) * u;
// laying out a farm by hand: everything is measured from the homestead's centre
const at11 = (dx, dy) => idx(CX + dx, CY + dy);
function clear11(x0, y0, x1, y1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inMap(CX + x, CY + y)) S.cover[at11(x, y)] = COVER.NONE; }
function path11(x0, y0, x1, y1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inMap(CX + x, CY + y) && !S.plots[at11(x, y)]) S.floor[at11(x, y)] = FLOOR.PATH; }
function put11(type, dx, dy, o) {
  if (!BUILDINGS[type]) return null;
  const b = addBuilding(type, CX + dx, CY + dy, true), r = b.recipe ? RECIPE[b.recipe] : BUILDINGS[type].proc ? RECIPES.find(x => x.at === type) : null;
  if (r) { b.recipe = r.id; b.phase = 'work'; b.got = Object.assign({}, r.in); b.transit = {}; b.t = r.t * (0.15 + 0.5 * Math.random()); b.repeat = true; }      // already busy, so chimneys smoke and sails turn
  if (BUILDINGS[type].tree) b.age = TREE_GROW * 1.2;
  if (o) Object.assign(b, o);
  return b;
}
function field11(x0, y0, w, h, crops, ripe) {      // a block of beds: the crops in bands, at every stage of growing
  crops = crops.filter(Boolean); if (!crops.length) return;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = at11(x0 + x, y0 + y);
    if (!S.plots[i]) makePlot(i, crops[Math.min(crops.length - 1, Math.floor(x * crops.length / w))], true);
    const p = S.plots[i]; if (!p) continue;
    p.t = growTarget(p) * Math.min(1, ripe + 0.16 * ((x * 5 + y * 3) % 4)); p.wet = 2;
  }
}
function folk11(n, crops) {      // Minifolk, set down on the paths
  const spots = []; for (let i = 0; i < MW * MH; i++) if (S.floor[i] === FLOOR.PATH) spots.push(i);
  crops = crops.filter(c => c && CROP[c]);
  for (let k = 0; k < n && spots.length && crops.length; k++) { const i = spots[(Math.random() * spots.length) | 0]; S.minifolks.push(makeMinifolk(crops[k % crops.length], (i % MW + 0.5) * T, (((i / MW) | 0) + 0.5) * T)); }
}
function base11(day) {      // a fresh, unsaved homestead: the two starting buildings, nine beds and Pip
  newGame(-1);
  S.level = LEVELS.length - 1; S.day = day; S.weather = { rain: 0, next: 1e9 };      // nothing left to unlock, so no fanfares; no rain
  for (const k in PENS) delete PENS[k];
}
function showEarly11(C) {
  base11(0.34);
  clear11(-5, -4, 6, 5);
  field11(-4, -1, 3, 3, [C[0]], 0.5);
  field11(-4, 3, 3, 2, [C[1]], 0.25);
  put11('well', 4, -1);
  path11(1, 0, 3, 0);
  folk11(2, [C[0], C[1]]);
}
function showMid11(C) {
  base11(0.46);
  clear11(-12, -9, 11, 8);
  field11(-4, -1, 3, 3, [C[0]], 0.55);
  field11(-9, -1, 4, 3, [C[2], C[3]], 0.45);
  field11(-9, 3, 8, 3, [C[4], C[5], C[6], C[8], C[10], C[12]], 0.4);
  put11('coop', -10, -6, { herd: 5 }); put11('barn', -6, -6, { herd: 4 }); put11('hive', -11, -2);
  put11('mill', 4, -3); put11('oven', 7, -3); put11('pot', 4, 1); put11('kettle', 7, 1);
  put11('well', 4, -8); put11('house', 8, -8);
  const trees = Object.keys(BUILDINGS).filter(t => BUILDINGS[t].tree);
  [[3, 5], [5, 5], [7, 5], [9, 5], [4, 7], [6, 7], [8, 7]].forEach(([x, y], i) => { if (trees.length) put11(trees[i % trees.length], x, y); });
  put11('scarecrow', -5, 2); put11('compost', -10, 2); put11('doghouse', -11, 6);
  for (const [x, y] of [[-1, -2], [-1, 2], [3, -1], [9, -1]]) put11('lantern', x, y);
  for (const [x, y] of [[6, -1], [3, 3], [6, 3]]) put11('flowers', x, y);
  path11(0, -8, 0, 7); path11(-11, -3, 0, -3); path11(0, 0, 10, 0); path11(0, -5, 9, -5);
  folk11(8, C.slice(0, 13));
}
function showLate11(C) {
  showMid11(C);
  S.day = 0.6;
  for (let y = -12; y <= 12; y++) for (let x = -17; x <= 16; x++) if (inMap(CX + x, CY + y) && (x < -12 || x > 11 || y < -9 || y > 8)) S.cover[at11(x, y)] = COVER.NONE;
  put11('w_clock', -16, -11); put11('w_hall', -3, -12); put11('w_dome', 12, -11);
  const n = C.length, late = [0.5, 0.58, 0.66, 0.74, 0.8, 0.86, 0.93, 1].map(f => C[Math.round(f * (n - 1))]);
  for (let r = 0; r < 4; r++) field11(-17, -6 + r * 3, 4, 3, [late[r * 2], late[r * 2 + 1]], 0.5);
  put11('loom', 11, -6); put11('still', 14, -6); put11('teahouse', 11, -3); put11('chandlery', 14, -3);
  put11('barrel', 11, 1); put11('crock', 12, 1); put11('dryer', 13, 1); put11('juicer', 14, 1);
  put11('press', 11, 3); put11('house', 14, 3); put11('house', 11, 6); put11('cottage', 14, 6);
  for (let y = 8; y <= 11; y++) for (let x = 12; x <= 15; x++) if (Math.hypot(x - 13.5, y - 9.6) < 1.75) S.cover[at11(x, y)] = COVER.WATER;      // a pool for the paddlers
  put11('duckhouse', 11, 9, { herd: 4 });
  put11('fountain', -1, 9); put11('lm_shrine', -6, 9, { restored: 1 }); put11('lm_boat', 4, 9, { restored: 1 }); put11('stable', 8, 9);
  if (BUILDINGS.jellymoor) put11('jellymoor', -12, 9, { herd: 5 }); else { put11('statue', -12, 9); put11('topiary', -11, 10); }
  put11('owlbox', -9, 9); put11('cattree', -8, 10);
  for (const [x, y] of [[-2, 9], [1, 9]]) put11('flowers', x, y);
  for (const [x, y] of [[-2, 10], [1, 10]]) put11('bench', x, y);
  for (const [x, y] of [[-3, 10], [2, 10], [10, -7], [-13, -7], [13, 5]]) put11('lantern', x, y);
  path11(-12, -7, -12, 8); path11(10, -6, 10, 8); path11(-12, 8, 10, 8); path11(-12, -7, 0, -7);
  folk11(10, C.slice(Math.max(0, n - 14)));
}
function showText11(k, s, i, n) {
  const el = SHOWCASE.el; if (!el) return;
  el.querySelector('.sk').textContent = k; el.querySelector('.ss').textContent = s;
  el.querySelector('.sdots').textContent = Array.from({ length: n }, (_, j) => j === i ? '●' : '○').join('');
}
function showScene11(i) {
  const A = SHOWCASE, sc = A.scenes[i];
  A.i = i; A.t = 0;
  sc.build();
  A.clock = performance.now();
  rebuildOcc(); recalcJB();
  R.parts = []; R.amb = []; R.wetA = {}; R.groundDirtyAll();
  // fit the farm to the screen between the two dark bands; where it is wider than the screen, drift across it
  const z = Math.max(sc.z[0], Math.min(sc.z[1], Math.min(R.W / (sc.fit[0] * T), R.H * 0.73 / (sc.fit[1] * T)))), vw = R.W / (T * z), span = Math.max(1.2, (sc.fit[0] - vw) / 2);
  const cy = (CY + sc.at[1] + 0.5 + (0.16 - 0.11) / 2 * R.H / (T * z)) * T;
  A.c0 = [(CX + sc.at[0] + 0.5 - span) * T, cy, z]; A.c1 = [(CX + sc.at[0] + 0.5 + span) * T, cy, z * 1.06];
  R.cam.x = A.c0[0]; R.cam.y = A.c0[1]; R.cam.z = A.c0[2];
  showText11(sc.k, sc.s(), i, A.scenes.length);
}
function showTick11() {      // called once a frame while the film runs (main.js)
  const A = SHOWCASE; if (A.over) return;
  try {
    const now = performance.now(); A.t += Math.min(0.6, Math.max(0, (now - A.clock) / 1000)); A.clock = now;      // by the wall clock, so a slow tablet shows the same film in the same time, only less smoothly
    const sc = A.scenes[A.i], D = sc.dur, t = A.t;
    // dark at each cut while the new ground is painted, then clear, then dark again at the end
    const a = t < 0.5 ? 1 : t < 1.15 ? 1 - (t - 0.5) / 0.65 : t > D - 0.5 ? (t - (D - 0.5)) / 0.5 : 0;
    A.fade.style.opacity = Math.max(0, Math.min(1, a)).toFixed(3);
    const u = Math.min(1, t / D);
    R.cam.x = lerp11(A.c0[0], A.c1[0], u); R.cam.y = lerp11(A.c0[1], A.c1[1], u); R.cam.z = lerp11(A.c0[2], A.c1[2], u);
    if (t >= D) { if (A.i + 1 < A.scenes.length) showScene11(A.i + 1); else A.end(); }
  } catch (e) { console.error(e); A.end(); }
}
// Play it, then call done() (which starts the new homestead). Whatever goes wrong, done() is still called, once.
function playShowcase(world, done) {
  const A = SHOWCASE;
  A.over = false;
  A.end = () => { if (A.over) return; A.over = true; clearTimeout(A.limit); UI.show = null; if (A.el) A.el.remove(); A.el = null; done(); };
  A.limit = setTimeout(() => A.end(), 40000);      // and never longer than this, even if the screen stops drawing
  try {
    if (UI.inGame && S && S.slot > 0) saveGame();      // the homestead being left, once more, while it is still the one in hand
    closeModal(); closePanel(); setMode(null);
    UI.inGame = false; UI.paused = false; $('hud').classList.add('hidden'); $('title').classList.add('hidden');
    setWorld(world);
    const d = WORLDS[world], C = placeCrops11(world), nm = id => (ITEM[id] || CROP[id] || { name: id }).name, bn = t => BUILDINGS[t] ? BUILDINGS[t].name : '';
    A.scenes = [
      { k: 'Early game', s: () => `${nm(C[0])}, ${nm(C[1])}, a ${bn('storehouse')} and a market stall`, build: () => showEarly11(C), dur: 4.6, at: [-0.5, 0.2], fit: [14, 11], z: [0.8, 1.7] },
      { k: 'Mid game', s: () => `The ${bn('coop')} and ${bn('barn')}, workshops and an orchard`, build: () => showMid11(C), dur: 5, at: [-0.5, -0.5], fit: [25, 18], z: [0.6, 1.25] },
      { k: 'Late game', s: () => `The ${bn('w_clock')}, the ${bn('w_hall')} and the ${bn('w_dome')}`, build: () => showLate11(C), dur: 5.8, at: [-0.5, -1.2], fit: [35, 28], z: [0.4, 1] },
    ];
    const el = A.el = document.createElement('div');
    el.id = 'showcase';
    el.innerHTML = `<div class="sfade"></div><div class="sbar stop"><div class="sname">${iconImg(d.icon, 'sm')}<span>${d.name}</span></div><button class="btn sm" data-a="skip">Skip ▸</button></div>
      <div class="sbar sbot"><div class="sk"></div><div class="ss"></div><div class="sdots"></div></div>`;
    A.fade = el.querySelector('.sfade');
    el.querySelector('[data-a=skip]').onclick = () => { AUDIO.sfx('click'); A.end(); };
    document.body.appendChild(el);
    showScene11(0);
    UI.show = showTick11;
  } catch (e) { console.error(e); A.end(); }
}
// the back button (or Esc) skips the film
const _hb11 = handleBack;
handleBack = function () { if (UI.show && !SHOWCASE.over) { SHOWCASE.end(); return true; } return _hb11(); };
window.onBackPressed = handleBack;
;(window.__stage = window.__stage || []).push('ui11.js loaded');
