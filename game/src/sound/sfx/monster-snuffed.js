// A monster snuffed: the soft puff of a flame pinched out.
import { noise, tone, vary } from '../audio-bus.js';

export function playMonsterSnuffed(a) {
  const p = vary(0.1);
  noise(a, { dur: 0.22, gain: 0.25, filter: 'lowpass', freq: 1500 * p, to: 200 });
  tone(a, { type: 'sine', freq: 660 * p, to: 330 * p, dur: 0.15, gain: 0.06 });
}
