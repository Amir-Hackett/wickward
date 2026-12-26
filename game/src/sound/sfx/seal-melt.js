// A wax seal giving way: a sizzle and a soft pop.
import { noise, tone } from '../audio-bus.js';

export function playSealMelt(a) {
  noise(a, { dur: 0.6, gain: 0.2, filter: 'highpass', freq: 3500, to: 1800 });
  tone(a, { type: 'sine', freq: 300, to: 600, dur: 0.12, gain: 0.2, delay: 0.5 });
  tone(a, { type: 'triangle', freq: 150, to: 110, dur: 0.4, gain: 0.08, delay: 0.55 });
}
