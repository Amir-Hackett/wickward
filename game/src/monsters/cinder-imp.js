// Cinder imps hop about at a distance and lob an ember high, to land where Wick stood when it threw.
// An ember that misses Wick but lands by a cold sconce lights it.
import { dist } from '../core/geometry.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { beginWindup } from './telegraph.js';
import { chaseHero, stepToward } from './steer.js';

/** Throws from up to 300px; the ember lands as a 36px ring after a 1s arc; backs off inside 140px. */
export const EMBER = { from: 300, r: 36, windup: 1.0, cool: 2.0, tooClose: 140, lightsWithin: 40 };

export function cinderImpTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  const sees = lineOfSight(state.floor, m.x, m.y, h.x, h.y);
  if (sees && d < EMBER.from && m.cool <= 0) {
    beginWindup(state, m, { type: 'circle', x: h.x, y: h.y, r: EMBER.r }, EMBER.windup, EMBER.cool);
    return;
  }
  if (sees && d < EMBER.tooClose) stepToward(state, m, m.x - (h.x - m.x), m.y - (h.y - m.y), m.speed, dt);
  else chaseHero(state, m, m.speed, dt);
}

export function cinderImpStrike(state, m) {
  const g = m.attack;
  for (const s of state.floor.sconces) {
    if (!s.lit && dist(s.x, s.y, g.x, g.y) < g.r + EMBER.lightsWithin) {
      s.lit = true;
      state.floor.doorsVersion++;
    }
  }
}
