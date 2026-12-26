// Tallow rats creep up low, crouch, then leap the last stretch in one bound and bite where they land.
import { angleTo, dist } from '../core/geometry.js';
import { moveBody } from '../core/move-body.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

/** Crouches when Wick is inside 110px, then leaps 96px along a 22px-wide line after 0.4s. */
export const RAT_LEAP = { from: 110, length: 96, width: 22, windup: 0.4, cool: 1.2 };

export function tallowRatTurn(state, m, dt) {
  const h = state.hero;
  if (dist(m.x, m.y, h.x, h.y) < RAT_LEAP.from && m.cool <= 0) {
    beginWindup(state, m, { type: 'line', x: m.x, y: m.y, angle: angleTo(m.x, m.y, h.x, h.y), length: RAT_LEAP.length, width: RAT_LEAP.width }, RAT_LEAP.windup, RAT_LEAP.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}

/** The rat lands at the end of its leap, hit or miss, and must turn round to try again. */
export function tallowRatStrike(state, m) {
  const g = m.attack;
  moveBody(state.floor, m, Math.cos(g.angle) * g.length, Math.sin(g.angle) * g.length);
}
