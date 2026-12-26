// What a piece is dipped in. A wax adds the same small rule to any piece of gear. depth is the floor
// a wax first turns up on, give or take one.
export const WAX_MATERIALS = [
  { key: 'tallow', name: 'Tallow', mods: {}, depth: 1 },
  { key: 'beeswax', name: 'Beeswax', mods: { dmg: 2 }, depth: 1 },
  { key: 'bayberry', name: 'Bayberry', mods: { radius: 22 }, depth: 2 },
  { key: 'paraffin', name: 'Paraffin', mods: { swingMul: 0.85 }, depth: 2 },
  { key: 'sootblack', name: 'Soot-black', mods: { dmg: 4, radius: -30 }, depth: 3 },
  { key: 'myrrh', name: 'Myrrh-resin', mods: { kindle: 1 }, depth: 4 },
];
