// The screenshot scenes behind ?shot=. Each plays a seeded run through the real game loop, steered by
// the autopilot, until the moment it waits for, and holds there. Same seed, same frame.
import { STEP } from '../core/tuning.js';
import { dist } from '../core/geometry.js';
import { newRun } from '../run/new-run.js';
import { stepGame } from '../run/game-step.js';
import { leaveShrine, canTake } from '../shrine/stair-shrine.js';
import { autopilotInput } from './autopilot.js';
import { cameraFor } from '../render/camera.js';
import { VIEW_W, ZOOM } from '../core/tuning.js';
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
/** Monsters standing round Wick, between 40 and 240px away, so each shows apart from it. */
const around = (s) => s.monsters.filter((m) => {
  const d = dist(m.x, m.y, s.hero.x, s.hero.y);
  return !m.dead && d > 40 && d < 240;
}).length;
const ringed = (s, n) => around(s) >= n;
/** How good a frame is for the cover: monsters round Wick, gear lying near, the room filling the
 *  right of the view, and a high flame for a big pool of light. */
const coverScore = (s) => Math.min(around(s), 7) * 2 + Math.min(lootNear(s, 300), 3) * 5 + (fillsRight(s) ? 7 : 0) + (s.hero.flame / s.hero.maxFlame) * 6;
/** How good a frame is for the gear choice: awake monsters held at the light's edge, and the room's
 *  sconces burning behind the open pack. */
const crowdScore = (s) => {
  const held = s.monsters.filter((m) => !m.dead && m.awake && dist(m.x, m.y, s.hero.x, s.hero.y) < 380).length;
  const lit = s.floor.sconces.filter((c) => c.roomId === s.roomId && c.lit).length;
  return Math.min(held, 6) * 3 + Math.min(lit, 4);
};
/** Pieces of gear lying in the light near Wick. */
const lootNear = (s, r) => s.loot.filter((l) => l.item.slot !== 'drip' && dist(l.x, l.y, s.hero.x, s.hero.y) < r).length;
/** Wick's room reaches the right edge of the view, so no bare wall fills the side under the map. */
const fillsRight = (s) => {
  const r = s.floor.rooms[s.roomId];
  return r && (r.x + r.w) * 32 >= cameraFor(s).x + VIEW_W / ZOOM - 48;
};
/** Awake monsters held at the edge of the light: none close, at least `n` between `inner` and `outer`. */
const heldOff = (s, n, inner, outer) => {
  const live = s.monsters.filter((m) => !m.dead && m.awake);
  const d = (m) => dist(m.x, m.y, s.hero.x, s.hero.y);
  return !live.some((m) => d(m) < inner) && live.filter((m) => d(m) < outer).length >= n;
};
const hitShowing =(s) => s.fx.some((f) => f.type === 'number' && f.t < 0.25) && s.fx.some((f) => f.type === 'hit');

export const SCENES = {
  cover: { floor: 5, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => s.roomId >= 0 && s.hero.flaring && near(s, 260) >= 4 && hitShowing(s) && s.loot.some((l) => dist(l.x, l.y, s.hero.x, s.hero.y) < 300) },
  idea: { floor: 2, plan: { flareAt: 2, flareFloor: 25, eat: true, descend: true, spark: true }, until: (s) => s.roomId >= 0 && s.hero.flaring && near(s, 200) >= 4 && hitShowing(s) },
  pack: { floor: 4, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: false, light: true }, until: (s) => s.roomId >= 0 && s.floor.rooms[s.roomId].kind !== 'start' && deepIn(s, 2) && roomAlight(s) && near(s, 300) === 0 && s.hero.pack.some((i) => i.slot !== 'use'), open: true },
  bell: { floor: 6, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => s.monsters.some((m) => m.kind === 'hollowbell' && !m.dead && dist(m.x, m.y, s.hero.x, s.hero.y) < 260) && near(s, 260) >= 4 && hitShowing(s) },
  queen: { floor: 1, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => deepIn(s, 1) && guardianNear(s, 'mothqueen', 190) && near(s, 200) >= 5 && hitShowing(s) },
  // The cover: the Moth Queen's fight with what her brood dropped still lying in the light round Wick.
  swarm: { floor: 1, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true, keepLootOn: 1 }, until: (s) => deepIn(s, 1) && guardianNear(s, 'mothqueen', 240) && ringed(s, 4) && hitShowing(s), score: coverScore },
  gallery: { floor: 3, plan: { flareAt: 2, flareFloor: 25, eat: true, descend: true, spark: true }, until: (s) => deepIn(s, 1) && s.hero.flaring && near(s, 210) >= 4 && hitShowing(s) },
  crowd: { floor: 4, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: false, light: true }, until: (s) => s.roomId >= 0 && s.floor.rooms[s.roomId].kind !== 'start' && deepIn(s, 1) && s.hero.pack.some((i) => i.slot !== 'use') && heldOff(s, 2, 150, 380), score: crowdScore, open: true },
  end: { floor: 1, plan: { flareAt: 1, flareFloor: 0, eat: false, descend: true, spark: true }, until: (s) => s.screen === 'results' },
};

/** Plays a seeded run under the autopilot until `stop(state, tick)` says so, or the run ends. */
function playTo(scene, seed, stop) {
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
    if (stop(state, tick)) break;
    stepGame(state, autopilotInput(state, scene.plan, tick), STEP);
    state.events.length = 0;
  }
  return { state, tick };
}

export function playShotScene(name, seed) {
  const scene = SCENES[name] ?? SCENES.cover;
  let state;
  let tick;
  let ok;
  if (scene.score) {
    // Play the whole floor once, scoring every frame that qualifies; then replay to the best one.
    let best = -1;
    let bestTick = -1;
    playTo(scene, seed, (s, t) => {
      if (s.floor.number > scene.floor) return true;
      if (s.floor.number === scene.floor && scene.until(s)) {
        const v = scene.score(s);
        if (v > best) { best = v; bestTick = t; }
      }
      return false;
    });
    ({ state, tick } = playTo(scene, seed, (s, t) => t === bestTick));
    ok = bestTick >= 0;
  } else {
    ({ state, tick } = playTo(scene, seed, (s) => s.floor.number >= scene.floor && scene.until(s)));
    ok = state.floor.number >= scene.floor && scene.until(state);
  }
  if (scene.open) {
    // The pack opens on the piece whose choice changes the most numbers, as a player weighing it would.
    state.packOpen = true;
    const rows = state.hero.pack.map((item) => compareGear(state.hero, item).length);
    state.packPick = Math.max(0, rows.indexOf(Math.max(...rows)));
  }
  return { state, screen: 'play', ok, note: `${name} seed ${seed} floor ${state.floor.number} t ${state.time.toFixed(1)} ticks ${tick}` };
}
