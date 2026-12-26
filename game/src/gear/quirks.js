// Quirks a piece can carry: each changes one fight in a way you can count. A quirk turns up on 30%
// of floor-1 gear and on 80% by floor 6. depth is the first floor whose gear can carry it: the
// belfry's gear alone carries the three deepest.
export const QUIRKS = [
  { key: 'none', suffix: '', mods: {}, depth: 1 },
  { key: 'mothward', suffix: 'of Moth-ward', mods: { mothWard: 0.5 }, depth: 1 },
  { key: 'sear', suffix: 'that Sears Shades', mods: { shadeSear: 1 }, depth: 1 },
  { key: 'longnight', suffix: 'of the Long Night', mods: { flareDrainMul: 0.6 }, depth: 1 },
  { key: 'kindling', suffix: 'that Kindles', mods: { kindle: 2 }, depth: 1 },
  { key: 'draughtbreak', suffix: 'of Draught-break', mods: { draughtGuard: 0.35 }, depth: 1 },
  { key: 'sputter', suffix: 'that Sputters', mods: { sparkCostMul: 0.5 }, depth: 1 },
  // A blade that reaches a step further, a swing a fifth quicker, a coat of wax that turns a blow.
  { key: 'farreach', suffix: 'of the Far Reach', mods: { reach: 10 }, depth: 6 },
  { key: 'flicker', suffix: 'that Flickers', mods: { swingMul: 0.8 }, depth: 6 },
  { key: 'hardwax', suffix: 'of Hard Wax', mods: { guard: 0.12 }, depth: 6 },
];
