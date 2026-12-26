// The blade's cut, drawn from the very shape the hit test uses: a faint arc in the wind-up, a bright
// sweep while it cuts, a fading trail after.
import { swingShape } from '../combat/hit-test.js';
import { SWING_WINDUP, SWING_CUT } from '../combat/blade-swing.js';

export function drawSwing(ctx, state, cam) {
  const h = state.hero;
  const sw = h.swing;
  if (!sw) return;
  const s = swingShape(h, state.stats, sw.angle);
  const x = s.x - cam.x;
  const y = s.y - cam.y;
  const from = s.angle - s.arc / 2;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  if (sw.t < SWING_WINDUP) {
    ctx.strokeStyle = 'rgba(255,210,140,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, s.reach, from, from + s.arc);
    ctx.stroke();
  } else {
    const p = Math.min(1, (sw.t - SWING_WINDUP) / SWING_CUT);
    const fade = sw.t > SWING_WINDUP + SWING_CUT ? Math.max(0, 1 - (sw.t - SWING_WINDUP - SWING_CUT) / 0.15) : 1;
    ctx.fillStyle = h.flaring ? `rgba(255,245,200,${0.55 * fade})` : `rgba(255,190,90,${0.45 * fade})`;
    ctx.beginPath();
    ctx.arc(x, y, s.reach, from, from + s.arc * p);
    ctx.arc(x, y, s.reach * 0.4, from + s.arc * p, from, true);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = `rgba(255,250,230,${0.9 * fade})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, s.reach, from, from + s.arc * p);
    ctx.stroke();
    // The blade's leading edge, a hot point at the tip of the sweep.
    const tip = from + s.arc * p;
    ctx.fillStyle = `rgba(255,255,240,${fade})`;
    ctx.beginPath();
    ctx.arc(x + Math.cos(tip) * s.reach, y + Math.sin(tip) * s.reach, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
