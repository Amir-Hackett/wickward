// The explored floor, drawn from the very tiles the dungeon is made of: what Wick has seen, rooms it
// has entered warmed, doors and seals, burning sconces, the way down, and Wick itself.
import { WALL, DOOR, STAIRS, ALTAR } from '../floor/tile-kinds.js';
import { PALETTE } from '../render/palette.js';
import { TILE } from '../core/tuning.js';
import { plate } from './ui-kit.js';

export const MAP_CELL = 3;
/** The map shows a window of the floor this many tiles across and down, kept around Wick. */
const WIN_W = 84;
const WIN_H = 56;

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
  const cw = Math.min(WIN_W, f.w);
  const ch = Math.min(WIN_H, f.h);
  const w = cw * MAP_CELL;
  const h = ch * MAP_CELL;
  const ox = Math.max(0, Math.min(f.w - cw, Math.round(state.hero.x / TILE - cw / 2)));
  const oy = Math.max(0, Math.min(f.h - ch, Math.round(state.hero.y / TILE - ch / 2)));
  const x0 = 1280 - 16 - w - 8;
  const y = 40;
  plate(ctx, x0 - 6, y - 6, w + 20, h + 12, 0.94);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0 + 4, y, w, h);
  ctx.clip();
  // Everything below is drawn in whole-floor map coordinates, shifted so the window sits on the plate.
  const x = x0 - ox * MAP_CELL;
  const yy = y - oy * MAP_CELL;
  for (let ty = oy; ty < oy + ch; ty++) {
    for (let tx = ox; tx < ox + cw; tx++) {
      const c = mapColourAt(f, tx, ty);
      if (!c) continue;
      ctx.fillStyle = c;
      ctx.fillRect(x + 4 + tx * MAP_CELL, yy + ty * MAP_CELL, MAP_CELL, MAP_CELL);
    }
  }
  if (state.roomId >= 0) {
    const r = f.rooms[state.roomId];
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 4 + (r.x - 1) * MAP_CELL, yy + (r.y - 1) * MAP_CELL, (r.w + 2) * MAP_CELL, (r.h + 2) * MAP_CELL);
  }
  for (const s of f.sconces) {
    if (!s.lit || !f.seen[s.ty * f.w + s.tx]) continue;
    ctx.fillStyle = PALETTE.flame;
    ctx.fillRect(x + 4 + s.tx * MAP_CELL, yy + s.ty * MAP_CELL, MAP_CELL, MAP_CELL);
  }
  const hx = x + 4 + (state.hero.x / TILE) * MAP_CELL;
  const hy = yy + (state.hero.y / TILE) * MAP_CELL;
  ctx.fillStyle = '#fff6d6';
  ctx.beginPath();
  ctx.arc(hx, hy, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,150,0.5)';
  ctx.beginPath();
  ctx.arc(hx, hy, (state.heroRadius / TILE) * MAP_CELL, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  return { x: x0, y, w, h };
}
