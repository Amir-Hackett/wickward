// Guttering: under 22% of its flame, Wick slows to 82% speed and its light shudders.
export const GUTTER_SHARE = 0.22;
export const GUTTER_SLOW = 0.82;

export const isGuttering = (hero) => hero.flame < hero.maxFlame * GUTTER_SHARE;
export const gutterSpeedMul = (hero) => (isGuttering(hero) ? GUTTER_SLOW : 1);
