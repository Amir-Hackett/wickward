// Fills each room by its kind: sconces on the north wall (some already burning), puddles in a cistern,
// loot on the floor, and the monsters the floor's danger budget buys, spread by each room's share.
import { TILE } from '../core/tuning.js';
import { FLOOR, PUDDLE } from '../floor/tile-kinds.js';
import { ROOM_KINDS } from './room-kinds.js';
import { MONSTER_KINDS, FLOOR_BOSS } from '../monsters/bestiary.js';
import { rollLoot } from '../gear/loot-table.js';
import { placeProps } from './room-props.js';
import { placeTraps } from '../traps/place-traps.js';

/** Monster points of escort around each floor's guardian, plus one per floor. */
const ESCORT_POINTS = 2;

function freeSpot(rng, floor, r, taken) {
  for (let i = 0; i < 40; i++) {
    const tx = rng.int(r.x + 1, r.x + r.w - 2);
    const ty = rng.int(r.y + 1, r.y + r.h - 2);
    const key = ty * floor.w + tx;
    if (taken.has(key) || floor.tiles[key] !== FLOOR) continue;
    taken.add(key);
    return { tx, ty, x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE };
  }
  return null;
}

function hangSconces(rng, floor, r, kind) {
  // One more sconce for every six tiles of north wall, so a big room has many lights to share.
  let count = kind.sconces + Math.floor(r.w / 6);
  if (floor.number >= 4 && count > 1 && !kind.allLit) count -= 1;
  for (let i = 0; i < count; i++) {
    const tx = r.x + Math.round(((i + 1) * r.w) / (count + 1) - 0.5);
    const lit = kind.allLit || (!kind.sealed && rng.chance(floor.danger.litShare));
    floor.sconces.push({ id: floor.sconces.length, tx, ty: r.y, x: (tx + 0.5) * TILE, y: r.y * TILE + 7, lit, roomId: r.id });
  }
}

function spawnBudget(rng, floor, r, kind, points, taken) {
  let left = points;
  const kinds = kind.only ? [kind.only] : floor.danger.kinds;
  while (left > 0) {
    let pick = rng.pick(kinds);
    if (kind.prefer && floor.danger.kinds.includes(kind.prefer) && rng.chance(0.5)) pick = kind.prefer;
    const cost = MONSTER_KINDS[pick].cost;
    // A room that holds one kind only leaves the change unspent rather than fill it with moths.
    if (kind.only && cost > left) break;
    if (cost > left && cost > 1) pick = 'mothling';
    const spot = freeSpot(rng, floor, r, taken);
    if (spot === null) break;
    floor.spawns.push({ kind: pick, roomId: r.id, ...spot });
    left -= MONSTER_KINDS[pick].cost;
  }
}

export function furnishRooms(rng, floor) {
  const taken = new Set([floor.start.ty * floor.w + floor.start.tx, floor.stairs.ty * floor.w + floor.stairs.tx]);
  const weight = floor.rooms.reduce((sum, r) => sum + ROOM_KINDS[r.kind].monsters, 0);
  for (const r of floor.rooms) {
    const kind = ROOM_KINDS[r.kind];
    hangSconces(rng, floor, r, kind);
    placeProps(rng, floor, r, taken);
    if (kind.puddles || floor.theme.puddles) {
      const share = kind.puddles ?? floor.theme.puddles;
      for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) {
        const key = y * floor.w + x;
        if (!taken.has(key) && floor.tiles[key] === FLOOR && rng.chance(share)) floor.tiles[key] = PUDDLE;
      }
    }
    for (let i = 0; i < kind.loot; i++) {
      const spot = freeSpot(rng, floor, r, taken);
      if (spot !== null) floor.lootSpawns.push({ ...spot, item: rollLoot(rng, floor.number, kind.lootHint) });
    }
    if (kind.traps) placeTraps(rng, floor, r, kind.traps, freeSpot, taken);
    if (kind.forge) {
      const key = r.cy * floor.w + r.cx;
      if (!taken.has(key) && floor.tiles[key] === FLOOR) {
        taken.add(key);
        floor.forges.push({ roomId: r.id, x: (r.cx + 0.5) * TILE, y: (r.cy + 0.5) * TILE, used: false });
      }
    }
    if (kind.monsters > 0) spawnBudget(rng, floor, r, kind, Math.round((floor.danger.budget * kind.monsters) / weight), taken);
  }
  // Every floor's way down has a guardian: two tiles north of the stairs (or the Last Wick's altar).
  const den = floor.rooms.find((r) => r.kind === 'belfry' || r.kind === 'stairs');
  const kind = FLOOR_BOSS[floor.number];
  if (den && kind) {
    const ty = Math.max(den.y + 1, den.cy - 2);
    floor.spawns.push({ kind, roomId: den.id, tx: den.cx, ty, x: (den.cx + 0.5) * TILE, y: (ty + 0.5) * TILE });
    // Its escort, bought on top of the floor's budget: the guardian never waits alone.
    spawnBudget(rng, floor, den, ROOM_KINDS.hall, ESCORT_POINTS + floor.number, taken);
  }
}
