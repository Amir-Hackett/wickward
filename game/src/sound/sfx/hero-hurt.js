// Wick is hit: the flame gutters with a hiss and a low drop.
import { noise, tone, vary } from '../audio-bus.js';

export function playHeroHurt(a) {
  const p = vary(0.08);
  noise(a, { dur: 0.25, gain: 0.3, filter: 'lowpass', freq: 3000 * p, to: 400 });
  tone(a, { type: 'sawtooth', freq: 220 * p, to: 90 * p, dur: 0.2, gain: 0.12 });
}
