// Mothlings flutter around whatever burns brightest. Asleep, they circle a lit sconce; a flaring Wick
// calls every one of them across the floor. Weak alone, a swarm bites hard.
import { dist } from '../core/geometry.js';
import { moveBody } from '../core/move-body.js';
import { FLARE } from '../flame/flare.js';
import { beginWindup } from './telegraph.js';
import { chaseHero, stepToward } from './steer.js';

/** How far a sleeping mothling will drift towards a burning sconce. */
export const SCONCE_PULL = 280;

function nearestLitSconce(state, m, range) {
  let best = null;
  for (const s of state.floor.sconces) if (s.lit && dist(s.x, s.y, m.x, m.y) < range && (!best || dist(s.x, s.y, m.x, m.y) < dist(best.x, best.y, m.x, m.y))) best = s;
  return best;
}

export function mothlingTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  m.phase += dt * 9;
  const called = h.flaring && d < FLARE.mothCall;
  if (called) m.awake = true;
  if (!m.awake) {
    const s = nearestLitSconce(state, m, SCONCE_PULL);
    if (s) stepToward(state, m, s.x + Math.cos(m.phase * 0.3) * 34, s.y + 30 + Math.sin(m.phase * 0.3) * 22, 70, dt);
    return;
  }
  if (d < m.half + h.half + 10 && m.cool <= 0) {
    beginWindup(state, m, { type: 'circle', x: h.x, y: h.y, r: 12 }, 0.24, 0.9);
    return;
  }
  chaseHero(state, m, m.speed * (called ? 1.15 : 1), dt);
  moveBody(state.floor, m, Math.cos(m.phase) * 40 * dt, Math.sin(m.phase * 1.3) * 40 * dt);
}
