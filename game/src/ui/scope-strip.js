// A thin strip along the bottom edge with the game's true totals, each counted from its own table:
// add a monster or a boon and the strip grows by itself.
import { LAST_FLOOR } from '../core/tuning.js';
import { ROOM_KIND_COUNT } from '../rooms/room-kinds.js';
import { MONSTER_KIND_COUNT } from '../monsters/bestiary.js';
import { FORGEABLE_COUNT } from '../gear/forge-gear.js';
import { CONSUMABLES } from '../gear/consumables.js';
import { SHRINE_BOONS } from '../shrine/shrine-boons.js';
import { TRAP_KIND_COUNT } from '../traps/trap-kinds.js';
import { PALETTE, SANS } from '../render/palette.js';

export const SCOPE_LINE =
  `${LAST_FLOOR} floors  ·  ${ROOM_KIND_COUNT} room kinds  ·  ${MONSTER_KIND_COUNT} monsters  ·  ${FORGEABLE_COUNT} forgeable pieces of gear  ·  ` +
  `${TRAP_KIND_COUNT} traps  ·  ${Object.keys(CONSUMABLES).length} consumables  ·  ${SHRINE_BOONS.length} shrine boons  ·  every floor seeded`;

export function drawScopeStrip(ctx) {
  ctx.fillStyle = 'rgba(10,5,12,0.75)';
  ctx.fillRect(0, 720 - 22, 1280, 22);
  ctx.font = `600 14px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.textDim;
  ctx.fillText(SCOPE_LINE, 640, 720 - 6);
}
