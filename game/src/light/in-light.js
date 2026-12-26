// Whether a point stands in light: in Wick's own radius with a clear line to it, near a burning
// sconce, or beside a flying spark. Shades live by this.
import { dist } from '../core/geometry.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { SCONCE_RADIUS } from '../flame/light-a-sconce.js';

/** A flying spark lights this far around itself: enough to cut a shade it passes. */
export const SPARK_LIGHT = 70;

export function isLitAt(state, x, y) {
  const h = state.hero;
  const floor = state.floor;
  if (dist(h.x, h.y, x, y) < state.heroRadius * 0.9 && lineOfSight(floor, h.x, h.y, x, y)) return true;
  for (const s of floor.sconces) {
    if (s.lit && dist(s.x, s.y, x, y) < SCONCE_RADIUS * 0.85 && lineOfSight(floor, s.x, s.y, x, y)) return true;
  }
  for (const s of state.sparks) if (dist(s.x, s.y, x, y) < SPARK_LIGHT) return true;
  return false;
}

/** The burning sconce whose light covers this point, if any: shades will not step into it. */
export function sconceLightAt(state, x, y) {
  for (const s of state.floor.sconces) {
    if (s.lit && dist(s.x, s.y, x, y) < SCONCE_RADIUS * 0.75 && lineOfSight(state.floor, s.x, s.y, x, y)) return s;
  }
  return null;
}
