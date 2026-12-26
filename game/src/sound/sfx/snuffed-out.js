// Wick goes out: a long breath, and a falling minor third.
import { noise, tone } from '../audio-bus.js';

export function playSnuffedOut(a) {
  noise(a, { dur: 1.2, gain: 0.25, filter: 'lowpass', freq: 2000, to: 120, attack: 0.05 });
  tone(a, { type: 'triangle', freq: 330, dur: 0.8, gain: 0.12, delay: 0.3 });
  tone(a, { type: 'triangle', freq: 277, dur: 1.4, gain: 0.12, delay: 0.8 });
  tone(a, { type: 'sine', freq: 69, dur: 2, gain: 0.08, attack: 0.3, delay: 0.8 });
}
