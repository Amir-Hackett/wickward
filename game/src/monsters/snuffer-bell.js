// Snuffer bells are heavy brass that cannot be knocked back. They rise for a long second, then drop
// over everything close.
import { dist } from '../core/geometry.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

export function snufferTurn(state, m, dt) {
  const d = dist(m.x, m.y, state.hero.x, state.hero.y);
  if (d < 84 && m.cool <= 0) {
    beginWindup(state, m, { type: 'circle', x: m.x, y: m.y, r: 70, push: 260 }, 1.1, 2.2);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}
