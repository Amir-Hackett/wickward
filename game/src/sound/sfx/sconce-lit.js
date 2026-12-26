// A sconce catching: a breathy whump and a bright little chime.
import { noise, tone } from '../audio-bus.js';

export function playSconceLit(a) {
  noise(a, { dur: 0.35, gain: 0.25, filter: 'lowpass', freq: 600, to: 2400, attack: 0.04 });
  tone(a, { type: 'sine', freq: 880, dur: 0.5, gain: 0.08, delay: 0.05 });
  tone(a, { type: 'sine', freq: 1318, dur: 0.6, gain: 0.05, delay: 0.1 });
  noise(a, { dur: 0.8, gain: 0.04, filter: 'bandpass', freq: 5000, q: 3, attack: 0.2, delay: 0.2 });
}
