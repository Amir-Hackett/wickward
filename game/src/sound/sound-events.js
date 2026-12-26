// Which sound answers which event in the dungeon, each held back from repeating too fast.
import { getAudio } from './audio-bus.js';
import { playBladeSwing } from './sfx/blade-swing.js';
import { playBladeHit } from './sfx/blade-hit.js';
import { playBladeMiss } from './sfx/blade-miss.js';
import { playHeroHurt } from './sfx/hero-hurt.js';
import { playDoorDraught } from './sfx/door-draught.js';
import { playSealMelt } from './sfx/seal-melt.js';
import { playSconceLit } from './sfx/sconce-lit.js';
import { playSpark } from './sfx/spark.js';
import { playPickup } from './sfx/pickup.js';
import { playDrippings } from './sfx/drippings.js';
import { playMonsterWindup } from './sfx/monster-windup.js';
import { playMonsterStrike } from './sfx/monster-strike.js';
import { playBellToll } from './sfx/bell-toll.js';
import { playMonsterSnuffed } from './sfx/monster-snuffed.js';
import { playSnuffedOut } from './sfx/snuffed-out.js';
import { playLastWick } from './sfx/last-wick.js';
import { playStairsDown } from './sfx/stairs-down.js';
import { playFlameFed } from './sfx/flame-fed.js';
import { playFlashPowder } from './sfx/flash-powder.js';
import { playFlareRoar } from './sfx/flare-roar.js';

export const SOUND_FOR = {
  swing: playBladeSwing,
  'blade-hit': playBladeHit,
  miss: playBladeMiss,
  'hero-hurt': playHeroHurt,
  'door-draught': playDoorDraught,
  'seal-melt': playSealMelt,
  'sconce-lit': playSconceLit,
  spark: playSpark,
  pickup: playPickup,
  drippings: playDrippings,
  windup: playMonsterWindup,
  'bell-windup': playMonsterWindup,
  strike: playMonsterStrike,
  'bell-slam': (a) => playBellToll(a, 1),
  'bell-cracks': (a) => playBellToll(a, 2),
  'guardian-falls': (a) => { playBellToll(a, 1); playMonsterSnuffed(a); },
  snuffed: playMonsterSnuffed,
  'snuffed-out': playSnuffedOut,
  'last-wick': playLastWick,
  stairs: playStairsDown,
  feed: playFlameFed,
  equip: playFlameFed,
  flash: playFlashPowder,
  'flare-on': playFlareRoar,
};

const lastPlayed = new Map();

export function playEvents(events) {
  const a = getAudio();
  // A suspended context would queue every sound and play them all at once on waking.
  if (!a || a.ctx.state !== 'running') return;
  const now = a.ctx.currentTime;
  for (const e of events) {
    const play = SOUND_FOR[e];
    if (!play || now - (lastPlayed.get(e) ?? -1) < 0.06) continue;
    lastPlayed.set(e, now);
    play(a);
  }
}
