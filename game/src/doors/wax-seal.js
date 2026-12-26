// A wax-sealed door hides a vault. Melting the seal costs the floor's seal price in flame; no draught
// follows, because the vault's air has been still for years. The price grows with depth: 10 flame on
// floor 1, 20 on floor 6.
import { scorchFlame } from '../flame/flame-is-life.js';
import { addFx } from '../render/fx-queue.js';
import { TILE } from '../core/tuning.js';

export const sealCost = (state) => state.floor.danger.sealCost;

export function meltSeal(state, door) {
  if (!door.sealed) return false;
  const cost = sealCost(state);
  const x = (door.tx + 0.5) * TILE;
  const y = (door.ty + 0.5) * TILE;
  if (state.hero.flame <= cost + 2) {
    addFx(state, { type: 'text', x, y: y - 18, text: `seal needs ${cost} flame`, color: '#ff9a7a', life: 1.2 });
    return false;
  }
  scorchFlame(state, cost, 'a stubborn seal');
  door.sealed = false;
  door.open = true;
  state.floor.doorsVersion++;
  state.log.sealsMelted++;
  addFx(state, { type: 'text', x, y: y - 18, text: `seal melted −${cost}`, color: '#ffb36b', life: 1.4 });
  addFx(state, { type: 'burst', x, y, r: 40, life: 0.5 });
  state.events.push('seal-melt');
  return true;
}
