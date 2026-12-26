// A cut that lands: a soft thud under a hot crackle.
import { noise, tone } from '../audio-bus.js';

export function playBladeHit(a) {
  tone(a, { type: 'triangle', freq: 180, to: 70, dur: 0.12, gain: 0.35 });
  noise(a, { dur: 0.09, gain: 0.25, filter: 'highpass', freq: 2500 });
}
