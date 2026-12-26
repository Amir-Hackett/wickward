// A monster shows what it is about to do: a wind-up marks the ground it will strike, and the strike
// hits only what is still inside that mark when the wind-up ends.
import { angleGap, angleTo, dist } from '../core/geometry.js';
import { hurtHero } from '../combat/deal-damage.js';
import { MONSTER_KINDS } from './bestiary.js';

/** Whether a body of the given half-size at (x, y) overlaps a mark: circle, cone or line. */
export function shapeHits(g, x, y, half) {
  if (g.type === 'circle') return dist(g.x, g.y, x, y) <= g.r + half;
  if (g.type === 'cone') {
    const d = dist(g.x, g.y, x, y);
    return d <= g.range + half && Math.abs(angleGap(g.angle, angleTo(g.x, g.y, x, y))) <= g.spread + Math.asin(Math.min(1, half / Math.max(d, half)));
  }
  if (g.type === 'line') {
    const dx = x - g.x;
    const dy = y - g.y;
    const along = dx * Math.cos(g.angle) + dy * Math.sin(g.angle);
    const across = -dx * Math.sin(g.angle) + dy * Math.cos(g.angle);
    return along >= -half && along <= g.length + half && Math.abs(across) <= g.width / 2 + half;
  }
  return false;
}

export function beginWindup(state, m, shape, seconds, cool) {
  m.state = 'windup';
  m.timer = seconds;
  m.windup = seconds;
  m.attack = shape;
  m.cool = cool;
  state.events.push(m.kind === 'hollowbell' || m.kind === 'snuffer' ? 'bell-windup' : 'windup');
}

/** Ends a wind-up: hurts Wick if still inside the mark. Returns whether it hit. */
export function resolveStrike(state, m) {
  const h = state.hero;
  const shape = m.attack;
  const hit = shapeHits(shape, h.x, h.y, h.half);
  if (hit) {
    let amount = m.dmg * (shape.dmgMul ?? 1);
    if (shape.draught) amount *= 1 - state.stats.draughtGuard;
    hurtHero(state, amount, MONSTER_KINDS[m.kind].name, shape.type === 'circle' ? shape.x : m.x, shape.type === 'circle' ? shape.y : m.y, shape.push ?? 170);
  }
  m.state = 'recover';
  m.timer = MONSTER_KINDS[m.kind].recover;
  m.struck = shape;
  m.struckT = 0.2;
  state.events.push(m.kind === 'hollowbell' || m.kind === 'snuffer' ? 'bell-slam' : 'strike');
  return hit;
}
