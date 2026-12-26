// The Gale Warden holds the Draught Stair. It draws a long breath and lets go a gale across half the
// room: a wide cone of cold that throws Wick back, gutters its flame and blows out every sconce in it.
import { angleTo, dist } from '../core/geometry.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';
import { wispStrike } from './draught-wisp.js';

/** A 340px cone, 80° wide, after a 1.2s breath; a 70px buffet when Wick is closer than 70px. */
export const GALE = { from: 340, range: 340, spread: 0.7, push: 420, windup: 1.2, cool: 2.4, buffetFrom: 70, buffetR: 70 };

export function galeWardenTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  if (m.cool <= 0 && d < GALE.buffetFrom) {
    beginWindup(state, m, { type: 'circle', x: m.x, y: m.y, r: GALE.buffetR, push: 300 }, 0.6, 1.4);
    return;
  }
  if (m.cool <= 0 && d < GALE.from && lineOfSight(state.floor, m.x, m.y, h.x, h.y)) {
    beginWindup(state, m, { type: 'cone', x: m.x, y: m.y, angle: angleTo(m.x, m.y, h.x, h.y), spread: GALE.spread, range: GALE.range, draught: true, push: GALE.push }, GALE.windup, GALE.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}

/** A gale blows out sconces the way a wisp's gust does. */
export const galeWardenStrike = wispStrike;
