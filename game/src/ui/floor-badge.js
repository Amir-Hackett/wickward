// Which floor this is, by number and name, and how much of it has been opened.
import { LAST_FLOOR } from '../core/tuning.js';
import { PALETTE, SERIF } from '../render/palette.js';
import { plate, label } from './ui-kit.js';
import { FLOOR_ASKS } from '../floor/floor-danger.js';

export function drawFloorBadge(ctx, state, mapBox) {
  const f = state.floor;
  const x = mapBox.x - 6;
  const y = mapBox.y + mapBox.h + 12;
  const w = mapBox.w + 20;
  plate(ctx, x, y, w, 96);
  label(ctx, `FLOOR ${f.number}/${LAST_FLOOR}`, x + 12, y + 25, 18, PALETTE.gold, 'left', '800');
  label(ctx, f.theme.name.replace(/^The /, ''), x + w - 12, y + 25, 17, PALETTE.text, 'right', 'italic 600', SERIF);
  const entered = f.rooms.filter((r) => r.entered).length;
  const seals = f.doors.filter((d) => d.sealed).length;
  label(ctx, `rooms ${entered}/${f.rooms.length} opened · ${seals} sealed · ${state.monsters.length} foes`, x + 12, y + 49, 14, PALETTE.textDim);
  const [first, second] = splitAsk(FLOOR_ASKS[f.number]);
  label(ctx, first, x + 12, y + 70, 14, '#ffd9a0', 'left', '700');
  label(ctx, second, x + 12, y + 88, 14, '#ffd9a0', 'left', '700');
}

/** Breaks the floor's ask after its first sentence, or after a comma, so it fits in two lines. */
function splitAsk(ask) {
  const at = ask.indexOf('. ') >= 0 ? ask.indexOf('. ') + 1 : ask.indexOf(', ') + 1;
  return [ask.slice(0, at).trim(), ask.slice(at).trim()];
}
