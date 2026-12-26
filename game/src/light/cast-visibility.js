// Casts rays from a light through the tile grid until each meets a wall or a closed door. The ends
// make the lit polygon, so walls throw real shadows, and every tile a ray crosses is marked as seen.
import { TILE } from '../core/tuning.js';
import { stopsLight } from '../floor/tile-kinds.js';

export const WALL_GLOW_DEPTH = 20;

/** How far along a ray (origin, unit direction) it first meets a prop's round body, or Infinity. */
function propHit(props, ox, oy, dx, dy) {
  let best = Infinity;
  for (const p of props) {
    const cx = p.x - ox;
    const cy = p.y - oy;
    const along = cx * dx + cy * dy;
    if (along <= 0) continue;
    const off2 = cx * cx + cy * cy - along * along;
    if (off2 > p.r * p.r) continue;
    const t = along - Math.sqrt(p.r * p.r - off2);
    if (t > 0 && t < best) best = t;
  }
  return best;
}

export function castVisibility(floor, ox, oy, radius, rays, seen) {
  const points = new Float32Array(rays * 2);
  const w = floor.w;
  const props = (floor.props ?? []).filter((p) => Math.hypot(p.x - ox, p.y - oy) < radius + p.r && Math.hypot(p.x - ox, p.y - oy) > p.r);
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
    const reach = props.length > 0 ? Math.min(radius, propHit(props, ox, oy, dx, dy) + 6) : radius;
    if (seen) seen[ty * w + tx] = 1;
    for (;;) {
      if (maxX < maxY) { tx += stepX; d = maxX; maxX += deltaX; } else { ty += stepY; d = maxY; maxY += deltaY; }
      if (d >= reach) { d = reach; break; }
      if (seen && tx >= 0 && ty >= 0 && tx < w && ty < floor.h) seen[ty * w + tx] = 1;
      if (stopsLight(floor, tx, ty)) { d = Math.min(reach, d + WALL_GLOW_DEPTH); break; }
    }
    points[i * 2] = ox + dx * d;
    points[i * 2 + 1] = oy + dy * d;
  }
  return points;
}
