// Wick spiders hang back on their threads and spit a glob of web where Wick stands. Caught in it,
// Wick walks at half pace for a few seconds.
import { dist } from '../core/geometry.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { beginWindup } from './telegraph.js';
import { chaseHero, stepToward } from './steer.js';

/** Spits from up to 240px: a 30px glob after 0.8s that holds Wick to half pace for 2.5s. */
export const WEB = { from: 240, r: 30, windup: 0.8, cool: 2.4, seconds: 2.5, tooClose: 110 };

export function wickSpiderTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  const sees = lineOfSight(state.floor, m.x, m.y, h.x, h.y);
  if (sees && d < WEB.from && m.cool <= 0) {
    beginWindup(state, m, { type: 'circle', x: h.x, y: h.y, r: WEB.r, push: 60, web: true }, WEB.windup, WEB.cool);
    return;
  }
  if (sees && d < WEB.tooClose) stepToward(state, m, m.x - (h.x - m.x), m.y - (h.y - m.y), m.speed, dt);
  else chaseHero(state, m, m.speed, dt);
}

export function wickSpiderStrike(state, m, hit) {
  if (hit) state.hero.webbed = WEB.seconds;
}
