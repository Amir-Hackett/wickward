// Using a pack slot (keys 1-8, or E in the open pack): gear is put on and the worn piece goes into
// the pack in its place; a
// consumable is used up.
import { useConsumable } from './consumables.js';
import { takeFromPack } from './pack.js';
import { addFx } from '../render/fx-queue.js';

export function usePackSlot(state, index) {
  const h = state.hero;
  const item = h.pack[index];
  if (!item) return false;
  if (item.slot === 'use') {
    takeFromPack(h, index);
    useConsumable(state, item);
    addFx(state, { type: 'text', x: h.x, y: h.y - 30, text: item.name, color: '#ffe3a0', life: 1 });
    return true;
  }
  const worn = h.worn[item.slot];
  h.worn[item.slot] = item;
  if (worn) h.pack[index] = worn;
  else takeFromPack(h, index);
  addFx(state, { type: 'text', x: h.x, y: h.y - 30, text: `wearing ${item.short}`, color: '#ffe3a0', life: 1 });
  state.events.push('equip');
  return true;
}
