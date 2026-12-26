// The one idea. Wick's flame is three things at once: its life (every hit burns it down), its light
// (the radius it can see and be seen by) and its blade (a low flame cuts weaker). Burn bright to
// fight, burn low to last.

export const FLAME_RULES = {
  start: 100,
  radiusBase: 70,
  radiusPerFlame: 2.3,
  edgeFloor: 0.55,
  sootDim: 0.7,
  smallestLight: 56,
};

/** How far Wick's light reaches, in pixels: grows with the flame, bent by gear, flare and soot. */
export function flameRadius(hero, stats, flareRadiusMul) {
  let r = FLAME_RULES.radiusBase + FLAME_RULES.radiusPerFlame * hero.flame + stats.radius;
  if (hero.flaring) r *= flareRadiusMul;
  if (hero.soot > 0) r *= FLAME_RULES.sootDim;
  return Math.max(FLAME_RULES.smallestLight, r);
}

/** How sharp the blade is: a full flame cuts at x1, an ember at x0.55. */
export function bladeEdge(hero) {
  return FLAME_RULES.edgeFloor + (1 - FLAME_RULES.edgeFloor) * Math.min(1, hero.flame / hero.maxFlame);
}

/** Every loss of flame goes through here: blows, draughts, seals, flares and lit sconces. The last one names the end. */
export function scorchFlame(state, amount, cause) {
  const h = state.hero;
  h.flame = Math.max(0, h.flame - amount);
  if (h.flame <= 0 && !state.snuffCause) state.snuffCause = cause;
}

export function feedFlame(hero, amount) {
  hero.flame = Math.min(hero.maxFlame, hero.flame + amount);
}
