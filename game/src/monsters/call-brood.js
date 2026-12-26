// A guardian calling its brood: a few of one kind appear around it, already awake, unless the room
// already holds as many of that kind as the cap allows.
import { makeMonster } from './spawn-monsters.js';

export function callBrood(state, m, kind, count, cap) {
  const alive = state.monsters.filter((o) => !o.dead && o.kind === kind).length;
  const n = Math.min(count, cap - alive);
  for (let i = 0; i < n; i++) {
    const a = (i / Math.max(1, n)) * Math.PI * 2 + state.time;
    const child = makeMonster(state, kind, m.x + Math.cos(a) * (m.half + 14), m.y + Math.sin(a) * (m.half + 14));
    child.awake = true;
    state.monsters.push(child);
  }
}
