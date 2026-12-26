// The tunes, written for Wickward: a slow candle-lullaby in D dorian, eight eighth-notes to a bar.
// Numbers are semitones above D4 (null is a rest); roots are semitones above D2, one per bar.
export const TEMPO = 72;
export const EIGHTH = 60 / TEMPO / 2;
export const BAR = EIGHTH * 8;
export const D4 = 293.66;
export const D2 = 73.42;

export const hz = (base, semis) => base * 2 ** (semis / 12);

/** Four bars that rock like a flame in still air. */
export const LULLABY = [
  [0, null, 3, null, 7, null, 5, 3],
  [2, null, null, 0, null, null, -2, null],
  [0, null, 3, null, 7, null, 10, 9],
  [7, null, 5, null, 3, 2, 0, null],
];

/** The chord under each bar: D minor, C, D minor, G. */
export const ROOTS = [0, -2, 0, 5];

/** A restless climb for when something is awake and near. */
export const STIR = [0, 3, 7, 3, 10, 7, 3, 7];

/** The bell's own figure under the Hollow Bell: a falling fourth, struck twice a bar. */
export const TOLL = [7, null, null, null, 0, null, null, null];

/** A descent that ends won: rising to the major and resting there. */
export const RESOLVE_WON = [0, 4, 7, 9, 12, 16, 19, 24];

/** A descent that ends snuffed: a slow fall to the low D, minor all the way. */
export const RESOLVE_LOST = [10, 7, 5, 3, 2, 0, -5, -12];
