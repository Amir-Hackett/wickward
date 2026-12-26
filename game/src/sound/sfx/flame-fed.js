// The flame fed, or a piece of gear put on: a warm swell.
import { tone } from '../audio-bus.js';

export function playFlameFed(a) {
  tone(a, { type: 'sine', freq: 392, to: 523, dur: 0.35, gain: 0.12, attack: 0.08 });
  tone(a, { type: 'sine', freq: 784, to: 1046, dur: 0.3, gain: 0.03, attack: 0.08, delay: 0.04 });
}
