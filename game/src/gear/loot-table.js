// What a room leaves on its floor: forged gear, or something to use up.
import { forgeGear } from './forge-gear.js';
import { makeConsumable } from './consumables.js';

export function rollLoot(rng, floorNo, hint) {
  const gear = hint === 'gear' ? true : hint === 'use' ? false : rng.chance(0.6);
  if (gear) return forgeGear(rng, floorNo);
  return makeConsumable(rng.chance(0.15) ? 'sparewick' : rng.chance(0.4) ? 'flash' : 'tallow');
}

/** Drippings: the wax a snuffed monster leaves, spent at the stair shrine. */
export const makeDrippings = (amount) => ({ slot: 'drip', amount, name: `${amount} drippings` });
