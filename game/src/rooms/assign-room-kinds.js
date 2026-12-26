// Decides what each room of a floor is: the start, the way down at the far end, sealed vaults in the
// rooms with a single door, and the rest drawn from the kinds this depth allows: forges and
// reliquaries from the start, cisterns and breathing halls from floor 2, dark galleries and soot flues from floor 3,
// ember walks from floor 4, and the belfry's bat roosts on floor 6.
import { STAIRS, ALTAR } from '../floor/tile-kinds.js';
import { TILE } from '../core/tuning.js';

function poolFor(number) {
  const pool = ['hall', 'hall', 'nest', 'chapel', 'larder', 'forge', 'reliquary'];
  if (number >= 2) pool.push('cistern', 'cistern', 'venthall');
  if (number >= 3) pool.push('gallery', 'gallery', 'flue');
  if (number >= 4) pool.push('emberwalk');
  if (number >= 6) pool.push('roost', 'roost');
  return pool;
}

export function assignRoomKinds(rng, floor) {
  const { rooms } = floor;
  const start = rooms[rng.int(0, rooms.length - 1)];
  let far = start;
  for (const r of rooms) {
    if (Math.abs(r.cx - start.cx) + Math.abs(r.cy - start.cy) > Math.abs(far.cx - start.cx) + Math.abs(far.cy - start.cy)) far = r;
  }
  start.kind = 'start';
  far.kind = floor.danger.boss ? 'belfry' : 'stairs';
  floor.start = { tx: start.cx, ty: start.cy, x: (start.cx + 0.5) * TILE, y: (start.cy + 0.5) * TILE };
  floor.stairs = { tx: far.cx, ty: far.cy, x: (far.cx + 0.5) * TILE, y: (far.cy + 0.5) * TILE };
  floor.tiles[far.cy * floor.w + far.cx] = floor.danger.boss ? ALTAR : STAIRS;

  let vaults = 0;
  const pool = poolFor(floor.number);
  for (const r of rooms) {
    if (r === start || r === far) continue;
    if (vaults < 2 && r.openings === 1 && r.doors.length === 1) {
      r.kind = 'vault';
      floor.doors[r.doors[0]].sealed = true;
      vaults++;
    } else {
      r.kind = rng.pick(pool);
    }
  }
}
