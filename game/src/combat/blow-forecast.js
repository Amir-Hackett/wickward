// Before the blow: what each thing Wick can do right now would do and cost, read from the same rules
// that will settle it. A plain cut, a flared cut, and a spark, each with the foes it would reach, the
// foes it would fell, the flame it would burn, and the light that flame is worth.
import { swingShape, swingHits } from './hit-test.js';
import { SWING_WINDUP, SWING_CUT } from './blade-swing.js';
import { SPARK } from './spark-shot.js';
import { bladeEdge, FLAME_RULES } from '../flame/flame-is-life.js';
import { FLARE } from '../flame/flare.js';
import { isLitAt } from '../light/in-light.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { dist } from '../core/geometry.js';

/** A shade outside the light cannot be cut; a flare's wider light may bring it in. */
function cuttable(state, m, flaring) {
  if (m.kind !== 'shade' || state.stats.shadeSear) return true;
  if (isLitAt(state, m.x, m.y)) return true;
  const h = state.hero;
  const reach = flaring && !h.flaring ? state.heroRadius * FLARE.radiusMul : state.heroRadius;
  return dist(h.x, h.y, m.x, m.y) < reach * 0.9 && lineOfSight(state.floor, h.x, h.y, m.x, m.y);
}

/** The foes a cut along Wick's aim would reach and fell, at a given damage. */
function cutOutcome(state, dmg, flaring) {
  const shape = swingShape(state.hero, state.stats, state.hero.aim);
  const reached = state.monsters.filter((m) => !m.dead && swingHits(shape, m.x, m.y, m.half) && cuttable(state, m, flaring));
  return { reach: reached.length, fells: reached.filter((m) => m.hp <= dmg).length };
}

/** The first foe a spark flicked along the aim would meet before it burns out. */
function sparkTarget(state) {
  const h = state.hero;
  const range = SPARK.speed * SPARK.life;
  const ax = Math.cos(h.aim);
  const ay = Math.sin(h.aim);
  let best = null;
  for (const m of state.monsters) {
    if (m.dead) continue;
    const along = (m.x - h.x) * ax + (m.y - h.y) * ay;
    const off = Math.abs((m.y - h.y) * ax - (m.x - h.x) * ay);
    if (along < 0 || along > range || off > m.half + 5) continue;
    if (!lineOfSight(state.floor, h.x, h.y, m.x, m.y)) continue;
    if (!best || along < best.along) best = { m, along };
  }
  return best?.m ?? null;
}

const lightFor = (flame) => FLAME_RULES.radiusPerFlame * flame;

export function forecastBlows(state) {
  const h = state.hero;
  const st = state.stats;
  const edge = bladeEdge(h);
  const swingTime = Math.max(SWING_WINDUP + SWING_CUT + 0.03, st.swing);
  // A plain cut burns nothing; a kindling wick even feeds the flame for each foe it cuts.
  const cutDmg = Math.max(1, Math.round(st.dmg * edge));
  const cut = { name: 'cut', dmg: cutDmg, ...cutOutcome(state, cutDmg, false), cost: 0 };
  cut.gain = st.kindle * cut.reach;
  // A flared cut: the flare's drain over one swing.
  const flareDmg = Math.max(1, Math.round(st.dmg * edge * FLARE.damageMul));
  const flareCost = FLARE.drainPerSecond * st.flareDrainMul * swingTime;
  const flare = { name: 'flare', dmg: flareDmg, ...cutOutcome(state, flareDmg, true), cost: flareCost, gain: 0 };
  flare.gain = st.kindle * flare.reach;
  flare.light = -lightFor(flareCost);
  flare.usable = h.flame > FLARE.minFlame;
  // A spark: a fixed price in flame, the first foe on its line.
  const sparkCost = SPARK.cost * st.sparkCostMul;
  const sparkDmg = Math.max(1, Math.round((SPARK.dmg + st.sparkDmg) * edge));
  const target = sparkTarget(state);
  const spark = { name: 'spark', dmg: sparkDmg, reach: target ? 1 : 0, fells: target && target.hp <= sparkDmg ? 1 : 0, cost: sparkCost, gain: 0, light: -lightFor(sparkCost), usable: h.sparkCool <= 0 && h.flame > sparkCost + 1 };
  cut.light = lightFor(cut.gain);
  cut.usable = true;
  return [cut, flare, spark];
}
