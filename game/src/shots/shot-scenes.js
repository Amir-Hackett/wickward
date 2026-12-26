// The screenshot scenes behind ?shot=. Each plays a seeded run through the real game loop, steered by
// the autopilot, until the moment it waits for, and holds there. Same seed, same frame.
import { STEP } from '../core/tuning.js';
import { dist } from '../core/geometry.js';
import { newRun } from '../run/new-run.js';
import { stepGame } from '../run/game-step.js';
import { leaveShrine, canTake } from '../shrine/stair-shrine.js';
import { autopilotInput } from './autopilot.js';
import { compareGear } from '../gear/gear-compare.js';

const near = (s, r) => s.monsters.filter((m) => !m.dead && dist(m.x, m.y, s.hero.x, s.hero.y) < r).length;
/** Wick stands inside a room, at least `margin` tiles from its walls, so the room fills the frame. */
const deepIn = (s, margin) => {
  if (s.roomId < 0) return false;
  const r = s.floor.rooms[s.roomId];
  const tx = s.hero.x / 32;
  const ty = s.hero.y / 32;
  return tx > r.x + margin && tx < r.x + r.w - margin && ty > r.y + margin && ty < r.y + r.h - margin;
};
/** Wick's room has at least two sconces, and every one of them burns. */
const roomAlight = (s) => {
  const own = s.floor.sconces.filter((c) => c.roomId === s.roomId);
  return own.length >= 2 && own.every((c) => c.lit);
};
const guardianNear =(s, kind, r) => s.monsters.some((m) => m.kind === kind && !m.dead && m.awake && dist(m.x, m.y, s.hero.x, s.hero.y) < r);
const hitShowing = (s) => s.fx.some((f) => f.type === 'number' && f.t < 0.25) && s.fx.some((f) => f.type === 'hit');

export const SCENES = {
  cover: { floor: 5, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => s.roomId >= 0 && s.hero.flaring && near(s, 260) >= 4 && hitShowing(s) && s.loot.some((l) => dist(l.x, l.y, s.hero.x, s.hero.y) < 300) },
  idea: { floor: 2, plan: { flareAt: 2, flareFloor: 25, eat: true, descend: true, spark: true }, until: (s) => s.roomId >= 0 && s.hero.flaring && near(s, 200) >= 4 && hitShowing(s) },
  pack: { floor: 4, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: false, light: true }, until: (s) => s.roomId >= 0 && s.floor.rooms[s.roomId].kind !== 'start' && deepIn(s, 2) && roomAlight(s) && near(s, 300) === 0 && s.hero.pack.some((i) => i.slot !== 'use'), open: true },
  bell: { floor: 6, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => s.monsters.some((m) => m.kind === 'hollowbell' && !m.dead && dist(m.x, m.y, s.hero.x, s.hero.y) < 260) && near(s, 260) >= 4 && hitShowing(s) },
  queen: { floor: 1, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => deepIn(s, 1) && guardianNear(s, 'mothqueen', 190) && near(s, 200) >= 5 && hitShowing(s) },
  gallery: { floor: 3, plan: { flareAt: 2, flareFloor: 25, eat: true, descend: true, spark: true }, until: (s) => deepIn(s, 1) && s.hero.flaring && near(s, 210) >= 4 && hitShowing(s) },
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
    // The pack opens on the piece whose choice changes the most numbers, as a player weighing it would.
    state.packOpen = true;
    const rows = state.hero.pack.map((item) => compareGear(state.hero, item).length);
    state.packPick = Math.max(0, rows.indexOf(Math.max(...rows)));
  }
  return { state, screen: 'play', ok, note: `${name} seed ${seed} floor ${state.floor.number} t ${state.time.toFixed(1)} ticks ${tick}` };
}
