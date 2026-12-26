// Where the next cut will land, before it does: a faint arc of its reach where Wick aims and a ring
// under each foe inside it; a shade in the dark is marked as uncuttable. Its numbers are in the
// forecast strip.
import { swingShape, swingHits } from '../combat/hit-test.js';
import { isLitAt } from '../light/in-light.js';
import { label } from './ui-kit.js';

export function drawAimPreview(ctx, state, cam) {
  const h = state.hero;
  if (h.swing || state.over) return;
  const s = swingShape(h, state.stats, h.aim);
  const x = s.x - cam.x;
  const y = s.y - cam.y;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,220,160,0.28)';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.arc(x, y, s.reach, s.angle - s.arc / 2, s.angle + s.arc / 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  const inReach = state.monsters.filter((m) => swingHits(s, m.x, m.y, m.half));
  const tx = x + Math.cos(s.angle) * (s.reach + 22);
  const ty = y + Math.sin(s.angle) * (s.reach + 22) + 6;
  if (inReach.length > 0) {
    // A thin ring under each foe the cut would reach, so the player sees who it will hit.
    ctx.strokeStyle = 'rgba(255,227,160,0.5)';
    ctx.lineWidth = 1.5;
    for (const m of inReach) {
      ctx.beginPath();
      ctx.ellipse(m.x - cam.x, m.y - cam.y + m.half * 0.6, m.half + 5, (m.half + 5) * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // The numbers live in the forecast strip under Wick; at the aim only the shade's warning is said,
    // so no word lands on the foes themselves.
    const shadeInDark = inReach.some((m) => m.kind === 'shade' && !state.stats.shadeSear && !isLitAt(state, m.x, m.y));
    if (shadeInDark) label(ctx, 'shade in dark: no cut', tx, ty, 16, '#b9a8ff', 'center', '800');
  }
}
