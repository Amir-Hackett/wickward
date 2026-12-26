// Glass chimneys (draughtGuard is the share of a draught kept off; radius is px of light lost):
// they shield the flame from door draughts and wisp gusts, and every one of them
// narrows the light the flame throws. Safety bought with sight.
export const CHIMNEY_BASES = [
  { key: 'cracked', name: 'Cracked Chimney', mods: { draughtGuard: 0.3, radius: -10 } },
  { key: 'clear', name: 'Clear Chimney', mods: { draughtGuard: 0.5, radius: -26 } },
  { key: 'smoked', name: 'Smoked Chimney', mods: { draughtGuard: 0.8, radius: -60, guard: 0.05 } },
];
