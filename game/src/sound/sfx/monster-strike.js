// A monster's blow falling: a dull slap.
import { noise, vary } from '../audio-bus.js';

export function playMonsterStrike(a) {
  const p = vary(0.12);
  noise(a, { dur: 0.12, gain: 0.2, filter: 'lowpass', freq: 900 * p, to: 200 * p });
}
