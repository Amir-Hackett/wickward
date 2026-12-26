// The other way down. Beside every stair shrine a cold shaft drops straight to the next floor: its
// walls are crusted with old drippings to scrape on the way, but it passes the shrine by, and the floor
// it lands on has every sconce cold and more monsters awake to the draught.
import { descend } from './descend.js';

/** The shaft pays 20 drippings plus 5 a floor, and adds 6 monster points to the floor below. */
export const COLD_SHAFT = { drippingsBase: 20, drippingsPerFloor: 5, budget: 6 };

export const shaftDrippings = (floorNo) => COLD_SHAFT.drippingsBase + COLD_SHAFT.drippingsPerFloor * floorNo;

export function takeColdShaft(state) {
  state.hero.drippings += shaftDrippings(state.floor.number);
  state.extraBudget += COLD_SHAFT.budget;
  state.coldBelow = true;
  state.log.shaftsTaken = (state.log.shaftsTaken ?? 0) + 1;
  state.shrine = null;
  descend(state);
}
