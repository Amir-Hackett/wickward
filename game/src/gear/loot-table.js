// What a room leaves on its floor: forged gear (60%), or something to use up: a spare wick (15%),
// flash powder (34%) or a tallow lump.
import { forgeGear } from './forge-gear.js';
import { makeConsumable } from './consumables.js';

export function rollLoot(rng, floorNo, hint) {
  const gear = hint === 'gear' ? true : hint === 'use' ? false : rng.chance(0.6);
  if (gear) return forgeGear(rng, floorNo);
  return makeConsumable(rng.chance(0.15) ? 'sparewick' : rng.chance(0.4) ? 'flash' : 'tallow');
}

/** Drippings: the wax a snuffed monster leaves, spent at the stair shrine. */
export const makeDrippings = (amount) => ({ slot: 'drip', amount, name: `${amount} drippings` });
