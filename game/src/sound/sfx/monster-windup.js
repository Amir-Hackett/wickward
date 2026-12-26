// A monster gathering itself to strike: a rising, uneasy drone.
import { tone, vary } from '../audio-bus.js';

export function playMonsterWindup(a) {
  const p = vary(0.08);
  tone(a, { type: 'sawtooth', freq: 110 * p, to: 220 * p, dur: 0.35, gain: 0.05, attack: 0.1 });
}
