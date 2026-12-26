// The stair shrine between floors: three offers drawn from the boons, one may be bought with
// drippings, then Wick goes down. The offers come from the run's own stream, so a seed always meets
// the same shrines.
import { PACK_SIZE } from '../core/tuning.js';
import { SHRINE_BOONS } from './shrine-boons.js';
import { descend } from './descend.js';

export function openShrine(state) {
  const pool = SHRINE_BOONS.slice();
  const offers = [];
  while (offers.length < 3) offers.push(pool.splice(Math.floor(state.rng.next() * pool.length), 1)[0]);
  state.shrine = { offers };
  state.screen = 'shrine';
  state.events.push('stairs');
  return true;
}

export const canTake = (state, boon) => state.hero.drippings >= boon.price && (boon.key !== 'lumps' || state.hero.pack.length <= PACK_SIZE - 2);

/** Takes offer `index` (or none, with -1) and goes down. */
export function leaveShrine(state, index) {
  const boon = state.shrine?.offers[index];
  if (boon && canTake(state, boon)) {
    state.hero.drippings -= boon.price;
    boon.apply(state);
    state.log.boonsTaken.push(boon.name);
  }
  state.shrine = null;
  descend(state);
}
