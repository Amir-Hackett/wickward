// The Moth Queen guards the Chandler's Cellar stairs. She beats her great wings in a ring of choking
// dust around herself, and every beat calls three of her brood.
import { dist } from '../core/geometry.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';
import { callBrood } from './call-brood.js';

export const QUEEN = { from: 110, r: 96, windup: 0.9, cool: 1.6, brood: 3, broodCap: 10 };

export function mothQueenTurn(state, m, dt) {
  const h = state.hero;
  m.phase += dt * 5;
  if (dist(m.x, m.y, h.x, h.y) < QUEEN.from && m.cool <= 0) {
    beginWindup(state, m, { type: 'circle', x: m.x, y: m.y, r: QUEEN.r, push: 220 }, QUEEN.windup, QUEEN.cool);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}

export function mothQueenStrike(state, m) {
  callBrood(state, m, 'mothling', QUEEN.brood, QUEEN.broodCap);
}
