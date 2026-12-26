// Flash powder going off: a bright bang with a long tail.
import { noise } from '../audio-bus.js';

export function playFlashPowder(a) {
  noise(a, { dur: 0.6, gain: 0.4, filter: 'lowpass', freq: 6000, to: 300 });
  noise(a, { dur: 0.08, gain: 0.3, filter: 'highpass', freq: 5000 });
}
