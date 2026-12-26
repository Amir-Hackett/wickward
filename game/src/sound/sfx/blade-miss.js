// The blade passing through a shade in the dark: a hollow, falling whisper.
import { noise, vary } from '../audio-bus.js';

export function playBladeMiss(a) {
  const p = vary();
  noise(a, { dur: 0.3, gain: 0.18, freq: 900 * p, to: 200 * p, q: 6 });
}
