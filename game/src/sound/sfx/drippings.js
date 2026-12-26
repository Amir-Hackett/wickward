// Drippings gathered: a wet little plip.
import { tone } from '../audio-bus.js';

export const playDrippings = (a) => tone(a, { type: 'sine', freq: 1200, to: 600, dur: 0.08, gain: 0.08 });
