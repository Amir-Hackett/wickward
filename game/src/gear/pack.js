// The pack: eight slots for what Wick carries but does not wear. A full pack leaves new finds on the
// floor until a slot is used or dropped.
import { PACK_SIZE } from '../core/tuning.js';

export function addToPack(hero, item) {
  if (hero.pack.length >= PACK_SIZE) return false;
  hero.pack.push(item);
  return true;
}

export function takeFromPack(hero, index) {
  if (index < 0 || index >= hero.pack.length) return null;
  return hero.pack.splice(index, 1)[0];
}
