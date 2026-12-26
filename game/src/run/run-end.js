// How a descent ends: snuffed out on some floor by something, or the Last Wick lit at the bottom.
import { addFx } from '../render/fx-queue.js';

/** Seconds the last moment holds on screen (the flame going out, or the Last Wick catching) before results. */
export const END_DELAY = 1.6;

export function snuffOut(state, cause) {
  if (state.over) return;
  state.over = { won: false, t: 0 };
  state.log.cause = cause;
  state.log.diedOn = state.floor.number;
  state.log.time = state.time;
  state.events.push('snuffed-out');
}

export function lightTheLastWick(state) {
  if (!state.bossDown) {
    addFx(state, { type: 'text', x: state.floor.stairs.x, y: state.floor.stairs.y - 24, text: 'The Hollow Bell still hangs', color: '#ff9a7a', life: 1.2 });
    return false;
  }
  state.over = { won: true, t: 0 };
  state.floor.altarLit = true;
  state.log.won = true;
  state.log.time = state.time;
  state.events.push('last-wick');
  return true;
}

export function advanceRunEnd(state, dt) {
  if (!state.over) return;
  state.over.t += dt;
  if (state.over.t >= END_DELAY && state.screen === 'play') state.screen = 'results';
}
