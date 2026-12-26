// A distance map from Wick's tile over open ground, rebuilt when Wick changes tile or a door changes,
// so monsters that cannot see Wick still find the way, but never through a closed door.
import { TILE } from '../core/tuning.js';
import { isSolidTile } from '../floor/tile-kinds.js';

/** How many tiles out the field spreads: monsters further than this wait for Wick to come nearer. */
export const HUNT_DEPTH = 40;

export function refreshHuntField(state) {
  const f = state.floor;
  const hx = Math.floor(state.hero.x / TILE);
  const hy = Math.floor(state.hero.y / TILE);
  const key = `${hx},${hy},${f.doorsVersion}`;
  if (state.huntKey === key) return;
  state.huntKey = key;
  const field = new Int16Array(f.w * f.h).fill(-1);
  const queue = [hy * f.w + hx];
  field[queue[0]] = 0;
  for (let head = 0; head < queue.length; head++) {
    const i = queue[head];
    if (field[i] > HUNT_DEPTH) continue;
    const x = i % f.w;
    const y = (i / f.w) | 0;
    for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
      const j = ny * f.w + nx;
      if (nx < 0 || ny < 0 || nx >= f.w || ny >= f.h || field[j] >= 0 || isSolidTile(f, nx, ny)) continue;
      field[j] = field[i] + 1;
      queue.push(j);
    }
  }
  state.huntField = field;
}

/** The centre of the neighbouring tile one step nearer Wick, or null. */
export function nextStepOnField(state, m) {
  const f = state.floor;
  const field = state.huntField;
  if (!field) return null;
  const tx = Math.floor(m.x / TILE);
  const ty = Math.floor(m.y / TILE);
  let best = field[ty * f.w + tx];
  if (best < 0) return null;
  let pick = null;
  for (const [nx, ny] of [[tx + 1, ty], [tx - 1, ty], [tx, ty + 1], [tx, ty - 1]]) {
    const v = field[ny * f.w + nx];
    if (v >= 0 && v < best) { best = v; pick = { x: (nx + 0.5) * TILE, y: (ny + 0.5) * TILE }; }
  }
  return pick;
}
