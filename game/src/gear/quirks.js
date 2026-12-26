// Quirks a piece can carry: each changes one fight in a way you can count. A quirk turns up on 30%
// of floor-1 gear and on 80% by floor 6.
export const QUIRKS = [
  { key: 'none', suffix: '', mods: {} },
  { key: 'mothward', suffix: 'of Moth-ward', mods: { mothWard: 0.5 } },
  { key: 'sear', suffix: 'that Sears Shades', mods: { shadeSear: 1 } },
  { key: 'longnight', suffix: 'of the Long Night', mods: { flareDrainMul: 0.6 } },
  { key: 'kindling', suffix: 'that Kindles', mods: { kindle: 2 } },
  { key: 'draughtbreak', suffix: 'of Draught-break', mods: { draughtGuard: 0.35 } },
  { key: 'sputter', suffix: 'that Sputters', mods: { sparkCostMul: 0.5 } },
];
