// Snuffer bells are heavy brass that cannot be knocked back. They rise for a long second, then drop
// over everything close.
import { dist } from '../core/geometry.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

/** The drop: a 70px ring around the bell after a 1.1s rise, begun when Wick is inside 84px. */
export const SNUFFER_DROP = { range: 84, r: 70, push: 260, windup: 1.1, cool: 2.2 };

export function snufferTurn(state, m, dt) {
  const d = dist(m.x, m.y, state.hero.x, state.hero.y);
  const s = SNUFFER_DROP;
  if (d < s.range && m.cool <= 0) {
    beginWindup(state, m, { type: 'circle', x: m.x, y: m.y, r: s.r, push: s.push }, s.windup, s.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}
