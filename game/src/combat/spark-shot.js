// A spark flicked from the wick: it costs flame, flies straight, lights its way, hurts what it
// touches and kindles any sconce it hits.
import { TILE } from '../core/tuning.js';
import { isSolidTile } from '../floor/tile-kinds.js';
import { scorchFlame, bladeEdge } from '../flame/flame-is-life.js';
import { strikeMonster } from './deal-damage.js';
import { dist } from '../core/geometry.js';
import { addFx } from '../render/fx-queue.js';

export const SPARK = { cost: 4, speed: 430, life: 0.75, dmg: 7, cooldown: 0.28 };

export function fireSpark(state, angle) {
  const h = state.hero;
  const cost = SPARK.cost * state.stats.sparkCostMul;
  if (h.sparkCool > 0 || h.flame <= cost + 1 || state.over) return false;
  scorchFlame(state, cost, 'one spark too many');
  h.sparkCool = SPARK.cooldown;
  const dmg = (SPARK.dmg + state.stats.sparkDmg) * bladeEdge(h);
  state.sparks.push({ x: h.x + Math.cos(angle) * 14, y: h.y + Math.sin(angle) * 14, vx: Math.cos(angle) * SPARK.speed, vy: Math.sin(angle) * SPARK.speed, t: 0, dmg });
  state.events.push('spark');
  return true;
}

export function advanceSparks(state, dt) {
  for (const s of state.sparks) {
    s.t += dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    if (isSolidTile(state.floor, Math.floor(s.x / TILE), Math.floor(s.y / TILE))) s.t = SPARK.life;
    for (const c of state.floor.sconces) {
      if (!c.lit && dist(c.x, c.y, s.x, s.y) < 16) {
        c.lit = true;
        state.floor.doorsVersion++;
        state.log.sconcesLit++;
        state.events.push('sconce-lit');
        addFx(state, { type: 'text', x: c.x, y: c.y - 14, text: 'sparked alight', color: '#ffd37a', life: 1.2 });
        s.t = SPARK.life;
      }
    }
    for (const m of state.monsters) {
      if (s.t < SPARK.life && !m.dead && dist(m.x, m.y, s.x, s.y) < m.half + 5) {
        strikeMonster(state, m, s.dmg, s.x - s.vx, s.y - s.vy, 90);
        s.t = SPARK.life;
      }
    }
  }
  state.sparks = state.sparks.filter((s) => s.t < SPARK.life);
}
