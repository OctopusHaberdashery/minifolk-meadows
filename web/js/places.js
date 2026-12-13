// Minifolk Meadows — the places beyond the meadow, and what stands for what in each.
// Papaya Cove (cove.js) and Rhubarb Ridge (ridge.js) each list one crop for every meadow crop, one dish for every
// meadow dish, and so on, with "tw" naming the meadow thing each one stands in for. This file ties those lists to the
// meadow's: it works out each place's recipes and levels from the meadow's, and gives the rest of the game a way to
// name a thing by its meadow name wherever the rules single one out. It is read after cove.js and ridge.js and
// before data.js, which folds every place's lists into its own.
'use strict';

const PLACE = { cove: COVE, ridge: RIDGE };
// TWINS[place][meadow id] is that place's own version; TWIN_BACK[id] is the meadow version of anything from elsewhere
const TWINS = {}, TWIN_BACK = {};
for (const w in PLACE) {
  const P = PLACE[w], M = TWINS[w] = {};
  for (const k of ['crops', 'flowers', 'goods', 'fish', 'farm', 'trees']) for (const e of P[k]) { e.w = w; M[e.tw] = e.id; TWIN_BACK[e.id] = e.tw; }
  for (const t of P.trees) { const s = 'seed_' + t.tw.replace('tree', ''); M[s] = t.seed; TWIN_BACK[t.seed] = s; }
  P.crops.forEach(c => { c.sea = [0, 1, 2, 3]; });
}
// one kind of list ('crops', 'goods' …) from every place, end to end
const placeAll = k => Object.keys(PLACE).reduce((a, w) => a.concat(PLACE[w][k]), []);
// a meadow recipe or level goal, with every name in it swapped for one place's twin
const placeKeys = (o, w) => { const r = {}, M = TWINS[w]; for (const k in o) r[M[k] || k] = o[k]; return r; };
// every meadow recipe, once for each place. A place's recipes keep the meadow's names but start with its own letter
// (r_flour is k_flour in the cove and g_flour on the ridge), and "recipeFix" lists the few that go a different way.
function placeRecipes(list) {
  const out = [];
  for (const w in PLACE) {
    const P = PLACE[w], M = TWINS[w];
    for (const r of list) out.push(Object.assign({ id: P.rid + r.id.slice(1), at: M[r.at] || r.at, in: placeKeys(r.in, w), out: [M[r.out[0]] || r.out[0], r.out[1]], t: r.t, lvl: r.lvl, w }, P.recipeFix[r.id] || {}));
  }
  return out;
}
const placeLevels = (list, w) => list.map(l => ({ crop: l.crop ? TWINS[w][l.crop] : null, fair: l.fair, req: l.req ? placeKeys(l.req, w) : null }));
// which place the open homestead is in ('meadow', 'cove' or 'ridge'; see setWorld in world12.js), and the way to name
// a thing by its meadow name: tw('acorns') is 'coconuts' in the cove and 'beechnuts' on the ridge
let WORLD = 'meadow';
const tw = id => (TWINS[WORLD] && TWINS[WORLD][id]) || id;
;(window.__stage = window.__stage || []).push('places.js loaded');
