// Which floor this is, by number and name, and how much of it has been opened.
import { LAST_FLOOR } from '../core/tuning.js';
import { PALETTE, SERIF } from '../render/palette.js';
import { plate, label } from './ui-kit.js';

export function drawFloorBadge(ctx, state, mapBox) {
  const f = state.floor;
  const x = mapBox.x - 6;
  const y = mapBox.y + mapBox.h + 12;
  const w = mapBox.w + 20;
  plate(ctx, x, y, w, 58);
  label(ctx, `FLOOR ${f.number} / ${LAST_FLOOR}`, x + 12, y + 24, 19, PALETTE.gold, 'left', '800');
  label(ctx, f.theme.name, x + w - 12, y + 24, 18, PALETTE.text, 'right', 'italic 600', SERIF);
  const entered = f.rooms.filter((r) => r.entered).length;
  const seals = f.doors.filter((d) => d.sealed).length;
  label(ctx, `rooms opened ${entered}/${f.rooms.length}  ·  seals left ${seals}  ·  ${state.monsters.length} still burning to snuff`, x + 12, y + 47, 14, PALETTE.textDim);
}
