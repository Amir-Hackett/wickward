// A door swings open and the cold comes through: a creak, then a long low wind.
import { noise, tone, vary } from '../audio-bus.js';

export function playDoorDraught(a) {
  const creak = 90 * vary(0.15);
  tone(a, { type: 'square', freq: creak, to: creak * 1.55, dur: 0.18, gain: 0.05 });
  noise(a, { dur: 0.9, gain: 0.22, freq: 400, to: 900, q: 0.8, attack: 0.15, delay: 0.08 });
}
