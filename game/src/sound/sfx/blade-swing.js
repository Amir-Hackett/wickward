// The wick blade's swish: a quick breath of air rising in pitch.
import { noise } from '../audio-bus.js';

export const playBladeSwing = (a) => noise(a, { dur: 0.14, gain: 0.25, freq: 700, to: 2600, q: 1.4 });
