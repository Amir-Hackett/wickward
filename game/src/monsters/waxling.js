// Waxlings are candles that melted wrong: slow heaps that rear up and slam the ground before them.
import { angleTo, dist } from '../core/geometry.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

/** Rears up when Wick is this close; the slam lands 20px ahead over a 40px ring after 0.75s. */
export const WAXLING_SLAM = { range: 56, ahead: 20, r: 40, windup: 0.75, cool: 1.4 };

export function waxlingTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  const w = WAXLING_SLAM;
  if (d < w.range && m.cool <= 0) {
    const a = angleTo(m.x, m.y, h.x, h.y);
    beginWindup(state, m, { type: 'circle', x: m.x + Math.cos(a) * w.ahead, y: m.y + Math.sin(a) * w.ahead, r: w.r }, w.windup, w.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}
