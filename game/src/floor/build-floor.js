// Builds one floor of the descent from the run's seed and the floor number: rooms, corridors, doors,
// what each room is, what burns and lies in it, and the way down. The same seed gives the same floor.
import { FLOOR_W, FLOOR_H } from '../core/tuning.js';
import { makeRng, mixSeed } from '../core/seeded-random.js';
import { carveRooms, paintRooms } from './carve-rooms.js';
import { joinRooms } from './join-corridors.js';
import { placeDoors } from './place-doors.js';
import { floorDanger } from './floor-danger.js';
import { themeOf } from './floor-themes.js';
import { checkReach } from './reach-check.js';
import { assignRoomKinds } from '../rooms/assign-room-kinds.js';
import { furnishRooms } from '../rooms/furnish-room.js';

export function buildFloor(runSeed, number, extraBudget = 0, cold = false) {
  const rng = makeRng(mixSeed(runSeed, number * 7919));
  const danger = floorDanger(number);
  danger.budget += extraBudget;
  // Reached by the cold shaft: no sconce on the floor is burning yet.
  if (cold) danger.litShare = 0;
  for (let attempt = 0; attempt < 40; attempt++) {
    const floor = layOut(rng, number, danger);
    if (floor !== null && checkReach(floor).ok) return floor;
  }
  throw new Error(`floor ${number} of seed ${runSeed} could not be laid out`);
}

function layOut(rng, number, danger) {
  const w = FLOOR_W;
  const h = FLOOR_H;
  const tiles = new Uint8Array(w * h);
  const rooms = carveRooms(rng, w, h, danger.rooms);
  if (rooms.length < 7) return null;
  const roomAt = new Int16Array(w * h).fill(-1);
  paintRooms(tiles, w, rooms, roomAt);
  joinRooms(rng, rooms, tiles, w);
  const floor = {
    number, w, h, tiles, roomAt, rooms, danger, theme: themeOf(number),
    seen: new Uint8Array(w * h), sconces: [], props: [], lootSpawns: [], spawns: [], traps: [], forges: [], doorsVersion: 0,
  };
  placeDoors(floor);
  assignRoomKinds(rng, floor);
  furnishRooms(rng, floor);
  return floor;
}
