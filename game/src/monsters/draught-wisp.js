// Draught wisps keep their distance and blow. A gust is a long cone of cold: it guts Wick's flame
// (a chimney shields it) and blows out every sconce it crosses.
import { angleTo, dist } from '../core/geometry.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { beginWindup, shapeHits } from './telegraph.js';
import { chaseHero, stepToward } from './steer.js';

/** Gusts from up to 290px; backs away inside 150px; closes in beyond 200px. */
export const WISP = { gustFrom: 290, gustRange: 270, spread: 0.4, push: 280, windup: 0.9, cool: 2.6, tooClose: 150, tooFar: 200 };

export function wispTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  const sees = lineOfSight(state.floor, m.x, m.y, h.x, h.y);
  if (sees && d < WISP.gustFrom && m.cool <= 0) {
    beginWindup(state, m, { type: 'cone', x: m.x, y: m.y, angle: angleTo(m.x, m.y, h.x, h.y), spread: WISP.spread, range: WISP.gustRange, draught: true, push: WISP.push }, WISP.windup, WISP.cool);
    return;
  }
  if (sees && d < WISP.tooClose) stepToward(state, m, m.x - (h.x - m.x), m.y - (h.y - m.y), m.speed, dt);
  else if (d > WISP.tooFar || !sees) chaseHero(state, m, m.speed, dt);
}

export function wispStrike(state, m) {
  for (const s of state.floor.sconces) {
    if (s.lit && shapeHits(m.attack, s.x, s.y, 4)) {
      s.lit = false;
      state.floor.doorsVersion++;
      state.log.sconcesBlown++;
    }
  }
}
