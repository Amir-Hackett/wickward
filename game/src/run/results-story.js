// This descent told back: how it ended and where, floor by floor what was opened and left dark,
// what was snuffed, what was found and what was bought.
import { LAST_FLOOR } from '../core/tuning.js';

/** How many of the latest finds are named; the rest are counted. */
const FOUND_SHOWN = 3;

/** Seconds as m:ss. */
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

export function resultsStory(state) {
  const log = state.log;
  const headline = log.won
    ? `The Last Wick burns. All ${LAST_FLOOR} floors, in ${clock(log.time)}.`
    : `Snuffed by ${log.cause} on floor ${log.diedOn}, ${state.floor.theme.name}, after ${clock(log.time)}.`;
  const floors = Object.entries(log.floors).map(([n, f]) => ({ n: Number(n), name: f.name, entered: f.entered, rooms: f.rooms }));
  const entered = floors.reduce((s, f) => s + f.entered, 0);
  const rooms = floors.reduce((s, f) => s + f.rooms, 0);
  // A guardian is named as one ("the Moth Queen"), the rest are counted ("5 Mothlings").
  const kills = Object.entries(log.kills).sort((a, b) => b[1] - a[1]).map(([k, n]) => (k.startsWith('The ') ? `t${k.slice(1)}` : `${n} ${k}${n > 1 ? 's' : ''}`));
  return {
    headline,
    floors,
    lines: [
      `Rooms opened ${entered} · left dark and unopened ${rooms - entered}`,
      `Doors opened ${log.doorsOpened} · seals melted ${log.sealsMelted} · sconces lit ${log.sconcesLit} (blown out ${log.sconcesBlown})`,
      `Flared for ${Math.round(log.flareSeconds)}s · drippings gathered ${log.drippingsEarned}`,
      `Snuffed: ${kills.length ? kills.join(', ') : 'nothing'}`,
      `Found: ${log.gearFound.length ? log.gearFound.slice(-FOUND_SHOWN).join(', ') : 'nothing'}${log.gearFound.length > FOUND_SHOWN ? ` and ${log.gearFound.length - FOUND_SHOWN} more` : ''}`,
      `Shrine: ${log.boonsTaken.length ? log.boonsTaken.join(', ') : 'nothing bought'}`,
    ],
  };
}
