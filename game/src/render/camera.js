// The view follows Wick, kept centred, shaken a little by heavy blows.
import { VIEW_W, VIEW_H, TILE, ZOOM } from '../core/tuning.js';
import { clamp } from '../core/geometry.js';

const MARGIN = 120;
const W = VIEW_W / ZOOM;
const H = VIEW_H / ZOOM;

/** The top-left corner of the view in world units; the world is drawn scaled by ZOOM from there. */
export function cameraFor(state) {
  const f = state.floor;
  const h = state.hero;
  const shake = state.shake > 0 ? Math.sin(state.time * 90) * state.shake * 0.5 : 0;
  return {
    x: clamp(h.x - W / 2, -MARGIN, f.w * TILE - W + MARGIN) + shake,
    y: clamp(h.y - H / 2 + 8, -MARGIN, f.h * TILE - H + MARGIN) - shake * 0.5,
  };
}
