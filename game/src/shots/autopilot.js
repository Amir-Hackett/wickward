// A simple player for seeded runs and play-tests: it dodges marked strikes, fights what it can see,
// flares into crowds, eats tallow when low, takes gear it walks past, lights cold sconces when it has
// flame to spare, and makes for the way down.
// It only ever sends the same orders a player's keys would.
import { dist, angleTo } from '../core/geometry.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { NO_INPUT } from '../run/game-step.js';
import { shapeHits } from '../monsters/telegraph.js';
import { isLitAt } from '../light/in-light.js';
import { nextTileToward } from './path-to.js';

/** It lights cold sconces only while its flame is above this. */
const LIGHT_ABOVE = 50;

/** When Wick has hardly moved for three seconds, it walks a while in a new direction. */
function unstick(state, plan, tick) {
  const h = state.hero;
  const mem = (plan.mem ??= { x: h.x, y: h.y, since: tick, until: -1, a: 0 });
  if (tick < mem.until) return { ...NO_INPUT, moveX: Math.cos(mem.a), moveY: Math.sin(mem.a), aimX: h.x, aimY: h.y };
  if (Math.hypot(h.x - mem.x, h.y - mem.y) > 24) { mem.x = h.x; mem.y = h.y; mem.since = tick; return null; }
  if (tick - mem.since < 180) return null;
  mem.a = (tick * 2.399) % (Math.PI * 2);
  mem.until = tick + 45;
  mem.since = tick + 45;
  return null;
}

export function autopilotInput(state, plan, tick) {
  const loose = unstick(state, plan, tick);
  if (loose) return loose;
  const h = state.hero;
  const input = { ...NO_INPUT, aimX: h.x + Math.cos(h.aim) * 40, aimY: h.y + Math.sin(h.aim) * 40 };
  const stats = state.stats;
  for (const m of state.monsters) {
    if (m.state === 'windup' && shapeHits(m.attack, h.x, h.y, h.half + 8)) {
      const cx = m.attack.type === 'circle' ? m.attack.x : m.x;
      const cy = m.attack.type === 'circle' ? m.attack.y : m.y;
      const a = angleTo(cx, cy, h.x, h.y) + (tick % 120 < 60 ? 0.6 : -0.6);
      input.moveX = Math.cos(a);
      input.moveY = Math.sin(a);
      input.aimX = m.x;
      input.aimY = m.y;
      input.flare = plan.flareAt > 0 && h.flame > plan.flareFloor && h.flaring;
      return input;
    }
  }
  const tallow = h.pack.findIndex((i) => i.key === 'tallow');
  if (plan.eat && h.flame < 38 && tallow >= 0 && tick % 30 === 0) input.useSlot = tallow;
  const wear = h.pack.findIndex((i) => (i.slot !== 'use' && !h.worn[i.slot]) || i.key === 'sparewick');
  if (wear >= 0 && tick % 30 === 15) input.useSlot = wear;
  const foes = state.monsters
    .filter((m) => dist(m.x, m.y, h.x, h.y) < 300 && lineOfSight(state.floor, h.x, h.y, m.x, m.y))
    .filter((m) => m.kind !== 'shade' || stats.shadeSear || isLitAt(state, m.x, m.y) || dist(m.x, m.y, h.x, h.y) < 90)
    .sort((a, b) => dist(a.x, a.y, h.x, h.y) - dist(b.x, b.y, h.x, h.y));
  const close = foes.filter((m) => dist(m.x, m.y, h.x, h.y) < 170).length;
  input.flare = plan.flareAt > 0 && close >= plan.flareAt && h.flame > plan.flareFloor;
  if (foes.length > 0) {
    const m = foes[0];
    input.aimX = m.x;
    input.aimY = m.y;
    const d = dist(m.x, m.y, h.x, h.y);
    if (d < stats.reach + m.half - 2) input.swing = true;
    else if (plan.spark && d < 260 && h.flame > 50 && tick % 20 === 0) input.spark = true;
    if (d > stats.reach * 0.7) {
      input.moveX = (m.x - h.x) / d;
      input.moveY = (m.y - h.y) / d;
    }
    return input;
  }
  // On the floors a scene names, it leaves what drops where it lies, so the floor shows it.
  const keeps = [].concat(plan.keepLootOn ?? []).includes(state.floor.number);
  const seen = (l) => !keeps && lineOfSight(state.floor, h.x, h.y, l.x, l.y);
  const gear = state.loot.filter((l) => l.item.slot !== 'drip' && dist(l.x, l.y, h.x, h.y) < 200 && h.pack.length < 8 && seen(l))[0];
  const drip = state.loot.filter((l) => l.item.slot === 'drip' && dist(l.x, l.y, h.x, h.y) < 160 && seen(l))[0];
  // With flame to spare, it lights the cold sconces of the room it stands in, as a careful player would.
  const cold = plan.light && h.flame > LIGHT_ABOVE && state.roomId >= 0
    ? state.floor.sconces.find((s) => !s.lit && s.roomId === state.roomId)
    : null;
  const goal = plan.goal?.(state) ?? gear ?? drip ?? (cold ? { x: cold.x, y: cold.y + 26 } : null) ?? state.floor.stairs;
  if (gear && dist(gear.x, gear.y, h.x, h.y) < 30) input.interact = true;
  if (cold && !gear && !drip && dist(cold.x, cold.y, h.x, h.y) < 40) input.interact = true;
  if (goal === state.floor.stairs && dist(goal.x, goal.y, h.x, h.y) < 30 && plan.descend) input.interact = true;
  const next = nextTileToward(state.floor, h.x, h.y, goal.x, goal.y);
  if (next) {
    const d = dist(next.x, next.y, h.x, h.y) || 1;
    input.moveX = (next.x - h.x) / d;
    input.moveY = (next.y - h.y) / d;
    input.aimX = h.x + input.moveX * 40;
    input.aimY = h.y + input.moveY * 40;
  }
  return input;
}
