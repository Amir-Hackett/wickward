// A spark flicked from the wick: a tiny crack and a whistle.
import { noise, tone } from '../audio-bus.js';

export function playSpark(a) {
  noise(a, { dur: 0.05, gain: 0.3, filter: 'highpass', freq: 4000 });
  tone(a, { type: 'sine', freq: 1800, to: 900, dur: 0.18, gain: 0.07 });
}
