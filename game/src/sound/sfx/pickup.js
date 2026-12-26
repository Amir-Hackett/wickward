// Something taken into the pack: two rising notes.
import { tone } from '../audio-bus.js';

export function playPickup(a) {
  tone(a, { type: 'triangle', freq: 523, dur: 0.12, gain: 0.15 });
  tone(a, { type: 'triangle', freq: 784, dur: 0.18, gain: 0.15, delay: 0.08 });
  tone(a, { type: 'sine', freq: 1568, dur: 0.22, gain: 0.03, delay: 0.08 });
}
