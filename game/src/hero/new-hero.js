// Wick, a living candle, at the top of the stair: a full flame, a plain braided wick and one tallow
// lump in the pack.
import { HERO_HALF } from '../core/tuning.js';
import { FLAME_RULES } from '../flame/flame-is-life.js';
import { makeGear } from '../gear/forge-gear.js';
import { makeConsumable } from '../gear/consumables.js';

export function newHero() {
  return {
    x: 0, y: 0, half: HERO_HALF, vx: 0, vy: 0,
    flame: FLAME_RULES.start, maxFlame: FLAME_RULES.start,
    flaring: false, relighting: false, aim: 0, swing: null, sparkCool: 0,
    iframes: 0, hurt: 0, soot: 0, webbed: 0, moving: false, walk: 0,
    drippings: 0,
    pack: [makeConsumable('tallow')],
    worn: { wick: makeGear('wick', 'braided', 'tallow', 'none'), coat: null, chimney: null, charm: null },
    boons: [],
  };
}
