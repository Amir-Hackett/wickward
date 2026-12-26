// The Last Wick catches: a rising major chord over a warm roar.
import { noise, tone } from '../audio-bus.js';

export function playLastWick(a) {
  noise(a, { dur: 2, gain: 0.2, filter: 'lowpass', freq: 300, to: 1800, attack: 0.4 });
  [262, 330, 392, 523].forEach((f, i) => tone(a, { type: 'triangle', freq: f, dur: 2.4, gain: 0.1, attack: 0.05, delay: i * 0.18 }));
  tone(a, { type: 'sine', freq: 1046, dur: 3, gain: 0.04, attack: 0.6, delay: 0.8 });
}
