// Coats of wax: each dip takes a share of every hit (guard) and some weigh the candle down (speed,
// in px/s off a walking pace of 150).
export const COAT_BASES = [
  { key: 'thin', name: 'Thin Dip', mods: { guard: 0.1 } },
  { key: 'triple', name: 'Triple Dip', mods: { guard: 0.2, speed: -12 } },
  { key: 'skirt', name: 'Drip Skirt', mods: { guard: 0.14, radius: 12 } },
  { key: 'shell', name: 'Hardwax Shell', mods: { guard: 0.3, speed: -26 } },
];
