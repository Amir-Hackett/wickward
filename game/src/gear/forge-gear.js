// Forges a piece of gear from parts: a base for its slot, a wax and a quirk. Deeper floors forge
// rarer waxes and more quirks. Every combination is a real piece the game can drop.
import { WICK_BASES } from './wick-bases.js';
import { COAT_BASES } from './coat-bases.js';
import { CHIMNEY_BASES } from './chimney-bases.js';
import { CHARM_BASES } from './charm-bases.js';
import { WAX_MATERIALS } from './wax-materials.js';
import { QUIRKS } from './quirks.js';

export const GEAR_SLOTS = { wick: WICK_BASES, coat: COAT_BASES, chimney: CHIMNEY_BASES, charm: CHARM_BASES };
export const GEAR_SLOT_NAMES = ['wick', 'coat', 'chimney', 'charm'];

/** How many distinct pieces the forge can make: every base of every slot, times waxes, times quirks. */
export const FORGEABLE_COUNT =
  (WICK_BASES.length + COAT_BASES.length + CHIMNEY_BASES.length + CHARM_BASES.length) * WAX_MATERIALS.length * QUIRKS.length;

export function makeGear(slot, baseKey, materialKey, quirkKey) {
  const base = GEAR_SLOTS[slot].find((b) => b.key === baseKey);
  const material = WAX_MATERIALS.find((m) => m.key === materialKey);
  const quirk = QUIRKS.find((q) => q.key === quirkKey);
  const name = `${material.name} ${base.name}${quirk.suffix ? ` ${quirk.suffix}` : ''}`;
  return { slot, base: base.key, material: material.key, quirk: quirk.key, name, short: base.name, parts: [base.mods, material.mods, quirk.mods] };
}

/** A random piece for a floor: deeper floors open rarer waxes and roll quirks more often. */
export function forgeGear(rng, floorNo, slot = rng.pick(GEAR_SLOT_NAMES)) {
  const base = rng.pick(GEAR_SLOTS[slot]);
  const waxes = WAX_MATERIALS.filter((m) => m.depth <= floorNo + 1);
  const material = rng.chance(0.35 + floorNo * 0.08) ? rng.pick(waxes) : WAX_MATERIALS[0];
  const quirks = QUIRKS.slice(1).filter((q) => q.depth <= floorNo);
  const quirk = rng.chance(0.2 + floorNo * 0.1) ? rng.pick(quirks) : QUIRKS[0];
  return makeGear(slot, base.key, material.key, quirk.key);
}
