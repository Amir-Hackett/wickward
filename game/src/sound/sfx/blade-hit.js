// A cut that lands: a soft thud under a hot crackle.
import { noise, tone, vary } from '../audio-bus.js';

export function playBladeHit(a) {
  const p = vary(0.1);
  tone(a, { type: 'triangle', freq: 180 * p, to: 70 * p, dur: 0.12, gain: 0.35 });
  noise(a, { dur: 0.09, gain: 0.25, filter: 'highpass', freq: 2500 * p });
}
