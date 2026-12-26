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
  // Each flag is bevelled: a pale upper edge and a shaded lower one, so the floor has a surface.
  ctx.fillStyle = 'rgba(255,245,225,0.09)';
  ctx.fillRect(x + 2, y + 2, TILE - 2, 2);
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.fillRect(x + 2, y + TILE - 3, TILE - 2, 3);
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

/** How tall a wall's front face stands, in world pixels of a 32-pixel tile. */
export const WALL_FACE = 26;
const solid = (t) => t === WALL || t === DOOR;

/** A wall is a block with a lit top (cap), a tall front face where the floor lies south of it, a dark
 *  foot, and edges where it drops to the floor on its other sides, so a room reads as a place with
 *  height rather than shapes on a floor. */
function drawWallTile(ctx, f, th, x, y, tx, ty) {
  const open = !solid(tileAt(f, tx, ty + 1));
  // The cap: dressed stone slabs, a lighter course every other tile, the odd chip.
  ctx.fillStyle = th.cap;
  ctx.fillRect(x, y, TILE, TILE);
  ctx.fillStyle = 'rgba(255,245,225,0.10)';
  if ((tx + ty) % 2 === 0) ctx.fillRect(x + 1, y + 1, TILE - 2, TILE - 2);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(x, y + TILE - 2, TILE, 2);
  ctx.fillRect(x + TILE - 2, y, 2, TILE);
  ctx.fillRect(x + (hash01(tx, ty, 8) < 0.5 ? 5 : 19), y + 8, 7, 4);
  // Where the cap drops to the floor on its west, east or north, a lit rim and a dark drop show its edge.
  if (!solid(tileAt(f, tx - 1, ty))) { ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fillRect(x, y, 4, TILE); }
  if (!solid(tileAt(f, tx + 1, ty))) { ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fillRect(x + TILE - 4, y, 4, TILE); }
  if (!solid(tileAt(f, tx, ty - 1))) {
    ctx.fillStyle = 'rgba(255,245,220,0.35)';
    ctx.fillRect(x, y, TILE, 3);
  }
  if (!open) return;
  // The face, lit from above and falling to a dark foot, laid in three courses of block.
  const fy = y + TILE - WALL_FACE;
  const grad = ctx.createLinearGradient(0, fy, 0, y + TILE);
  grad.addColorStop(0, th.face);
  grad.addColorStop(1, th.base);
  ctx.fillStyle = grad;
  ctx.fillRect(x, fy, TILE, WALL_FACE);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  const course = WALL_FACE / 3;
  for (let i = 1; i < 3; i++) ctx.fillRect(x, fy + i * course, TILE, 1.5);
  for (let i = 0; i < 3; i++) {
    const off = ((ty + i) % 2 === 0 ? 9 : 23) + (hash01(tx, ty, 20 + i) < 0.3 ? 4 : 0);
    ctx.fillRect(x + off, fy + i * course, 1.5, course);
  }
  // The lip where cap meets face catches the light.
  ctx.fillStyle = 'rgba(255,240,210,0.5)';
  ctx.fillRect(x, fy - 1, TILE, 2);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(x, y + TILE - 2, TILE, 2);
  if (hash01(tx, ty, 5) < 0.5) {
    ctx.fillStyle = th.drip;
    const dx = x + 4 + hash01(tx, ty, 6) * 22;
    const len = 6 + hash01(tx, ty, 7) * 12;
    ctx.fillRect(dx, fy, 3, len);
    ctx.beginPath();
    ctx.arc(dx + 1.5, fy + len, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The floor at the foot of a wall lies in its shadow: a contact shade under every face and edge. */
function drawWallFoot(ctx, f, x, y, tx, ty) {
  if (solid(tileAt(f, tx, ty - 1))) {
    const g = ctx.createLinearGradient(0, y, 0, y + 14);
    g.addColorStop(0, 'rgba(0,0,0,0.5)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, TILE, 14);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  if (solid(tileAt(f, tx - 1, ty))) ctx.fillRect(x, y, 6, TILE);
  if (solid(tileAt(f, tx + 1, ty))) ctx.fillRect(x + TILE - 6, y, 6, TILE);
}

function drawDoorTile(ctx, f, th, x, y, door) {
  drawFloorTile(ctx, th, x, y, door.tx, door.ty);
  if (door.open) {
    ctx.fillStyle = th.door;
    if (door.vertical) ctx.fillRect(x + 1, y - 2, 6, TILE + 4); else ctx.fillRect(x - 2, y + 1, TILE + 4, 6);
    return;
  }
  if (door.vertical) {
    // In a west or east wall the door is seen edge-on from above: a lintel of cap stone over a plank.
    ctx.fillStyle = th.cap;
    ctx.fillRect(x, y, TILE, TILE);
    ctx.fillStyle = th.door;
    ctx.fillRect(x + 9, y - 2, TILE - 18, TILE + 2);
    ctx.fillStyle = 'rgba(255,240,200,0.4)';
    ctx.fillRect(x + 9, y - 2, 2, TILE + 2);
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    for (let i = 0; i < 3; i++) ctx.fillRect(x + 9, y + 6 + i * 8, TILE - 18, 2);
    ctx.fillStyle = th.face;
    ctx.fillRect(x, y + TILE - WALL_FACE * 0.5, TILE, WALL_FACE * 0.5);
  } else {
    // In a north or south wall the door stands in the wall's face: a stone lintel, an arched frame, and
    // copper-banded planks down to the floor.
    ctx.fillStyle = th.cap;
    ctx.fillRect(x, y, TILE, TILE - WALL_FACE);
    const fy = y + TILE - WALL_FACE;
    ctx.fillStyle = th.base;
    ctx.fillRect(x, fy, TILE, WALL_FACE);
    ctx.fillStyle = th.door;
    ctx.beginPath();
    ctx.moveTo(x + 4, y + TILE);
    ctx.lineTo(x + 4, fy + 8);
    ctx.quadraticCurveTo(x + TILE / 2, fy - 4, x + TILE - 4, fy + 8);
    ctx.lineTo(x + TILE - 4, y + TILE);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let i = 1; i < 4; i++) ctx.fillRect(x + 4 + i * 6, fy + 4, 1.5, WALL_FACE - 4);
    ctx.fillStyle = 'rgba(255,230,170,0.55)';
    ctx.fillRect(x + 4, fy + 10, TILE - 8, 2);
    ctx.fillRect(x + 4, fy + 19, TILE - 8, 2);
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(x + TILE - 10, fy + 15, 1.8, 0, Math.PI * 2);
    ctx.fill();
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
      if (t !== WALL) drawWallFoot(ctx, f, x, y, tx, ty);
    }
  }
}
