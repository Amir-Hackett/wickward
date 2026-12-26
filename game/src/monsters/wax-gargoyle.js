// Wax gargoyles squat on the belfry's ledges like carvings. One never chases: it waits where it sits
// until Wick comes near, marks the spot where Wick stands, and leaps down onto it. Step off the mark
// and it lands on nothing, out in the open, where it can be cut.
import { dist } from '../core/geometry.js';
import { moveBody } from '../core/move-body.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { beginWindup } from './telegraph.js';

/** Leaps when Wick is inside 120px: a 34px ring marked where Wick stands, landing after 0.6s. */
export const GARGOYLE_LEAP = { from: 120, r: 34, windup: 0.6, cool: 1.6 };

export function waxGargoyleTurn(state, m) {
  const h = state.hero;
  const g = GARGOYLE_LEAP;
  if (m.cool <= 0 && dist(m.x, m.y, h.x, h.y) < g.from && lineOfSight(state.floor, m.x, m.y, h.x, h.y)) {
    beginWindup(state, m, { type: 'circle', x: h.x, y: h.y, r: g.r }, g.windup, g.cool);
  }
  // Otherwise it sits as still as the stone it pretends to be.
}

/** The leap lands it on the marked spot, or as near as the walls allow. */
export function waxGargoyleStrike(state, m) {
  const a = m.attack;
  moveBody(state.floor, m, a.x - m.x, a.y - m.y);
}
