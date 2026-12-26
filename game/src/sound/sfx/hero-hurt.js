// Wick is hit: the flame gutters with a hiss and a low drop.
import { noise, tone } from '../audio-bus.js';

export function playHeroHurt(a) {
  noise(a, { dur: 0.25, gain: 0.3, filter: 'lowpass', freq: 3000, to: 400 });
  tone(a, { type: 'sawtooth', freq: 220, to: 90, dur: 0.2, gain: 0.12 });
}
