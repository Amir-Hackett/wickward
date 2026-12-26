// What each cell of a floor is, and which ones stop a body or a ray of light.
export const WALL = 0;
export const FLOOR = 1;
export const DOOR = 2;
export const STAIRS = 3;
export const PUDDLE = 4;
export const ALTAR = 5;

export function tileAt(floor, tx, ty) {
  if (tx < 0 || ty < 0 || tx >= floor.w || ty >= floor.h) return WALL;
  return floor.tiles[ty * floor.w + tx];
}

/** Walls and closed doors stop bodies and light alike. */
export function isSolidTile(floor, tx, ty) {
  const t = tileAt(floor, tx, ty);
  if (t === WALL) return true;
  if (t === DOOR) {
    const id = floor.doorAt[ty * floor.w + tx];
    return id >= 0 && !floor.doors[id].open;
  }
  return false;
}

export const isSolidAt = (floor, x, y, tile) => isSolidTile(floor, Math.floor(x / tile), Math.floor(y / tile));
