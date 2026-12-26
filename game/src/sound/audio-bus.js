// The one audio graph: woken by the first key or click, quiet by default, muted with M. Sound
// effects and the music each have their own gain under the master.
let audio = null;
let muted = false;

/** A small random pitch spread, so a sound heard twenty times in a fight never comes out the same twice. */
export const vary = (spread = 0.06) => 1 + (Math.random() * 2 - 1) * spread;

export function wakeAudio() {
  if (audio) {
    if (audio.ctx.state === 'suspended') audio.ctx.resume();
    return audio;
  }
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.6;
  master.connect(ctx.destination);
  const sfx = ctx.createGain();
  sfx.gain.value = 0.5;
  sfx.connect(master);
  const music = ctx.createGain();
  music.gain.value = 0.22;
  music.connect(master);
  audio = { ctx, master, sfx, music };
  return audio;
}

export const getAudio = () => audio;

export function toggleMute() {
  muted = !muted;
  if (audio) audio.master.gain.setTargetAtTime(muted ? 0 : 0.6, audio.ctx.currentTime, 0.05);
  return muted;
}

/** A shaped tone: oscillator type, a pitch glide, an envelope. */
export function tone(a, { type = 'sine', freq, to = freq, dur = 0.2, gain = 0.3, attack = 0.005, delay = 0, out = a.sfx }) {
  const t = a.ctx.currentTime + delay;
  const o = a.ctx.createOscillator();
  const g = a.ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + dur + 0.05);
}

let noiseBuffer = null;

/** A burst of filtered noise: breath, wind, crackle. */
export function noise(a, { dur = 0.2, gain = 0.3, filter = 'bandpass', freq = 1200, to = freq, q = 1, attack = 0.01, delay = 0, out = a.sfx }) {
  if (!noiseBuffer) {
    noiseBuffer = a.ctx.createBuffer(1, a.ctx.sampleRate, a.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let seed = 12345;
    for (let i = 0; i < data.length; i++) { seed = (seed * 1103515245 + 12345) >>> 0; data[i] = seed / 2147483648 - 1; }
  }
  const t = a.ctx.currentTime + delay;
  const src = a.ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const f = a.ctx.createBiquadFilter();
  f.type = filter;
  f.Q.value = q;
  f.frequency.setValueAtTime(freq, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
  const g = a.ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(out);
  src.start(t);
  src.stop(t + dur + 0.05);
}
