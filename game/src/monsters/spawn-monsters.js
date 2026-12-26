// Brings a floor's monsters to life, made tougher and stronger by the floor's danger.
import { MONSTER_KINDS } from './bestiary.js';

export function makeMonster(state, kind, x, y) {
  const def = MONSTER_KINDS[kind];
  const d = state.floor.danger;
  const hp = Math.max(1, Math.round(def.hp * d.hpMul));
  return {
    id: state.nextId++, kind, x, y, half: def.half, hp, maxHp: hp, dmg: def.dmg * d.dmgMul, speed: def.speed,
    state: 'hunt', timer: 0, windup: 0, attack: null, struck: null, struckT: 0, cool: 0.6, vx: 0, vy: 0,
    hurt: 0, awake: false, dead: false, lit: false, phase: (state.nextId * 1.7) % 6.28,
  };
}

export function spawnMonsters(state) {
  return state.floor.spawns.map((s) => makeMonster(state, s.kind, s.x, s.y));
}
