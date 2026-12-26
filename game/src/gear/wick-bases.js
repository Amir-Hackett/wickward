// The wicks a candle fights with: the blade's damage, reach in px, arc in degrees and seconds per
// swing. No wick is best: the hook hits hardest but slowest, the twin sweeps widest but lightest.
// Each one is a base for forging; a wax and a quirk are added on top.
export const WICK_BASES = [
  { key: 'braided', name: 'Braided Wick', mods: { dmg: 9, reach: 46, arc: 110, swing: 0.32 } },
  { key: 'taper', name: 'Long Taper', mods: { dmg: 8, reach: 70, arc: 54, swing: 0.36 } },
  { key: 'twin', name: 'Twin Wick', mods: { dmg: 6, reach: 42, arc: 160, swing: 0.26 } },
  { key: 'hook', name: 'Ember Hook', mods: { dmg: 15, reach: 50, arc: 90, swing: 0.52 } },
  { key: 'rush', name: 'Rushlight', mods: { dmg: 5, reach: 40, arc: 100, swing: 0.2 } },
];
