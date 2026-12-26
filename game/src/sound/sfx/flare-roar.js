// Wick flares: a quick roar of a flame drawn tall.
import { noise, tone } from '../audio-bus.js';

export function playFlareRoar(a) {
  noise(a, { dur: 0.45, gain: 0.22, filter: 'lowpass', freq: 400, to: 3000, attack: 0.06 });
  tone(a, { type: 'sawtooth', freq: 55, to: 82, dur: 0.4, gain: 0.04, attack: 0.08 });
}
