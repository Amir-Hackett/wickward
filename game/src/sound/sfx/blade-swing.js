// The wick blade's swish: a quick breath of air rising in pitch.
import { noise, vary } from '../audio-bus.js';

export function playBladeSwing(a) {
  const p = vary(0.12);
  noise(a, { dur: 0.14, gain: 0.25, freq: 700 * p, to: 2600 * p, q: 1.4 });
}
