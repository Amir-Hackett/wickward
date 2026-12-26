// Which floor this is, by number and name, and how much of it has been opened.
import { LAST_FLOOR } from '../core/tuning.js';
import { PALETTE, SERIF, SANS } from '../render/palette.js';
import { plate, label } from './ui-kit.js';
import { FLOOR_ASKS } from '../floor/floor-danger.js';

export function drawFloorBadge(ctx, state, mapBox) {
  const f = state.floor;
  const entered = f.rooms.filter((r) => r.entered).length;
  // Two slim lines under the map, right-aligned with it: the floor, then what it asks of you.
  const head = `FLOOR ${f.number}/${LAST_FLOOR}`;
  const name = f.theme.name.replace(/^The /, '');
  const rooms = `rooms ${entered}/${f.rooms.length}`;
  const ask = FLOOR_ASKS[f.number];
  ctx.font = `800 15px ${SANS}`;
  const headW = ctx.measureText(head).width;
  ctx.font = `italic 600 15px ${SERIF}`;
  const nameW = ctx.measureText(name).width;
  ctx.font = `600 12px ${SANS}`;
  const roomsW = ctx.measureText(rooms).width;
  ctx.font = `700 13px ${SANS}`;
  const askW = ctx.measureText(ask).width;
  const w = Math.max(mapBox.w + 20, headW + nameW + roomsW + 44, askW + 24);
  const right = mapBox.x + mapBox.w + 14;
  const x = right - w;
  const y = mapBox.y + mapBox.h + 12;
  plate(ctx, x, y, w, 46);
  label(ctx, head, x + 12, y + 19, 15, PALETTE.gold, 'left', '800');
  label(ctx, name, x + 22 + headW, y + 19, 15, PALETTE.text, 'left', 'italic 600', SERIF);
  label(ctx, rooms, right - 12, y + 19, 12, PALETTE.textDim, 'right', '600');
  label(ctx, ask, x + 12, y + 38, 13, '#ffd9a0', 'left', '700');
  return { x, y, w, h: 46 };
}
