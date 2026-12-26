// Going down the stair to the next, harder floor. Wick keeps its flame, pack, gear and boons.
import { LAST_FLOOR } from '../core/tuning.js';
import { enterFloor } from '../run/new-run.js';

export function descend(state) {
  enterFloor(state, Math.min(LAST_FLOOR, state.floor.number + 1));
  state.screen = 'play';
  state.events.push('new-floor');
}
