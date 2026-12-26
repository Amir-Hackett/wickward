// Opening a door lets the cold in: the draught gutters Wick's flame by the floor's draught, less what
// a chimney shields. Light floods the room beyond and wakes what sleeps near the door.
import { scorchFlame } from '../flame/flame-is-life.js';
import { addFx } from '../render/fx-queue.js';
import { TILE } from '../core/tuning.js';
import { dist } from '../core/geometry.js';

export const draughtCost = (state) => state.floor.danger.draught * (1 - state.stats.draughtGuard);
/** Monsters within this many tiles of a door wake when it opens. */
export const DOOR_WAKES_TILES = 6;

export function openDoor(state, door) {
  if (door.open || door.sealed) return false;
  door.open = true;
  state.floor.doorsVersion++;
  state.log.doorsOpened++;
  const x = (door.tx + 0.5) * TILE;
  const y = (door.ty + 0.5) * TILE;
  const cost = draughtCost(state);
  if (cost >= 0.5) {
    scorchFlame(state, cost, 'a cold draught');
    addFx(state, { type: 'text', x, y: y - 18, text: `draught −${cost.toFixed(1)}`, color: '#9fdcff', life: 1.2 });
  }
  addFx(state, { type: 'gust', x, y, angle: Math.atan2(state.hero.y - y, state.hero.x - x), life: 0.6 });
  for (const m of state.monsters) if (dist(m.x, m.y, x, y) < TILE * DOOR_WAKES_TILES) m.awake = true;
  state.events.push('door-draught');
  return true;
}
