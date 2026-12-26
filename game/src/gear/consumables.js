// Things carried to be used up: a lump of tallow feeds the flame, flash powder bursts it outward,
// a spare wick lengthens it for good.
import { feedFlame, scorchFlame } from '../flame/flame-is-life.js';
import { strikeMonster } from '../combat/deal-damage.js';
import { dist } from '../core/geometry.js';
import { addFx } from '../render/fx-queue.js';

export const CONSUMABLES = {
  tallow: { name: 'Tallow Lump', text: '+30 flame', feed: 30 },
  flash: { name: 'Flash Powder', text: '16 dmg to all within 130px, costs 3 flame', dmg: 16, r: 130, cost: 3, push: 260 },
  sparewick: { name: 'Spare Wick', text: '+6 max flame, for good', grow: 6 },
};

export const makeConsumable = (key) => ({ slot: 'use', key, name: CONSUMABLES[key].name, short: CONSUMABLES[key].name });

export function useConsumable(state, item) {
  const h = state.hero;
  const c = CONSUMABLES[item.key];
  if (item.key === 'tallow') feedFlame(h, c.feed);
  if (item.key === 'sparewick') { h.maxFlame += c.grow; feedFlame(h, c.grow); }
  if (item.key === 'flash') {
    scorchFlame(state, c.cost, 'their own flash powder');
    for (const m of state.monsters) if (!m.dead && dist(h.x, h.y, m.x, m.y) < c.r + m.half) strikeMonster(state, m, c.dmg, h.x, h.y, c.push);
    addFx(state, { type: 'burst', x: h.x, y: h.y, r: c.r, life: 0.4 });
  }
  state.events.push(item.key === 'flash' ? 'flash' : 'feed');
}
