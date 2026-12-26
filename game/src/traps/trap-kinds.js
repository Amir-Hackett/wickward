// The cellars' traps. Each breathes on its own beat: it marks the ground for `windup` seconds, then
// fires over a ring of radius r. A vent breathes cold (a chimney shields it) and blows out sconces it
// reaches; a drip lets fall hot wax. Damage grows with the floor.
export const TRAP_KINDS = {
  vent: { name: 'a breathing vent', r: 46, period: 4.2, windup: 1.1, base: 4, perFloor: 1, draught: true, push: 220 },
  drip: { name: 'a hot drip', r: 24, period: 2.6, windup: 0.7, base: 3, perFloor: 1, draught: false, push: 120 },
};

/** Counted from the table, for the totals strip. */
export const TRAP_KIND_COUNT = Object.keys(TRAP_KINDS).length;
