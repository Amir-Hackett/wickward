// Things carried to be used up: a lump of tallow feeds the flame, flash powder bursts it outward,
// a spare wick lengthens it for good.
import { feedFlame, scorchFlame } from '../flame/flame-is-life.js';
import { strikeMonster } from '../combat/deal-damage.js';
import { dist } from '../core/geometry.js';
import { addFx } from '../render/fx-queue.js';

export const CONSUMABLES = {
  tallow: { name: 'Tallow Lump', text: '+30 flame' },
  flash: { name: 'Flash Powder', text: '16 dmg to all within 130px, costs 3 flame' },
  sparewick: { name: 'Spare Wick', text: '+6 max flame, for good' },
};

export const makeConsumable = (key) => ({ slot: 'use', key, name: CONSUMABLES[key].name, short: CONSUMABLES[key].name });

export function useConsumable(state, item) {
  const h = state.hero;
  if (item.key === 'tallow') feedFlame(h, 30);
  if (item.key === 'sparewick') { h.maxFlame += 6; feedFlame(h, 6); }
  if (item.key === 'flash') {
    scorchFlame(state, 3, 'their own flash powder');
    for (const m of state.monsters) if (!m.dead && dist(h.x, h.y, m.x, m.y) < 130 + m.half) strikeMonster(state, m, 16, h.x, h.y, 260);
    addFx(state, { type: 'burst', x: h.x, y: h.y, r: 130, life: 0.4 });
  }
  state.events.push(item.key === 'flash' ? 'flash' : 'feed');
}
