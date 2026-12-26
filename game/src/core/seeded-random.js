// One seeded random stream per floor and per run, so the same seed always builds the same dungeon.
// The stream is mulberry32: small, fast and even enough for dice, layouts and loot.
export function makeRng(seed) {
  let s = (seed >>> 0) || 0x9e3779b9;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    range: (lo, hi) => lo + next() * (hi - lo),
    chance: (p) => next() < p,
    pick: (list) => list[Math.floor(next() * list.length)],
  };
}

/** Two numbers folded into one seed: the run's seed and a floor number, say. */
export function mixSeed(a, b) {
  let h = (a ^ Math.imul(b + 0x7f4a7c15, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

/** A stable 0..1 value for a tile or a thing, for looks that must not shift between frames. */
export function hash01(x, y, salt = 0) {
  return mixSeed(mixSeed(x | 0, y | 0), salt) / 4294967296;
}
