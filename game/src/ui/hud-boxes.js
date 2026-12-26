// Where the panels sit on screen this frame, so words drawn in the world (loot names, door promises)
// can keep out from under them instead of printing across a panel.
import { PACK_PANEL } from './pack-panel.js';
import { forecastStripBox } from './forecast-panel.js';

const ALWAYS = [
  { x: 16, y: 40, w: 344, h: 84 },     // flame
  { x: 1050, y: 32, w: 222, h: 148 },  // map
  { x: 870, y: 180, w: 402, h: 54 },   // floor line and its ask
  { x: 16, y: 640, w: 1248, h: 52 },   // the low band: worn gear and pack
  { x: 0, y: 694, w: 1280, h: 26 },    // totals strip
  { x: 0, y: 0, w: 1280, h: 30 },      // hook line
];

export function hudBoxes(state) {
  const boxes = [...ALWAYS];
  if (state.packOpen) boxes.push(PACK_PANEL);
  else {
    boxes.push(forecastStripBox(state, 520)); // the forecast strip under Wick, when it shows
    boxes.push({ x: 374, y: 42, w: 604, h: 86 });  // the trade caption, when it shows
  }
  return boxes;
}

/** Whether a screen-space box (centre x, top y, width, height) overlaps any panel, or leaves the
 *  screen. */
export function underPanel(boxes, cx, y, w, h) {
  const x0 = cx - w / 2;
  if (x0 < 0 || x0 + w > 1280 || y < 0 || y + h > 720) return true;
  return boxes.some((b) => x0 < b.x + b.w && x0 + w > b.x && y < b.y + b.h && y + h > b.y);
}
