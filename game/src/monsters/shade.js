// Shades are quick in the dark and slow in light, will not step into a burning sconce's light, and
// cannot be cut where no light falls. They lunge in a straight line.
import { angleTo, dist } from '../core/geometry.js';
import { moveBody } from '../core/move-body.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { isLitAt, sconceLightAt } from '../light/in-light.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

/** A shade caught in light crawls at this speed instead of its own. */
export const SHADE_LIT_SPEED = 55;

export function shadeTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  m.lit = isLitAt(state, m.x, m.y);
  if (d < 80 && m.cool <= 0 && lineOfSight(state.floor, m.x, m.y, h.x, h.y)) {
    beginWindup(state, m, { type: 'line', x: m.x, y: m.y, angle: angleTo(m.x, m.y, h.x, h.y), length: 86, width: 24 }, 0.45, 1.3);
    return;
  }
  chaseHero(state, m, m.lit ? SHADE_LIT_SPEED : m.speed, dt, (x, y) => sconceLightAt(state, x, y) !== null);
}

export function shadeStrike(state, m) {
  const g = m.attack;
  moveBody(state.floor, m, Math.cos(g.angle) * g.length * 0.8, Math.sin(g.angle) * g.length * 0.8);
}
