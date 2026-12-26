// What the candle is with everything worn: each part's numbers add up, and every key that ends in
// Mul multiplies. The fight reads these numbers and nothing else.
const BASE = {
  dmg: 0, reach: 0, arc: 0, swing: 0.3, swingMul: 1, guard: 0, radius: 0, speed: 0, draughtGuard: 0,
  flareDrainMul: 1, mothWard: 0, shadeSear: 0, kindle: 0, sparkCostMul: 1, sparkDmg: 0, knockMul: 1,
};

export function foldParts(stats, parts) {
  for (const mods of parts) {
    for (const key in mods) {
      if (key.endsWith('Mul')) stats[key] *= mods[key];
      else stats[key] += mods[key];
    }
  }
  return stats;
}

export function wornStats(hero, worn = hero.worn) {
  const stats = { ...BASE, swing: 0 };
  for (const slot in worn) if (worn[slot]) foldParts(stats, worn[slot].parts);
  foldParts(stats, hero.boons);
  // Caps, so no stack of gear makes Wick untouchable: a swing no faster than 0.2s, at most 70% of a
  // blow and 90% of a draught kept off.
  stats.swing = Math.max(0.2, stats.swing * stats.swingMul);
  stats.guard = Math.min(0.7, stats.guard);
  stats.draughtGuard = Math.min(0.9, stats.draughtGuard);
  return stats;
}
