// Sets a room's traps on free floor tiles, each starting at its own point in its beat so a hall of
// vents breathes in turn, not all at once.
import { TRAP_KINDS } from './trap-kinds.js';

export function placeTraps(rng, floor, r, wanted, freeSpot, taken) {
  for (const [kind, count] of Object.entries(wanted)) {
    for (let i = 0; i < count; i++) {
      const spot = freeSpot(rng, floor, r, taken);
      if (spot === null) break;
      // Starting counts spread from 30% to 100% of the beat, so the first breath is never at once.
      const period = TRAP_KINDS[kind].period;
      floor.traps.push({ kind, roomId: r.id, x: spot.x, y: spot.y, timer: period * (0.3 + 0.7 * (i / Math.max(1, count))), arming: false, fired: 0 });
    }
  }
}
