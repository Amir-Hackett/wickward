// Hangs a door wherever a corridor breaks a room's wall ring through a one-tile gap. Wider breaks
// stay open arches. Each room counts its openings, so a room with one way in can become a vault.
import { DOOR, FLOOR, WALL } from './tile-kinds.js';

/** Every tile of a room's wall ring, with the outward direction from the room. */
function ringOf(r) {
  const ring = [];
  for (let x = r.x; x < r.x + r.w; x++) ring.push([x, r.y - 1, 0, -1], [x, r.y + r.h, 0, 1]);
  for (let y = r.y; y < r.y + r.h; y++) ring.push([r.x - 1, y, -1, 0], [r.x + r.w, y, 1, 0]);
  return ring;
}

export function placeDoors(floor) {
  const { tiles, w, rooms } = floor;
  const doors = [];
  for (const r of rooms) {
    for (const [x, y, ox, oy] of ringOf(r)) {
      if (tiles[y * w + x] !== FLOOR && tiles[y * w + x] !== DOOR) continue;
      r.openings++;
      if (tiles[y * w + x] === DOOR) continue;
      const sideA = ox === 0 ? tiles[y * w + x - 1] : tiles[(y - 1) * w + x];
      const sideB = ox === 0 ? tiles[y * w + x + 1] : tiles[(y + 1) * w + x];
      const beyond = tiles[(y + oy) * w + x + ox];
      if (sideA !== WALL || sideB !== WALL || beyond === WALL) continue;
      if (doors.some((d) => Math.abs(d.tx - x) + Math.abs(d.ty - y) <= 2)) continue;
      tiles[y * w + x] = DOOR;
      const door = { id: doors.length, tx: x, ty: y, open: false, sealed: false, roomId: r.id, vertical: ox !== 0 };
      doors.push(door);
      r.doors.push(door.id);
    }
  }
  floor.doors = doors;
  floor.doorAt = new Int16Array(w * floor.h).fill(-1);
  for (const d of doors) floor.doorAt[d.ty * w + d.tx] = d.id;
}
