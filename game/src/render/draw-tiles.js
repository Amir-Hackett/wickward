// The floor as stone flags glazed with old wax, walls with a lit top and a dark face, doors of green
// copper, red wax seals, puddles, the stair and the altar. Only tiles Wick has seen are drawn.
import { TILE, VIEW_W, VIEW_H } from '../core/tuning.js';
import { WALL, DOOR, STAIRS, PUDDLE, ALTAR, tileAt } from '../floor/tile-kinds.js';
import { hash01 } from '../core/seeded-random.js';
import { PALETTE } from './palette.js';

function drawFloorTile(ctx, th, x, y, tx, ty) {
  ctx.fillStyle = hash01(tx, ty, 1) < 0.5 ? th.floorA : th.floorB;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = th.grout;
  ctx.fillRect(x, y, TILE, 2);
  ctx.fillRect(x, y, 2, TILE);
  const r = hash01(tx, ty, 2);
  if (r < 0.12) {
    ctx.fillStyle = th.drip;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.ellipse(x + 8 + r * 120, y + 10 + hash01(tx, ty, 3) * 14, 5 + r * 20, 3 + r * 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function drawWallTile(ctx, f, th, x, y, tx, ty) {
  const open = tileAt(f, tx, ty + 1) !== WALL && tileAt(f, tx, ty + 1) !== DOOR;
  ctx.fillStyle = th.wallFace;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(x + (hash01(tx, ty, 8) < 0.5 ? 4 : 18), y + 6, 10, 6);
  if (open) {
    const face = 22;
    ctx.fillStyle = th.wallTop;
    ctx.fillRect(x, y + TILE - face, TILE, face);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(x, y + TILE - face, TILE, 2);
    ctx.fillRect(x, y + TILE - face + 10, TILE, 2);
    const off = ty % 2 === 0 ? 8 : 22;
    ctx.fillRect(x + off, y + TILE - face, 2, 10);
    ctx.fillRect(x + ((off + 14) % TILE), y + TILE - face + 10, 2, 12);
    ctx.fillStyle = 'rgba(255,240,210,0.12)';
    ctx.fillRect(x, y + TILE - face + 2, TILE, 2);
    if (hash01(tx, ty, 5) < 0.5) {
      ctx.fillStyle = th.drip;
      const dx = x + 4 + hash01(tx, ty, 6) * 22;
      const len = 6 + hash01(tx, ty, 7) * 12;
      ctx.fillRect(dx, y + TILE - face, 3, len);
      ctx.beginPath();
      ctx.arc(dx + 1.5, y + TILE - face + len, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawDoorTile(ctx, f, th, x, y, door) {
  drawFloorTile(ctx, th, x, y, door.tx, door.ty);
  if (door.open) {
    ctx.fillStyle = th.door;
    if (door.vertical) ctx.fillRect(x + 1, y - 2, 6, TILE + 4); else ctx.fillRect(x - 2, y + 1, TILE + 4, 6);
    return;
  }
  ctx.fillStyle = '#120a0e';
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = th.door;
  ctx.fillRect(x + 3, y + 3, TILE - 6, TILE - 6);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  for (let i = 0; i < 3; i++) {
    if (door.vertical) ctx.fillRect(x + 3, y + 7 + i * 8, TILE - 6, 2); else ctx.fillRect(x + 7 + i * 8, y + 3, 2, TILE - 6);
  }
  if (door.sealed) {
    ctx.fillStyle = PALETTE.seal;
    ctx.beginPath();
    ctx.arc(x + TILE / 2, y + TILE / 2, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8566a';
    ctx.beginPath();
    ctx.moveTo(x + TILE / 2, y + 8);
    ctx.quadraticCurveTo(x + TILE / 2 + 7, y + 18, x + TILE / 2, y + 23);
    ctx.quadraticCurveTo(x + TILE / 2 - 7, y + 18, x + TILE / 2, y + 8);
    ctx.fill();
  }
}

function drawSpecial(ctx, f, th, t, x, y, tx, ty) {
  drawFloorTile(ctx, th, x, y, tx, ty);
  if (t === PUDDLE) {
    ctx.fillStyle = 'rgba(40,90,110,0.75)';
    ctx.beginPath();
    ctx.ellipse(x + 16, y + 17, 14, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(190,240,255,0.35)';
    ctx.fillRect(x + 9, y + 12, 8, 2);
  } else if (t === STAIRS) {
    ctx.fillStyle = '#050307';
    ctx.fillRect(x - 6, y - 6, TILE + 12, TILE + 12);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = `rgba(255,211,107,${0.55 - i * 0.12})`;
      ctx.fillRect(x - 4 + i * 3, y - 4 + i * 9, TILE + 8 - i * 6, 3);
    }
  } else if (t === ALTAR) {
    ctx.fillStyle = '#2b2116';
    ctx.fillRect(x - 10, y + 6, TILE + 20, TILE - 2);
    ctx.fillStyle = f.altarLit ? PALETTE.wax : '#9b8a6a';
    ctx.fillRect(x + 7, y - 14, TILE - 14, 24);
  }
}

export function drawTiles(ctx, state, cam) {
  const f = state.floor;
  const th = f.theme;
  const x0 = Math.max(0, Math.floor(cam.x / TILE));
  const y0 = Math.max(0, Math.floor(cam.y / TILE));
  const x1 = Math.min(f.w - 1, Math.floor((cam.x + VIEW_W) / TILE));
  const y1 = Math.min(f.h - 1, Math.floor((cam.y + VIEW_H) / TILE));
  for (let ty = y0; ty <= y1; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      if (!f.seen[ty * f.w + tx]) continue;
      const x = tx * TILE - cam.x;
      const y = ty * TILE - cam.y;
      const t = f.tiles[ty * f.w + tx];
      if (t === WALL) drawWallTile(ctx, f, th, x, y, tx, ty);
      else if (t === DOOR) drawDoorTile(ctx, f, th, x, y, f.doors[f.doorAt[ty * f.w + tx]]);
      else if (t === PUDDLE || t === STAIRS || t === ALTAR) drawSpecial(ctx, f, th, t, x, y, tx, ty);
      else drawFloorTile(ctx, th, x, y, tx, ty);
    }
  }
}
