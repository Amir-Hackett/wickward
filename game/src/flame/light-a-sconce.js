// Lighting a sconce: it costs flame now, and it buys a refuge. Its light holds shades off, Wick relights
// beside it, and the room shows on the map, but moths gather to it and wisps can blow it out.
import { scorchFlame } from './flame-is-life.js';
import { addFx } from '../render/fx-queue.js';

export const SCONCE_COST = 6;
export const SCONCE_RADIUS = 200;
export const RELIGHT_RANGE = 56;
export const RELIGHT_PER_SECOND = 14;

export function lightSconce(state, sconce) {
  const h = state.hero;
  if (sconce.lit) return false;
  if (h.flame <= SCONCE_COST + 2) {
    addFx(state, { type: 'text', x: sconce.x, y: sconce.y - 14, text: 'too low to share', color: '#ff9a7a', life: 1 });
    return false;
  }
  scorchFlame(state, SCONCE_COST, 'giving away the last of it');
  sconce.lit = true;
  state.floor.doorsVersion++;
  state.log.sconcesLit++;
  addFx(state, { type: 'text', x: sconce.x, y: sconce.y - 14, text: `sconce lit −${SCONCE_COST}`, color: '#ffd37a', life: 1.2 });
  state.events.push('sconce-lit');
  return true;
}
