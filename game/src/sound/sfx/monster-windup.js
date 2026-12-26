// A monster gathering itself to strike: a rising, uneasy drone.
import { tone } from '../audio-bus.js';

export const playMonsterWindup = (a) => tone(a, { type: 'sawtooth', freq: 110, to: 220, dur: 0.35, gain: 0.05, attack: 0.1 });
