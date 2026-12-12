// Minifolk Meadows — a second place to farm: Papaya Cove.
// Once the Grand Harvest Fair is won a homestead can pack up and sail for the cove: sand and lagoon instead of
// meadow and pond, palms instead of oaks, and not one plant or animal the same. There is one cove crop for every
// meadow crop, one cove dish for every meadow dish, and so on down the list, so the long climb through the levels
// is as long as it was, but everything met on the way is new. "tw" names the meadow thing each one stands in for.
// This file is read before data.js, which folds these lists into its own.
'use strict';

const COVE = {
  // grow: seconds to ripen. minifolk: what a Minifolk made of it is like. Each one's speed, carry and hands are its own
  // (heavy roots and fruit carry, light grasses and spices run, fussy crops make deft hands), but add up to about the
  // same as the meadow crop at the same level, so both places play at the same pace.
  crops: [
    { id: 'turmeric',     tw: 'carrot',     name: 'Turmeric',     grow: 30,  col: '#eaa21e', leaf: '#5fae3e', minifolk: { speed: 1.8, carry: 2,  work: 1.15, col: '#eba428', trait: 'Glowing' } },
    { id: 'millet',       tw: 'wheat',      name: 'Millet',       grow: 40,  col: '#e3cd7a', leaf: '#a9a84a', minifolk: { speed: 2.6, carry: 2,  work: 1.05, col: '#e0c872', trait: 'Sprightly' } },
    { id: 'cassava',      tw: 'potato',     name: 'Cassava',      grow: 55,  col: '#a9794f', leaf: '#4a9440', minifolk: { speed: 1.5, carry: 7,  work: 0.8, col: '#a87a52', trait: 'Stout' } },
    { id: 'yam',          tw: 'parsnip',    name: 'Purple Yam',   grow: 60,  col: '#9a62b0', leaf: '#5aa04a', minifolk: { speed: 1.9, carry: 5,  work: 0.95, col: '#a06cb6', trait: 'Mellow' } },
    { id: 'bokchoy',      tw: 'cabbage',    name: 'Bok Choy',     grow: 70,  col: '#a9d98a', leaf: '#3f8f44', minifolk: { speed: 2.0, carry: 4,  work: 1.25, col: '#a6d688', trait: 'Crunchy' } },
    { id: 'amaranth',     tw: 'lettuce',    name: 'Amaranth',     grow: 75,  col: '#c2477a', leaf: '#8a3a5e', minifolk: { speed: 2.4, carry: 4,  work: 1.15, col: '#c44c7e', trait: 'Lively' } },
    { id: 'sugarcane',    tw: 'sugarbeet',  name: 'Sugarcane',    grow: 85,  col: '#b5cf6b', leaf: '#5da33c', minifolk: { speed: 2.0, carry: 5,  work: 1.15, col: '#b4cc6e', trait: 'Sugary' } },
    { id: 'guava',        tw: 'strawberry', name: 'Guava',        grow: 95,  col: '#f08a8a', leaf: '#4a9a44', minifolk: { speed: 2.5, carry: 4,  work: 1.25, col: '#ee8c8e', trait: 'Peppy' } },
    { id: 'lemongrass',   tw: 'garlic',     name: 'Lemongrass',   grow: 105, col: '#cfe08a', leaf: '#8fbf4a', minifolk: { speed: 2.7, carry: 4,  work: 1.2, col: '#cbdc86', trait: 'Zesty' } },
    { id: 'papaya',       tw: 'tomato',     name: 'Papaya',       grow: 115, col: '#f59a3c', leaf: '#4f9a3a', minifolk: { speed: 2.3, carry: 6,  work: 1.25, col: '#f39c42', trait: 'Sunkissed' } },
    { id: 'peppercorn',   tw: 'chili',      name: 'Peppercorn',   grow: 125, col: '#4a4038', leaf: '#3e8a33', minifolk: { speed: 3.0, carry: 3,  work: 1.6, col: '#5a4e44', trait: 'Feisty' } },
    { id: 'okra',         tw: 'cucumber',   name: 'Okra',         grow: 130, col: '#7fb04a', leaf: '#4f9a3a', minifolk: { speed: 2.9, carry: 4,  work: 1.3, col: '#82b250', trait: 'Slick' } },
    { id: 'sorghum',      tw: 'barley',     name: 'Sorghum',      grow: 140, col: '#b5633a', leaf: '#8aa64a', minifolk: { speed: 2.1, carry: 7,  work: 1.2, col: '#b66840', trait: 'Rugged' } },
    { id: 'ginger',       tw: 'hops',       name: 'Ginger',       grow: 155, col: '#e0c088', leaf: '#5a9e3e', minifolk: { speed: 2.4, carry: 5,  work: 1.55, col: '#dcbc86', trait: 'Spicy' } },
    { id: 'peanut',       tw: 'sunflower',  name: 'Peanut',       grow: 165, col: '#d2a86a', leaf: '#5aa040', minifolk: { speed: 2.4, carry: 7,  work: 1.3, col: '#d0a66c', trait: 'Nutty' } },
    { id: 'moringa',      tw: 'kale',       name: 'Moringa',      grow: 175, col: '#5f9a4a', leaf: '#5f9a4a', minifolk: { speed: 2.7, carry: 6,  work: 1.4, col: '#66a052', trait: 'Hale' } },
    { id: 'mango',        tw: 'apple',      name: 'Mango',        grow: 200, col: '#f7b52c', leaf: '#3f8a3c', minifolk: { speed: 2.4, carry: 6,  work: 1.5, col: '#f4b232', trait: 'Luscious' } },
    { id: 'raffia',       tw: 'cotton',     name: 'Raffia',       grow: 210, col: '#d9c48a', leaf: '#6a9a3a', minifolk: { speed: 3.2, carry: 5,  work: 1.45, col: '#d6c28a', trait: 'Wispy' } },
    { id: 'dragonfruit',  tw: 'blueberry',  name: 'Dragon Fruit', grow: 220, col: '#e2408a', leaf: '#4f9a5a', minifolk: { speed: 2.8, carry: 6,  work: 1.5, col: '#e0448c', trait: 'Dazzling' } },
    { id: 'hibiscus',     tw: 'tea',        name: 'Hibiscus',     grow: 235, col: '#d8284a', leaf: '#3f7a3a', minifolk: { speed: 2.4, carry: 7,  work: 1.65, col: '#d62e50', trait: 'Serene' } },
    { id: 'agave',        tw: 'corn',       name: 'Agave',        grow: 250, col: '#6fa89a', leaf: '#5a9488', minifolk: { speed: 2.8, carry: 7,  work: 1.4, col: '#72aa9c', trait: 'Spiky' } },
    { id: 'jute',         tw: 'flax',       name: 'Jute',         grow: 265, col: '#c9a86a', leaf: '#5fa040', minifolk: { speed: 3.3, carry: 6,  work: 1.45, col: '#c8a86e', trait: 'Lanky' } },
    { id: 'passionfruit', tw: 'grapes',     name: 'Passion Fruit', grow: 285, col: '#6a2f7a', leaf: '#4f9a3a', minifolk: { speed: 3.1, carry: 6,  work: 1.7, col: '#733684', trait: 'Fervent' } },
    { id: 'starfruit',    tw: 'cranberry',  name: 'Starfruit',    grow: 300, col: '#f2d43a', leaf: '#5a9a3a', minifolk: { speed: 3.3, carry: 7,  work: 1.45, col: '#f0d240', trait: 'Stellar' } },
    { id: 'plantain',     tw: 'pumpkin',    name: 'Plantain',     grow: 320, col: '#9cc24a', leaf: '#4f9a38', minifolk: { speed: 1.8, carry: 12, work: 1.45, col: '#9cc050', trait: 'Brawny' } },
    { id: 'taro',         tw: 'rice',       name: 'Taro',         grow: 340, col: '#b9a0c8', leaf: '#4a9a4a', minifolk: { speed: 2.5, carry: 9,  work: 1.7, col: '#b8a0c6', trait: 'Placid' } },
    { id: 'avocado',      tw: 'olive',      name: 'Avocado',      grow: 360, col: '#4f7a3a', leaf: '#3f8a3c', minifolk: { speed: 3.0, carry: 8,  work: 1.75, col: '#56803e', trait: 'Smooth' } },
    { id: 'vanilla',      tw: 'lavender',   name: 'Vanilla',      grow: 380, col: '#f3e7c0', leaf: '#5a9a4a', minifolk: { speed: 2.9, carry: 7,  work: 2.0, col: '#f0e4bc', trait: 'Gentle' } },
    { id: 'pineapple',    tw: 'melon',      name: 'Pineapple',    grow: 400, col: '#e8b830', leaf: '#4f8f4a', minifolk: { speed: 2.5, carry: 12, work: 1.45, col: '#e6b636', trait: 'Burly' } },
    { id: 'cinnamon',     tw: 'juniper',    name: 'Cinnamon',     grow: 420, col: '#b5693a', leaf: '#3f8a3c', minifolk: { speed: 3.8, carry: 7,  work: 1.75, col: '#b66c40', trait: 'Brisk' } },
    { id: 'lychee',       tw: 'peach',      name: 'Lychee',       grow: 440, col: '#e0526a', leaf: '#3f8a3c', minifolk: { speed: 3.0, carry: 9,  work: 1.95, col: '#de566e', trait: 'Charming' } },
    { id: 'coffee',       tw: 'cocoa',      name: 'Coffee',       grow: 470, col: '#6a3a22', leaf: '#2f7a3a', minifolk: { speed: 3.4, carry: 9,  work: 2.25, col: '#70402a', trait: 'Tireless' } },
    // these three only grow on the tidal flats across the channel (south: 1)
    { id: 'waterspinach', tw: 'watercress', name: 'Water Spinach', grow: 90,  col: '#58b85a', leaf: '#3f9a44', south: 1, minifolk: { speed: 3.3, carry: 5,  work: 1.35, col: '#5cba5e', trait: 'Springy' } },
    { id: 'pandan',       tw: 'reed',       name: 'Pandan',       grow: 210, col: '#7fae3a', leaf: '#5a9a34', south: 1, minifolk: { speed: 2.7, carry: 8,  work: 1.8, col: '#82b040', trait: 'Deft' } },
    { id: 'seagrape',     tw: 'cloudberry', name: 'Sea Grape',    grow: 380, col: '#8a4a9a', leaf: '#5a9a5a', south: 1, minifolk: { speed: 3.1, carry: 9,  work: 1.9, col: '#8e50a0', trait: 'Salty' } },
  ],
  // how many times one planting can be picked, and how quickly it comes again (see REGROW in data.js)
  regrow: {
    // dug up or cut down whole
    turmeric: [1], millet: [1], cassava: [1], yam: [1], bokchoy: [1], sugarcane: [1], lemongrass: [1], sorghum: [1],
    peanut: [1], agave: [1], jute: [1],
    plantain: [1],          // a plantain stem fruits once and is cut down
    // cut-and-come-again leaves and plants that fruit in flushes
    amaranth: [3, 0.45], moringa: [6, 0.4], papaya: [8, 0.35], peppercorn: [8, 0.35], okra: [6, 0.3], guava: [6, 0.4],
    raffia: [3, 0.5],       // a few fronds at a time
    pineapple: [3, 0.5],    // the mother plant, then two crops from its suckers
    taro: [2, 0.6],
    // trees, vines and clumps that go on for years
    mango: [0, 0.5], lychee: [0, 0.5], avocado: [0, 0.5], coffee: [0, 0.4], passionfruit: [0, 0.5],
    dragonfruit: [0, 0.5], ginger: [0, 0.6], hibiscus: [0, 0.3], starfruit: [0, 0.6], cinnamon: [0, 0.8], vanilla: [0, 0.6],
    waterspinach: [4, 0.4], pandan: [0, 0.6], seagrape: [0, 0.5],
  },
  flowers: [
    { id: 'lantana',    tw: 'clover',   name: 'Lantana',    grow: 50,  col: '#f48a3a', leaf: '#4f9a3a', lvl: 5,  bee: 0.12 },
    { id: 'frangipani', tw: 'marigold', name: 'Frangipani', grow: 80,  col: '#fff6e0', leaf: '#4a9a44', lvl: 7,  bee: 0.15 },
    { id: 'heliconia',  tw: 'borage',   name: 'Heliconia',  grow: 110, col: '#e8402a', leaf: '#3f9a3e', lvl: 10, bee: 0.2 },
    { id: 'orchid',     tw: 'poppy',    name: 'Orchid',     grow: 140, col: '#b85ad8', leaf: '#5a9a4a', lvl: 14, bee: 0.25 },
  ],
  goods: [
    { id: 'milletflour',   tw: 'flour',        name: 'Millet Flour',        icon: { t: 'sack', c: '#efe2bd', l: '#d9b85a' } },
    { id: 'canesugar',     tw: 'sugar',        name: 'Cane Sugar',          icon: { t: 'sack', c: '#fbf3df', l: '#8fbf4a' } },
    { id: 'sorghummalt',   tw: 'malt',         name: 'Sorghum Malt',        icon: { t: 'sack', c: '#d9b48a', l: '#b5633a' } },
    { id: 'agavesyrup',    tw: 'cornmeal',     name: 'Agave Syrup',         icon: { t: 'bottle', c: '#d9a030', shape: 'jug' } },
    { id: 'curry',         tw: 'stew',         name: 'Golden Curry',        icon: { t: 'bowl', c: '#e0a020', b: '#7a4a32' } },
    { id: 'fufu',          tw: 'mash',         name: 'Cassava Fufu',        icon: { t: 'bowl', c: '#f3ead0', b: '#5a7a6a' } },
    { id: 'yamsoup',       tw: 'parsnipsoup',  name: 'Purple Yam Soup',     icon: { t: 'bowl', c: '#b98bc0', b: '#c8a070' } },
    { id: 'islandsalad',   tw: 'salad',        name: 'Island Salad',        icon: { t: 'bowl', c: '#a8d86a', b: '#b9935e', salad: 1 } },
    { id: 'herbbread',     tw: 'garlicbread',  name: 'Lemongrass Flatbread', icon: { t: 'bread' } },
    { id: 'chutney',       tw: 'tomatosauce',  name: 'Papaya Chutney',      icon: { t: 'jar', c: '#e8842a', l: '#f6e7b0' } },
    { id: 'gingerwort',    tw: 'wort',         name: 'Ginger Wort',         icon: { t: 'bowl', c: '#c99a4a', b: '#5d4a3a' } },
    { id: 'moringasoup',   tw: 'kalesoup',     name: 'Moringa Soup',        icon: { t: 'bowl', c: '#6a9a4a', b: '#a86a3a' } },
    { id: 'agavemash',     tw: 'grainmash',    name: 'Agave Mash',          icon: { t: 'bowl', c: '#b8853a', b: '#6a4a30' } },
    { id: 'plantainsoup',  tw: 'pumpkinsoup',  name: 'Plantain Soup',       icon: { t: 'bowl', c: '#e8c85a', b: '#3a6a6a' } },
    { id: 'tarostew',      tw: 'risotto',      name: 'Creamy Taro Stew',    icon: { t: 'bowl', c: '#cdb8dc', b: '#3a5a7a' } },
    { id: 'toffee',        tw: 'chocolate',    name: 'Coffee Toffee',       icon: { t: 'bar', c: '#8a5a2a' } },
    { id: 'sourgreens',    tw: 'sauerkraut',   name: 'Sour Bok Choy',       icon: { t: 'crock', c: '#dfe8b0', b: '#c9b48c' } },
    { id: 'turmericpickle',tw: 'pickles',      name: 'Turmeric Pickle',     icon: { t: 'jar', c: '#eaa21e', l: '#cfe08a', tall: 1, s: '#f6c04a' } },
    { id: 'achar',         tw: 'kimchi',       name: 'Fiery Achar',         icon: { t: 'crock', c: '#c8582c', b: '#a8693f' } },
    { id: 'peppersauce',   tw: 'hotsauce',     name: 'Pepper Sauce',        icon: { t: 'bottle', c: '#6a4030', shape: 'sauce' } },
    { id: 'pickledokra',   tw: 'dillpickles',  name: 'Pickled Okra',        icon: { t: 'jar', c: '#8ab060', l: '#fbf3df', tall: 1, s: '#5f9a3a' } },
    { id: 'milletloaf',    tw: 'bread',        name: 'Millet Loaf',         icon: { t: 'loaf' } },
    { id: 'guavatart',     tw: 'berrypie',     name: 'Guava Tart',          icon: { t: 'pie', c: '#ee7a86' } },
    { id: 'chutneybake',   tw: 'pizza',        name: 'Chutney Flatbread',   icon: { t: 'pizza' } },
    { id: 'mangopie',      tw: 'applepie',     name: 'Mango Pie',           icon: { t: 'pie', c: '#f7b52c' } },
    { id: 'plantainpie',   tw: 'pumpkinpie',   name: 'Plantain Pie',        icon: { t: 'pie', c: '#d8a03a', open: 1 } },
    { id: 'lycheetart',    tw: 'peachcobbler', name: 'Lychee Tart',         icon: { t: 'pie', c: '#f4c8d0' } },
    { id: 'coffeecake',    tw: 'cake',         name: 'Coffee Cake',         icon: { t: 'cake', c: '#7a4a22' } },
    { id: 'guavajam',      tw: 'jam',          name: 'Guava Jam',           icon: { t: 'jar', c: '#e8607a', l: '#f4e5c3' } },
    { id: 'pepperglaze',   tw: 'pepperjelly',  name: 'Peppercorn Glaze',    icon: { t: 'jar', c: '#8a5a3a', l: '#f2d24a' } },
    { id: 'mangojam',      tw: 'applejelly',   name: 'Mango Jam',           icon: { t: 'jar', c: '#f2a81a', l: '#fff2d8' } },
    { id: 'dragonjam',     tw: 'bluejam',      name: 'Dragon Fruit Jam',    icon: { t: 'jar', c: '#d8307a', l: '#f6d8e8' } },
    { id: 'passionjelly',  tw: 'grapejelly',   name: 'Passion Fruit Jelly', icon: { t: 'jar', c: '#e8a020', l: '#6a2f7a' } },
    { id: 'starrelish',    tw: 'cranberrysauce', name: 'Starfruit Relish',  icon: { t: 'jar', c: '#e8cf3a', l: '#f4e5c3' } },
    { id: 'lycheejam',     tw: 'peachjam',     name: 'Lychee Jam',          icon: { t: 'jar', c: '#f0b8c0', l: '#fff2d8' } },
    { id: 'driedpapaya',   tw: 'driedtomato',  name: 'Dried Papaya',        icon: { t: 'dried', c: '#e8842a' } },
    { id: 'crackedpepper', tw: 'chiliflakes',  name: 'Cracked Pepper',      icon: { t: 'dried', c: '#4a3a30', fine: 1 } },
    { id: 'driedmango',    tw: 'driedapple',   name: 'Dried Mango',         icon: { t: 'dried', c: '#f2b040', ring: 1 } },
    { id: 'hibiscuspetals',tw: 'tealeaves',    name: 'Dried Hibiscus',      icon: { t: 'dried', c: '#a81838', leafy: 1 } },
    { id: 'passionleather',tw: 'raisins',      name: 'Passion Fruit Leather', icon: { t: 'dried', c: '#8a3a5a' } },
    { id: 'curedvanilla',  tw: 'driedlavender',name: 'Cured Vanilla',       icon: { t: 'bundle', c: '#5a3a22' } },
    { id: 'roastcoffee',   tw: 'cocoanibs',    name: 'Roasted Coffee',      icon: { t: 'dried', c: '#4a2a16', fine: 1 } },
    { id: 'driedlychee',   tw: 'driedpeach',   name: 'Dried Lychee',        icon: { t: 'dried', c: '#c8785a', ring: 1 } },
    { id: 'turmerictonic', tw: 'carrotjuice',  name: 'Turmeric Tonic',      icon: { t: 'glass', c: '#f0a820' } },
    { id: 'papayajuice',   tw: 'tomatojuice',  name: 'Papaya Juice',        icon: { t: 'glass', c: '#f59a3c' } },
    { id: 'mangojuice',    tw: 'applejuice',   name: 'Mango Juice',         icon: { t: 'glass', c: '#f7c040' } },
    { id: 'starjuice',     tw: 'cranberryjuice', name: 'Starfruit Juice',   icon: { t: 'glass', c: '#e8e06a' } },
    { id: 'pineapplejuice',tw: 'melonjuice',   name: 'Pineapple Juice',     icon: { t: 'glass', c: '#f2d860' } },
    { id: 'lycheenectar',  tw: 'peachnectar',  name: 'Lychee Nectar',       icon: { t: 'glass', c: '#f6d0d8' } },
    { id: 'peanutoil',     tw: 'sunoil',       name: 'Peanut Oil',          icon: { t: 'bottle', c: '#e8c860', shape: 'oil' } },
    { id: 'avocadooil',    tw: 'oliveoil',     name: 'Avocado Oil',         icon: { t: 'bottle', c: '#8aa838', shape: 'oil' } },
    { id: 'vanillaoil',    tw: 'lavenderoil',  name: 'Vanilla Oil',         icon: { t: 'bottle', c: '#c89a5a', shape: 'vial' } },
    { id: 'raffiacloth',   tw: 'cloth',        name: 'Raffia Cloth',        icon: { t: 'cloth', c: '#e6d6a6', s: '#c8b47a' } },
    { id: 'burlap',        tw: 'linen',        name: 'Jute Burlap',         icon: { t: 'cloth', c: '#c9a86a', s: '#a88a50' } },
    { id: 'hammock',       tw: 'quilt',        name: 'Woven Hammock',       icon: { t: 'hammock' } },
    { id: 'vanillasachet', tw: 'sachet',       name: 'Vanilla Sachet',      icon: { t: 'sachet', c: '#c9a86a', f: '#f3e7c0' } },
    { id: 'hibiscustea',   tw: 'greentea',     name: 'Hibiscus Tea',        icon: { t: 'cup', c: '#c8284a' } },
    { id: 'vanillatea',    tw: 'lavtea',       name: 'Vanilla Hibiscus Tea', icon: { t: 'cup', c: '#d86a7a' } },
    { id: 'lycheetea',     tw: 'peachtea',     name: 'Lychee Iced Tea',     icon: { t: 'cup', c: '#f0a0a8' } },
    { id: 'toffeelatte',   tw: 'hotcocoa',     name: 'Toffee Latte',        icon: { t: 'cup', c: '#9a6a3a', foam: 1 } },
    { id: 'gingerbeer',    tw: 'beer',         name: 'Ginger Beer',         icon: { t: 'mug', c: '#d9a83a' } },
    { id: 'mangowine',     tw: 'cider',        name: 'Mango Wine',          icon: { t: 'bottle', c: '#f0b030', shape: 'jug' } },
    { id: 'dragonwine',    tw: 'berrywine',    name: 'Dragon Fruit Wine',   icon: { t: 'bottle', c: '#b8206a', shape: 'wine' } },
    { id: 'passionwine',   tw: 'wine',         name: 'Passion Fruit Wine',  icon: { t: 'bottle', c: '#d89a20', shape: 'wine' } },
    { id: 'goldagave',     tw: 'whiskey',      name: 'Golden Agave Reserve', icon: { t: 'bottle', c: '#c8862a', shape: 'whiskey' } },
    { id: 'plantainale',   tw: 'pumpkinale',   name: 'Plantain Ale',        icon: { t: 'mug', c: '#c9902a' } },
    { id: 'tarowine',      tw: 'sake',         name: 'Taro Wine',           icon: { t: 'bottle', c: '#ece4f2', shape: 'tall' } },
    { id: 'silveragave',   tw: 'whitedog',     name: 'Silver Agave Spirit', icon: { t: 'bottle', c: '#e8f2f4', shape: 'flask' } },
    { id: 'whiterum',      tw: 'vodka',        name: 'White Rum',           icon: { t: 'bottle', c: '#eef6fa', shape: 'tall' } },
    { id: 'passionliqueur',tw: 'brandy',       name: 'Passion Fruit Liqueur', icon: { t: 'bottle', c: '#c8701c', shape: 'round' } },
    { id: 'mangobrandy',   tw: 'applejack',    name: 'Mango Brandy',        icon: { t: 'bottle', c: '#d88a22', shape: 'jug' } },
    { id: 'spicedrum',     tw: 'gin',          name: 'Spiced Rum',          icon: { t: 'bottle', c: '#a85a20', shape: 'square' } },
    { id: 'taroshochu',    tw: 'soju',         name: 'Taro Shochu',         icon: { t: 'bottle', c: '#e4dcf0', shape: 'square' } },
    { id: 'lycheeliqueur', tw: 'schnapps',     name: 'Lychee Liqueur',      icon: { t: 'bottle', c: '#f6c8d0', shape: 'round' } },
    // from the lagoon
    { id: 'fishcurry',     tw: 'fishstew',     name: 'Fisherman\'s Curry',  icon: { t: 'bowl', c: '#e0a040', b: '#3a6a8a', fish: 1 } },
    { id: 'gumbo',         tw: 'chowder',      name: 'Grouper Gumbo',       icon: { t: 'bowl', c: '#c8a060', b: '#6a4a3a', fish: 1 } },
    { id: 'mahipie',       tw: 'fishpie',      name: 'Mahi-mahi Pie',       icon: { t: 'pie', c: '#e8c890' } },
    { id: 'fishfry',       tw: 'fishchips',    name: 'Fish & Cassava Chips', icon: { t: 'fishchips' } },
    { id: 'sardinesauce',  tw: 'fishsauce',    name: 'Sardine Sauce',       icon: { t: 'bottle', c: '#a8602a', shape: 'sauce' } },
    { id: 'curedroe',      tw: 'caviar',       name: 'Cured Roe',           icon: { t: 'jar', c: '#e88a2a', l: '#3a4a6a' } },
    { id: 'smokedsnapper', tw: 'smokedperch',  name: 'Smoked Snapper',      icon: { t: 'smoked', c: '#d87a5a' } },
    { id: 'smokedmackerel',tw: 'smokedtrout',  name: 'Smoked Mackerel',     icon: { t: 'smoked', c: '#8a9aa8' } },
    { id: 'smokedtuna',    tw: 'smokedsalmon', name: 'Smoked Tuna',         icon: { t: 'smoked', c: '#c8586a' } },
    { id: 'poke',          tw: 'nigiri',       name: 'Tuna Poke',           icon: { t: 'sushi', c: '#d8485a' } },
    { id: 'mackerelroll',  tw: 'troutroll',    name: 'Mackerel Taro Roll',  icon: { t: 'sushi', c: '#9ab0c0', roll: 1 } },
    { id: 'feastplatter',  tw: 'platter',      name: 'Lagoon Platter',      icon: { t: 'sushi', c: '#c8586a', deluxe: 1 } },
    // from the animals
    { id: 'omelette',      tw: 'frittata',     name: 'Speckled Omelette',   icon: { t: 'pan', c: '#f2d24a' } },
    { id: 'buffalocheese', tw: 'cheese',       name: 'Buffalo Cheese',      icon: { t: 'cheese', c: '#fbf0d0' } },
    { id: 'flan',          tw: 'custard',      name: 'Caramel Flan',        icon: { t: 'pie', c: '#e8a840', open: 1 } },
    { id: 'wildhoneycake', tw: 'honeycake',    name: 'Wild Honey Cake',     icon: { t: 'cake', c: '#d89a3a' } },
    { id: 'cheesetart',    tw: 'quiche',       name: 'Buffalo Cheese Tart', icon: { t: 'pie', c: '#f2e0a0', open: 1 } },
    { id: 'honeymead',     tw: 'mead',         name: 'Wild Honey Mead',     icon: { t: 'mug', c: '#d8a040' } },
    { id: 'creamtea',      tw: 'milktea',      name: 'Honey Cream Tea',     icon: { t: 'cup', c: '#e0a8a8', foam: 1 } },
    { id: 'goosenoodles',  tw: 'eggnoodles',   name: 'Goose Egg Noodles',   icon: { t: 'bowl', c: '#f2d890', b: '#3a8a8a', noodle: 1 } },
    { id: 'downcushion',   tw: 'featherpillow',name: 'Down Cushion',        icon: { t: 'pillow', c: '#f4f0e6' } },
    // candles and the trees
    { id: 'waxcandle',     tw: 'candle',       name: 'Wild Wax Candles',    icon: { t: 'candle', c: '#e8d08a' } },
    { id: 'vanillacandle', tw: 'lavcandle',    name: 'Vanilla Candle',      icon: { t: 'candle', c: '#f3e7c0', jar: 1 } },
    { id: 'nutlamp',       tw: 'pinecandle',   name: 'Candlenut Lamp',      icon: { t: 'candle', c: '#d8e0a8', jar: 1 } },
    { id: 'palmsyrup',     tw: 'maplesyrup',   name: 'Palm Syrup',          icon: { t: 'bottle', c: '#a8561c', shape: 'jug' } },
    { id: 'palmcandy',     tw: 'maplecandy',   name: 'Palm Sugar Candy',    icon: { t: 'candy', c: '#c88a3a' } },
    { id: 'kolafizz',      tw: 'birchbeer',    name: 'Kola Fizz',           icon: { t: 'mug', c: '#5a2a1a' } },
    { id: 'coconutflour',  tw: 'acornflour',   name: 'Coconut Flour',       icon: { t: 'sack', c: '#fbf6ea', l: '#8a5a2e' } },
    { id: 'coconutbread',  tw: 'acornbread',   name: 'Coconut Bread',       icon: { t: 'cocoloaf' } },
    { id: 'bamboobasket',  tw: 'willowbasket', name: 'Bamboo Basket',       icon: { t: 'wbasket' } },
    // from across the channel
    { id: 'spinachsoup',   tw: 'cresssoup',    name: 'Water Spinach Soup',  icon: { t: 'bowl', c: '#6ab85a', b: '#c8b8a0' } },
    { id: 'pandanmat',     tw: 'reedmat',      name: 'Pandan Mat',          icon: { t: 'pandanmat' } },
    { id: 'seagrapejelly', tw: 'cloudjam',     name: 'Sea Grape Jelly',     icon: { t: 'jar', c: '#7a3a8a', l: '#f0e0f4' } },
    { id: 'seagrapecordial', tw: 'cloudcordial', name: 'Sea Grape Cordial', icon: { t: 'bottle', c: '#9a5aaa' } },
  ],
  fish: [
    { id: 'sardine',    tw: 'minnow',   name: 'Sardine',            rar: 'common',    base: 40,   minLv: 0,  price: 3,   xp: 2,  cm: 14,  look: { c: '#7a9ab8', b: '#eef4f6', len: 0.8 } },
    { id: 'tilapia',    tw: 'bluegill', name: 'Tilapia',            rar: 'common',    base: 30,   minLv: 0,  price: 6,   xp: 3,  cm: 25,  look: { c: '#8a8a9a', b: '#e8c8b8', round: 1 } },
    { id: 'snapper',    tw: 'perch',    name: 'Red Snapper',        rar: 'common',    base: 26,   minLv: 0,  price: 8,   xp: 4,  cm: 40,  look: { c: '#e0584a', b: '#f8d8c8' } },
    { id: 'mullet',     tw: 'carp',     name: 'Mullet',             rar: 'uncommon',  base: 14,   minLv: 0,  price: 12,  xp: 6,  cm: 45,  look: { c: '#8a9a94', b: '#e8ece0', scales: 1 } },
    { id: 'mackerel',   tw: 'trout',    name: 'Mackerel',           rar: 'uncommon',  base: 10,   minLv: 1,  price: 18,  xp: 8,  cm: 38,  look: { c: '#2a7a9a', b: '#f0f0e8', bars: '#1a3a4a', len: 1.1 } },
    { id: 'grouper',    tw: 'catfish',  name: 'Grouper',            rar: 'uncommon',  base: 9,    minLv: 1,  price: 20,  xp: 9,  cm: 80,  look: { c: '#8a6a4a', b: '#d8c8a8', round: 1, spots: 1 } },
    { id: 'mahi',       tw: 'bass',     name: 'Mahi-mahi',          rar: 'rare',      base: 5,    minLv: 2,  price: 30,  xp: 12, cm: 100, look: { c: '#2aa88a', b: '#f2d840', len: 1.2, spots: 1 } },
    { id: 'barracuda',  tw: 'pike',     name: 'Barracuda',          rar: 'rare',      base: 3,    minLv: 4,  price: 45,  xp: 16, cm: 120, look: { c: '#7a8a94', b: '#e8ecec', len: 1.5, bars: '#3a4a54' } },
    { id: 'tuna',       tw: 'salmon',   name: 'Yellowfin Tuna',     rar: 'epic',      base: 1.6,  minLv: 6,  price: 70,  xp: 25, cm: 150, look: { c: '#2a4a7a', b: '#e8e8f0', stripe: '#f2d020', len: 1.2 } },
    { id: 'sailfish',   tw: 'sturgeon', name: 'Sailfish',           rar: 'epic',      base: 0.8,  minLv: 9,  price: 120, xp: 35, cm: 250, look: { c: '#2a3a8a', b: '#c8d0e0', len: 1.5, ridge: 1 } },
    { id: 'parrotfish', tw: 'koi',      name: 'Rainbow Parrotfish', rar: 'legendary', base: 0.25, minLv: 12, price: 400, xp: 80, cm: 50,  look: { c: '#2ac8b8', b: '#f8a0c0', patches: 1, shine: 1 } },
  ],
  // what the cove's animals and trees give
  farm: [
    { id: 'guineaeggs',  tw: 'eggs',     name: 'Speckled Eggs', price: 8 },
    { id: 'buffalomilk', tw: 'milk',     name: 'Buffalo Milk',  price: 10 },
    { id: 'wildhoney',   tw: 'honey',    name: 'Wild Honey',    price: 14 },
    { id: 'wildwax',     tw: 'beeswax',  name: 'Wild Wax',      price: 9 },
    { id: 'gooseeggs',   tw: 'duckeggs', name: 'Goose Eggs',    price: 9 },
    { id: 'down',        tw: 'feathers', name: 'Goose Down',    price: 4 },
    { id: 'coconuts',    tw: 'acorns',   name: 'Coconuts',      price: 5 },
    { id: 'palmsap',     tw: 'maplesap', name: 'Palm Sap',      price: 12 },
    { id: 'kolanuts',    tw: 'birchsap', name: 'Kola Nuts',     price: 10 },
    { id: 'bamboocanes', tw: 'withies',  name: 'Bamboo Canes',  price: 6 },
    { id: 'candlenuts',  tw: 'resin',    name: 'Candlenuts',    price: 14 },
  ],
  // as: which meadow tree's way of showing its harvest this one borrows (a pail, nuts in the leaves, and so on)
  trees: [
    { id: 'coconutpalm',   tw: 'oaktree',    seed: 'seed_coconut',   name: 'Coconut Palm',   seedName: 'Coconut Sprout',      buy: 200, prod: 'coconuts',    kind: 'coconut',   as: 'acorns' },
    { id: 'kolatree',      tw: 'birchtree',  seed: 'seed_kola',      name: 'Kola Tree',      seedName: 'Kola Seedling',       buy: 300, prod: 'kolanuts',    kind: 'kola',      as: 'acorns' },
    { id: 'candlenuttree', tw: 'pinetree',   seed: 'seed_candlenut', name: 'Candlenut Tree', seedName: 'Candlenut Seedling',  buy: 350, prod: 'candlenuts',  kind: 'candlenut', as: 'acorns' },
    { id: 'bambooclump',   tw: 'willowtree', seed: 'seed_bamboo',    name: 'Bamboo Clump',   seedName: 'Bamboo Shoot',        buy: 450, prod: 'bamboocanes', kind: 'bamboo',    as: 'withies' },
    { id: 'sugarpalm',     tw: 'mapletree',  seed: 'seed_sugarpalm', name: 'Sugar Palm',     seedName: 'Sugar Palm Seedling', buy: 600, prod: 'palmsap',     kind: 'sugarpalm', as: 'maplesap' },
  ],
  // the handful of cove recipes that are not simply the meadow recipe with every ingredient swapped for its twin
  recipeFix: {
    r_vodka:   { in: { canesugar: 4 } },                                  // rum is made from sugar, not from mash
    r_eggs2:   { in: { peanut: 2 }, lvl: 14 },
    r_chowder: { in: { grouper: 1, cassava: 2, okra: 1 }, lvl: 11 },
  },
  // buildings keep their work but not always their name
  buildings: {
    coop:      { name: 'Guinea Fowl Run', desc: 'A flock of spotted guinea fowl turns grain into speckled eggs. More birds lay faster.' },
    hive:      { name: 'Jewel Bee Log',   desc: 'Tiny emerald jewel bees fill their wax pots with wild honey all on their own, and crops within 3 tiles grow 15% faster.' },
    barn:      { name: 'Buffalo Barn',    desc: 'Gentle water buffalo turn grain into rich milk. A bigger herd gives it faster.' },
    duckhouse: { name: 'Goose Hut',       desc: 'Build it beside a pool. Geese paddle about, lay big eggs and shed soft down. More geese lay faster.' },
    owlbox:    { name: 'Heron Roost',     desc: 'A heron nests here. It swoops on any land crab within 9 tiles and carries it back to the roost.' },
    doghouse:  { name: 'Peacock Perch',   desc: 'A proud peacock charges out and chases monkeys off your crops (within 8 tiles).' },
    cattree:   { name: 'Mongoose Den',    desc: 'A quick mongoose pounces on crabs and chases off monkeys within 6 tiles. Slower than a heron or a peacock, but it handles both.' },
    stable:    { name: 'Tortoise Shelter', desc: 'Home to a giant tortoise and its cart. It carries goods in bulk between storehouses and workshops, but only along paths.' },
    dock:      { desc: 'Build beside a pool, then give a Minifolk the Fish job. Tap it to check catch odds or reel one in yourself.' },
    smokehouse:{ desc: 'Slow coconut-husk smoke turns fresh fish into smoked delicacies.' },
    sushi:     { name: 'Poke Counter',    desc: 'Taro, fresh fish and a sharp knife: poke, rolls and lagoon platters.' },
    chandlery: { desc: 'Melts wild wax into candles and lamps, plain or scented.' },
    mill:      { desc: 'Grinds millet, cane, sorghum and agave into flour, sugar, malt and syrup. ' },
    crock:     { desc: 'Slow and sour: pickles, achar and pepper sauce.' },
    oven:      { desc: 'A wood-fired dome for loaves, pies, tarts and cake.' },
    dryer:     { desc: 'Sun and sea breeze turn fruit, pepper, hibiscus, vanilla and coffee into dried goods.' },
    barrel:    { name: 'Palm-wood Cask',  desc: 'Brews ginger beer and fruit wines, and ages agave spirit until it turns gold.' },
    press:     { desc: 'A great wooden screw press for peanut, avocado and vanilla oils.' },
    loom:      { desc: 'Weaves raffia and jute into cloth, burlap, sachets and hammocks.' },
    teahouse:  { desc: 'Steeps hibiscus teas and froths up toffee lattes.' },
    still:     { desc: 'Distils cane sugar, agave, wines and nectars into strong spirits.' },
    bridge:    { desc: 'Lay it tile by tile across water, starting from a bank. The channel to the south needs three.' },
    pond:      { name: 'Dig a Pool',      desc: 'Turns a tile of open sand into water. Dig several side by side for a bigger pool.' },
    turf:      { desc: 'Turns a tile of pool back into sand. The channel is too strong to fill.' },
    house:     { desc: 'A home for a family who have taken a liking to your cove. Workshops within 15 tiles work 5% faster for each family living near them. Needs 20 wood and 10 stone as well as coins.' },
    gnome:     { desc: 'Dug up while clearing the jungle. Faceless and proud of it.' },
    stump:     { name: 'Orchid Stump',    desc: 'An old stump with wild orchids growing out of it.' },
    statue:    { name: 'Coral Statue',    desc: 'A Minifolk carved from old coral, worn smooth by the tide.' },
  },
};
// everything here belongs to the cove, and each thing knows its meadow twin (and the other way round)
const TWIN = {}, TWIN_BACK = {};
for (const k of ['crops', 'flowers', 'goods', 'fish', 'farm', 'trees']) for (const e of COVE[k]) { e.w = 'cove'; TWIN[e.tw] = e.id; TWIN_BACK[e.id] = e.tw; }
for (const t of COVE.trees) { const s = 'seed_' + t.tw.replace('tree', ''); TWIN[s] = t.seed; TWIN_BACK[t.seed] = s; }
COVE.crops.forEach(c => { c.sea = [0, 1, 2, 3]; });
// a meadow recipe or level goal, with every name in it swapped for its cove twin
const coveKeys = o => { const r = {}; for (const k in o) r[TWIN[k] || k] = o[k]; return r; };
function coveRecipes(list) {
  return list.map(r => Object.assign({ id: 'k' + r.id.slice(1), at: TWIN[r.at] || r.at, in: coveKeys(r.in), out: [TWIN[r.out[0]] || r.out[0], r.out[1]], t: r.t, lvl: r.lvl, w: 'cove' }, COVE.recipeFix[r.id] || {}));
}
// which place the open homestead is in ('meadow' or 'cove'; see setWorld in world12.js), and a way to name a thing by
// its meadow name wherever the game's rules single one out: tw('acorns') is 'coconuts' in the cove
let WORLD = 'meadow';
const inCove = () => WORLD === 'cove';
const tw = id => (WORLD === 'cove' && TWIN[id]) || id;
const coveLevels = list => list.map(l => ({ crop: l.crop ? TWIN[l.crop] : null, fair: l.fair, req: l.req ? coveKeys(l.req) : null }));
;(window.__stage = window.__stage || []).push('cove.js loaded');
