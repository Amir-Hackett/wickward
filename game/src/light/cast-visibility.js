// Casts rays from a light through the tile grid until each meets a wall or a closed door. The ends
// make the lit polygon, so walls throw real shadows, and every tile a ray crosses is marked as seen.
import { TILE } from '../core/tuning.js';
import { isSolidTile } from '../floor/tile-kinds.js';

export const WALL_GLOW_DEPTH = 12;

export function castVisibility(floor, ox, oy, radius, rays, seen) {
  const points = new Float32Array(rays * 2);
  const w = floor.w;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    let tx = Math.floor(ox / TILE);
    let ty = Math.floor(oy / TILE);
    const stepX = dx > 0 ? 1 : -1;
    const stepY = dy > 0 ? 1 : -1;
    const deltaX = dx === 0 ? Infinity : Math.abs(TILE / dx);
    const deltaY = dy === 0 ? Infinity : Math.abs(TILE / dy);
    let maxX = dx === 0 ? Infinity : (dx > 0 ? (tx + 1) * TILE - ox : ox - tx * TILE) / Math.abs(dx);
    let maxY = dy === 0 ? Infinity : (dy > 0 ? (ty + 1) * TILE - oy : oy - ty * TILE) / Math.abs(dy);
    let d = 0;
    if (seen) seen[ty * w + tx] = 1;
    for (;;) {
      if (maxX < maxY) { tx += stepX; d = maxX; maxX += deltaX; } else { ty += stepY; d = maxY; maxY += deltaY; }
      if (d >= radius) { d = radius; break; }
      if (seen && tx >= 0 && ty >= 0 && tx < w && ty < floor.h) seen[ty * w + tx] = 1;
      if (isSolidTile(floor, tx, ty)) { d = Math.min(radius, d + WALL_GLOW_DEPTH); break; }
    }
    points[i * 2] = ox + dx * d;
    points[i * 2 + 1] = oy + dy * d;
  }
  return points;
}
