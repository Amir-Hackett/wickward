// The screenshot scenes behind ?shot=. Each plays a seeded run through the real game loop, steered by
// the autopilot, until the moment it waits for, and holds there. Same seed, same frame.
import { STEP } from '../core/tuning.js';
import { dist } from '../core/geometry.js';
import { newRun } from '../run/new-run.js';
import { stepGame } from '../run/game-step.js';
import { leaveShrine, canTake } from '../shrine/stair-shrine.js';
import { autopilotInput } from './autopilot.js';

const near = (s, r) => s.monsters.filter((m) => dist(m.x, m.y, s.hero.x, s.hero.y) < r).length;
const hitShowing = (s) => s.fx.some((f) => f.type === 'number' && f.t < 0.25) && s.fx.some((f) => f.type === 'hit');

export const SCENES = {
  cover: { floor: 5, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => s.roomId >= 0 && s.hero.flaring && near(s, 260) >= 4 && hitShowing(s) && s.loot.some((l) => dist(l.x, l.y, s.hero.x, s.hero.y) < 300) },
  idea: { floor: 2, plan: { flareAt: 2, flareFloor: 25, eat: true, descend: true, spark: true }, until: (s) => s.roomId >= 0 && s.hero.flaring && near(s, 200) >= 4 && hitShowing(s) },
  pack: { floor: 4, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: false }, until: (s) => s.roomId >= 0 && s.floor.rooms[s.roomId].kind !== 'start' && near(s, 400) === 0 && s.hero.pack.some((i) => i.slot !== 'use') && s.floor.seen.reduce((a, b) => a + b, 0) > 500, open: true },
  bell: { floor: 6, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => s.monsters.some((m) => m.kind === 'hollowbell' && !m.dead && dist(m.x, m.y, s.hero.x, s.hero.y) < 260) && near(s, 260) >= 4 && hitShowing(s) },
  end: { floor: 1, plan: { flareAt: 1, flareFloor: 0, eat: false, descend: true, spark: true }, until: (s) => s.screen === 'results' },
};

export function playShotScene(name, seed) {
  const scene = SCENES[name] ?? SCENES.cover;
  const state = newRun(seed);
  scene.plan.mem = undefined;
  let tick = 0;
  for (; tick < 60 * 60 * 25; tick++) {
    if (state.screen === 'shrine') {
      const pick = state.shrine.offers.findIndex((b) => b.price > 0 && canTake(state, b));
      leaveShrine(state, pick);
      continue;
    }
    if (state.screen === 'results') break;
    if (state.floor.number >= scene.floor && scene.until(state)) break;
    stepGame(state, autopilotInput(state, scene.plan, tick), STEP);
    state.events.length = 0;
  }
  const ok = state.floor.number >= scene.floor && scene.until(state);
  if (scene.open) {
    state.packOpen = true;
    state.packPick = Math.max(0, state.hero.pack.findIndex((i) => i.slot !== 'use'));
  }
  return { state, screen: 'play', ok, note: `${name} seed ${seed} floor ${state.floor.number} t ${state.time.toFixed(1)} ticks ${tick}` };
}
