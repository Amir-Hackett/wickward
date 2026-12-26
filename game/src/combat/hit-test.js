// The shape of a blade swing and whether a body is inside it. The swing is drawn from this same
// shape, so what the eye sees cut is what the fight counts as cut.
import { angleGap, angleTo, dist } from '../core/geometry.js';

export function swingShape(hero, stats, angle) {
  return { x: hero.x, y: hero.y, angle, arc: (stats.arc * Math.PI) / 180, reach: stats.reach };
}

/** A body of radius r is cut if any of it lies inside the reach and within the arc. */
export function swingHits(shape, x, y, r) {
  const d = dist(shape.x, shape.y, x, y);
  if (d - r > shape.reach) return false;
  if (d <= r) return true;
  const slack = Math.asin(Math.min(1, r / d));
  return Math.abs(angleGap(shape.angle, angleTo(shape.x, shape.y, x, y))) <= shape.arc / 2 + slack;
}
