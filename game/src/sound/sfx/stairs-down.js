// Footfalls down a stone stair, each lower and further.
import { noise, tone } from '../audio-bus.js';

export function playStairsDown(a) {
  for (let i = 0; i < 5; i++) {
    tone(a, { type: 'triangle', freq: 160 - i * 18, dur: 0.1, gain: 0.12 - i * 0.02, delay: i * 0.16 });
    noise(a, { dur: 0.05, gain: 0.06 - i * 0.01, filter: 'lowpass', freq: 900, delay: i * 0.16 });
  }
}
