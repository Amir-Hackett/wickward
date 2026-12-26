// Draught wisps keep their distance and blow. A gust is a long cone of cold: it guts Wick's flame
// (a chimney shields it) and blows out every sconce it crosses.
import { angleTo, dist } from '../core/geometry.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { beginWindup, shapeHits } from './telegraph.js';
import { chaseHero, stepToward } from './steer.js';

export function wispTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  const sees = lineOfSight(state.floor, m.x, m.y, h.x, h.y);
  if (sees && d < 290 && m.cool <= 0) {
    beginWindup(state, m, { type: 'cone', x: m.x, y: m.y, angle: angleTo(m.x, m.y, h.x, h.y), spread: 0.4, range: 270, draught: true, push: 280 }, 0.9, 2.6);
    return;
  }
  if (sees && d < 150) stepToward(state, m, m.x - (h.x - m.x), m.y - (h.y - m.y), m.speed, dt);
  else if (d > 200 || !sees) chaseHero(state, m, m.speed, dt);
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
