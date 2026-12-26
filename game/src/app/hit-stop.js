// A blow that lands holds the world still for a few frames, so a cut feels like it struck something.
// This lives in the loop, not the simulation: the run plays out the same, only the eye gets a beat.
const HOLD = { 'blade-hit': 0.045, 'hero-hurt': 0.07, snuffed: 0.03, 'guardian-falls': 0.2, 'bell-cracks': 0.3 };

export function makeHitStop() {
  let left = 0;
  return {
    /** Notes the events of a step; the strongest one sets the hold. */
    note(events) {
      for (const e of events) left = Math.max(left, HOLD[e] ?? 0);
    },
    /** How much of this frame's time the world may use. */
    take(dt) {
      if (left <= 0) return dt;
      const used = Math.min(left, dt);
      left -= used;
      return dt - used;
    },
  };
}
