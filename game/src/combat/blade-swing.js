// Wick's blade: a short wind-up the eye can follow, a cutting window, then the recovery. Damage is the
// wick's own, times the flame's edge, times the flare.
import { swingShape, swingHits } from './hit-test.js';
import { strikeMonster } from './deal-damage.js';
import { bladeEdge } from '../flame/flame-is-life.js';
import { flareDamageMul } from '../flame/flare.js';

export const SWING_WINDUP = 0.07;
export const SWING_CUT = 0.1;
/** How hard a cut shoves what it hits, before the wick's knock multiplier. */
export const BLADE_PUSH = 170;

export const bladeDamage = (state) => state.stats.dmg * bladeEdge(state.hero) * flareDamageMul(state.hero);

export function startSwing(state, angle) {
  const h = state.hero;
  if (h.swing || state.over) return false;
  h.swing = { t: 0, angle, total: Math.max(SWING_WINDUP + SWING_CUT + 0.03, state.stats.swing), hit: [] };
  state.events.push('swing');
  return true;
}

export function advanceSwing(state, dt) {
  const h = state.hero;
  const sw = h.swing;
  if (!sw) return;
  sw.t += dt;
  if (sw.t >= SWING_WINDUP && sw.t - dt <= SWING_WINDUP + SWING_CUT) {
    const shape = swingShape(h, state.stats, sw.angle);
    for (const m of state.monsters) {
      if (m.dead || sw.hit.includes(m.id) || !swingHits(shape, m.x, m.y, m.half)) continue;
      sw.hit.push(m.id);
      strikeMonster(state, m, bladeDamage(state), h.x, h.y, BLADE_PUSH * state.stats.knockMul);
    }
  }
  if (sw.t >= sw.total) h.swing = null;
}
