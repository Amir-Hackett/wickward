// A monster's blow falling: a dull slap.
import { noise } from '../audio-bus.js';

export const playMonsterStrike = (a) => noise(a, { dur: 0.12, gain: 0.2, filter: 'lowpass', freq: 900, to: 200 });
