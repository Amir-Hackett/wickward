// Lays rooms on the floor grid as rectangles that never touch, so every room keeps a ring of wall
// that only corridors and doors break through.
import { FLOOR } from './tile-kinds.js';

/** Tiles of solid wall kept between any two rooms. */
const ROOM_GAP = 3;

export function carveRooms(rng, w, h, count) {
  const rooms = [];
  for (let tries = 0; rooms.length < count && tries < 800; tries++) {
    // Rooms big enough to fill the view edge to edge once Wick is inside.
    const rw = rng.int(12, 18);
    const rh = rng.int(9, 13);
    const x = rng.int(2, w - rw - 3);
    const y = rng.int(2, h - rh - 3);
    const g = ROOM_GAP;
    const overlaps = rooms.some((r) => x < r.x + r.w + g && x + rw + g > r.x && y < r.y + r.h + g && y + rh + g > r.y);
    if (overlaps) continue;
    rooms.push({ id: rooms.length, x, y, w: rw, h: rh, cx: x + (rw >> 1), cy: y + (rh >> 1), kind: 'hall', doors: [], openings: 0, entered: false });
  }
  return rooms;
}

/** Fills each room's inside with floor and records which room every inside tile belongs to. */
export function paintRooms(tiles, w, rooms, roomAt) {
  for (const r of rooms) {
    for (let y = r.y; y < r.y + r.h; y++) {
      for (let x = r.x; x < r.x + r.w; x++) {
        tiles[y * w + x] = FLOOR;
        roomAt[y * w + x] = r.id;
      }
    }
  }
}
