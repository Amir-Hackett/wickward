// Tallow brutes are great slabs of rendered fat that heave a club round in a wide arc before them.
// Too heavy to knock back; the way past is behind them.
import { angleTo, dist } from '../core/geometry.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

/** Swings when Wick is inside 74px: an arc 74px deep and 130° wide, after 0.8s. */
export const BRUTE_SWEEP = { from: 74, range: 74, spread: 1.13, windup: 0.8, cool: 1.8, push: 240 };

export function tallowBruteTurn(state, m, dt) {
  const h = state.hero;
  const s = BRUTE_SWEEP;
  // The arc is aimed where Wick stands when the swing begins; stepping round the brute escapes it.
  if (dist(m.x, m.y, h.x, h.y) < s.from && m.cool <= 0) {
    beginWindup(state, m, { type: 'cone', x: m.x, y: m.y, angle: angleTo(m.x, m.y, h.x, h.y), spread: s.spread, range: s.range, push: s.push }, s.windup, s.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}
