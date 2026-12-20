// Minifolk Meadows — the places beyond the meadow, and what stands for what in each.
// Papaya Cove (cove.js), Rhubarb Ridge (ridge.js), Dragonmelon Dome (moon.js) and Wobblefruit World (xeno.js) each list one crop for every meadow crop, one dish for every
// meadow dish, and so on, with "tw" naming the meadow thing each one stands in for. This file ties those lists to the
// meadow's: it works out each place's recipes and levels from the meadow's, and gives the rest of the game a way to
// name a thing by its meadow name wherever the rules single one out. It is read after cove.js, ridge.js, moon.js and xeno.js and
// before data.js, which folds every place's lists into its own.
'use strict';

const PLACE = { cove: COVE, ridge: RIDGE, moon: MOON, xeno: XENO };
// TWINS[place][meadow id] is that place's own version; TWIN_BACK[id] is the meadow version of anything from elsewhere
const TWINS = {}, TWIN_BACK = {};
for (const w in PLACE) {
  const P = PLACE[w], M = TWINS[w] = {};
  for (const k of ['crops', 'flowers', 'goods', 'fish', 'farm', 'trees']) for (const e of P[k]) { e.w = w; if (e.tw) { M[e.tw] = e.id; TWIN_BACK[e.id] = e.tw; } }      // the last place has a few things with no twin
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
    for (const r of P.recipes || []) out.push(Object.assign({ w }, r));      // and any found nowhere else
  }
  return out;
}
// A place's levels are the meadow's with its own twins. A place may add levels of its own just before the fair
// ("levels"), and ask for more at the fair itself ("fairAdd"): the last place does both.
function placeLevels(list, w) {
  const P = PLACE[w], out = [], pace = o => { const r = {}; for (const k in o) r[k] = Math.max(1, Math.round(o[k] * PACE)); return r; };
  for (const l of list) {
    if (l.fair) for (const x of P.levels || []) out.push({ crop: x.crop, req: pace(x.req) });
    out.push({ crop: l.crop ? TWINS[w][l.crop] : null, fair: l.fair, req: l.req ? Object.assign(placeKeys(l.req, w), l.fair && P.fairAdd ? pace(P.fairAdd) : null) : null });
  }
  return out;
}
// which place the open homestead is in ('meadow', 'cove', 'ridge', 'moon' or 'xeno'; see setWorld in world12.js), and the way to name
// a thing by its meadow name: tw('acorns') is 'coconuts' in the cove and 'beechnuts' on the ridge
let WORLD = 'meadow';
const tw = id => (TWINS[WORLD] && TWINS[WORLD][id]) || id;
;(window.__stage = window.__stage || []).push('places.js loaded');
