// Standing by a burning sconce feeds the flame back, a little every second, but not while flaring:
// a refuge is for resting, not for burning bright for free.
import { feedFlame } from './flame-is-life.js';
import { RELIGHT_PER_SECOND, RELIGHT_RANGE } from './light-a-sconce.js';
import { dist } from '../core/geometry.js';

export function relightNearSconces(state, dt) {
  const h = state.hero;
  h.relighting = false;
  if (h.flaring || h.flame >= h.maxFlame) return;
  for (const s of state.floor.sconces) {
    if (s.lit && dist(s.x, s.y, h.x, h.y) < RELIGHT_RANGE) {
      feedFlame(h, RELIGHT_PER_SECOND * dt);
      h.relighting = true;
      return;
    }
  }
}
