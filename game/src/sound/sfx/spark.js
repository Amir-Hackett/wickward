// A spark flicked from the wick: a tiny crack and a whistle.
import { noise, tone, vary } from '../audio-bus.js';

export function playSpark(a) {
  const p = vary(0.1);
  noise(a, { dur: 0.05, gain: 0.3, filter: 'highpass', freq: 4000 });
  tone(a, { type: 'sine', freq: 1800 * p, to: 900 * p, dur: 0.18, gain: 0.07 });
}
