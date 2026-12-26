// A new descent from a seed, and arriving on a floor: built, peopled, with Wick at the stair foot.
// Everything a run is lives in this one state object, so the same seed and inputs replay exactly.
import { makeRng, mixSeed } from '../core/seeded-random.js';
import { buildFloor } from '../floor/build-floor.js';
import { newHero } from '../hero/new-hero.js';
import { spawnMonsters } from '../monsters/spawn-monsters.js';
import { newRunLog, logFloor } from './run-log.js';
import { addFx } from '../render/fx-queue.js';

export function newRun(seed) {
  const state = {
    seed, rng: makeRng(mixSeed(seed, 99)), time: 0, screen: 'play', floor: null, hero: newHero(),
    monsters: [], loot: [], sparks: [], fx: [], events: [], log: newRunLog(), over: null, shrine: null,
    extraBudget: 0, coldBelow: false, nextId: 1, prompt: null, shake: 0, stats: null, heroRadius: 200, roomId: -1,
    huntField: null, huntKey: '', bossDown: false, packOpen: false, packPick: 0,
  };
  enterFloor(state, 1);
  return state;
}

export function enterFloor(state, number) {
  const floor = buildFloor(state.seed, number, state.extraBudget, state.coldBelow);
  state.extraBudget = 0;
  state.coldBelow = false;
  state.floor = floor;
  state.hero.x = floor.start.x;
  state.hero.y = floor.start.y;
  state.hero.vx = 0;
  state.hero.vy = 0;
  state.monsters = spawnMonsters(state);
  state.loot = floor.lootSpawns.map((l) => ({ x: l.x, y: l.y, item: l.item }));
  state.sparks = [];
  state.fx = [];
  state.huntKey = '';
  logFloor(state.log, floor);
  addFx(state, { type: 'banner', text: `Floor ${number} · ${floor.theme.name}`, life: 2.4 });
}
