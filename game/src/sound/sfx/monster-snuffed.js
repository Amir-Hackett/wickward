// A monster snuffed: the soft puff of a flame pinched out.
import { noise, tone } from '../audio-bus.js';

export function playMonsterSnuffed(a) {
  noise(a, { dur: 0.22, gain: 0.25, filter: 'lowpass', freq: 1500, to: 200 });
  tone(a, { type: 'sine', freq: 660, to: 330, dur: 0.15, gain: 0.06 });
}
