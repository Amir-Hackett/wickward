// What stands in each kind of room: wax pillars in a chapel, tallow barrels in a larder, melted wax
// statues in a dark gallery, cocoons in a moth nest. Props block the way and throw round shadows.
// r is the footprint radius and h the standing height, both in px.
import { TILE } from '../core/tuning.js';
import { FLOOR, DOOR, PROP } from '../floor/tile-kinds.js';

export const PROP_KINDS = {
  pillar: { r: 11, h: 34 },
  barrel: { r: 12, h: 20 },
  statue: { r: 10, h: 30 },
  cocoon: { r: 9, h: 22 },
  pipe: { r: 9, h: 40 },
  urn: { r: 9, h: 18 },
  spool: { r: 10, h: 14 },
  vat: { r: 13, h: 18 },
};

const LAYOUT = {
  start: ['pillar', 'pillar'],
  stairs: ['pillar', 'pillar', 'pillar', 'pillar'],
  hall: ['pillar', 'pillar', 'spool', 'barrel'],
  nest: ['cocoon', 'cocoon', 'cocoon', 'spool'],
  chapel: ['pillar', 'pillar', 'pillar', 'pillar', 'statue'],
  larder: ['barrel', 'barrel', 'vat', 'barrel'],
  cistern: ['pipe', 'pipe', 'vat'],
  gallery: ['statue', 'statue', 'statue', 'statue'],
  vault: ['urn', 'urn', 'urn'],
  belfry: ['pillar', 'pillar', 'pillar', 'pillar'],
};

function besideDoor(floor, tx, ty) {
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) {
    if (floor.tiles[(ty + dy) * floor.w + tx + dx] === DOOR) return true;
  }
  return false;
}

/** Spots one tile in from each inner corner first, then along the long walls. */
function spotsFor(r) {
  const spots = [[r.x + 1, r.y + 1], [r.x + r.w - 2, r.y + r.h - 2], [r.x + r.w - 2, r.y + 1], [r.x + 1, r.y + r.h - 2]];
  for (let x = r.x + 3; x < r.x + r.w - 3; x += 2) spots.push([x, r.y + 1], [x, r.y + r.h - 2]);
  return spots;
}

export function placeProps(rng, floor, r, taken) {
  if (r.w < 6 || r.h < 5) return;
  const kinds = LAYOUT[r.kind] ?? [];
  const spots = spotsFor(r);
  let k = 0;
  for (const [tx, ty] of spots) {
    if (k >= kinds.length) break;
    const key = ty * floor.w + tx;
    if (taken.has(key) || floor.tiles[key] !== FLOOR || besideDoor(floor, tx, ty)) continue;
    if (rng.chance(0.15)) continue;
    const kind = kinds[k++];
    floor.tiles[key] = PROP;
    taken.add(key);
    floor.props.push({ kind, tx, ty, x: (tx + 0.5) * TILE, y: (ty + 0.55) * TILE, r: PROP_KINDS[kind].r, h: PROP_KINDS[kind].h, seed: rng.next() });
  }
}
