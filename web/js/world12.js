// Minifolk Meadows — world, part 12: which place a homestead is in.
// Every homestead is in the meadow, in Papaya Cove (cove.js), on Rhubarb Ridge (ridge.js) or in Dragonmelon Dome
// (moon.js). The lists of crops,
// goods, recipes, fish, trees and levels hold every place's things while the game loads, so that every picture gets
// painted; setWorld() then cuts each list down to the one place, and swaps the names and sentences that differ
// between them. It runs whenever a homestead is started or opened, before anything of it is built.
'use strict';

const WORLDS = {
  meadow: {
    id: 'meadow', name: 'Minifolk Meadows', icon: 'carrot',
    blurb: 'Green fields, woods and a pond. Carrots to cocoa, hens and cows, ducks, bees and oaks.',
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
      shoo: 'Shooing mice',
      animals: 'coops and barns turn grain into eggs and milk; beehives make honey and speed up nearby crops. Tap a coop, barn or duck house',
      preen: 'The ducks drop feathers into storage as they go, handy for feather pillows',
      moveTo: 'begin a fresh <b>meadow</b>',
    },
  },
  cove: {
    id: 'cove', name: 'Papaya Cove', icon: 'papaya',
    blurb: 'A tropical lagoon ringed by jungle. Turmeric to coffee, guinea fowl and water buffalo, geese, jewel bees, coconut palms: all new.',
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
      shoo: 'Shooing crabs',
      animals: 'the guinea fowl run and buffalo barn turn grain into eggs and milk; jewel bee logs make wild honey and speed up nearby crops. Tap a run, barn or goose hut',
      preen: 'The geese drop soft down into storage as they go, handy for down cushions',
      moveTo: 'sail for <b>Papaya Cove</b>, a tropical lagoon',
    },
  },
  ridge: {
    id: 'ridge', name: 'Rhubarb Ridge', icon: 'rhubarb',
    blurb: 'A frosty high valley under snowy peaks. Radishes to chestnuts, ptarmigan and yaks, swans, bumblebees, beech and spruce: all new.',
    cover: ['', 'Scrub', 'Spruce', 'Old Spruce', 'Frosty Boulder', 'Tarn'],
    herd: { coop: { one: 'ptarmigan', many: 'ptarmigan', out: 'ptarmiganeggs', emoji: '🐦' }, barn: { one: 'yak', many: 'yaks', out: 'yakmilk', emoji: '🐂' }, duckhouse: { one: 'swan', many: 'swans', out: 'swaneggs', emoji: '🦢' } },
    tx: {
      place: 'ridge', fair: 'Grand Frost Fair', fairThe: 'the Frost Fair', fairSub: 'Your ridge is the talk of the mountains',
      fairBody: 'Sledges came over every pass to taste your piccalilli, jams, heather ale and aquavit. Your little ridge is the talk of the mountains.',
      fairDone: 'Grand Frost Fair complete! The ridge is yours.',
      pipFirst: `Hi! I'm <b>Pip</b>. I'll sow and pull these radishes and carry them to the storehouse. Watch them grow!`,
      pestMouse: 'Lemmings are nibbling your crops! Minifolk will shoo them, but an <b>Eagle Eyrie</b> or <b>Stoat Log</b> (Build → Farm) stops them for good.',
      pestSquirrel: 'Snow hares are stealing ripe crops! A <b>Fox Den</b> or <b>Stoat Log</b> (Build → Farm) will chase them off.',
      gather: 'Picking up beechnuts', nutHeavy: 'Heavy with beechnuts. They\'ll fall once the ones underneath are picked up',
      nutStages: ['In catkin', 'Beechnuts swelling', 'Husks splitting'], bees: 'Flowers for bumblebees', woods: 'spruce woods', pond: 'tarn', river: 'stream',
      shoo: 'Shooing lemmings',
      animals: 'the ptarmigan pen and yak byre turn grain into eggs and milk; bumblebee skeps make alpine honey and speed up nearby crops. Tap a pen, byre or swan nest',
      preen: 'The swans shed swansdown into storage as they go, handy for bolsters',
      moveTo: 'climb to <b>Rhubarb Ridge</b>, a frosty high valley',
    },
  },
  moon: {
    id: 'moon', name: 'Dragonmelon Dome', icon: 'dragonmelon',
    blurb: 'A great glass dome on the Moon. Carrobeets to cocoamonds, every crop spliced from two; quilkies and alpacows, pengucks, glowbees and robot guards: all new.',
    cover: ['', 'Tanglevine', 'Puffcap', 'Bubble Tree', 'Moon Rock', 'Reservoir'],
    herd: { coop: { one: 'quilkie', many: 'quilkies', out: 'quilkieeggs', emoji: '🐤' }, barn: { one: 'alpacow', many: 'alpacows', out: 'alpacowmilk', emoji: '🦙' }, duckhouse: { one: 'penguck', many: 'pengucks', out: 'penguckeggs', emoji: '🐧' } },
    tx: {
      place: 'dome', fair: 'Grand Earthrise Gala', fairThe: 'the Gala', fairSub: 'Your dome is the talk of the solar system',
      fairBody: 'Shuttles came from every colony to taste your relish, jams, ales and moonshine. Your little dome is the talk of the solar system.',
      fairDone: 'Grand Earthrise Gala complete! The dome is yours.',
      pipFirst: `Hi! I'm <b>Pip</b>. I'll plant and pull these carrobeets and carry them to the cargo pod. Watch them grow!`,
      pestMouse: 'Escaped hamsters are nibbling your crops! Minifolk will shoo them, but a <b>Scout Drone Pad</b> or <b>Mecha-Cat Post</b> (Build → Farm) stops them for good.',
      pestSquirrel: 'Sugar gliders are stealing ripe crops! A <b>Robo-Pup Kennel</b> or <b>Mecha-Cat Post</b> (Build → Farm) will chase them off.',
      gather: 'Picking up pecashews', nutHeavy: 'Heavy with pecashews. They\'ll fall once the ones underneath are picked up',
      nutStages: ['In flower', 'Pecashews swelling', 'Shells browning'], bees: 'Flowers for glowbees', woods: 'wild growth', pond: 'reservoir', river: 'canal',
      shoo: 'Shooing hamsters',
      animals: 'the quilkie coop and alpacow barn turn grain into eggs and milk; glowbee hives make glow honey and speed up nearby crops. Tap a coop, barn or penguck pod',
      preen: 'The pengucks shed soft down into storage as they go, handy for pillows',
      moveTo: 'take the shuttle to <b>Dragonmelon Dome</b>, a farm under glass on the Moon',
    },
  },
  xeno: {
    id: 'xeno', name: 'Wobblefruit World', icon: 'wobblefruit',
    blurb: 'A small planet many lightyears from Earth, under two suns. Nothing here grows anywhere else: whirlroots to starhearts, trilliks and brontles, driftjellies and zizzbugs. The last and longest farm of all.',
    cover: ['', 'Coilweed', 'Glowcap', 'Elder Glowcap', 'Crystal Outcrop', 'Pool'],
    herd: { coop: { one: 'trillik', many: 'trilliks', out: 'trillikeggs', emoji: '🐣' }, barn: { one: 'brontle', many: 'brontles', out: 'brontlemilk', emoji: '🦕' }, duckhouse: { one: 'wibblefin', many: 'wibblefins', out: 'wibbleeggs', emoji: '🐡' } },
    tx: {
      place: 'planet', fair: 'Grand Zorvaloo Starfeast', fairThe: 'the Starfeast', fairSub: 'Your farm is the talk of the galaxy',
      fairBody: 'Ships came from every star to taste your relish, jams, ales and elixirs, and stayed for the pudding. Your little farm is the talk of the galaxy, and there is nowhere further to go: you have farmed it all.',
      fairDone: 'Grand Zorvaloo Starfeast complete! The planet is yours.',
      pipFirst: `Hi! I'm <b>Pip</b>. I'll plant and pull these whirlroots and carry them to the great shell. Watch them grow!`,
      pestMouse: 'Gnawlings are nibbling your crops! Minifolk will shoo them, but a <b>Skyray Perch</b> or <b>Slinkit Post</b> (Build → Farm) stops them for good.',
      pestSquirrel: 'Snatchwings are stealing ripe crops! A <b>Hexapup Den</b> or <b>Slinkit Post</b> (Build → Farm) will chase them off.',
      gather: 'Picking up knocknuts', nutHeavy: 'Heavy with knocknuts. They\'ll fall once the ones underneath are picked up',
      nutStages: ['In bud', 'Knocknuts swelling', 'Shells hardening'], bees: 'Flowers for zizzbugs', woods: 'wilds', pond: 'pool', river: 'river',
      shoo: 'Shooing gnawlings',
      animals: 'trillik nests and brontle byres turn grain into eggs and milk; zizzbug combs make honey and speed up nearby crops. Tap a nest, byre or wibblefin hut',
      preen: 'The wibblefins shed soft fluff into storage as they go, handy for pillows',
      moveTo: 'board the starship to <b>Wobblefruit World</b>, a farm on a planet many lightyears from Earth',
    },
  },
};
// The places open one after another, in this order: winning the Fair in one opens the next (see placeOpen in ui2.js).
const WORLD_ORDER = ['meadow', 'cove', 'ridge', 'moon', 'xeno'];
const wtx = k => WORLDS[WORLD].tx[k];
const worldOf = d => d && WORLDS[d.world] ? d.world : 'meadow';
const inCove = () => WORLD === 'cove';

// Pip's first jobs name the first two crops, so each place has its own opening lines; the rest are the same anywhere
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
QUEST_LINES.ridge = [
  { k: 'bank', a: 'radish', n: 3, r: 80, tx: `Hi, I'm <b>Pip</b>! Watch me pull up these radishes and carry them to the storehouse.` },
  { k: 'sell', n: 5, r: 170, tool: 'coins', tx: `Tap the <b>coins</b> up top and sell 5 radishes at the Market.` },
  { k: 'build', a: 'creator', n: 1, ri: ['radish', 8], tool: 'build', tx: `Open <b>Build → Homestead</b> and place a <b>Minifolk Creator</b>. I'll build it myself, piece by piece!` },
  { k: 'made', n: 1, r: 60, tx: `Tap the <b>Minifolk Creator</b> and turn 8 radishes into a brand-new Minifolk!` },
  { k: 'plots', n: 12, r: 60, tool: 'build', tx: `More hands, more radishes! <b>Build → Farm</b>: add 3 more Garden Plots.` },
  { k: 'clear', n: 3, r: 60, tool: 'clear', tx: `Tap <b>Clear</b> and cut back 3 patches of scrub or spruces to make room.` },
  { k: 'level', n: 1, r: 80, tx: `Bank 25 radishes and we'll unlock <b>Rye</b>.` },
  { k: 'plant', a: 'rye', n: 4, r: 60, tool: 'crops', tx: `Tap <b>Crops</b>, pick Rye, then tap 4 plots to plant it.` },
  { k: 'build', a: 'mill', n: 1, r: 120, tool: 'build', tx: `Build a <b>Windmill</b> (Build → Crafting) to grind rye into flour.` },
  { k: 'bank', a: 'ryeflour', n: 5, r: 120, tx: `Tap the Windmill, choose <b>Rye Flour</b>, and bank 5 bags.` },
].concat(QUEST_LINE.slice(10));

QUEST_LINES.moon = [
  { k: 'bank', a: 'carrobeet', n: 3, r: 80, tx: `Hi, I'm <b>Pip</b>! Watch me pull up these carrobeets and carry them to the cargo pod.` },
  { k: 'sell', n: 5, r: 170, tool: 'coins', tx: `Tap the <b>coins</b> up top and sell 5 carrobeets at the Market.` },
  { k: 'build', a: 'creator', n: 1, ri: ['carrobeet', 8], tool: 'build', tx: `Open <b>Build → Homestead</b> and place a <b>Minifolk Creator</b>. I'll build it myself, piece by piece!` },
  { k: 'made', n: 1, r: 60, tx: `Tap the <b>Minifolk Creator</b> and turn 8 carrobeets into a brand-new Minifolk!` },
  { k: 'plots', n: 12, r: 60, tool: 'build', tx: `More hands, more carrobeets! <b>Build → Farm</b>: add 3 more Grow Beds.` },
  { k: 'clear', n: 3, r: 60, tool: 'clear', tx: `Tap <b>Clear</b> and cut back 3 tanglevines or puffcaps to make room.` },
  { k: 'level', n: 1, r: 80, tx: `Bank 25 carrobeets and we'll unlock <b>Whice</b>.` },
  { k: 'plant', a: 'whice', n: 4, r: 60, tool: 'crops', tx: `Tap <b>Crops</b>, pick Whice, then tap 4 beds to plant it.` },
  { k: 'build', a: 'mill', n: 1, r: 120, tool: 'build', tx: `Build a <b>Turbine Mill</b> (Build → Crafting) to grind whice into flour.` },
  { k: 'bank', a: 'whiceflour', n: 5, r: 120, tx: `Tap the Turbine Mill, choose <b>Whice Flour</b>, and bank 5 bags.` },
].concat(QUEST_LINE.slice(10).map(q => Object.assign({}, q, { tx: q.tx.replace('Stone Well', 'Water Recycler').replace('A <b>Compost Bin</b>', 'A <b>Bio-Digester</b>').replace('Orders Board</b> (Build → Homestead) so the neighbours', 'Orders Board</b> (Build → Homestead) so the other domes') })));

QUEST_LINES.xeno = [
  { k: 'bank', a: 'whirlroot', n: 3, r: 80, tx: `Hi, I'm <b>Pip</b>! Watch me pull up these whirlroots and carry them to the great shell.` },
  { k: 'sell', n: 5, r: 170, tool: 'coins', tx: `Tap the <b>coins</b> up top and sell 5 whirlroots at the Star Bazaar.` },
  { k: 'build', a: 'creator', n: 1, ri: ['whirlroot', 8], tool: 'build', tx: `Open <b>Build → Homestead</b> and place a <b>Minifolk Creator</b>. I'll build it myself, piece by piece!` },
  { k: 'made', n: 1, r: 60, tx: `Tap the <b>Minifolk Creator</b> and turn 8 whirlroots into a brand-new Minifolk!` },
  { k: 'plots', n: 12, r: 60, tool: 'build', tx: `More hands, more whirlroots! <b>Build → Farm</b>: add 3 more Spore Beds.` },
  { k: 'clear', n: 3, r: 60, tool: 'clear', tx: `Tap <b>Clear</b> and cut back 3 patches of coilweed or glowcaps to make room.` },
  { k: 'level', n: 1, r: 80, tx: `Bank 25 whirlroots and we'll unlock <b>Glimmergrain</b>.` },
  { k: 'plant', a: 'glimgrain', n: 4, r: 60, tool: 'crops', tx: `Tap <b>Crops</b>, pick Glimmergrain, then tap 4 beds to plant it.` },
  { k: 'build', a: 'mill', n: 1, r: 120, tool: 'build', tx: `Build a <b>Whirl Mill</b> (Build → Crafting) to grind glimmergrain into flour.` },
  { k: 'bank', a: 'glimflour', n: 5, r: 120, tx: `Tap the Whirl Mill, choose <b>Glimmer Flour</b>, and bank 5 bags.` },
].concat(QUEST_LINE.slice(10).map(q => Object.assign({}, q, { tx: q.tx.replace('Stone Well', 'Dew Catcher').replace('A <b>Compost Bin</b>', 'A <b>Mulch Pod</b>') })));

// The last place keeps an animal found nowhere else: driftjellies, tethered above a Jelly Mooring, shed stardrops.
// They are a herd like the hens, cows and ducks (world8.js), with their own two improvements.
HERD.jellymoor = { one: 'driftjelly', many: 'driftjellies', start: 2, max: 6, cost: 40000, grow: 1.7, each: 0.3, out: 'stardrops', emoji: '🎐', sfx: 'tink', where: 'air',
  outTx: 'They\'re bobbing above the mooring.', fullTx: 'The mooring is full.' };
SHOP_UP.jellymoor = [
  { id: 'nests', kind: 'more', name: 'Dew bells', verb: 'Hang them', max: 3, cost: 150000, grow: 2.5, each: 0.15 },
  { id: 'feed', kind: 'thrift', name: 'Nectar trough', verb: 'Carve one', max: 3, cost: 100000, grow: 2.5, each: 0.2 },
];

// the Recipe Book's chains, with each step swapped for the place's twin and named for what it makes there
function placeChains(list, w) {
  const P = PLACE[w], t = id => TWINS[w][id] || id;
  return list.map((c, i) => ({ name: P.chains[i] || c.name, steps: P.chainFix[c.name] || c.steps.map(s => [t(s[0])].concat(s[1] ? [s[1]] : [], s[2] ? [s[2].map(t)] : [])) })).concat(P.chainsAdd || []);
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
  // a building that stands in one place only is on the Build menu there and nowhere else
  if (!WORLD_KEEP.only) { WORLD_KEEP.only = {}; for (const t in BUILDINGS) if (BUILDINGS[t].only) WORLD_KEEP.only[t] = BUILDINGS[t]; }
  for (const t in WORLD_KEEP.only) { if (WORLD_KEEP.only[t].only === id) BUILDINGS[t] = WORLD_KEEP.only[t]; else delete BUILDINGS[t]; }
  // names and descriptions that differ (the Wonders' among them: each place builds its own three)
  const own = PLACE[id] ? PLACE[id].buildings : {};
  for (const w in PLACE) for (const t in PLACE[w].buildings) {
    const B = BUILDINGS[t]; if (!B) continue;
    const LM = typeof LANDMARK !== 'undefined' && LANDMARK[t];
    if (!WORLD_KEEP.b[t]) { WORLD_KEEP.b[t] = { name: B.name, desc: B.desc }; if (LM) WORLD_KEEP.b[t].story = LM.story; }
    Object.assign(B, WORLD_KEEP.b[t], own[t]);
    if (LM) { LM.name = B.name; LM.story = B.story; }
    if (typeof WONDER !== 'undefined' && WONDER[t]) { WONDER[t].name = B.name; WONDER[t].desc = B.desc; }
  }
  const Wd = WORLDS[id];
  for (let k = 0; k < COVER_NAME.length; k++) COVER_NAME[k] = Wd.cover[k];
  for (const t in Wd.herd) Object.assign(HERD[t], Wd.herd[t]);
  QUEST_LINE.length = 0; for (const q of QUEST_LINES[id]) QUEST_LINE.push(q);
  if (typeof CHAINS !== 'undefined') {
    if (!WORLD_KEEP.chains) { WORLD_KEEP.chains = { meadow: CHAINS.slice() }; for (const w in PLACE) WORLD_KEEP.chains[w] = placeChains(WORLD_KEEP.chains.meadow, w); }
    CHAINS.length = 0; for (const c of WORLD_KEEP.chains[id]) CHAINS.push(c);
  }
  WORLD = id;
  for (const f of WORLD_HOOKS) f(id);
}
// a new homestead remembers where it is
const _ng12 = newGame;
newGame = function (slot) { const s = _ng12(slot); s.world = WORLD; return s; };
;(window.__stage = window.__stage || []).push('world12.js loaded');
