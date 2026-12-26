// Path search over a floor's tiles: what can be reached from the start, with or without melting seals.
import { WALL, PROP } from './tile-kinds.js';

export function reachableFrom(floor, sx, sy, throughSeals) {
  const { w, h, tiles } = floor;
  const seen = new Uint8Array(w * h);
  const queue = [sy * w + sx];
  seen[queue[0]] = 1;
  for (let head = 0; head < queue.length; head++) {
    const i = queue[head];
    const x = i % w;
    const y = (i / w) | 0;
    for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const j = ny * w + nx;
      if (seen[j] || tiles[j] === WALL || tiles[j] === PROP) continue;
      const door = floor.doorAt[j];
      if (door >= 0 && floor.doors[door].sealed && !throughSeals) continue;
      seen[j] = 1;
      queue.push(j);
    }
  }
  return seen;
}

/** Every room, door and piece of loot reachable; the way down reachable without breaking any seal. */
export function checkReach(floor) {
  const problems = [];
  const at = (p) => p.ty * floor.w + p.tx;
  const open = reachableFrom(floor, floor.start.tx, floor.start.ty, false);
  const all = reachableFrom(floor, floor.start.tx, floor.start.ty, true);
  if (!open[at(floor.stairs)]) problems.push('way down behind a seal or cut off');
  for (const r of floor.rooms) {
    const centre = r.cy * floor.w + r.cx;
    if (!all[centre]) problems.push(`room ${r.id} unreachable`);
    if (r.kind !== 'vault' && !open[centre]) problems.push(`room ${r.id} needs a seal broken`);
  }
  for (const d of floor.doors) if (!all[at(d)]) problems.push(`door ${d.id} unreachable`);
  for (const l of floor.lootSpawns) if (!all[at(l)]) problems.push('loot unreachable');
  for (const s of floor.spawns) if (!all[at(s)]) problems.push('monster unreachable');
  return { ok: problems.length === 0, problems };
}
