// Smoke wraiths gather themselves, then rush straight through Wick and out the other side, leaving
// their back to it for a moment.
import { angleTo, dist } from '../core/geometry.js';
import { moveBody } from '../core/move-body.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

/** Gathers when Wick is inside 170px, then rushes 190px along a 30px lane after 0.7s. */
export const WRAITH_RUSH = { from: 170, length: 190, width: 30, windup: 0.7, cool: 2.0 };

export function smokeWraithTurn(state, m, dt) {
  const h = state.hero;
  const r = WRAITH_RUSH;
  if (dist(m.x, m.y, h.x, h.y) < r.from && m.cool <= 0 && lineOfSight(state.floor, m.x, m.y, h.x, h.y)) {
    beginWindup(state, m, { type: 'line', x: m.x, y: m.y, angle: angleTo(m.x, m.y, h.x, h.y), length: r.length, width: r.width }, r.windup, r.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}

/** The rush carries the wraith the length of its lane, or until a wall stops it. */
export function smokeWraithStrike(state, m) {
  const g = m.attack;
  moveBody(state.floor, m, Math.cos(g.angle) * g.length, Math.sin(g.angle) * g.length);
}
