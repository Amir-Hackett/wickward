// The music's instruments, all made on the spot from oscillators and noise and sent to the music bus:
// a soft pad, a plucked wax-harp, a heartbeat pulse and a small bronze chime.
import { tone, noise } from '../sound/audio-bus.js';

export function pad(a, freq, at, dur, gain = 0.06) {
  tone(a, { type: 'sine', freq, dur, gain, attack: dur * 0.3, delay: at, out: a.music });
  tone(a, { type: 'triangle', freq: freq * 2.003, dur, gain: gain * 0.35, attack: dur * 0.35, delay: at, out: a.music });
}

export function pluck(a, freq, at, gain = 0.09) {
  tone(a, { type: 'triangle', freq, dur: 0.9, gain, attack: 0.006, delay: at, out: a.music });
  tone(a, { type: 'sine', freq: freq * 2, dur: 0.35, gain: gain * 0.3, attack: 0.004, delay: at, out: a.music });
}

export function pulse(a, at, gain = 0.12) {
  tone(a, { type: 'sine', freq: 70, to: 42, dur: 0.22, gain, attack: 0.004, delay: at, out: a.music });
  noise(a, { dur: 0.06, gain: gain * 0.3, filter: 'lowpass', freq: 500, delay: at, out: a.music });
}

export function chime(a, freq, at, gain = 0.05, dur = 2.2) {
  for (const [ratio, g] of [[1, 1], [2.76, 0.4], [5.4, 0.2]]) {
    tone(a, { type: 'sine', freq: freq * ratio, dur: dur / ratio ** 0.3, gain: gain * g, attack: 0.003, delay: at, out: a.music });
  }
}
