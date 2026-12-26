// Whether a straight line between two points crosses a wall or a closed door.
import { TILE } from './tuning.js';
import { isSolidTile } from '../floor/tile-kinds.js';

/** Samples every this many pixels: a quarter tile, fine enough that no wall corner slips between. */
const SAMPLE = 8;

export function lineOfSight(floor, x0, y0, x1, y1) {
  const length = Math.hypot(x1 - x0, y1 - y0);
  const steps = Math.ceil(length / SAMPLE);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (isSolidTile(floor, Math.floor((x0 + (x1 - x0) * t) / TILE), Math.floor((y0 + (y1 - y0) * t) / TILE))) return false;
  }
  return true;
}
