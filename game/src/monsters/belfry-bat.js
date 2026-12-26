// Belfry bats hang in the bell tower's dark. One marks a short lane, swoops down it through Wick,
// then flits back out of reach for a moment before it turns to swoop again: the time to cut one is
// the moment it lands from the swoop, before it is gone.
import { angleTo, dist } from '../core/geometry.js';
import { moveBody } from '../core/move-body.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { beginWindup } from './telegraph.js';
import { chaseHero, stepToward } from './steer.js';

/** Marks a 130px lane when Wick is inside 150px, swoops after 0.45s, then flits away for 1.1s. */
export const BAT_SWOOP = { from: 150, length: 130, width: 24, windup: 0.45, cool: 1.8, flee: 1.1, fleeSpeed: 1.3 };

export function belfryBatTurn(state, m, dt) {
  const h = state.hero;
  const b = BAT_SWOOP;
  if (m.flee > 0) {
    // Flitting back: straight away from Wick, faster than it walks.
    m.flee -= dt;
    const d = dist(m.x, m.y, h.x, h.y) || 1;
    stepToward(state, m, m.x + ((m.x - h.x) / d) * 64, m.y + ((m.y - h.y) / d) * 64, m.speed * b.fleeSpeed, dt);
    return;
  }
  if (dist(m.x, m.y, h.x, h.y) < b.from && m.cool <= 0 && lineOfSight(state.floor, m.x, m.y, h.x, h.y)) {
    beginWindup(state, m, { type: 'line', x: m.x, y: m.y, angle: angleTo(m.x, m.y, h.x, h.y), length: b.length, width: b.width }, b.windup, b.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}

/** The swoop carries the bat the length of its lane, or until a wall stops it; then it flits away. */
export function belfryBatStrike(state, m) {
  const g = m.attack;
  moveBody(state.floor, m, Math.cos(g.angle) * g.length, Math.sin(g.angle) * g.length);
  m.flee = BAT_SWOOP.flee;
}
