// Joins the rooms with corridors: a spanning tree by nearest centres, so every room is linked, and
// a few extra loops, so a floor is never one long path.
import { FLOOR, WALL } from './tile-kinds.js';

/** Corridors tried beyond the spanning tree, so there is more than one way round. */
const EXTRA_LOOPS = 3;

export function joinRooms(rng, rooms, tiles, w) {
  const edges = [];
  const inTree = new Set([0]);
  while (inTree.size < rooms.length) {
    let best = null;
    for (const a of inTree) {
      for (const b of rooms) {
        if (inTree.has(b.id)) continue;
        const d = Math.abs(rooms[a].cx - b.cx) + Math.abs(rooms[a].cy - b.cy);
        if (best === null || d < best.d) best = { a, b: b.id, d };
      }
    }
    edges.push(best);
    inTree.add(best.b);
  }
  for (let i = 0; i < EXTRA_LOOPS; i++) {
    const a = rng.int(0, rooms.length - 1);
    const b = rng.int(0, rooms.length - 1);
    if (a !== b && !edges.some((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a))) edges.push({ a, b, d: 0 });
  }
  for (const e of edges) carveCorridor(rng, tiles, w, rooms[e.a], rooms[e.b]);
  return edges;
}

function carveCorridor(rng, tiles, w, a, b) {
  let x = a.cx;
  let y = a.cy;
  const dig = () => {
    if (tiles[y * w + x] === WALL) tiles[y * w + x] = FLOOR;
  };
  const alongX = () => { while (x !== b.cx) { x += Math.sign(b.cx - x); dig(); } };
  const alongY = () => { while (y !== b.cy) { y += Math.sign(b.cy - y); dig(); } };
  if (rng.chance(0.5)) { alongX(); alongY(); } else { alongY(); alongX(); }
}
