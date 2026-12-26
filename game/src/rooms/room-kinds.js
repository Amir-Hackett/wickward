// The kinds of room a floor is made of: how many sconces hang there, how many monster points it holds,
// what lies on its floor, and what makes it worth the draught of opening its door. monsters is a share
// of the floor's budget; lootHint leans the loot towards gear or things to use.
export const ROOM_KINDS = {
  start: { label: 'Stair Foot', sconces: 2, monsters: 0, loot: 0, lootHint: null, allLit: true },
  stairs: { label: 'The Way Down', sconces: 2, monsters: 1.1, loot: 1, lootHint: null },
  hall: { label: 'Dripping Hall', sconces: 2, monsters: 1, loot: 1, lootHint: null },
  nest: { label: 'Moth Nest', sconces: 1, monsters: 1.5, loot: 1, lootHint: 'gear', only: 'mothling' },
  chapel: { label: 'Wick Chapel', sconces: 4, monsters: 0.8, loot: 1, lootHint: 'use' },
  larder: { label: 'Tallow Larder', sconces: 1, monsters: 0.8, loot: 2, lootHint: 'use' },
  cistern: { label: 'Drip Cistern', sconces: 1, monsters: 1, loot: 1, lootHint: null, puddles: 0.22 },
  gallery: { label: 'Dark Gallery', sconces: 0, monsters: 1.3, loot: 2, lootHint: 'gear', prefer: 'shade' },
  vault: { label: 'Sealed Vault', sconces: 1, monsters: 0.4, loot: 3, lootHint: 'gear', sealed: true },
  venthall: { label: 'Breathing Hall', sconces: 2, monsters: 0.7, loot: 2, lootHint: 'gear', traps: { vent: 4 } },
  reliquary: { label: 'Reliquary', sconces: 3, monsters: 0.5, loot: 2, lootHint: 'gear', traps: { drip: 6 } },
  forge: { label: 'Wick Forge', sconces: 2, monsters: 0.6, loot: 0, lootHint: null, forge: true },
  flue: { label: 'Soot Flue', sconces: 2, monsters: 0.9, loot: 2, lootHint: 'use', traps: { soot: 5 } },
  emberwalk: { label: 'Ember Walk', sconces: 3, monsters: 0.8, loot: 2, lootHint: 'gear', traps: { ember: 3, vent: 2 } },
  roost: { label: 'Bat Roost', sconces: 1, monsters: 1.4, loot: 2, lootHint: 'gear', only: 'belfrybat' },
  belfry: { label: 'The Belfry', sconces: 4, monsters: 0, loot: 0, lootHint: null, allLit: true },
};

export const ROOM_KIND_COUNT = Object.keys(ROOM_KINDS).length;
