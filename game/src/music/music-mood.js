// The music follows the play: a calm lullaby on the title and at the shrine, the same tune stirring
// when something awake is near, the bell's toll under the Hollow Bell, and a cue that resolves the
// ending, won or snuffed. It waits for the first key or click (the audio wakes then) and M mutes it.
import { dist } from '../core/geometry.js';
import { getAudio } from '../sound/audio-bus.js';
import { isGuttering } from '../flame/guttering.js';
import { makeMusicPlayer } from './music-player.js';
import { MONSTER_KINDS } from '../monsters/bestiary.js';

const DANGER_NEAR = 320;
const BELL_NEAR = 420;

export function musicMood(app) {
  const s = app.state;
  if (app.screen === 'title') return 'title';
  if (s.screen === 'results') return s.log.won ? 'won' : 'lost';
  if (s.screen === 'shrine' || app.paused || s.packOpen) return 'calm';
  const h = s.hero;
  let mood = 'explore';
  for (const m of s.monsters) {
    if (m.dead || !m.awake) continue;
    const d = dist(m.x, m.y, h.x, h.y);
    if (MONSTER_KINDS[m.kind].boss && d < BELL_NEAR) return 'boss';
    if (d < DANGER_NEAR) mood = 'danger';
  }
  return mood;
}

const player = makeMusicPlayer();

/** Called every frame; schedules a little music ahead whenever the audio is awake. */
export function updateMusic(app) {
  const a = getAudio();
  if (!a || a.ctx.state !== 'running') return;
  player.update(a, musicMood(app), app.screen === 'play' && isGuttering(app.state.hero));
}
