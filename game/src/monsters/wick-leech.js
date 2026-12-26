// Wick leeches creep along the belfry's floor towards the warmth. One that reaches Wick rears for a
// short, marked lunge; if it lands, it latches on and rides along, drinking the flame itself, a steady
// loss until it is cut off or burnt off by a flare.
import { dist } from '../core/geometry.js';
import { moveBody } from '../core/move-body.js';
import { scorchFlame } from '../flame/flame-is-life.js';
import { chaseHero } from './steer.js';
import { beginWindup } from './telegraph.js';

/** Lunges from a touch away (a 14px ring, 0.3s); latched, drinks 4 flame a second; once shaken off,
 *  1.6s before it can lunge again. */
export const LEECH = { touch: 6, lunge: 0.3, lungeR: 14, drink: 4, cool: 1.6 };

export function wickLeechTurn(state, m, dt) {
  const h = state.hero;
  if (m.latched) {
    // A cut knocks it loose (the blow's push is still sliding it), and a flare burns it off.
    if (m.vx !== 0 || m.vy !== 0 || m.hurt > 0 || h.flaring) {
      m.latched = false;
      m.cool = LEECH.cool;
      return;
    }
    moveBody(state.floor, m, h.x + m.ox - m.x, h.y + m.oy - m.y);
    const sip = Math.min(h.flame, LEECH.drink * dt);
    scorchFlame(state, sip, 'Wick Leech');
    m.drunk = (m.drunk ?? 0) + sip;
    return;
  }
  // Within a touch it rears for a short lunge, marked on Wick like every other blow.
  const d = dist(m.x, m.y, h.x, h.y);
  if (d < m.half + h.half + LEECH.touch && m.cool <= 0 && !h.flaring) {
    beginWindup(state, m, { type: 'circle', x: h.x, y: h.y, r: LEECH.lungeR, push: 0 }, LEECH.lunge, LEECH.lunge);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}

/** A lunge that lands latches on, on the side it came from; one that misses leaves it to try again. */
export function wickLeechStrike(state, m, hit) {
  if (!hit || state.hero.flaring) return;
  const h = state.hero;
  const d = Math.max(1, dist(m.x, m.y, h.x, h.y));
  const k = (m.half + h.half - 2) / d;
  m.latched = true;
  m.ox = (m.x - h.x) * k;
  m.oy = (m.y - h.y) * k;
}
