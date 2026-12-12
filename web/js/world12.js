// Minifolk Meadows — world, part 12: which place a homestead is in.
// Every homestead is either in the meadow or in Papaya Cove (cove.js). The lists of crops, goods, recipes, fish,
// trees and levels hold both places' things while the game loads, so that every picture gets painted; setWorld()
// then cuts each list down to the one place, and swaps the names and sentences that differ between them. It runs
// whenever a homestead is started or opened, before anything of it is built.
'use strict';

const WORLDS = {
  meadow: {
    id: 'meadow', name: 'Minifolk Meadows', icon: 'carrot',
    cover: ['', 'Brambles', 'Tree', 'Old Tree', 'Boulder', 'Pond'],
    herd: { coop: { one: 'hen', many: 'hens', out: 'eggs', emoji: '🐔' }, barn: { one: 'cow', many: 'cows', out: 'milk', emoji: '🐄' }, duckhouse: { one: 'duck', many: 'ducks', out: 'duckeggs', emoji: '🦆' } },
    tx: {
      place: 'meadow', fair: 'Grand Harvest Fair', fairThe: 'the Fair', fairSub: 'Your meadow is the talk of the land',
      fairBody: 'Folk came from every valley to taste your kimchi, jams, beers and spirits. Your little meadow is the talk of the land.',
      fairDone: 'Grand Harvest Fair complete! The meadow is yours.',
      pipFirst: `Hi! I'm <b>Pip</b>. I'll plant and harvest these carrots and carry them to the storehouse. Watch them grow!`,
      pestMouse: 'Field mice are nibbling your crops! Minifolk will shoo them, but a <b>Barn Owl Box</b> or <b>Cat Tree</b> (Build → Farm) stops them for good.',
      pestSquirrel: 'Squirrels are stealing ripe crops! A <b>Dog House</b> or <b>Cat Tree</b> (Build → Farm) will chase them off.',
      gather: 'Picking up acorns', nutHeavy: 'Heavy with acorns. They\'ll fall once the ones underneath are picked up',
      nutStages: ['In catkin', 'Acorns swelling', 'Acorns browning'], bees: 'Flowers for bees', woods: 'woods', pond: 'pond', river: 'river',
    },
  },
  cove: {
    id: 'cove', name: 'Papaya Cove', icon: 'papaya',
    cover: ['', 'Undergrowth', 'Palm', 'Old Palm', 'Lava Rock', 'Pool'],
    herd: { coop: { one: 'guinea fowl', many: 'guinea fowl', out: 'guineaeggs', emoji: '🐦' }, barn: { one: 'buffalo', many: 'buffalo', out: 'buffalomilk', emoji: '🐃' }, duckhouse: { one: 'goose', many: 'geese', out: 'gooseeggs', emoji: '🦢' } },
    tx: {
      place: 'cove', fair: 'Grand Lagoon Feast', fairThe: 'the Feast', fairSub: 'Your cove is the talk of the islands',
      fairBody: 'Boats came from every island to taste your achar, jams, ginger beer and rum. Your little cove is the talk of the sea.',
      fairDone: 'Grand Lagoon Feast complete! The cove is yours.',
      pipFirst: `Hi! I'm <b>Pip</b>. I'll plant and dig up this turmeric and carry it to the storehouse. Watch it grow!`,
      pestMouse: 'Land crabs are nibbling your crops! Minifolk will shoo them, but a <b>Heron Roost</b> or <b>Mongoose Den</b> (Build → Farm) stops them for good.',
      pestSquirrel: 'Monkeys are stealing ripe crops! A <b>Peacock Perch</b> or <b>Mongoose Den</b> (Build → Farm) will chase them off.',
      gather: 'Picking up coconuts', nutHeavy: 'Heavy with coconuts. They\'ll fall once the ones underneath are picked up',
      nutStages: ['In flower', 'Coconuts swelling', 'Coconuts ripening'], bees: 'Flowers for jewel bees', woods: 'jungle', pond: 'pool', river: 'channel',
    },
  },
};
const wtx = k => WORLDS[WORLD].tx[k];
const worldOf = d => d && WORLDS[d.world] ? d.world : 'meadow';

// Pip's first jobs name the first two crops, so the cove has its own opening lines; the rest are the same anywhere
const QUEST_LINES = { meadow: QUEST_LINE.slice() };
QUEST_LINES.cove = [
  { k: 'bank', a: 'turmeric', n: 3, r: 80, tx: `Hi, I'm <b>Pip</b>! Watch me dig up this turmeric and carry it to the storehouse.` },
  { k: 'sell', n: 5, r: 170, tool: 'coins', tx: `Tap the <b>coins</b> up top and sell 5 turmeric at the Market.` },
  { k: 'build', a: 'creator', n: 1, ri: ['turmeric', 8], tool: 'build', tx: `Open <b>Build → Homestead</b> and place a <b>Minifolk Creator</b>. I'll build it myself, piece by piece!` },
  { k: 'made', n: 1, r: 60, tx: `Tap the <b>Minifolk Creator</b> and turn 8 turmeric into a brand-new Minifolk!` },
  { k: 'plots', n: 12, r: 60, tool: 'build', tx: `More hands, more turmeric! <b>Build → Farm</b>: add 3 more Garden Plots.` },
  { k: 'clear', n: 3, r: 60, tool: 'clear', tx: `Tap <b>Clear</b> and cut back 3 ferns or palms to make room.` },
  { k: 'level', n: 1, r: 80, tx: `Bank 25 turmeric and we'll unlock <b>Millet</b>.` },
  { k: 'plant', a: 'millet', n: 4, r: 60, tool: 'crops', tx: `Tap <b>Crops</b>, pick Millet, then tap 4 plots to plant it.` },
  { k: 'build', a: 'mill', n: 1, r: 120, tool: 'build', tx: `Build a <b>Windmill</b> (Build → Crafting) to grind millet into flour.` },
  { k: 'bank', a: 'milletflour', n: 5, r: 120, tx: `Tap the Windmill, choose <b>Millet Flour</b>, and bank 5 bags.` },
].concat(QUEST_LINE.slice(10));

// the Recipe Book's chains, with each step swapped for its cove twin (rum is the one that goes a different way)
const CHAIN_NAMES_COVE = ['Lemongrass Flatbread', 'Jams & Jellies', 'Fiery Achar', 'Ginger Beer', 'Golden Agave', 'White & Spiced Rum', 'Passion Fruit Liqueur', 'Mango Brandy',
  'Chutney Flatbread', 'Woven Hammock', 'Vanilla Oil', 'Taro Shochu', 'Lychee Liqueur', 'Lagoon Platter', 'Fish & Cassava Chips', 'Coffee Cake'];
function coveChains(list) {
  const t = id => TWIN[id] || id;
  return list.map((c, i) => c.name === 'Vodka & Gin'
    ? { name: CHAIN_NAMES_COVE[i], steps: [['sugarcane'], ['canesugar', 'mill'], ['whiterum', 'still'], ['spicedrum', 'still', ['cinnamon']]] }
    : { name: CHAIN_NAMES_COVE[i] || c.name, steps: c.steps.map(s => [t(s[0])].concat(s[1] ? [s[1]] : [], s[2] ? [s[2].map(t)] : [])) });
}

const WORLD_ALL = {}, WORLD_KEEP = { b: {}, trees: {} }, WORLD_HOOKS = [];
function setWorld(id) {
  id = WORLDS[id] ? id : 'meadow';
  const lists = { CROPS, FLOWERS, GOODS, RECIPES, FISH, FARM_GOODS, TREES };
  for (const k in lists) {
    const A = lists[k];
    if (!WORLD_ALL[k]) WORLD_ALL[k] = A.slice();
    A.length = 0;
    for (const e of WORLD_ALL[k]) if (e.w === '*' || (e.w || 'meadow') === id) A.push(e);
  }
  LEVELS.length = 0; for (const l of WORLD_LEVELS[id]) LEVELS.push(l);
  // the trees that can be planted: only this place's are on the Build menu
  for (const t of WORLD_ALL.TREES) { if (BUILDINGS[t.id]) WORLD_KEEP.trees[t.id] = BUILDINGS[t.id]; delete BUILDINGS[t.id]; }
  for (const t of TREES) BUILDINGS[t.id] = WORLD_KEEP.trees[t.id];
  // names and descriptions that differ
  for (const t in COVE.buildings) {
    const B = BUILDINGS[t]; if (!B) continue;
    if (!WORLD_KEEP.b[t]) WORLD_KEEP.b[t] = { name: B.name, desc: B.desc };
    Object.assign(B, WORLD_KEEP.b[t], id === 'cove' ? COVE.buildings[t] : null);
  }
  const Wd = WORLDS[id];
  for (let k = 0; k < COVER_NAME.length; k++) COVER_NAME[k] = Wd.cover[k];
  for (const t in Wd.herd) Object.assign(HERD[t], Wd.herd[t]);
  QUEST_LINE.length = 0; for (const q of QUEST_LINES[id]) QUEST_LINE.push(q);
  if (typeof CHAINS !== 'undefined') {
    if (!WORLD_KEEP.chains) WORLD_KEEP.chains = { meadow: CHAINS.slice(), cove: coveChains(CHAINS) };
    CHAINS.length = 0; for (const c of WORLD_KEEP.chains[id]) CHAINS.push(c);
  }
  WORLD = id;
  for (const f of WORLD_HOOKS) f(id);
}
// a new homestead remembers where it is
const _ng12 = newGame;
newGame = function (slot) { const s = _ng12(slot); s.world = WORLD; return s; };
;(window.__stage = window.__stage || []).push('world12.js loaded');
