// The view follows Wick, leaning toward the fight when there is one, shaken a little by heavy blows.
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
  const lean = leanToFight(state);
  return {
    x: clamp(h.x + lean.x - W / 2, -MARGIN, f.w * TILE - W + MARGIN) + shake,
    y: clamp(h.y + lean.y - H / 2 + 8, -MARGIN, f.h * TILE - H + MARGIN) - shake * 0.5,
  };
}

/** In a fight the view leans part of the way toward the awake monsters close by, so Wick and what
 *  it fights share the frame. */
const LEAN_REACH = 260;
const LEAN_SHARE = 0.45;
const LEAN_MOST = 130;

function leanToFight(state) {
  const h = state.hero;
  let sx = 0;
  let sy = 0;
  let n = 0;
  for (const m of state.monsters) {
    if (m.dead || !m.awake) continue;
    const dx = m.x - h.x;
    const dy = m.y - h.y;
    if (dx * dx + dy * dy > LEAN_REACH * LEAN_REACH) continue;
    // A guardian weighs as much as a small crowd.
    const w = m.half >= 20 ? 4 : 1;
    sx += dx * w;
    sy += dy * w;
    n += w;
  }
  if (n === 0) return { x: 0, y: 0 };
  return { x: clamp((sx / n) * LEAN_SHARE, -LEAN_MOST, LEAN_MOST), y: clamp((sy / n) * LEAN_SHARE, -LEAN_MOST, LEAN_MOST) };
}
