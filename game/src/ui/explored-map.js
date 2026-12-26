// The explored floor, drawn from the very tiles the dungeon is made of: what Wick has seen, rooms it
// has entered warmed, doors and seals, burning sconces, the way down, and Wick itself.
import { WALL, DOOR, STAIRS, ALTAR } from '../floor/tile-kinds.js';
import { PALETTE } from '../render/palette.js';
import { TILE } from '../core/tuning.js';
import { plate } from './ui-kit.js';

export const MAP_CELL = 4;

export function mapColourAt(f, tx, ty) {
  const i = ty * f.w + tx;
  if (!f.seen[i]) return null;
  const t = f.tiles[i];
  if (t === WALL) return f.theme.wallTop;
  if (t === DOOR) { const d = f.doors[f.doorAt[i]]; return d.sealed ? PALETTE.seal : d.open ? '#6fae9c' : f.theme.door; }
  if (t === STAIRS || t === ALTAR) return PALETTE.gold;
  const room = f.roomAt[i];
  return room >= 0 && f.rooms[room].entered ? '#8a6f7e' : '#5a4a58';
}

export function drawExploredMap(ctx, state) {
  const f = state.floor;
  const w = f.w * MAP_CELL;
  const h = f.h * MAP_CELL;
  const x = 1280 - 16 - w - 8;
  const y = 40;
  plate(ctx, x - 6, y - 6, w + 20, h + 12, 0.94);
  for (let ty = 0; ty < f.h; ty++) {
    for (let tx = 0; tx < f.w; tx++) {
      const c = mapColourAt(f, tx, ty);
      if (!c) continue;
      ctx.fillStyle = c;
      ctx.fillRect(x + 4 + tx * MAP_CELL, y + ty * MAP_CELL, MAP_CELL, MAP_CELL);
    }
  }
  if (state.roomId >= 0) {
    const r = f.rooms[state.roomId];
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 4 + (r.x - 1) * MAP_CELL, y + (r.y - 1) * MAP_CELL, (r.w + 2) * MAP_CELL, (r.h + 2) * MAP_CELL);
  }
  for (const s of f.sconces) {
    if (!s.lit || !f.seen[s.ty * f.w + s.tx]) continue;
    ctx.fillStyle = PALETTE.flame;
    ctx.fillRect(x + 4 + s.tx * MAP_CELL, y + s.ty * MAP_CELL, MAP_CELL, MAP_CELL);
  }
  const hx = x + 4 + (state.hero.x / TILE) * MAP_CELL;
  const hy = y + (state.hero.y / TILE) * MAP_CELL;
  ctx.fillStyle = '#fff6d6';
  ctx.beginPath();
  ctx.arc(hx, hy, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,150,0.5)';
  ctx.beginPath();
  ctx.arc(hx, hy, (state.heroRadius / TILE) * MAP_CELL, 0, Math.PI * 2);
  ctx.stroke();
  return { x, y, w, h };
}
