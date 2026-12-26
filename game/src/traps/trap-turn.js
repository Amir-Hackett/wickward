// Every trap's beat, step by step: a trap counts down, shows its mark once the count is inside its
// wind-up, and fires when it reaches zero, hurting Wick if it still stands in the ring.
import { dist } from '../core/geometry.js';
import { hurtHero } from '../combat/deal-damage.js';
import { TRAP_KINDS } from './trap-kinds.js';

export function trapTurn(state, dt) {
  const h = state.hero;
  for (const t of state.floor.traps) {
    const kind = TRAP_KINDS[t.kind];
    t.timer -= dt;
    t.arming = t.timer <= kind.windup;
    if (t.timer > 0) continue;
    t.timer += kind.period;
    t.fired = 0.25;
    if (dist(t.x, t.y, h.x, h.y) <= kind.r + h.half) {
      let amount = kind.base + kind.perFloor * state.floor.number;
      if (kind.draught) amount *= 1 - state.stats.draughtGuard;
      hurtHero(state, amount, kind.name, t.x, t.y, kind.push);
      if (kind.slow) h.webbed = Math.max(h.webbed, kind.slow);
    }
    if (kind.draught) blowOutNear(state, t, kind.r);
    if (kind.kindles) kindleNear(state, t, kind.r + kind.kindles);
  }
  for (const t of state.floor.traps) t.fired = Math.max(0, (t.fired ?? 0) - dt);
}

/** An ember grate's sparks relight every cold sconce within `reach` px, at no cost to Wick. */
function kindleNear(state, t, reach) {
  for (const s of state.floor.sconces) {
    if (!s.lit && dist(s.x, s.y, t.x, t.y) < reach) {
      s.lit = true;
      state.floor.doorsVersion++;
    }
  }
}

/** A vent's breath blows out any burning sconce within 20px of its ring. */
function blowOutNear(state, t, r) {
  for (const s of state.floor.sconces) {
    if (s.lit && dist(s.x, s.y, t.x, t.y) < r + 20) {
      s.lit = false;
      state.floor.doorsVersion++;
      state.log.sconcesBlown++;
    }
  }
}
