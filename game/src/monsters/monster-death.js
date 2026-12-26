// A snuffed monster leaves its wax behind as drippings (more on deeper floors), and now and then a
// piece of gear: 9% from a mothling, up to 17% from a snuffer bell. A floor's guardian always leaves
// two pieces, forged one floor deeper.
import { MONSTER_KINDS } from './bestiary.js';
import { makeDrippings, rollLoot } from '../gear/loot-table.js';
import { addFx } from '../render/fx-queue.js';
import { SNUFF_BURST } from '../render/snuff-burst.js';

export function killMonster(state, m) {
  const def = MONSTER_KINDS[m.kind];
  m.dead = true;
  state.log.kills[def.name] = (state.log.kills[def.name] ?? 0) + 1;
  if (def.drips > 0) state.loot.push({ x: m.x, y: m.y, item: makeDrippings(def.drips + Math.floor(state.floor.number / 2)) });
  // A guardian always leaves two pieces of gear; others now and then leave one.
  if (def.boss && !def.last) {
    for (const side of [-1, 1]) state.loot.push({ x: m.x + side * 22, y: m.y + 10, item: rollLoot(state.rng, state.floor.number + 1, 'gear') });
  } else if (state.rng.chance(def.boss ? 0 : 0.07 + def.cost * 0.02)) state.loot.push({ x: m.x + 10, y: m.y + 6, item: rollLoot(state.rng, state.floor.number, 'gear') });
  addFx(state, { type: 'puff', x: m.x, y: m.y, r: m.half * 2.2, life: 0.5 });
  // Its own shape stays a moment, tipping over in a gold flash (render/snuff-burst.js).
  addFx(state, { type: 'snuff', x: m.x, y: m.y, body: { ...m, hurt: 0 }, life: SNUFF_BURST.life });
  state.events.push(def.last ? 'bell-cracks' : def.boss ? 'guardian-falls' : 'snuffed');
  if (def.boss && !def.last) addFx(state, { type: 'banner', text: `${def.name} is snuffed.`, life: 2.5 });
  if (def.last) {
    state.bossDown = true;
    addFx(state, { type: 'banner', text: 'The Hollow Bell cracks. Light the Last Wick.', life: 4 });
  }
}
