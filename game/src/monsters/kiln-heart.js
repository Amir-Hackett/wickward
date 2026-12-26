// The Kiln Heart glows at the bottom of the Soot Kilns. It swells and lets out a blast of heat that
// widens with every blast, and each third blast hatches two cinder imps from its coals.
import { dist } from '../core/geometry.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';
import { callBrood } from './call-brood.js';

/** The blast starts as an 80px ring and grows 16px with each blast, to 150px at most. */
export const KILN = { from: 150, r: 80, grow: 16, most: 150, windup: 1.1, cool: 2.0, impsEvery: 3, impCap: 4 };

export function kilnHeartTurn(state, m, dt) {
  const h = state.hero;
  const r = Math.min(KILN.most, KILN.r + (m.blasts ?? 0) * KILN.grow);
  if (dist(m.x, m.y, h.x, h.y) < Math.max(KILN.from, r) && m.cool <= 0) {
    beginWindup(state, m, { type: 'circle', x: m.x, y: m.y, r, push: 280 }, KILN.windup, KILN.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}

export function kilnHeartStrike(state, m) {
  m.blasts = (m.blasts ?? 0) + 1;
  if (m.blasts % KILN.impsEvery === 0) callBrood(state, m, 'cinderimp', 2, KILN.impCap);
}
