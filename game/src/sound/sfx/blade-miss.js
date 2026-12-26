// The blade passing through a shade in the dark: a hollow, falling whisper.
import { noise } from '../audio-bus.js';

export const playBladeMiss = (a) => noise(a, { dur: 0.3, gain: 0.18, freq: 900, to: 200, q: 6 });
