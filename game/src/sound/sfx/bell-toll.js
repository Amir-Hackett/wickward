// The brass bells: a heavy toll made of inharmonic partials, for a snuffer's slam and the Hollow Bell.
import { tone, vary } from '../audio-bus.js';

export function playBellToll(a, size = 1) {
  const base = (98 / size) * vary(0.02);
  for (const [ratio, g] of [[1, 0.22], [2.4, 0.1], [3.9, 0.06], [5.4, 0.03]]) {
    tone(a, { type: 'sine', freq: base * ratio, to: base * ratio * 0.99, dur: 1.6 * size, gain: g, attack: 0.004 });
  }
}
