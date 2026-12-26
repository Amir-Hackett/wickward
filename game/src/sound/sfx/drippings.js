// Drippings gathered: a wet little plip.
import { tone, vary } from '../audio-bus.js';

export function playDrippings(a) {
  const p = vary(0.15);
  tone(a, { type: 'sine', freq: 1200 * p, to: 600 * p, dur: 0.08, gain: 0.08 });
}
