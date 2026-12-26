// What a closed door promises: the room behind it, how many foes and pieces of loot wait there, and
// what opening it will cost in flame (the floor's draught, or the seal's price for a vault). Read from
// the floor itself, so the words on the door are the room's own numbers.
import { TILE } from '../core/tuning.js';
import { WALL } from '../floor/tile-kinds.js';
import { ROOM_KINDS } from '../rooms/room-kinds.js';
import { MONSTER_KINDS } from '../monsters/bestiary.js';
import { draughtCost } from './door-draught.js';
import { sealCost } from './wax-seal.js';

/** What a door shows: the room behind, its foes and loot, and its price in flame. */
export const PROMISE_PARTS = ['room behind', 'foes', 'loot', 'flame to open'];

/** The first room reached walking out from (sx, sy) without passing back through `home`. */
function roomReachedFrom(f, sx, sy, home) {
  const seen = new Set([sy * f.w + sx]);
  const queue = [[sx, sy]];
  while (queue.length && seen.size < 4000) {
    const [x, y] = queue.shift();
    const r = f.roomAt[y * f.w + x];
    if (r >= 0 && r !== home) return r;
    for (const [dx, dy] of SIDES) {
      const nx = x + dx;
      const ny = y + dy;
      const i = ny * f.w + nx;
      if (nx < 0 || ny < 0 || nx >= f.w || ny >= f.h || seen.has(i) || f.tiles[i] === WALL || f.roomAt[i] === home) continue;
      seen.add(i);
      queue.push([nx, ny]);
    }
  }
  return -1;
}

/** Which room lies on the far side of a door from where Wick stands. */
export function roomBehind(state, door) {
  const f = state.floor;
  if (state.roomId !== door.roomId) return door.roomId;
  let memo = behindCache.get(f);
  if (!memo) behindCache.set(f, (memo = new Map()));
  if (!memo.has(door.id)) {
    const out = SIDES.map(([dx, dy]) => [door.tx + dx, door.ty + dy]).find(([x, y]) => f.tiles[y * f.w + x] !== WALL && f.roomAt[y * f.w + x] !== door.roomId);
    memo.set(door.id, out ? roomReachedFrom(f, out[0], out[1], door.roomId) : -1);
  }
  return memo.get(door.id);
}

const roomOf = (f, x, y) => f.roomAt[Math.floor(y / TILE) * f.w + Math.floor(x / TILE)];

export function doorPromise(state, door) {
  if (door.open) return null;
  const f = state.floor;
  const id = roomBehind(state, door);
  if (id < 0) return null;
  const room = f.rooms[id];
  const foes = state.monsters.filter((m) => !m.dead && roomOf(f, m.x, m.y) === id);
  const loot = state.loot.filter((l) => l.item.slot !== 'drip' && roomOf(f, l.x, l.y) === id);
  return {
    room: id,
    kind: room.kind,
    name: ROOM_KINDS[room.kind].label,
    foes: foes.length,
    guardian: foes.some((m) => MONSTER_KINDS[m.kind].boss),
    loot: loot.length,
    sealed: door.sealed,
    cost: door.sealed ? sealCost(state) : Math.round(draughtCost(state) * 10) / 10,
  };
}

/** The promise in the words the door shows. */
export function promiseWords(p) {
  const rest = p.guardian ? p.foes - 1 : p.foes;
  const plain = `${rest} foe${rest === 1 ? '' : 's'}`;
  const foes = p.foes === 0 ? 'no foes' : p.guardian ? (rest > 0 ? `guardian + ${plain}` : 'a guardian') : plain;
  const loot = `${p.loot} loot`;
  const cost = p.sealed ? `melt −${p.cost} flame` : p.cost > 0 ? `draught −${p.cost} flame` : 'no draught';
  return { title: p.name, line: `${foes} · ${loot} · ${cost}` };
}

const behindCache = new WeakMap();
const SIDES = [[1, 0], [-1, 0], [0, 1], [0, -1]];
