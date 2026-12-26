// What one flare bought and what it cost, kept in the flame's own three terms: flame burned, foes
// felled, and the light and blade left afterwards. The caption over the room reads from this.
import { flameRadius, bladeEdge } from './flame-is-life.js';
import { FLARE } from './flare.js';

/** How long the last flare's account stays on screen after the flare ends, in seconds. */
export const LEDGER_SHOWS = 4.5;

const restingRadius = (state) => flameRadius({ ...state.hero, flaring: false }, state.stats, FLARE.radiusMul);
const killsSoFar = (log) => ({ ...log.kills });

/** Kills since `before`, by name, from the run log's tally. */
function felledSince(log, before) {
  const out = {};
  for (const [name, n] of Object.entries(log.kills)) if (n > (before[name] ?? 0)) out[name] = n - (before[name] ?? 0);
  return out;
}

function account(state, open) {
  const felled = felledSince(state.log, open.kills);
  return {
    seconds: open.t,
    burned: open.burned,
    felled,
    felledCount: Object.values(felled).reduce((a, b) => a + b, 0),
    flameFrom: open.flame,
    flameTo: state.hero.flame,
    lightFrom: open.radius,
    lightTo: restingRadius(state),
    edgeFrom: open.edge,
    edgeTo: bladeEdge(state.hero),
  };
}

/** Called once a step, after Wick has burned and cut: opens an account when a flare starts, adds the
 *  flare's own drain to it while it burns, and closes it when the flare goes out. */
export function keepFlareLedger(state, dt) {
  const h = state.hero;
  const L = (state.flareLedger ??= { open: null, last: null, age: 0, floor: state.floor.number });
  // A new floor starts a clean account: last floor's flare is not this room's story.
  if (L.floor !== state.floor.number) { L.open = null; L.last = null; L.floor = state.floor.number; }
  L.age += dt;
  if (h.flaring && !L.open) {
    const drain = FLARE.drainPerSecond * state.stats.flareDrainMul * dt;
    L.open = { t: 0, burned: 0, flame: h.flame + drain, radius: restingRadius(state), edge: bladeEdge({ ...h, flame: h.flame + drain }), kills: killsSoFar(state.log) };
  }
  if (L.open && h.flaring) {
    L.open.t += dt;
    L.open.burned += FLARE.drainPerSecond * state.stats.flareDrainMul * dt;
  }
  if (L.open && !h.flaring) {
    L.last = account(state, L.open);
    L.open = null;
    L.age = 0;
  }
}

/** The account to show now: the flare burning (live), or the one just ended, or nothing. */
export function flareAccount(state) {
  const L = state.flareLedger;
  if (!L) return null;
  if (L.open) return { ...account(state, L.open), live: true };
  if (L.last && L.age < LEDGER_SHOWS) return { ...L.last, live: false, age: L.age };
  return null;
}
