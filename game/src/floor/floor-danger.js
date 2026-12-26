// How hard each floor is. Deeper floors are harder in kind (a new monster joins on every floor, fewer
// sconces already burn, draughts bite harder) and in numbers (more monster points, tougher, stronger).
import { LAST_FLOOR } from '../core/tuning.js';

export const NEW_ON_FLOOR = {
  1: ['mothling', 'waxling', 'tallowrat'],
  2: ['sootcrawler', 'wickspider'],
  3: ['shade', 'tallowbrute'],
  4: ['wisp', 'cinderimp'],
  5: ['snuffer', 'smokewraith'],
  6: ['hollowbell', 'belfrybat', 'gargoyle', 'wickleech'],
};

/** Guardians are placed by hand by the stairs, never bought from the floor's budget. */
const GUARDIANS = ['mothqueen', 'cisternmaw', 'curator', 'galewarden', 'kilnheart', 'hollowbell'];

/** What each floor asks of Wick, in one plain line. */
export const FLOOR_ASKS = {
  1: 'Find the way down. Moths swarm to a bright flame.',
  2: 'Soot crawlers dim your glass. Keep your light.',
  3: 'Shades cannot be cut in the dark. Light the sconces.',
  4: 'Wisps gust from afar. Wear glass.',
  5: 'Snuffer bells drop hard. Step out of the red ring.',
  6: 'Crack the Hollow Bell, then light the Last Wick.',
};

export function floorDanger(n) {
  const kinds = [];
  for (let f = 1; f <= n; f++) for (const k of NEW_ON_FLOOR[f] ?? []) if (!GUARDIANS.includes(k)) kinds.push(k);
  return {
    floor: n,
    rooms: 9 + Math.min(n, 5),
    budget: 10 + n * 6,
    hpMul: 1 + 0.2 * (n - 1),
    dmgMul: 1 + 0.14 * (n - 1),
    draught: [0, 2, 3, 4, 6, 7, 8][Math.min(n, LAST_FLOOR)],
    sealCost: 8 + n * 2,
    litShare: Math.max(0, 0.6 - 0.12 * (n - 1)),
    kinds,
    boss: n === LAST_FLOOR,
  };
}

/** One number that must grow floor on floor: monster points times toughness and bite, draughts, darkness. */
export function dangerMeasure(d) {
  return d.budget * d.hpMul * d.dmgMul * (1 + d.draught / 10) * (1.6 - d.litShare) * (1 + d.kinds.length / 6);
}
