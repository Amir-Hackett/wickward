// A path search for the autopilot: the next tile on the shortest open way to a goal, around walls and
// sealed doors (closed doors open when walked into).
import { TILE } from '../core/tuning.js';
import { WALL } from '../floor/tile-kinds.js';

export function nextTileToward(floor, fromX, fromY, toX, toY) {
  const w = floor.w;
  const start = Math.floor(fromY / TILE) * w + Math.floor(fromX / TILE);
  const goal = Math.floor(toY / TILE) * w + Math.floor(toX / TILE);
  if (start === goal) return { x: toX, y: toY };
  const came = new Int32Array(w * floor.h).fill(-1);
  came[start] = start;
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const i = queue[head];
    if (i === goal) break;
    const x = i % w;
    const y = (i / w) | 0;
    for (const j of [i + 1, i - 1, i + w, i - w]) {
      const nx = j % w;
      if (j < 0 || j >= w * floor.h || Math.abs(nx - x) > 1 || came[j] >= 0 || floor.tiles[j] === WALL) continue;
      const door = floor.doorAt[j];
      if (door >= 0 && floor.doors[door].sealed) continue;
      came[j] = i;
      queue.push(j);
    }
    void y;
  }
  if (came[goal] < 0) return null;
  let step = goal;
  while (came[step] !== start) step = came[step];
  return { x: ((step % w) + 0.5) * TILE, y: (((step / w) | 0) + 0.5) * TILE };
}
