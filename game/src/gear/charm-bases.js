// Charms tied to the wick: small rules that bend a fight. A flare that drains a quarter slower, cuts
// that throw foes 70% further, sparks that bite 5 harder, or a little guard.
export const CHARM_BASES = [
  { key: 'mothwing', name: 'Moth-wing Charm', mods: { flareDrainMul: 0.75 } },
  { key: 'clapper', name: 'Clapper Charm', mods: { knockMul: 1.7 } },
  { key: 'matchhead', name: 'Match-head Charm', mods: { sparkDmg: 5 } },
  { key: 'salt', name: 'Salt Charm', mods: { guard: 0.07 } },
];
