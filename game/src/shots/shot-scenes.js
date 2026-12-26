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
import { flareAccount } from '../flame/flare-ledger.js';
import { forecastBlows } from '../combat/blow-forecast.js';
import { MONSTER_KINDS } from '../monsters/bestiary.js';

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
/** Monsters round Wick that stand clear of every other monster, so each whole shape shows. */
const standingApart = (s) => {
  const live = s.monsters.filter((m) => !m.dead);
  return live.filter((m) => {
    const d = dist(m.x, m.y, s.hero.x, s.hero.y);
    if (d < 50 || d > 260) return false;
    return live.every((o) => o === m || dist(m.x, m.y, o.x, o.y) > (m.half + o.half) * 1.25);
  }).length;
};
/** Gear lying on the open floor in the lower half of the view, clear of the panels at its edges. */
const lootLowerMiddle = (s) => {
  const cam = cameraFor(s);
  return s.loot.filter((l) => {
    if (l.item.slot === 'drip') return false;
    const sx = (l.x - cam.x) * ZOOM;
    const sy = (l.y - cam.y) * ZOOM;
    return sx > 380 && sx < 980 && sy > 380 && sy < 610;
  }).length;
};
/** How good a late-floor frame is for the cover: a spaced crowd of several kinds, gear lying in the
 *  open lower floor, the room filling the right of the view, and a high flame. */
const lateCoverScore = (s) => {
  const kinds = new Set(s.monsters.filter((m) => !m.dead && dist(m.x, m.y, s.hero.x, s.hero.y) < 260).map((m) => m.kind)).size;
  return Math.min(standingApart(s), 7) * 3 + Math.min(lootLowerMiddle(s), 3) * 4 + (fillsRight(s) ? 6 : 0) + Math.min(kinds, 5) * 2 + (s.hero.flame / s.hero.maxFlame) * 5;
};
/** Every worn slot filled and the pack nearly full: a kit that shows what gear does. */
const kitted = (s) => Object.values(s.hero.worn).every(Boolean) && s.hero.pack.length >= 6;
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
/** The trade in one frame: a flare that has felled at least two, a flame visibly shorter for it, a
 *  light reach visibly smaller, and the monsters still pressing in at the rim. */
const tradeShowing = (s) => {
  const a = flareAccount(s);
  return !!a && !a.live && a.age < 2.5 && a.felledCount >= 2 && a.lightFrom - a.lightTo >= 16 && s.hero.flame / s.hero.maxFlame < 0.75;
};
const tradeScore = (s) => {
  const a = flareAccount(s);
  const shades = s.monsters.filter((m) => !m.dead && m.kind === 'shade' && dist(m.x, m.y, s.hero.x, s.hero.y) < 320).length;
  const kinds = new Set(s.monsters.filter((m) => !m.dead && dist(m.x, m.y, s.hero.x, s.hero.y) < 280).map((m) => m.kind)).size;
  return Math.min(a.felledCount, 5) * 4 + Math.min(standingApart(s), 6) * 2 + Math.min(shades, 2) * 3 + Math.min(kinds, 4) * 2 + Math.min(30, a.lightFrom - a.lightTo) / 5 + (a.live ? 0 : 3) + (fillsRight(s) ? 4 : 0) + (forecastBlows(s).some((o) => o.usable && o.fells > 0) ? 5 : 0);
};
/** A point in world units sits in the open middle of the screen, clear of the panels at the edges. */
const inOpenView = (s, x, y) => {
  const cam = cameraFor(s);
  const sx = (x - cam.x) * ZOOM;
  const sy = (y - cam.y) * ZOOM;
  return sx > 40 && sx < 1240 && sy > 150 && sy < 620;
};
/** Pieces of gear lying in the open middle of the screen, where their names can show. */
const lootInView = (s) => s.loot.filter((l) => l.item.slot !== 'drip' && inOpenView(s, l.x, l.y)).length;
/** Closed doors seen and in the open view, each of which will say what is behind it. */
const doorsInView = (s) => s.floor.doors.filter((d) => !d.open && s.floor.seen[d.ty * s.floor.w + d.tx] && inOpenView(s, (d.tx + 0.5) * 32, d.ty * 32)).length;
/** A guardian, awake, in the open view. */
const guardianInView = (s) => s.monsters.some((m) => !m.dead && m.awake && MONSTER_KINDS[m.kind].boss && inOpenView(s, m.x, m.y));
/** The cover at its fullest: the trade's account over a crowd held apart round Wick, gear lying
 *  named on the lit floor, a guardian standing over it all and a door that says what is behind it. */
const feastShowing = (s) => {
  const a = flareAccount(s);
  return !!a && a.felledCount >= 2 && deepIn(s, 1) && ringed(s, 3) && lootInView(s) >= 1;
};
const feastScore = (s) => {
  const a = flareAccount(s);
  const kinds = new Set(s.monsters.filter((m) => !m.dead && inOpenView(s, m.x, m.y)).map((m) => m.kind)).size;
  return Math.min(around(s), 7) * 2 + Math.min(standingApart(s), 7) + Math.min(lootInView(s), 3) * 4 + (guardianInView(s) ? 8 : 0) + Math.min(doorsInView(s), 2) * 3 + Math.min(kinds, 5) * 2 + (a.live ? 0 : 4) + (fillsRight(s) ? 2 : 0);
};
/** Foes snuffed in the last moment, still bursting where they fell. */
const freshKills = (s) => s.fx.filter((f) => f.type === 'puff' && f.t < 0.35).length;
/** Blows whose forecast reaches a foe at Wick's aim this frame. */
const blowsReaching = (s) => forecastBlows(s).filter((o) => o.usable && o.reach > 0).length;
/** The trade at its instant: the flare burning, foes it fells bursting in the light, more closing in,
 *  and the forecast showing what the next blow would do to them. */
const flareInstant = (s) => {
  const a = flareAccount(s);
  return !!a && a.live && a.seconds >= 0.45 && a.felledCount >= 1 && freshKills(s) >= 1 && around(s) >= 4 && blowsReaching(s) >= 2 && deepIn(s, 1) && !s.fx.some((f) => f.type === 'banner');
};
const flareInstantScore = (s) => {
  const kinds = new Set(s.monsters.filter((m) => !m.dead && inOpenView(s, m.x, m.y)).map((m) => m.kind)).size;
  const a = flareAccount(s);
  return Math.min(standingApart(s), 8) * 3 + (guardianInView(s) ? 10 : 0) + Math.min(freshKills(s), 3) * 4 + Math.min(a.felledCount, 4) * 2 + Math.min(blowsReaching(s), 3) * 2 + forecastBlows(s).filter((o) => o.fells > 0).length * 2 + Math.min(kinds, 5) * 2 + Math.min(lootInView(s), 2) * 2 + Math.min(doorsInView(s), 1) * 2 + (1 - s.hero.flame / s.hero.maxFlame) * 8;
};
const hitShowing =(s) => s.fx.some((f) => f.type === 'number' && f.t < 0.25) && s.fx.some((f) => f.type === 'hit');

export const SCENES = {
  cover: { floor: 5, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => s.roomId >= 0 && s.hero.flaring && near(s, 260) >= 4 && hitShowing(s) && s.loot.some((l) => dist(l.x, l.y, s.hero.x, s.hero.y) < 300) },
  idea: { floor: 2, plan: { flareAt: 2, flareFloor: 25, eat: true, descend: true, spark: true }, until: (s) => s.roomId >= 0 && s.hero.flaring && near(s, 200) >= 4 && hitShowing(s) },
  pack: { floor: 4, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: false, light: true }, until: (s) => s.roomId >= 0 && s.floor.rooms[s.roomId].kind !== 'start' && deepIn(s, 2) && roomAlight(s) && near(s, 300) === 0 && s.hero.pack.some((i) => i.slot !== 'use'), open: true },
  bell: { floor: 6, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => s.monsters.some((m) => m.kind === 'hollowbell' && !m.dead && dist(m.x, m.y, s.hero.x, s.hero.y) < 260) && near(s, 260) >= 4 && hitShowing(s) },
  queen: { floor: 1, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => deepIn(s, 1) && guardianNear(s, 'mothqueen', 190) && near(s, 200) >= 5 && hitShowing(s) },
  // The cover: the Moth Queen's fight with what her brood dropped still lying in the light round Wick.
  swarm: { floor: 1, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true, keepLootOn: 1 }, until: (s) => deepIn(s, 1) && guardianNear(s, 'mothqueen', 240) && ringed(s, 5) && hitShowing(s), score: coverScore },
  // The cover: a late floor, the kit full, a spaced crowd round Wick and gear on the lit floor.
  late: { floor: 4, toFloor: 5, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: (s) => deepIn(s, 1) && kitted(s) && ringed(s, 5) && hitShowing(s), score: lateCoverScore },
  // The cover: the trade caught in one frame, on a late floor with the kit full.
  trade: { floor: 2, toFloor: 5, plan: { flareAt: 2, flareFloor: 25, eat: true, descend: true, spark: true }, until: (s) => deepIn(s, 1) && ringed(s, 3) && tradeShowing(s), score: tradeScore },
  // The cover: the trade at its instant on a late floor, the felled bursting, the rest closing in.
  kilnflare: { floor: 5, toFloor: 6, plan: { flareAt: 2, flareFloor: 30, eat: true, descend: true, spark: true }, until: flareInstant, score: flareInstantScore },
  // The cover at its fullest: the trade over a crowd, loot left lying, a guardian and a door's promise.
  feast: { floor: 3, toFloor: 4, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: true, light: true, keepLootOn: [3, 4] }, until: feastShowing, score: feastScore },
  // The register, opened (R) over a lit late room, a long way into a run, with the kit full.
  register: { floor: 4, toFloor: 5, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: true, light: true }, until: (s) => deepIn(s, 1) && kitted(s) && roomAlight(s), score: (s) => s.floor.number * 10 + Math.min(around(s), 4) * 2 + s.log.roomsEntered * 0.2, register: true },
  gallery: { floor: 3, plan: { flareAt: 2, flareFloor: 25, eat: true, descend: true, spark: true }, until: (s) => deepIn(s, 1) && s.hero.flaring && near(s, 210) >= 4 && hitShowing(s) },
  crowd: { floor: 4, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: false, light: true }, until: (s) => s.roomId >= 0 && s.floor.rooms[s.roomId].kind !== 'start' && deepIn(s, 1) && s.hero.pack.some((i) => i.slot !== 'use') && heldOff(s, 2, 150, 380), score: crowdScore, open: true },
  // The same gear choice, two floors from the bottom, in the kilns.
  kilnpack: { floor: 5, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: false, light: true }, until: (s) => s.roomId >= 0 && s.floor.rooms[s.roomId].kind !== 'start' && deepIn(s, 1) && s.hero.pack.some((i) => i.slot !== 'use') && heldOff(s, 2, 150, 380), score: crowdScore, open: true },
  // The results of a long descent: the careful autopilot of the cover, played until the flame goes out.
  // The same choice on the Draught Stair's blue, so the sheet's shots sit on different floors.
  stairpack: { floor: 4, toFloor: 4, plan: { flareAt: 3, flareFloor: 30, eat: true, descend: true, spark: false, light: true }, until: (s) => s.roomId >= 0 && s.floor.rooms[s.roomId].kind !== 'start' && s.hero.pack.some((i) => i.slot !== 'use') && heldOff(s, 2, 150, 380), score: crowdScore, open: true },
  deepend: { floor: 1, plan: { flareAt: 2, flareFloor: 25, eat: true, descend: true, spark: true }, until: (s) => s.screen === 'results' },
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
    const last = scene.toFloor ?? scene.floor;
    playTo(scene, seed, (s, t) => {
      if (s.floor.number > last) return true;
      if (s.floor.number >= scene.floor && scene.until(s)) {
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
  // The register opens as the R key opens it, over the room as it stands.
  if (scene.register) state.registerOpen = true;
  return { state, screen: 'play', ok, note: `${name} seed ${seed} floor ${state.floor.number} t ${state.time.toFixed(1)} ticks ${tick}` };
}
