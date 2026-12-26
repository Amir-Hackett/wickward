// Wick flares: a quick roar of a flame drawn tall.
import { noise } from '../audio-bus.js';

export const playFlareRoar = (a) => noise(a, { dur: 0.45, gain: 0.22, filter: 'lowpass', freq: 400, to: 3000, attack: 0.06 });
