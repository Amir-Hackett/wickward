// Moves a square body through the tile grid one axis at a time, so it slides along walls and never
// passes through one. Shared by the hero and every monster.
import { TILE } from './tuning.js';
import { isSolidTile } from '../floor/tile-kinds.js';

function blocked(floor, x, y, half) {
  const x0 = Math.floor((x - half) / TILE), x1 = Math.floor((x + half - 0.001) / TILE);
  const y0 = Math.floor((y - half) / TILE), y1 = Math.floor((y + half - 0.001) / TILE);
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (isSolidTile(floor, tx, ty)) return { tx, ty };
  return null;
}

/** Moves `body` by dx, dy; returns the tile it bumped on each axis (or null). */
export function moveBody(floor, body, dx, dy) {
  const result = { bumpX: null, bumpY: null };
  // Sub-steps no longer than the body's half-size, so even a hard knock-back cannot skip a wall.
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / body.half));
  for (let i = 0; i < steps; i++) {
    const nx = body.x + dx / steps;
    const hitX = blocked(floor, nx, body.y, body.half);
    if (hitX) result.bumpX = hitX; else body.x = nx;
    const ny = body.y + dy / steps;
    const hitY = blocked(floor, body.x, ny, body.half);
    if (hitY) result.bumpY = hitY; else body.y = ny;
  }
  return result;
}

export const bodyBlocked = blocked;
