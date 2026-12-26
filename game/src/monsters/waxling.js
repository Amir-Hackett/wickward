// Waxlings are candles that melted wrong: slow heaps that rear up and slam the ground before them.
import { angleTo, dist } from '../core/geometry.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

export function waxlingTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  if (d < 56 && m.cool <= 0) {
    const a = angleTo(m.x, m.y, h.x, h.y);
    beginWindup(state, m, { type: 'circle', x: m.x + Math.cos(a) * 20, y: m.y + Math.sin(a) * 20, r: 40 }, 0.75, 1.4);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}
