// A Wick Forge: a crucible of molten wax kept warm by old coals. Once, for drippings, Wick can pour
// new wax into itself and grow taller: more flame to hold, so more light and more life. The same
// drippings would buy a shrine boon, so the forge is a choice, not a gift.
import { addFx } from '../render/fx-queue.js';

/** A pour costs 10 drippings plus 4 a floor (14 on floor 1, 34 on floor 6) and adds 8 max flame. */
export const FORGE = { pricePerFloor: 4, priceBase: 10, maxFlame: 8 };

export const forgePrice = (floorNo) => FORGE.priceBase + FORGE.pricePerFloor * floorNo;

export function pourAtForge(state, forge) {
  const h = state.hero;
  const price = forgePrice(state.floor.number);
  if (forge.used) {
    addFx(state, { type: 'text', x: forge.x, y: forge.y - 30, text: 'the crucible is spent', color: '#c8b8a8', life: 1 });
    return false;
  }
  if (h.drippings < price) {
    addFx(state, { type: 'text', x: forge.x, y: forge.y - 30, text: `needs ${price} drippings`, color: '#ff9a7a', life: 1.2 });
    return false;
  }
  h.drippings -= price;
  h.maxFlame += FORGE.maxFlame;
  h.flame += FORGE.maxFlame;
  forge.used = true;
  state.log.forgesPoured = (state.log.forgesPoured ?? 0) + 1;
  addFx(state, { type: 'text', x: h.x, y: h.y - 34, text: `poured: max flame +${FORGE.maxFlame}`, color: '#ffd37a', life: 1.6 });
  state.events.push('feed');
  return true;
}
