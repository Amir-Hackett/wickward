// The cellars' traps. Each breathes on its own beat: it marks the ground for `windup` seconds, then
// fires over a ring of radius r. A vent breathes cold (a chimney shields it) and blows out sconces it
// reaches; a drip lets fall hot wax; a soot puff slows; an ember grate burns but relights sconces.
// Damage grows with the floor.
export const TRAP_KINDS = {
  vent: { name: 'a breathing vent', r: 46, period: 4.2, windup: 1.1, base: 4, perFloor: 1, draught: true, push: 220 },
  drip: { name: 'a hot drip', r: 24, period: 2.6, windup: 0.7, base: 3, perFloor: 1, draught: false, push: 120 },
  // A soot puff hardly burns, but clogs the wick: Wick walks at half pace for `slow` seconds.
  soot: { name: 'a soot puff', r: 38, period: 3.4, windup: 0.9, base: 1, perFloor: 0.5, draught: false, push: 60, slow: 1.6 },
  // An ember grate burns hard, but its sparks relight any cold sconce within `kindles` px of its ring.
  ember: { name: 'an ember grate', r: 34, period: 5, windup: 1.2, base: 6, perFloor: 1, draught: false, push: 160, kindles: 60 },
};

/** Counted from the table, for the totals strip. */
export const TRAP_KIND_COUNT = Object.keys(TRAP_KINDS).length;
