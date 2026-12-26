// Where the panels sit on screen this frame, so words drawn in the world (loot names, door promises)
// can keep out from under them instead of printing across a panel.
import { PACK_PANEL } from './pack-panel.js';

const ALWAYS = [
  { x: 16, y: 40, w: 344, h: 84 },     // flame
  { x: 996, y: 32, w: 276, h: 288 },   // map and floor badge
  { x: 16, y: 568, w: 332, h: 124 },   // worn gear
  { x: 420, y: 628, w: 546, h: 66 },   // pack bar
  { x: 0, y: 694, w: 1280, h: 26 },    // totals strip
  { x: 0, y: 0, w: 1280, h: 30 },      // hook line
];

export function hudBoxes(state) {
  const boxes = [...ALWAYS];
  if (state.packOpen) boxes.push(PACK_PANEL);
  else {
    boxes.push({ x: 16, y: 442, w: 332, h: 120 }); // the forecast, when it shows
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
