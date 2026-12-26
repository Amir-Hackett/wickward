// The Cistern Maw squats in the Tallow Cistern's way down. It drinks in, then spews a long jet of hot
// tallow along a straight lane; up close it rolls over whatever touches it.
import { angleTo, dist } from '../core/geometry.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

/** A 300px jet, 46px wide, after a 1s draw; a 60px roll when Wick is closer than 60px. */
export const MAW = { jetFrom: 300, jetLength: 300, jetWidth: 46, jetWindup: 1.0, rollFrom: 60, rollR: 60, rollWindup: 0.6, cool: 1.8 };

export function cisternMawTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  if (m.cool <= 0 && d < MAW.rollFrom) {
    beginWindup(state, m, { type: 'circle', x: m.x, y: m.y, r: MAW.rollR, push: 260 }, MAW.rollWindup, MAW.cool);
    return;
  }
  if (m.cool <= 0 && d < MAW.jetFrom && lineOfSight(state.floor, m.x, m.y, h.x, h.y)) {
    beginWindup(state, m, { type: 'line', x: m.x, y: m.y, angle: angleTo(m.x, m.y, h.x, h.y), length: MAW.jetLength, width: MAW.jetWidth, push: 200 }, MAW.jetWindup, MAW.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}
