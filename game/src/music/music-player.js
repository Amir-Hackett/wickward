// Plays the music a little ahead of time, one eighth-note at a time, in layers chosen by the mood:
// the lullaby and pad always, a stirring arpeggio and heartbeat when danger is near, the bell's toll
// under the Hollow Bell. The two endings are one-shot cues that resolve and then fall quiet.
import { EIGHTH, BAR, D4, D2, hz, LULLABY, ROOTS, STIR, TOLL, RESOLVE_WON, RESOLVE_LOST } from './motifs.js';
import { pad, pluck, pulse, chime } from './music-voices.js';

/** Seconds scheduled ahead: more than a dropped frame or two, so the tune never stumbles. */
const AHEAD = 0.3;

export function makeMusicPlayer() {
  let next = 0;
  let step = 0;
  let cuePlayed = null;
  return {
    update(a, mood, low) {
      const now = a.ctx.currentTime;
      if (mood === 'won' || mood === 'lost') {
        if (cuePlayed !== mood) playCue(a, mood, now + 0.1);
        cuePlayed = mood;
        next = 0;
        return;
      }
      cuePlayed = null;
      if (next < now) next = now + 0.05;
      while (next < now + AHEAD) {
        playStep(a, mood, step, next - now, low);
        step++;
        next += EIGHTH;
      }
    },
  };
}

function playStep(a, mood, step, at, low) {
  const bar = Math.floor(step / 8) % LULLABY.length;
  const i = step % 8;
  const quiet = mood === 'title' || mood === 'calm';
  if (i === 0) pad(a, hz(D2 * 2, ROOTS[bar]), at, BAR * 1.1, quiet ? 0.05 : 0.065);
  const note = LULLABY[bar][i];
  // Guttering thins the tune to its downbeats, the way a low flame barely moves.
  if (note !== null && (!low || i % 4 === 0)) pluck(a, hz(D4, note), at, quiet ? 0.06 : 0.08);
  if (mood === 'danger' || mood === 'boss') {
    pluck(a, hz(D4 / 2, STIR[i] + ROOTS[bar]), at, 0.035);
    if (i % 2 === 0) pulse(a, at, mood === 'boss' ? 0.14 : 0.1);
  }
  if (mood === 'boss' && TOLL[i] !== null) chime(a, hz(D4 / 2, TOLL[i]), at, 0.06);
}

function playCue(a, mood, at) {
  const notes = mood === 'won' ? RESOLVE_WON : RESOLVE_LOST;
  const gap = mood === 'won' ? 0.22 : 0.42;
  notes.forEach((n, k) => pluck(a, hz(D4, n), at - a.ctx.currentTime + k * gap, 0.09));
  pad(a, hz(D2 * 2, mood === 'won' ? 0 : -12), at - a.ctx.currentTime, 5, 0.07);
}
