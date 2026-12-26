// A snuffed monster leaves its wax behind as drippings (more on deeper floors), and now and then a
// piece of gear: 9% from a mothling, up to 17% from a snuffer bell.
import { MONSTER_KINDS } from './bestiary.js';
import { makeDrippings, rollLoot } from '../gear/loot-table.js';
import { addFx } from '../render/fx-queue.js';

export function killMonster(state, m) {
  const def = MONSTER_KINDS[m.kind];
  m.dead = true;
  state.log.kills[def.name] = (state.log.kills[def.name] ?? 0) + 1;
  if (def.drips > 0) state.loot.push({ x: m.x, y: m.y, item: makeDrippings(def.drips + Math.floor(state.floor.number / 2)) });
  if (state.rng.chance(def.boss ? 0 : 0.07 + def.cost * 0.02)) state.loot.push({ x: m.x + 10, y: m.y + 6, item: rollLoot(state.rng, state.floor.number, 'gear') });
  addFx(state, { type: 'puff', x: m.x, y: m.y, r: m.half * 2.2, life: 0.5 });
  state.events.push(def.boss ? 'bell-cracks' : 'snuffed');
  if (def.boss) {
    state.bossDown = true;
    addFx(state, { type: 'banner', text: 'The Hollow Bell cracks. Light the Last Wick.', life: 4 });
  }
}
