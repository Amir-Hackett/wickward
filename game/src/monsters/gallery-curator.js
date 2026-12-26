// The Gallery Curator keeps the Shade Gallery's stairs. From the dark it steps through shadow to stand
// beside Wick, then cuts a ring around itself. It is slower when it stands in light.
import { angleTo, dist } from '../core/geometry.js';
import { moveBody } from '../core/move-body.js';
import { isLitAt } from '../light/in-light.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

export const CURATOR = { cutFrom: 90, cutR: 80, cutWindup: 0.7, stepFrom: 320, stepTo: 70, stepEvery: 4, cool: 1.5 };

export function curatorTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  m.lit = isLitAt(state, m.x, m.y);
  m.step = (m.step ?? CURATOR.stepEvery) - dt;
  if (m.step <= 0 && d < CURATOR.stepFrom && d > CURATOR.cutFrom) {
    m.step = CURATOR.stepEvery;
    // Steps through shadow: moves to the near side of Wick, stopped by any wall on the way.
    const a = angleTo(h.x, h.y, m.x, m.y);
    moveBody(state.floor, m, h.x + Math.cos(a) * CURATOR.stepTo - m.x, h.y + Math.sin(a) * CURATOR.stepTo - m.y);
  }
  if (d < CURATOR.cutFrom && m.cool <= 0) {
    beginWindup(state, m, { type: 'circle', x: m.x, y: m.y, r: CURATOR.cutR, push: 220 }, CURATOR.cutWindup, CURATOR.cool);
    return;
  }
  chaseHero(state, m, m.lit ? m.speed * 0.6 : m.speed, dt);
}
